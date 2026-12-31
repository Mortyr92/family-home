"""Listen to Zigbee2MQTT, to know how the Zigbee network is doing.

Home Assistant itself knows the devices, but not how good their connection is, who passes messages on for whom, or
since when nothing was heard. Zigbee2MQTT tells that over MQTT; nothing is changed, except when a map is asked for.
"""
from __future__ import annotations

from dataclasses import dataclass, field
import json
from typing import Any

from homeassistant.core import callback
from homeassistant.setup import async_when_setup
from homeassistant.util import dt as dt_util

# Asking every device for its neighbours takes a while in a large network.
MAP_TAKES = 15 * 60


def now() -> float:
    return dt_util.utcnow().timestamp()


def moment(value: Any) -> float | None:
    """A time as Zigbee2MQTT can be set to write it: milliseconds or text."""
    if isinstance(value, bool):
        return None
    if isinstance(value, (int, float)):
        return value / 1000 if value > 1e11 else float(value) if value > 1e9 else None
    parsed = dt_util.parse_datetime(value) if isinstance(value, str) else None
    return parsed.timestamp() if parsed else None


def _parse(payload: Any) -> Any:
    try:
        return json.loads(payload)
    except (TypeError, ValueError):
        return payload


@dataclass
class Network:
    """One Zigbee2MQTT."""

    base: str
    info: dict = field(default_factory=dict)
    online: bool | None = None
    devices: list[dict] = field(default_factory=list)
    available: dict[str, bool] = field(default_factory=dict)
    heard: dict[str, float] = field(default_factory=dict)
    signal: dict[str, int] = field(default_factory=dict)
    battery: dict[str, float] = field(default_factory=dict)
    left: dict[str, int] = field(default_factory=dict)
    map: dict | None = None
    asked: float | None = None

    @property
    def scanning(self) -> bool:
        return self.asked is not None and now() - self.asked < MAP_TAKES

    def receive(self, path: str, payload: Any, old: bool) -> bool:
        """Read a message below the base topic. True when there is a new map to keep."""
        if path.startswith("bridge/"):
            return self._bridge(path[7:], payload)
        if path.endswith(("/set", "/get")) or "/set/" in path or "/get/" in path:
            return False
        if path.endswith("/availability"):
            value = _parse(payload)
            self.available[path[:-13]] = (value.get("state") if isinstance(value, dict) else value) == "online"
            return False
        # Most messages are small states; anything else is not ours.
        if not isinstance(payload, str) or not payload.startswith("{"):
            return False
        value = _parse(payload)
        if not isinstance(value, dict):
            return False
        if isinstance(value.get("linkquality"), (int, float)):
            self.signal[path] = round(value["linkquality"])
        if isinstance(value.get("battery"), (int, float)):
            self.battery[path] = value["battery"]
        # A message that the broker kept says nothing about now, unless the time is in it.
        if seen := moment(value.get("last_seen")) or (None if old else now()):
            self.heard[path] = max(seen, self.heard.get(path, 0))
        return False

    def _bridge(self, kind: str, payload: Any) -> bool:
        if kind not in ("info", "state", "devices", "health", "response/networkmap"):
            return False
        value = _parse(payload)
        if kind == "state":
            self.online = (value.get("state") if isinstance(value, dict) else value) == "online"
        elif kind == "info" and isinstance(value, dict):
            self.info = {
                "version": value.get("version"), "coordinator": (value.get("coordinator") or {}).get("type"),
                "ieee": (value.get("coordinator") or {}).get("ieee_address"),
                "channel": (value.get("network") or {}).get("channel"), "restart": value.get("restart_required") is True,
                "join": value.get("permit_join") is True,
            }
        elif kind == "devices" and isinstance(value, list):
            self.devices = [_device(item) for item in value if isinstance(item, dict) and item.get("ieee_address")]
            names = {item["name"] for item in self.devices}
            for known in (self.available, self.heard, self.signal, self.battery):
                for name in [name for name in known if name not in names]:
                    del known[name]
        elif kind == "health" and isinstance(value, dict):
            self.left = {
                ieee: item.get("leave_count", 0) for ieee, item in (value.get("devices") or {}).items() if isinstance(item, dict)
            }
        elif kind == "response/networkmap" and isinstance(value, dict):
            self.asked = None
            found = (value.get("data") or {}).get("value")
            if value.get("status") == "ok" and isinstance(found, dict) and isinstance(found.get("nodes"), list):
                self.map = _map(found)
                return True
        return False


def _device(item: dict) -> dict:
    model = item.get("definition") or {}
    interview = item.get("interview_state") or ("SUCCESSFUL" if item.get("interview_completed", True) else "IN_PROGRESS" if item.get("interviewing") else "FAILED")
    return {
        "ieee": item["ieee_address"], "name": item.get("friendly_name") or item["ieee_address"], "type": item.get("type") or "Unknown",
        "vendor": model.get("vendor") or item.get("manufacturer") or "", "model": model.get("description") or model.get("model") or item.get("model_id") or "",
        "battery_powered": "battery" in str(item.get("power_source") or "").lower(), "supported": item.get("supported", True) is not False,
        "interview": interview, "disabled": item.get("disabled") is True,
    }


def _map(found: dict) -> dict:
    """Keep only what the picture needs."""
    links = []
    for link in found.get("links") or []:
        ends = [(link.get(end) or {}).get("ieeeAddr") for end in ("source", "target")]
        if all(ends):
            links.append({"from": ends[0], "to": ends[1], "lqi": link.get("linkquality") or link.get("lqi") or 0, "relation": link.get("relationship")})
    return {
        "at": now(),
        "nodes": [
            {"ieee": node.get("ieeeAddr"), "name": node.get("friendlyName") or node.get("ieeeAddr"), "type": node.get("type"), "failed": bool(node.get("failed"))}
            for node in found["nodes"] if node.get("ieeeAddr")
        ],
        "links": links,
    }


class Zigbee:
    """Finds every Zigbee2MQTT on the MQTT broker of Home Assistant."""

    def __init__(self, hass, keep) -> None:
        self.hass, self._keep = hass, keep
        self.networks: dict[str, Network] = {}
        self.since = now()
        self._stop: list = []
        self._stopped = False

    @callback
    def async_start(self) -> None:
        # Without MQTT this never happens, and there is nothing to listen to.
        async_when_setup(self.hass, "mqtt", self._listen)

    @callback
    def async_stop(self) -> None:
        self._stopped = True
        for stop in self._stop:
            stop()
        self._stop = []

    async def _listen(self, hass, _component) -> None:
        from homeassistant.components import mqtt

        if self._stopped or not await mqtt.async_wait_for_mqtt_client(hass) or self._stopped:
            return
        # The base topic can have been given a folder of its own.
        for topic in ("+/bridge/info", "+/+/bridge/info"):
            self._stop.append(await mqtt.async_subscribe(hass, topic, self._found))

    async def _found(self, message) -> None:
        from homeassistant.components import mqtt

        base = message.topic.split("/bridge/")[0]
        if base in self.networks or self._stopped or not isinstance(value := _parse(message.payload), dict) or "coordinator" not in value:
            return
        network = self.networks[base] = Network(base, map=self._keep(base))
        network.receive("bridge/info", message.payload, True)

        @callback
        def receive(message) -> None:
            if network.receive(message.topic[len(base) + 1:], message.payload, message.retain):
                self._keep(base, network.map)

        self._stop.append(await mqtt.async_subscribe(self.hass, f"{base}/#", receive))

    async def async_scan(self, base: str) -> bool:
        """Ask for a new map. The answer comes by itself, after a few seconds or minutes."""
        from homeassistant.components import mqtt

        network = self.networks.get(base)
        if network is None or network.online is False:
            return False
        if not network.scanning:
            network.asked = now()
            await mqtt.async_publish(self.hass, f"{base}/bridge/request/networkmap", json.dumps({"type": "raw", "routes": False}))
        return True
