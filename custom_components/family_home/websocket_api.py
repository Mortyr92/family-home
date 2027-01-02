"""How the page reads and saves the house. Everyone may look; only an administrator may change it."""
from __future__ import annotations

from copy import deepcopy

import voluptuous as vol
from homeassistant.components import websocket_api
from homeassistant.core import callback
from homeassistant.helpers.dispatcher import async_dispatcher_connect, async_dispatcher_send

from .const import CHANGED, DOMAIN, SEEN
from .schema import ALARM, BABYCAM, HOUSE, MENU
from .watch import phones, sources


def async_register(hass) -> None:
    for command in (get, save_house, save_menu, save_alarm, save_babycam, subscribe, health, health_ignore, zigbee_map, watch_info, watch_test, sightings, sighting_judge, sighting_delete):
        websocket_api.async_register_command(hass, command)


def _store(hass, connection, msg):
    store = hass.data.get(DOMAIN, {}).get("store")
    if store is None:
        connection.send_error(msg["id"], websocket_api.ERR_NOT_FOUND, "Family Home is not set up")
    return store


@websocket_api.websocket_command({vol.Required("type"): f"{DOMAIN}/get", vol.Optional("edit", default=False): bool})
@callback
def get(hass, connection, msg):
    if (store := _store(hass, connection, msg)) is None:
        return
    data = store.data
    house = data.get("house")
    if house and not msg["edit"]:
        # The picture under the floor plan is only for the configurator.
        house = {**house, "floors": [{key: value for key, value in floor.items() if key != "underlay"} for floor in house["floors"]]}
    connection.send_result(msg["id"], {"house": house, "menu": data.get("menu", []), "alarm": data.get("alarm", {}), "babycam": data.get("babycam", {}), "revision": data.get("revision", 0)})


async def _save(hass, connection, msg, store, key, schema, revision=None):
    if revision is not None and revision != store.data.get("revision", 0):
        connection.send_error(msg["id"], "changed", "The house was changed on another device")
        return
    try:
        value = schema(deepcopy(msg[key]))
    except vol.Invalid as err:
        connection.send_error(msg["id"], websocket_api.ERR_INVALID_FORMAT, str(err))
        return
    store.data[key] = value
    if key == "house":
        store.data["revision"] = store.data.get("revision", 0) + 1
    await store.async_save()
    async_dispatcher_send(hass, CHANGED)
    connection.send_result(msg["id"], {"revision": store.data.get("revision", 0)})


@websocket_api.websocket_command({
    vol.Required("type"): f"{DOMAIN}/save_house", vol.Required("house"): dict,
    # Without a revision the house is replaced, whatever was saved in the meantime.
    vol.Optional("revision"): vol.Any(int, None),
})
@websocket_api.require_admin
@websocket_api.async_response
async def save_house(hass, connection, msg):
    if (store := _store(hass, connection, msg)) is not None:
        await _save(hass, connection, msg, store, "house", HOUSE, msg.get("revision"))


@websocket_api.websocket_command({vol.Required("type"): f"{DOMAIN}/save_menu", vol.Required("menu"): list})
@websocket_api.require_admin
@websocket_api.async_response
async def save_menu(hass, connection, msg):
    if (store := _store(hass, connection, msg)) is not None:
        await _save(hass, connection, msg, store, "menu", MENU)


@websocket_api.websocket_command({vol.Required("type"): f"{DOMAIN}/save_alarm", vol.Required("alarm"): dict})
@websocket_api.require_admin
@websocket_api.async_response
async def save_alarm(hass, connection, msg):
    if (store := _store(hass, connection, msg)) is not None:
        await _save(hass, connection, msg, store, "alarm", ALARM)


@websocket_api.websocket_command({vol.Required("type"): f"{DOMAIN}/save_babycam", vol.Required("babycam"): dict})
@websocket_api.require_admin
@websocket_api.async_response
async def save_babycam(hass, connection, msg):
    if (store := _store(hass, connection, msg)) is not None:
        await _save(hass, connection, msg, store, "babycam", BABYCAM)


@websocket_api.websocket_command({vol.Required("type"): f"{DOMAIN}/subscribe"})
@callback
def subscribe(hass, connection, msg):
    @callback
    def changed():
        connection.send_message(websocket_api.event_message(msg["id"], {"changed": True}))

    @callback
    def seen():
        connection.send_message(websocket_api.event_message(msg["id"], {"sightings": True}))

    stops = [async_dispatcher_connect(hass, CHANGED, changed), async_dispatcher_connect(hass, SEEN, seen)]
    connection.subscriptions[msg["id"]] = lambda: [stop() for stop in stops]
    connection.send_result(msg["id"])


async def _report(hass, connection, msg, store):
    looker = hass.data[DOMAIN].get("health")
    report = await looker.async_report(store.data.get("health_ignored", []))
    if recovered := report.pop("recovered"):
        store.data["health_ignored"] = [item for item in store.data["health_ignored"] if item not in recovered]
        await store.async_save()
    connection.send_result(msg["id"], report)


@websocket_api.websocket_command({vol.Required("type"): f"{DOMAIN}/health"})
@websocket_api.async_response
async def health(hass, connection, msg):
    """Everything that needs attention. The wall panel is not an administrator, and has to show it too."""
    if (store := _store(hass, connection, msg)) is not None:
        await _report(hass, connection, msg, store)


@websocket_api.websocket_command({vol.Required("type"): f"{DOMAIN}/health_ignore", vol.Required("issue"): vol.All(str, vol.Length(1, 300)), vol.Required("ignore"): bool})
@websocket_api.require_admin
@websocket_api.async_response
async def health_ignore(hass, connection, msg):
    if (store := _store(hass, connection, msg)) is None:
        return
    others = [item for item in store.data.get("health_ignored", []) if item != msg["issue"]]
    # What was ignored long ago makes room for new things.
    store.data["health_ignored"] = [*others, msg["issue"]][-500:] if msg["ignore"] else others
    await store.async_save()
    await _report(hass, connection, msg, store)


@websocket_api.websocket_command({vol.Required("type"): f"{DOMAIN}/zigbee_map", vol.Required("base"): str})
@websocket_api.require_admin
@websocket_api.async_response
async def zigbee_map(hass, connection, msg):
    """Ask Zigbee2MQTT who hears whom. It keeps the network busy for a while, so only when somebody wants it."""
    if (store := _store(hass, connection, msg)) is None:
        return
    if not await hass.data[DOMAIN]["health"].zigbee.async_scan(msg["base"]):
        connection.send_error(msg["id"], websocket_api.ERR_NOT_FOUND, "This Zigbee network is not there")
        return
    await _report(hass, connection, msg, store)


def _watch(hass, connection, msg):
    watch = hass.data.get(DOMAIN, {}).get("watch")
    if watch is None:
        connection.send_error(msg["id"], websocket_api.ERR_NOT_FOUND, "Family Home is not set up")
    return watch


IDS = vol.All([vol.All(str, vol.Length(1, 40))], vol.Length(max=500))


@websocket_api.websocket_command({vol.Required("type"): f"{DOMAIN}/watch_info"})
@callback
def watch_info(hass, connection, msg):
    """The cameras and zones of Frigate that see persons, and the phones."""
    connection.send_result(msg["id"], {"sources": sorted(sources(hass).values(), key=lambda item: (item["zone"], item["name"].casefold())), "phones": phones(hass)})


@websocket_api.websocket_command({
    vol.Required("type"): f"{DOMAIN}/watch_test", vol.Required("phones"): vol.All([vol.All(str, vol.Match(r"^mobile_app_[a-z0-9_]+$"))], vol.Length(max=40)),
    vol.Optional("source"): str,
})
@websocket_api.require_admin
@websocket_api.async_response
async def watch_test(hass, connection, msg):
    if watch := _watch(hass, connection, msg):
        connection.send_result(msg["id"], {"sent": await watch.async_test(msg["phones"], msg.get("source"))})


@websocket_api.websocket_command({vol.Required("type"): f"{DOMAIN}/sightings"})
@callback
def sightings(hass, connection, msg):
    if watch := _watch(hass, connection, msg):
        connection.send_result(msg["id"], {"sightings": watch.shown(connection.refresh_token_id)})


@websocket_api.websocket_command({vol.Required("type"): f"{DOMAIN}/sighting_judge", vol.Required("ids"): IDS, vol.Required("verdict"): vol.Any(None, "ok", "suspicious")})
@callback
def sighting_judge(hass, connection, msg):
    """Whoever switches off the alarm may say whether it was somebody they know; that need not be an administrator."""
    if watch := _watch(hass, connection, msg):
        watch.judge(msg["ids"], msg["verdict"])
        connection.send_result(msg["id"])


@websocket_api.websocket_command({vol.Required("type"): f"{DOMAIN}/sighting_delete", vol.Required("ids"): IDS})
@websocket_api.require_admin
@websocket_api.async_response
async def sighting_delete(hass, connection, msg):
    if watch := _watch(hass, connection, msg):
        await watch.async_delete(msg["ids"])
        connection.send_result(msg["id"])
