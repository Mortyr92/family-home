"""What needs attention, and the Zigbee and Matter networks."""
from base64 import b64encode
from datetime import timedelta
import json
from unittest.mock import patch

import pytest
from homeassistant.config_entries import ConfigEntryState
from homeassistant.helpers import device_registry as dr, entity_registry as er, issue_registry as ir
from homeassistant.setup import async_setup_component
from homeassistant.util import dt as dt_util
from pytest_homeassistant_custom_component.common import MockConfigEntry, MockUser, async_fire_mqtt_message

from custom_components.family_home import health as module, zigbee as zigbee_module
from custom_components.family_home.matter import read_node, thread_map

from .test_house import Client, admin  # noqa: F401


@pytest.fixture
def later(monkeypatch):
    """Let time pass, without waiting and without breaking the connection."""
    passed = [0]
    for item in (module, zigbee_module):
        monkeypatch.setattr(item, "now", lambda: dt_util.utcnow().timestamp() + passed[0])
    return lambda **values: passed.__setitem__(0, passed[0] + timedelta(**values).total_seconds())


@pytest.fixture(autouse=True)
def nothing_to_unload(hass):
    """The entries below only look loaded: Home Assistant must not look for their integrations when it stops."""
    yield
    for entry in hass.config_entries.async_entries():
        if isinstance(entry, MockConfigEntry) and entry.domain not in ("family_home", "mqtt"):
            entry.mock_state(hass, ConfigEntryState.NOT_LOADED)


def make(hass, domain="demo", name="Sensor", states=(), identifiers=None, **device):
    """A device with entities: (platform, suffix, state, attributes)."""
    entry = MockConfigEntry(domain=domain, state=ConfigEntryState.LOADED)
    entry.add_to_hass(hass)
    made = dr.async_get(hass).async_get_or_create(config_entry_id=entry.entry_id, identifiers=identifiers or {(domain, name)}, name=name, **device)
    for kind, suffix, state, attributes in states:
        entity = er.async_get(hass).async_get_or_create(kind, domain, f"{name}{suffix}", device_id=made.id, config_entry=entry, suggested_object_id=f"{name}_{suffix}")
        hass.states.async_set(entity.entity_id, state, attributes)
    return entry, made


async def issues(client, *kinds):
    result = (await client.call("health"))["result"]
    return [item for item in result["issues"] if not kinds or item["kind"] in kinds]


BATTERY = {"device_class": "battery", "unit_of_measurement": "%"}


async def test_batteries(hass, admin):
    _, low = make(hass, name="Raam", states=[("sensor", "bat", "14", BATTERY)])
    _, empty = make(hass, name="Deur", states=[("binary_sensor", "bat", "on", {"device_class": "battery"})])
    make(hass, name="Rook", states=[("sensor", "bat", "18", BATTERY), ("binary_sensor", "smoke", "off", {"device_class": "smoke"})])
    make(hass, name="Vol", states=[("sensor", "bat", "90", BATTERY)])
    make(hass, domain="mobile_app", name="Telefoon", states=[("sensor", "bat", "5", BATTERY)])
    make(hass, name="Stofzuiger", states=[("sensor", "bat", "5", BATTERY), ("vacuum", "x", "cleaning", {})])
    found = await issues(admin)
    assert [(item["title"], item["level"], item["battery"]) for item in found] == [("Deur", "high", 0), ("Rook", "high", 18), ("Raam", "medium", 14)]
    # Ignore it, until there is a new battery in it.
    result = (await admin.call("health_ignore", issue=f"battery:{low.id}", ignore=True))["result"]
    assert [item["title"] for item in result["issues"] if item["ignored"]] == ["Raam"]
    hass.states.async_set("sensor.raam_bat", "100", BATTERY)
    assert len(await issues(admin)) == 2
    hass.states.async_set("sensor.raam_bat", "12", BATTERY)
    assert [item["ignored"] for item in await issues(admin)] == [False, False, False]


async def test_unavailable_devices(hass, admin, later):
    entry, _ = make(hass, name="Stekker", states=[("switch", "a", "unavailable", {}), ("sensor", "b", "unavailable", {})])
    make(hass, name="Half", states=[("switch", "a", "unavailable", {}), ("sensor", "b", "3", {})])
    make(hass, name="Oud", states=[("switch", "a", "unavailable", {"restored": True})])
    make(hass, name="Televisie", states=[("media_player", "a", "unavailable", {})])
    make(hass, name="Water", states=[("binary_sensor", "a", "unavailable", {"device_class": "moisture"})])
    assert await issues(admin) == []  # A short hiccup.
    later(minutes=20)
    assert [(item["title"], item["kind"], item["level"]) for item in await issues(admin)] == [
        ("Water", "unavailable", "high"), ("Stekker", "unavailable", "medium"), ("Oud", "orphan", "low")]
    # One line for the integration instead of a line for every device in it.
    entry.mock_state(hass, ConfigEntryState.SETUP_RETRY, "No answer")
    found = {item["kind"]: item for item in await issues(admin)}
    assert "Stekker" not in [item["title"] for item in found.values()]
    assert found["integration"]["reason"] == "No answer" and found["integration"]["level"] == "medium"


async def test_repairs(hass, admin):
    ir.async_create_issue(hass, "demo", "broken", is_fixable=False, severity=ir.IssueSeverity.WARNING, translation_key="broken", translation_placeholders={"name": "x"})
    found = await issues(admin, "repair")
    assert found[0]["translation_key"] == "broken" and found[0]["placeholders"] == {"name": "x"} and found[0]["level"] == "medium"
    ir.async_ignore_issue(hass, "demo", "broken", True)
    assert await issues(admin, "repair") == []


async def test_automations(hass, admin):
    hass.states.async_set("light.hal", "off")
    turn_on = lambda entity: [{"action": "light.turn_on", "target": {"entity_id": entity}}]
    trigger = [{"trigger": "event", "event_type": "go"}]
    assert await async_setup_component(hass, "automation", {"automation": [
        {"id": "good", "alias": "Goed", "triggers": trigger, "actions": [{"variables": {"a": 1}}]},
        {"id": "lost", "alias": "Rookmelder lampen", "triggers": [{"trigger": "state", "entity_id": "binary_sensor.oude_rookmelder", "to": "on"}], "actions": turn_on(["light.hal", "light.weg"])},
        {"id": "off", "alias": "Uit", "initial_state": False, "triggers": trigger, "actions": turn_on("light.weg")},
        {"id": "fails", "alias": "Fout", "triggers": trigger, "actions": [{"action": "does.not_exist"}]},
        {"id": "invalid", "alias": "Kapot", "triggers": trigger, "actions": [{"nonsense": 1}]},
    ]})
    await hass.async_block_till_done()
    assert "automation" in hass.config.components
    hass.bus.async_fire("go")
    await hass.async_block_till_done()
    found = {item["title"]: item for item in await issues(admin, "lost", "off", "failed", "invalid")}
    assert found["Rookmelder lampen"]["missing"] == ["binary_sensor.oude_rookmelder", "light.weg"]
    assert (found["Rookmelder lampen"]["edit"], found["Rookmelder lampen"]["level"]) == ("lost", "high")
    assert found["Uit"]["kind"] == "off" and found["Kapot"]["kind"] == "invalid" and "Goed" not in found
    assert found["Fout"]["kind"] == "failed" and found["Fout"]["reason"]


BASE = "zigbee2mqtt"
INFO = {"version": "2.7.0", "coordinator": {"type": "EmberZNet", "ieee_address": "0x00"}, "network": {"channel": 15}, "restart_required": False, "permit_join": False}


def z2m(number, name, kind="EndDevice", **values):
    return {"ieee_address": f"0x{number:016x}", "friendly_name": name, "type": kind, "supported": True, "interview_state": "SUCCESSFUL",
            "power_source": "Battery" if kind == "EndDevice" else "Mains (single phase)", "definition": {"vendor": "IKEA", "description": "Ding"}, **values}


@pytest.fixture
async def broker(hass, mqtt_mock, admin):
    def send(topic, payload, retain=False):
        async_fire_mqtt_message(hass, f"{BASE}/{topic}", payload if isinstance(payload, str) else json.dumps(payload), retain=retain)

    await hass.async_block_till_done()
    send("bridge/info", INFO, True)
    await hass.async_block_till_done()
    send("bridge/state", {"state": "online"}, True)
    send("bridge/devices", [
        z2m(0, "Coordinator", "Coordinator"), z2m(1, "stekker", "Router"), z2m(2, "gang/raam"), z2m(3, "rookmelder"), z2m(4, "nieuw", interview_state="FAILED"),
    ], True)
    send.mock = mqtt_mock
    return send


async def test_zigbee(hass, admin, broker, later):
    ieee = "0x0000000000000003"
    _, smoke = make(hass, domain="mqtt", name="Rookmelder zolder", identifiers={("mqtt", f"zigbee2mqtt_{ieee}")}, states=[("binary_sensor", "s", "off", {"device_class": "smoke"})])
    broker("stekker", {"state": "ON", "linkquality": 180})
    broker("gang/raam", {"contact": True, "linkquality": 18, "battery": 80})
    broker("gang/raam/set", {"linkquality": 1})
    broker("rookmelder", {"smoke": False, "linkquality": 90})
    result = (await admin.call("health"))["result"]
    network = result["zigbee"][0]
    assert (network["online"], network["version"], network["channel"], network["coordinator"]) == (True, "2.7.0", 15, "EmberZNet")
    assert {item["title"]: item["signal"] for item in network["devices"]} == {"stekker": 180, "gang/raam": 18, "Rookmelder zolder": 90, "nieuw": None}
    assert [(item["title"], item["kind"], item["level"]) for item in result["issues"]] == [("nieuw", "interview", "medium"), ("gang/raam", "weak", "low")]
    assert next(item for item in result["devices"] if item["id"] == smoke.id)["signal"] == 90

    # Not heard for days: a smoke detector weighs heavier than a window.
    later(days=4)
    broker("stekker", {"state": "ON", "linkquality": 180})
    assert [(item["title"], item["level"]) for item in await issues(admin, "silent")] == [("Rookmelder zolder", "high"), ("gang/raam", "medium")]
    broker("rookmelder/availability", {"state": "offline"}, True)
    found = await issues(admin, "zigbee_offline", "unavailable")
    assert [(item["title"], item["kind"], item["level"], item["device_id"]) for item in found] == [("Rookmelder zolder", "zigbee_offline", "high", smoke.id)]
    # Zigbee2MQTT itself stopped: one line, not one for every device.
    broker("bridge/state", "offline")
    assert [item["kind"] for item in await issues(admin)] == ["bridge"]


async def test_zigbee_times_and_warnings(hass, admin, broker, later):
    old = (dt_util.utcnow() - timedelta(days=5)).isoformat()
    # Kept by the broker: the time in it counts, and without a time it says nothing.
    broker("gang/raam", {"linkquality": 90, "last_seen": old}, True)
    broker("rookmelder", {"linkquality": 90}, True)
    assert [item["title"] for item in await issues(admin, "silent")] == ["gang/raam"]
    broker("gang/raam", {"linkquality": 90, "last_seen": int(dt_util.utcnow().timestamp() * 1000)})
    assert await issues(admin, "silent") == []
    broker("bridge/info", {**INFO, "restart_required": True, "permit_join": True})
    broker("bridge/health", {"devices": {"0x0000000000000001": {"leave_count": 4}}})
    assert {item["kind"] for item in await issues(admin)} == {"interview", "bridge_restart", "bridge_join", "left"}


async def test_zigbee_map(hass, admin, broker, hass_ws_client):
    assert (await admin.call("zigbee_map", base="other"))["error"]["code"] == "not_found"
    result = (await admin.call("zigbee_map", base=BASE))["result"]["zigbee"][0]
    assert result["scanning"] and result["map"] is None
    asked = [call for call in broker.mock.async_publish.call_args_list if call.args[0] == f"{BASE}/bridge/request/networkmap"]
    assert len(asked) == 1 and json.loads(asked[0].args[1]) == {"type": "raw", "routes": False}
    # Asking twice does not make the network do it twice.
    await admin.call("zigbee_map", base=BASE)
    assert len([call for call in broker.mock.async_publish.call_args_list if "networkmap" in call.args[0]]) == 1
    broker("bridge/response/networkmap", {"status": "ok", "data": {"type": "raw", "value": {
        "nodes": [{"ieeeAddr": f"0x{number:016x}", "friendlyName": name, "type": kind} for number, name, kind in ((0, "Coordinator", "Coordinator"), (1, "stekker", "Router"))],
        "links": [{"source": {"ieeeAddr": "0x0000000000000001"}, "target": {"ieeeAddr": "0x0000000000000000"}, "linkquality": 120, "relationship": 1}],
    }}})
    network = (await admin.call("health"))["result"]["zigbee"][0]
    assert not network["scanning"] and network["map"]["links"] == [{"from": "0x0000000000000001", "to": "0x0000000000000000", "lqi": 120, "relation": 1}]
    # Kept over a restart, and the wall panel may look but not ask.
    assert await hass.config_entries.async_reload(admin.entry.entry_id)
    await hass.async_block_till_done()
    broker("bridge/info", INFO, True)
    await hass.async_block_till_done()
    assert (await admin.call("health"))["result"]["zigbee"][0]["map"]
    user = MockUser(groups=[]).add_to_hass(hass)
    token = await hass.auth.async_create_refresh_token(user, "https://example.test")
    wall = Client(await hass_ws_client(hass, hass.auth.async_create_access_token(token)))
    assert (await wall.call("health"))["success"]
    for command, values in (("zigbee_map", {"base": BASE}), ("health_ignore", {"issue": "a:b", "ignore": True})):
        assert (await wall.call(command, **values))["error"]["code"] == "unauthorized"


def thread_node(number, address, role, neighbours, available=True):
    hardware = b64encode(address.to_bytes(8, "big")).decode()
    found = read_node({"0/51/0": [{"0": "ieee802154", "1": True, "4": hardware, "7": 4}], "0/53/1": role, "0/53/2": "ha-thread",
                       "0/53/7": [{"0": other, "5": lqi, "6": rssi, "7": rssi} for other, lqi, rssi in neighbours]})
    return {"id": str(number), "device_id": None, "title": f"Ding {number}", "available": available, "bridge": False, **found}


async def test_matter(hass, admin):
    nodes = [thread_node(1, 0xA1, 5, [(0xFF, 3, -50), (0xA2, 2, -70)]), thread_node(2, 0xA2, 2, [(0xA1, 1, -94)]), thread_node(3, 0xA3, 2, [], available=False)]
    wifi = read_node({"0/51/0": [{"0": "lo", "1": False, "7": 1}, {"0": "wlan", "1": True, "4": None, "7": 1}], "0/54/4": -84})
    assert (wifi["network"], wifi["rssi"]) == ("wifi", -84)
    assert read_node({})["network"] is None
    nodes.append({"id": "4", "device_id": None, "title": "Slot", "available": True, "bridge": False, **wifi})
    found = thread_map(nodes)
    assert {(link["from"], link["to"], link["lqi"]) for link in found["links"]} == {("1", "thread-ff", 255), ("2", "1", 85)}
    assert [node["name"] for node in found["nodes"]] == [None, "Ding 1", "Ding 2", "Ding 3"]
    with patch.object(module, "matter_nodes", return_value=nodes):
        result = (await admin.call("health"))["result"]
    assert [(item["title"], item["kind"], item["level"]) for item in result["issues"]] == [("Ding 3", "matter_offline", "medium"), ("Ding 2", "matter_weak", "low"), ("Slot", "matter_weak", "low")]
    assert result["matter"]["devices"][0]["role"] == "router" and result["matter"]["map"]
    assert (await admin.call("health"))["result"]["matter"] is None
