"""The cameras that guard along while the alarm is on."""
import asyncio
from datetime import timedelta
import time
from types import SimpleNamespace

import pytest
from homeassistant.helpers import device_registry as dr, entity_registry as er
from homeassistant.setup import async_setup_component
from homeassistant.util import dt as dt_util
from pytest_homeassistant_custom_component.common import MockConfigEntry, async_fire_time_changed, async_mock_service

from custom_components.family_home import watch as watching

DOMAIN = "family_home"
ALARM = "alarm_control_panel.alarmo"
GARAGE, YARD = "binary_sensor.garage_person_occupancy", "binary_sensor.erf_person_occupancy"
PHONE = "mobile_app_pixel"
JPEG = b"\xff\xd8 photo "


class Client:
    def __init__(self, socket) -> None:
        self.socket, self.number = socket, 0

    async def call(self, command, **values):
        self.number += 1
        await self.socket.send_json({"id": self.number, "type": f"{DOMAIN}/{command}", **values})
        return await self.socket.receive_json()


def settings(**more):
    return {"cameras": [], "watch": {"on": True, "sources": [{"entity": GARAGE, "action": "message"}, {"entity": YARD, "action": "alarm"}], "phones": [PHONE], "delay": 0, **more}}


@pytest.fixture
async def home(hass, enable_custom_integrations, hass_ws_client, monkeypatch, tmp_path):
    """Frigate with one camera and a zone in it, Alarmo, and a phone."""
    hass.config.components.update({"frontend", "panel_custom"})
    hass.config.language = "nl"
    for component in ("http", "websocket_api"):
        assert await async_setup_component(hass, component, {})
    monkeypatch.setattr(hass.config, "config_dir", str(tmp_path))
    monkeypatch.setattr(watching, "PAUSES", (0.01, 0.01))
    monkeypatch.setattr(watching, "BEST_AFTER", 0.01)
    entities, devices = er.async_get(hass), dr.async_get(hass)
    frigate = MockConfigEntry(domain="frigate", entry_id="frigate1")
    frigate.add_to_hass(hass)
    hass.data["frigate"] = {"frigate1": {"config": {"cameras": {"garage": {"zones": {"erf": {}}}}}}}

    def add(domain, unique, entity_id, device):
        entities.async_get_or_create(domain, "frigate", f"frigate1:{unique}", config_entry=frigate, device_id=device.id, suggested_object_id=entity_id.split(".")[1])
    cam, zone = (devices.async_get_or_create(config_entry_id="frigate1", identifiers={("frigate", key)}, name=name) for key, name in (("garage", "Garage"), ("erf", "Erf")))
    add("camera", "camera:garage", "camera.garage", cam)
    add("binary_sensor", "occupancy_sensor:garage_person", GARAGE, cam)
    add("binary_sensor", "occupancy_sensor:garage_car", "binary_sensor.garage_car_occupancy", cam)
    add("binary_sensor", "occupancy_sensor:erf_person", YARD, zone)
    add("image", "image_best_snapshot:garage_person", "image.garage_person", cam)
    add("switch", "switch:garage_detect", "switch.garage_detect", cam)
    entities.async_get_or_create("alarm_control_panel", "alarmo", "alarmo_area_1", suggested_object_id="alarmo")
    for entity in (GARAGE, YARD):
        hass.states.async_set(entity, "off")
    hass.states.async_set(ALARM, "disarmed")

    shots = []

    async def take(_hass, entity):
        shots.append(entity)
        return JPEG + (b"best" if entity.startswith("image.") else str(len(shots)).encode())
    monkeypatch.setattr(watching, "take", take)

    entry = MockConfigEntry(domain=DOMAIN, data={}, unique_id=DOMAIN)
    entry.add_to_hass(hass)
    assert await hass.config_entries.async_setup(entry.entry_id)
    client = Client(await hass_ws_client(hass))

    async def go(**states):
        for name, value in states.items():
            entity = {"alarm": ALARM, "garage": GARAGE, "yard": YARD}[name]
            hass.states.async_set(entity, value, {"arm_mode": value if value.startswith("armed") else "armed_away"} if name == "alarm" and value != "disarmed" else {})
        await settle()

    async def settle():
        for _ in range(12):
            await hass.async_block_till_done()
            await asyncio.sleep(0.01)

    async def seen():
        return (await client.call("sightings"))["result"]["sightings"]

    async def save(**more):
        assert "error" not in await client.call("save_alarm", alarm=settings(**more))
    triggered = async_mock_service(hass, "alarm_control_panel", "alarm_trigger")
    sent = async_mock_service(hass, "notify", PHONE)
    return SimpleNamespace(client=client, entry=entry, go=go, seen=seen, save=save, settle=settle, triggered=triggered, sent=sent, shots=shots, folder=tmp_path / DOMAIN / "sightings")


async def test_cameras_and_zones_of_frigate_are_found(home):
    info = (await home.client.call("watch_info"))["result"]
    camera = {"entity": "camera.garage", "name": "Garage", "person": GARAGE, "best": "image.garage_person", "detect": "switch.garage_detect"}
    assert info["sources"] == [{"entity": GARAGE, "name": "Garage", "zone": False, "cameras": [camera]}, {"entity": YARD, "name": "Erf", "zone": True, "cameras": [camera]}]
    assert info["phones"] == [{"id": PHONE, "name": "Pixel"}]


async def test_nothing_happens_while_it_is_off(home):
    await home.go(alarm="armed_away", yard="on")
    await home.save()
    await home.go(yard="off", alarm="disarmed")
    await home.go(yard="on")
    # Who is still there when the alarm goes on is leaving.
    await home.go(alarm="arming")
    await home.go(alarm="armed_away")
    assert not home.triggered and not home.sent and not home.shots and await home.seen() == []
    await home.save(modes=["night"])
    await home.go(yard="off")
    await home.go(yard="on")
    assert not home.triggered and await home.seen() == []


async def test_a_message_with_a_photo_that_the_phone_can_open(hass, home, hass_client, hass_client_no_auth):
    await home.save()
    await home.go(alarm="armed_away")
    await home.go(garage="on")
    await home.go(garage="off")
    assert not home.triggered and len(home.sent) == 1
    message = home.sent[0].data
    assert message["title"] == "Iemand gezien: Garage" and message["data"]["clickAction"] == "/family-home/alarm" and message["data"]["channel"] != "alarm_stream"
    picture = message["data"]["image"]
    nobody = await hass_client_no_auth()
    response = await nobody.get(picture)
    assert response.status == 200 and (await response.read()).startswith(JPEG)
    assert (await nobody.get(picture.split("?")[0])).status == 401
    signed_in = await hass_client()
    assert (await signed_in.get(picture.split("?")[0].rsplit("/", 1)[0] + "/other.jpg")).status == 404
    [visit] = await home.seen()
    assert visit["action"] == "message" and not visit["alarm"] and visit["verdict"] is None and visit["mode"] == "away" and len(visit["photos"]) >= 1


async def test_on_the_property_the_alarm_goes_off_and_the_best_picture_goes_first(hass, home):
    await home.save()
    await home.go(alarm="armed_night")
    await home.go(garage="on", yard="on")
    assert [call.data["entity_id"] for call in home.triggered] == [ALARM]
    # One visitor, seen by the camera first and then in its zone: one visit, and no second row of messages.
    assert [call.data["data"]["channel"] for call in home.sent][-1] == "alarm_stream" and len(home.sent) <= 2
    await home.go(alarm="triggered")
    hass.states.async_set("image.garage_person", dt_util.utcnow().isoformat())
    await home.go(alarm="disarmed")
    [visit] = await home.seen()
    assert visit["alarm"] and visit["action"] == "alarm" and visit["name"] == "Erf" and "/best-" in visit["photos"][0]
    assert len(list(home.folder.glob("*/*.jpg"))) == len(visit["photos"]) >= 2


async def test_there_is_time_to_switch_it_off(hass, home):
    await home.save(delay=30)
    await home.go(alarm="armed_away")
    await home.go(yard="on")
    assert not home.triggered and "over 30 seconden" in home.sent[0].data["message"]
    await home.go(alarm="disarmed")
    async_fire_time_changed(hass, dt_util.utcnow() + timedelta(seconds=31))
    await home.settle()
    assert not home.triggered

    # Not switched off: then it does go off, and the phone hears that too.
    await home.go(yard="off", alarm="armed_away")
    await home.go(yard="on")
    async_fire_time_changed(hass, dt_util.utcnow() + timedelta(seconds=31))
    await home.settle()
    assert len(home.triggered) == 1 and home.sent[-1].data["message"] == "Het alarm gaat af."
    assert len(await home.seen()) == 2


async def test_a_door_that_was_opened_keeps_its_own_time(hass, home):
    """Whoever comes home and opens the door gets the time of Alarmo to enter the code."""
    await home.save(delay=10)
    await home.go(alarm="armed_away")
    await home.go(yard="on")
    await home.go(alarm="pending")
    async_fire_time_changed(hass, dt_util.utcnow() + timedelta(seconds=11))
    await home.settle()
    assert not home.triggered


async def test_the_photos_are_judged_and_kept(hass, home, hass_ws_client, hass_read_only_access_token):
    await home.save()
    for _ in range(2):
        await home.go(alarm="armed_away", garage="off")
        await home.go(garage="on")
        await home.go(alarm="disarmed")
    first, second = [visit["id"] for visit in await home.seen()]
    family = Client(await hass_ws_client(hass, hass_read_only_access_token))
    assert "error" not in await family.call("sighting_judge", ids=[first], verdict="suspicious")
    assert (await family.call("sighting_delete", ids=[second]))["error"]["code"] == "unauthorized"
    assert (await family.call("save_alarm", alarm=settings()))["error"]["code"] == "unauthorized"
    assert await hass.config_entries.async_reload(home.entry.entry_id)
    assert [visit["verdict"] for visit in await home.seen()] == ["suspicious", None]
    # After a month only what was called suspicious is left.
    watch = hass.data[DOMAIN]["watch"]
    for visit in watch.sightings:
        visit["at"] = time.time() - 40 * 86400
    await watch._async_tidy()
    assert [visit["id"] for visit in await home.seen()] == [first] and [item.name for item in home.folder.iterdir()] == [first]
    assert "error" not in await home.client.call("sighting_delete", ids=[first])
    assert await home.seen() == [] and not list(home.folder.iterdir())


async def test_a_camera_that_does_not_answer_still_gives_an_alarm(home, monkeypatch):
    async def broken(*_args):
        return None
    monkeypatch.setattr(watching, "take", broken)
    await home.save()
    await home.go(alarm="armed_away")
    await home.go(yard="on")
    assert len(home.triggered) == 1 and len(home.sent) == 1 and "image" not in home.sent[0].data["data"]
    assert (await home.seen())[0]["photos"] == []


async def test_pages_hear_of_it_and_the_test_message_is_sent(hass, home, hass_ws_client):
    await home.save()
    other = Client(await hass_ws_client(hass))
    assert (await other.call("subscribe"))["success"]
    await home.go(alarm="armed_away")
    await home.go(garage="on")
    assert (await other.socket.receive_json())["event"] == {"sightings": True}
    await home.go(alarm="disarmed")
    assert (await home.client.call("watch_test", phones=[PHONE, "mobile_app_gone"], source=YARD))["result"] == {"sent": 1}
    assert "/api/camera_proxy/camera.garage" in home.sent[-1].data["data"]["image"]


@pytest.mark.parametrize("change", [{"on": "yes"}, {"delay": -1}, {"phones": ["notify.all"]}, {"modes": []}, {"sources": [{"entity": "camera.garage", "action": "alarm"}]}, {"sources": [{"entity": YARD, "action": "shoot"}]}])
async def test_broken_settings_are_refused(home, change):
    assert (await home.client.call("save_alarm", alarm=settings(**change)))["error"]["code"] == "invalid_format"
