"""The cameras that guard along while the alarm is on.

Frigate sees a person, Alarmo is the alarm. This looks at both: somebody on a chosen camera or in a chosen zone while the alarm
is on sets off Alarmo or sends a message, and in both cases keeps photos, to be judged when the alarm is off again.
It runs in Home Assistant itself, so no page has to be open.
"""
from __future__ import annotations

import asyncio
from datetime import timedelta
import logging
from pathlib import Path
import secrets
import shutil
import time

from aiohttp import ClientError, web
from homeassistant.components.http import HomeAssistantView
from homeassistant.components.http.auth import async_sign_path
from homeassistant.const import EVENT_STATE_CHANGED
from homeassistant.core import callback
from homeassistant.exceptions import HomeAssistantError
from homeassistant.helpers import device_registry as dr, entity_registry as er
from homeassistant.helpers.dispatcher import async_dispatcher_send
from homeassistant.helpers.event import async_call_later
from homeassistant.helpers.storage import Store
from homeassistant.util import slugify

from .const import DOMAIN, SEEN

_LOGGER = logging.getLogger(__name__)

PHOTO_URL = f"/api/{DOMAIN}/sightings/{{sighting}}/{{photo}}"
# Seconds between the photos: close together at first, because that is when somebody walks by.
PAUSES = (1.5, 1.5, 2, 3, 4, 8, 10, 15, 15)
MAX_PHOTOS = 20
# Who is out of sight for a moment is still the same visitor.
SAME_VISIT = 60
# Frigate sends its own best picture of the person about when that person is gone.
BEST_AFTER = 3
# A message must not wait long for a slow camera.
PHOTO_TIME = 5
KEEP_DAYS, KEEP_MOST = 30, 100
ON_GUARD = ("pending", "triggered")


async def take(hass, entity: str) -> bytes | None:
    """The picture of a camera or an image now; nothing if it does not come in time."""
    try:
        # Only here: a house without cameras does not have what these need.
        if entity.startswith("camera."):
            from homeassistant.components.camera import async_get_image
        else:
            from homeassistant.components.image import async_get_image
        content = (await async_get_image(hass, entity, timeout=PHOTO_TIME)).content
    except (HomeAssistantError, ImportError, TimeoutError, ClientError, OSError, KeyError) as err:
        _LOGGER.warning("No photo from %s: %s", entity, err or type(err).__name__)
        return None
    # Frigate answers with a text when something is wrong; that is no photo.
    return content if content.startswith(b"\xff\xd8") else None


def sources(hass) -> dict[str, dict]:
    """Every camera and zone of Frigate that can see a person, by the sensor that says so."""
    entities, devices, found = er.async_get(hass), dr.async_get(hass), {}
    for entity in entities.entities.values():
        entry, _, name = entity.unique_id.partition(":occupancy_sensor:") if isinstance(entity.unique_id, str) else ("", "", "")
        if entity.platform != "frigate" or entity.domain != "binary_sensor" or entity.disabled_by or not name.endswith("_person"):
            continue
        name = name.removesuffix("_person")
        cameras = ((hass.data.get("frigate", {}).get(entry) or {}).get("config") or {}).get("cameras") or {}
        zone = name not in cameras and not entities.async_get_entity_id("camera", "frigate", f"{entry}:camera:{name}")
        owners = [key for key, value in cameras.items() if name in (value.get("zones") or {})] if zone else [name]

        def called(entity_id):
            own = entities.async_get(entity_id) if entity_id else None
            device = devices.async_get(own.device_id) if own and own.device_id else None
            return (device.name_by_user or device.name) if device else None
        found[entity.entity_id] = {
            "entity": entity.entity_id, "name": called(entity.entity_id) or name.replace("_", " ").capitalize(), "zone": zone,
            "cameras": [{
                "entity": seen_by, "name": called(seen_by) or key.replace("_", " ").capitalize(),
                "person": entities.async_get_entity_id("binary_sensor", "frigate", f"{entry}:occupancy_sensor:{key}_person"),
                "best": entities.async_get_entity_id("image", "frigate", f"{entry}:image_best_snapshot:{key}_person"),
                "detect": entities.async_get_entity_id("switch", "frigate", f"{entry}:switch:{key}_detect"),
            } for key in owners if (seen_by := entities.async_get_entity_id("camera", "frigate", f"{entry}:camera:{key}"))],
        }
    return found


def phones(hass) -> list[dict]:
    """The phones with the app of Home Assistant, by the name of their message service."""
    names = {slugify(f"mobile_app_{entry.data.get('device_name') or entry.title}"): entry.title for entry in hass.config_entries.async_entries("mobile_app")}
    services = [service for service in hass.services.async_services_for_domain("notify") if service.startswith("mobile_app_")]
    return sorted(({"id": service, "name": names.get(service) or service.removeprefix("mobile_app_").replace("_", " ").capitalize()} for service in services), key=lambda phone: phone["name"].casefold())


def alarm_entity(hass) -> str | None:
    """The alarm of Alarmo that the page uses too: the one above the areas if there are several."""
    data = hass.data.get("alarmo")
    if isinstance(data, dict):
        for entity in (data.get("master"), *(data.get("areas") or {}).values()):
            if getattr(entity, "entity_id", None):
                return entity.entity_id
    found = [entity for entity in er.async_get(hass).entities.values() if entity.platform == "alarmo" and entity.domain == "alarm_control_panel" and not entity.disabled_by]
    found.sort(key=lambda entity: entity.unique_id != "alarmo_master")
    return found[0].entity_id if found else None


class Watch:
    """Looks along while the alarm is on, and keeps who was seen."""

    def __init__(self, hass, entry, house) -> None:
        self.hass, self._entry, self._house = hass, entry, house
        self._store = Store(hass, 1, f"{DOMAIN}_sightings")
        self.folder = Path(hass.config.path(DOMAIN, "sightings"))
        self.sightings: list[dict] = []
        # For each camera the visit that goes on or has just ended.
        self._last: dict[str, dict] = {}
        self._tasks: dict[str, asyncio.Task] = {}
        self._timer = None
        self._quiet = asyncio.Event()

    @property
    def settings(self) -> dict:
        return self._house.data.get("alarm", {}).get("watch", {})

    async def async_start(self) -> None:
        self.sightings = (await self._store.async_load() or {}).get("sightings", [])
        await self._async_tidy()

        @callback
        def wanted(data) -> bool:
            return data["entity_id"].startswith(("alarm_control_panel.", "binary_sensor."))
        self._entry.async_on_unload(self.hass.bus.async_listen(EVENT_STATE_CHANGED, self._changed, event_filter=wanted))

    async def async_stop(self) -> None:
        self._cancel_timer()
        for task in self._tasks.values():
            task.cancel()
        await self._store.async_save({"sightings": self.sightings})

    # What happens in the house

    @callback
    def _changed(self, event) -> None:
        entity, old, new = event.data["entity_id"], event.data["old_state"], event.data["new_state"]
        if entity.startswith("alarm_control_panel."):
            if new and new.state == "disarmed" and entity == alarm_entity(self.hass):
                self._cancel_timer()
                self._quiet.set()
                # The next time that the alarm is on everything starts afresh.
                self._quiet = asyncio.Event()
                self._last.clear()
            return
        settings = self.settings
        if not settings.get("on") or not old or not new or (old.state, new.state) != ("off", "on"):
            # Somebody who was there already when the alarm went on, or when Frigate came back, did not just arrive.
            return
        action = next((source["action"] for source in settings.get("sources", []) if source["entity"] == entity), None)
        if action and (mode := self._mode()) and mode in settings.get("modes", [mode]):
            self._seen(entity, action, mode)

    def _state(self):
        entity = alarm_entity(self.hass)
        return self.hass.states.get(entity) if entity else None

    def _mode(self) -> str | None:
        """How the alarm is on, such as "away"; nothing while it is off or the family is still leaving."""
        if not (state := self._state()):
            return None
        value = state.attributes.get("arm_mode") or "" if state.state in ON_GUARD else state.state
        # Without a mode it is for example a smoke alarm while the alarm was off.
        return value.removeprefix("armed_").removesuffix("_bypass") if value.startswith("armed_") else None

    def _is_on(self, entity: str | None) -> bool:
        return bool(entity and (state := self.hass.states.get(entity)) and state.state == "on")

    @callback
    def _seen(self, entity: str, action: str, mode: str) -> None:
        source = sources(self.hass).get(entity)
        if source is None:
            return
        # A zone can be in the picture of several cameras: take the one that sees somebody now.
        cameras = sorted(source["cameras"], key=lambda item: not self._is_on(item["person"]))
        place = cameras[0] if cameras else {"entity": "", "best": None}
        key, now = place["entity"] or entity, time.time()
        visit = self._last.get(key)
        running = visit is not None and key in self._tasks
        if visit is None or not running and (visit["verdict"] or now - visit["until"] >= SAME_VISIT):
            visit = {"id": secrets.token_hex(8), "at": now, "until": now, "source": entity, "name": source["name"], "camera": place["entity"], "action": action, "mode": mode, "alarm": False, "photos": [], "verdict": None}
            self._last[key] = visit
            self.sightings.append(visit)
            tell = True
            self._entry.async_create_background_task(self.hass, self._async_tidy(), f"{DOMAIN} tidy")
        elif tell := action == "alarm" and visit["action"] != "alarm":
            # From the street onto the property: what was worth a message is now worth the alarm.
            visit.update(action=action, source=entity, name=source["name"])
        visit["until"] = now
        if action == "alarm":
            self._set_off(visit)
        if not running:
            task = self._entry.async_create_background_task(self.hass, self._async_follow(visit, place, entity, tell), f"{DOMAIN} sighting", eager_start=False)
            self._tasks[key] = task
            task.add_done_callback(lambda done: self._tasks.pop(key) if self._tasks.get(key) is done else None)
        elif tell:
            self._entry.async_create_background_task(self.hass, self._async_tell(visit), f"{DOMAIN} message")
        self._save()

    # The alarm

    @callback
    def _set_off(self, visit: dict) -> None:
        state = self._state()
        if self._timer or not state or not state.state.startswith("armed_"):
            # It goes off already, or Alarmo is counting down because a door was opened.
            return
        delay = self.settings.get("delay", 0)

        async def go(_now=None) -> None:
            self._timer = None
            state = self._state()
            if not state or not state.state.startswith("armed_"):
                return
            visit["alarm"] = True
            try:
                await self.hass.services.async_call("alarm_control_panel", "alarm_trigger", {"entity_id": state.entity_id}, blocking=True)
            except HomeAssistantError:
                visit["alarm"] = False
                _LOGGER.exception("Alarmo could not be set off")
            self._save()
            if delay and visit["alarm"]:
                await self._async_tell(visit)
        if delay:
            self._timer = async_call_later(self.hass, delay, go)
        else:
            self._entry.async_create_background_task(self.hass, go(), f"{DOMAIN} alarm")

    @callback
    def _cancel_timer(self) -> None:
        if self._timer:
            self._timer()
            self._timer = None

    # Photos and messages

    async def _async_follow(self, visit: dict, place: dict, entity: str, tell: bool) -> None:
        """Photos as long as somebody is there and the alarm is on."""
        began, quiet = time.time(), self._quiet
        await self._async_photo(visit, place)
        if tell:
            await self._async_tell(visit)
        for pause in PAUSES:
            await self._async_pause(quiet, pause)
            if quiet.is_set() or not (self._is_on(entity) or self._is_on(place.get("person"))) or len(visit["photos"]) >= MAX_PHOTOS:
                break
            await self._async_photo(visit, place)
        while not quiet.is_set() and (self._is_on(entity) or self._is_on(place.get("person"))):
            # Still there: nothing new to see, but it is the same visit.
            await self._async_pause(quiet, 5)
        visit["until"] = time.time()
        await self._async_pause(quiet, BEST_AFTER)
        await self._async_best(visit, place, began)
        self._save()

    @staticmethod
    async def _async_pause(quiet: asyncio.Event, seconds: float) -> None:
        """Wait, but not any longer once the alarm is off."""
        try:
            await asyncio.wait_for(quiet.wait(), seconds)
        except TimeoutError:
            pass

    async def _async_photo(self, visit: dict, place: dict) -> None:
        if place["entity"] and (content := await take(self.hass, place["entity"])):
            await self._async_keep(visit, f"{len(visit['photos'])}-{secrets.token_hex(3)}.jpg", content)

    async def _async_best(self, visit: dict, place: dict, began: float) -> None:
        """The picture that Frigate chose itself: the clearest one of the person, so it goes first."""
        state = self.hass.states.get(place["best"]) if place["best"] else None
        if not state or state.last_changed.timestamp() < began or state.state in ("unavailable", "unknown"):
            return
        if content := await take(self.hass, state.entity_id):
            await self._async_keep(visit, f"best-{secrets.token_hex(3)}.jpg", content, first=True)

    async def _async_keep(self, visit: dict, name: str, content: bytes, first: bool = False) -> None:
        def write() -> None:
            folder = self.folder / visit["id"]
            folder.mkdir(parents=True, exist_ok=True)
            (folder / name).write_bytes(content)
        try:
            await self.hass.async_add_executor_job(write)
        except OSError:
            _LOGGER.exception("A photo of the camera could not be saved")
            return
        if visit not in self.sightings:
            # Deleted while the photo was on its way.
            await self.hass.async_add_executor_job(shutil.rmtree, self.folder / visit["id"], True)
            return
        visit["photos"].insert(0 if first else len(visit["photos"]), name)
        self._save()

    async def _async_tell(self, visit: dict) -> None:
        nl = self.hass.config.language.startswith("nl")
        title = f"Iemand gezien: {visit['name']}" if nl else f"Somebody seen: {visit['name']}"
        if visit["alarm"]:
            text = "Het alarm gaat af." if nl else "The alarm goes off."
        elif visit["action"] == "alarm" and self._timer:
            delay = self.settings.get("delay", 0)
            text = f"Het alarm gaat over {delay} seconden af. Ben je het zelf? Schakel het dan uit." if nl else f"The alarm goes off in {delay} seconds. Is it you? Then switch it off."
        else:
            text = "Het alarm staat aan. Tik voor de foto's." if nl else "The alarm is on. Tap for the photos."
        newest = next((name for name in reversed(visit["photos"]) if not name.startswith("best")), None)
        picture = async_sign_path(self.hass, PHOTO_URL.format(sighting=visit["id"], photo=newest), timedelta(days=7), use_content_user=True) if newest else None
        await self.async_message(title, text, picture, visit["action"] == "alarm", visit["id"], self.settings.get("phones", []))

    async def async_message(self, title: str, text: str, picture: str | None, loud: bool, tag: str, to: list[str]) -> int:
        """To the phones. An alarm also sounds on a phone that is silent, where the phone allows that."""
        link = "/family-home/alarm"
        data = {
            "url": link, "clickAction": link, "tag": tag, "group": DOMAIN, "ttl": 0, "priority": "high", "importance": "high",
            "channel": "alarm_stream" if loud else "Family Home camera",
            "push": {"interruption-level": "critical" if loud else "time-sensitive", "sound": {"name": "default", "critical": 1, "volume": 1.0} if loud else "default"},
            **({"image": picture} if picture else {}),
        }
        sent = 0
        for phone in to:
            if not self.hass.services.has_service("notify", phone):
                _LOGGER.warning("No message to %s: this phone is not there any more", phone)
                continue
            try:
                await self.hass.services.async_call("notify", phone, {"title": title, "message": text, "data": data}, blocking=True)
                sent += 1
            except HomeAssistantError as err:
                _LOGGER.warning("No message to %s: %s", phone, err)
        return sent

    async def async_test(self, to: list[str], source: str | None) -> int:
        """A message as it comes when somebody is seen, without an alarm."""
        nl = self.hass.config.language.startswith("nl")
        cameras = (sources(self.hass).get(source) or {}).get("cameras") if source else None
        picture = async_sign_path(self.hass, f"/api/camera_proxy/{cameras[0]['entity']}", timedelta(days=1), use_content_user=True) if cameras else None
        return await self.async_message("Proefbericht van Family Home" if nl else "Test message of Family Home", "Zo zie je het als een camera iemand ziet." if nl else "This is how it looks when a camera sees somebody.", picture, False, "family_home_test", to)

    # What was seen

    def shown(self, refresh_token: str | None) -> list[dict]:
        """Newest first, with addresses for the photos that work for who is looking."""
        def address(visit, photo):
            return async_sign_path(self.hass, PHOTO_URL.format(sighting=visit["id"], photo=photo), timedelta(days=2), refresh_token_id=refresh_token)
        return [{**visit, "photos": [address(visit, photo) for photo in visit["photos"]]} for visit in reversed(self.sightings)]

    @callback
    def judge(self, ids: list[str], verdict: str | None) -> None:
        for visit in self.sightings:
            if visit["id"] in ids:
                visit["verdict"] = verdict
        self._save()

    async def async_delete(self, ids: list[str]) -> None:
        gone = [visit["id"] for visit in self.sightings if visit["id"] in ids]
        self.sightings = [visit for visit in self.sightings if visit["id"] not in gone]
        self._last = {key: visit for key, visit in self._last.items() if visit["id"] not in gone}

        def remove() -> None:
            for name in gone:
                shutil.rmtree(self.folder / name, ignore_errors=True)
        await self.hass.async_add_executor_job(remove)
        self._save()

    async def _async_tidy(self) -> None:
        """Photos do not pile up. What was called suspicious stays until somebody deletes it."""
        normal = [visit for visit in self.sightings if visit["verdict"] != "suspicious"]
        oldest = time.time() - KEEP_DAYS * 86400
        old = {visit["id"] for visit in normal if visit["at"] < oldest} | {visit["id"] for visit in normal[:-KEEP_MOST]}
        if old:
            await self.async_delete(list(old))

    def photo_file(self, sighting: str, photo: str) -> Path | None:
        """Only a photo that is in the list, so no other file can be asked for."""
        known = any(visit["id"] == sighting and photo in visit["photos"] for visit in self.sightings)
        return self.folder / sighting / photo if known else None

    @callback
    def _save(self) -> None:
        self._store.async_delay_save(lambda: {"sightings": self.sightings}, 1)
        async_dispatcher_send(self.hass, SEEN)


class PhotoView(HomeAssistantView):
    """A photo of a sighting, only for who is signed in to Home Assistant."""

    url = PHOTO_URL
    name = f"api:{DOMAIN}:sighting"

    def __init__(self, hass) -> None:
        self._hass = hass

    async def get(self, request, sighting: str, photo: str):
        watch = self._hass.data.get(DOMAIN, {}).get("watch")
        file = watch.photo_file(sighting, photo) if watch else None
        try:
            content = await self._hass.async_add_executor_job(file.read_bytes) if file else None
        except OSError:
            content = None
        if content is None:
            return web.Response(status=404)
        return web.Response(body=content, content_type="image/jpeg", headers={"Cache-Control": "private, max-age=86400"})
