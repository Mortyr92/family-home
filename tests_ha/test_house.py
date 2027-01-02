"""Saving the house and the menu."""
from copy import deepcopy

import pytest
from homeassistant.setup import async_setup_component
from pytest_homeassistant_custom_component.common import MockConfigEntry, MockUser

DOMAIN = "family_home"
PICTURE = {"src": "data:image/jpeg;base64,AAAA", "x": 0, "y": 0, "width": 8, "ratio": 1.4}
HOUSE = {
    "version": 1, "north": 0, "names": False, "start": {"cut": {"turn": -35.5, "tilt": 24, "zoom": 0.9, "x": 0.5, "y": -1}},
    "buttons": [{"id": "k", "shape": "square", "size": "m", "x": 1, "y": 0.25, "color": "#4aa8ff", "entity": "cover.living", "name": "Rolluik", "icon": "mdi:window-shutter", "label": True, "tap": "act"}], "groups": [{"id": "g", "name": "Sfeer", "entities": ["light.a", "switch.b"]}], "outside": {"wall": "brick", "color": "#a67466", "frame": "#2c2e33", "door": "#2f4f49"},
    "floors": [{
        "id": "f", "name": "Begane grond", "height": 2.6, "underlay": PICTURE, "roofs": [],
        "rooms": [{"id": "r", "name": "Woonkamer", "points": [[0, 0], [5, 0], [5, 4], [0, 4]], "floor": "wood", "wall": "#ffffff",
                   "area": "woonkamer", "hidden": True, "lights": ["group:g", "light.living"]}],
        "openings": [{"id": "o", "kind": "window", "x": 2, "y": 0, "width": 1.4, "height": 1.3, "sill": 0.9, "swing": True, "bars": True, "flip": True, "cover": {"kind": "shutter", "entity": "cover.living"}, "cover2": {"kind": "sheer"}}],
        "lamps": [{"id": "l", "kind": "spot", "x": 2, "y": 2, "z": -0.02, "beam": 120, "angle": 0, "length": 0, "lumen": 450, "entity": "light.living", "tilt": 135},
                  {"id": "c", "kind": "column", "x": 1, "y": 1, "z": 1.25, "beam": 360, "angle": 0, "length": 0, "lumen": 1200, "parts": ["light.a", "", "light.b"]}],
        "items": [],
    }],
}


class Client:
    def __init__(self, socket) -> None:
        self.socket, self.number = socket, 0

    async def call(self, command, **values):
        self.number += 1
        await self.socket.send_json({"id": self.number, "type": f"{DOMAIN}/{command}", **values})
        return await self.socket.receive_json()


@pytest.fixture
async def admin(hass, enable_custom_integrations, hass_ws_client):
    hass.config.components.update({"frontend", "panel_custom"})
    for component in ("http", "websocket_api"):
        assert await async_setup_component(hass, component, {})
    entry = MockConfigEntry(domain=DOMAIN, data={}, unique_id=DOMAIN)
    entry.add_to_hass(hass)
    assert await hass.config_entries.async_setup(entry.entry_id)
    client = Client(await hass_ws_client(hass))
    client.entry = entry
    return client


async def test_house_is_kept_after_a_restart(hass, admin):
    assert (await admin.call("get"))["result"] == {"house": None, "menu": [], "alarm": {}, "babycam": {}, "revision": 0}
    assert (await admin.call("save_house", house=HOUSE, revision=0))["result"] == {"revision": 1}
    assert await hass.config_entries.async_reload(admin.entry.entry_id)
    assert (await admin.call("get", edit=True))["result"]["house"] == HOUSE
    # The picture under the floor plan does not go to the tablets on the wall.
    assert "underlay" not in (await admin.call("get"))["result"]["house"]["floors"][0]


async def test_a_change_on_another_device_is_not_overwritten(admin):
    await admin.call("save_house", house=HOUSE, revision=0)
    assert (await admin.call("save_house", house=HOUSE, revision=0))["error"]["code"] == "changed"
    assert (await admin.call("save_house", house=HOUSE))["result"] == {"revision": 2}


async def test_only_an_administrator_can_change_it(hass, hass_ws_client, admin):
    user = MockUser(groups=[]).add_to_hass(hass)
    token = await hass.auth.async_create_refresh_token(user, "https://example.test")
    child = Client(await hass_ws_client(hass, hass.auth.async_create_access_token(token)))
    assert (await child.call("get"))["success"]
    assert (await child.call("save_house", house=HOUSE))["error"]["code"] == "unauthorized"
    assert (await child.call("save_menu", menu=[]))["error"]["code"] == "unauthorized"


@pytest.mark.parametrize("change", [
    lambda f: f["rooms"][0].update(points=[[0, 0], [1, 1]]), lambda f: f["lamps"][0].update(x="2"), lambda f: f["lamps"][0].update(tilt=181), lambda f: f["lamps"][0].update(x=float(10**9)),
    lambda f: f["underlay"].update(src="https://example.test/plan.jpg"), lambda f: f["rooms"][0].update(wall="red"), lambda f: f["rooms"][0].update(lights=["group:"]), lambda f: f["openings"][0]["cover"].update(entity="not an entity"),
])
async def test_a_broken_house_is_refused(admin, change):
    house = deepcopy(HOUSE)
    change(house["floors"][0])
    assert (await admin.call("save_house", house=house))["error"]["code"] == "invalid_format"
    assert (await admin.call("get"))["result"]["house"] is None


@pytest.mark.parametrize("change", [{"tap": "open"}, {"x": 1.5}, {"shape": "star"}, {"entity": "cover"}])
async def test_a_broken_button_is_refused(admin, change):
    house = deepcopy(HOUSE)
    house["buttons"][0].update(change)
    assert (await admin.call("save_house", house=house))["error"]["code"] == "invalid_format"


async def test_menu_and_other_devices_hear_of_it(hass, hass_ws_client, admin):
    other = Client(await hass_ws_client(hass))
    assert (await other.call("subscribe"))["success"]
    menu = [{"id": "settings"}, {"id": "house", "name": "Thuis", "icon": "mdi:home"}, {"id": "link-1", "name": "Energie", "icon": "mdi:flash", "path": "/energy"}]
    assert (await admin.call("save_menu", menu=menu))["success"]
    assert (await other.socket.receive_json())["event"] == {"changed": True}
    assert (await admin.call("get"))["result"]["menu"] == menu
    for path in ("https://example.test", "//example.test", "javascript:alert(1)"):
        assert (await admin.call("save_menu", menu=[{"id": "x", "path": path}]))["error"]["code"] == "invalid_format"


async def test_the_house_of_family_house_comes_along_once(hass, enable_custom_integrations, hass_storage, hass_ws_client):
    menu = [{"id": "settings"}]
    hass_storage["family_house"] = {"version": 1, "minor_version": 1, "key": "family_house", "data": {"house": HOUSE, "menu": menu, "alarm": {}, "revision": 4}}
    hass.config.components.update({"frontend", "panel_custom"})
    for component in ("http", "websocket_api"):
        assert await async_setup_component(hass, component, {})
    entry = MockConfigEntry(domain=DOMAIN, data={}, unique_id=DOMAIN)
    entry.add_to_hass(hass)
    assert await hass.config_entries.async_setup(entry.entry_id)
    client = Client(await hass_ws_client(hass))
    assert (await client.call("get", edit=True))["result"] == {"house": HOUSE, "menu": menu, "alarm": {}, "babycam": {}, "revision": 4}
    # From then on Family Home has its own, and the old one is left as it was.
    assert (await client.call("save_menu", menu=[]))["success"]
    assert await hass.config_entries.async_reload(entry.entry_id)
    assert (await client.call("get"))["result"]["menu"] == []
    assert hass_storage["family_house"]["data"]["menu"] == menu


async def test_cameras_of_the_alarm_page(hass, hass_ws_client, admin):
    assert "error" not in await admin.call("save_alarm", alarm={"cameras": ["camera.front"], "later": 1})
    assert (await admin.call("get"))["result"]["alarm"] == {"cameras": ["camera.front"]}
    assert (await admin.call("save_alarm", alarm={"cameras": ["light.front"]}))["error"]["code"] == "invalid_format"
    token = await hass.auth.async_create_refresh_token(MockUser(groups=[]).add_to_hass(hass), "https://example.test")
    child = Client(await hass_ws_client(hass, hass.auth.async_create_access_token(token)))
    assert (await child.call("save_alarm", alarm={}))["error"]["code"] == "unauthorized"


async def test_the_baby_cam_is_the_same_for_every_device(hass, hass_ws_client, admin, hass_read_only_access_token):
    value = {"on": True, "camera": "camera.bedroom"}
    child = Client(await hass_ws_client(hass, hass_read_only_access_token))
    assert (await child.call("save_babycam", babycam=value))["error"]["code"] == "unauthorized"
    assert "error" not in await admin.call("save_babycam", babycam=value)
    assert (await child.call("get"))["result"]["babycam"] == value
    assert await hass.config_entries.async_reload(admin.entry.entry_id)
    assert (await admin.call("get"))["result"]["babycam"] == value
    assert (await admin.call("save_babycam", babycam={"on": True, "camera": "light.bedroom"}))["error"]["code"] == "invalid_format"
    assert "error" not in await admin.call("save_babycam", babycam={"on": True, "camera": ""})
