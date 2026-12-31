"""What needs attention in the house: one list of everything that is broken, empty, silent or lost.

Nothing is stored except what the family wants to ignore; the list is made at the moment that somebody looks.
Texts are left to the page, so it can speak the language of who is looking.
"""
from __future__ import annotations

from typing import Any

from homeassistant.config_entries import SOURCE_REAUTH, ConfigEntryState
from homeassistant.const import STATE_UNAVAILABLE, STATE_UNKNOWN
from homeassistant.core import CoreState, valid_entity_id
from homeassistant.helpers import area_registry as ar, device_registry as dr, entity_registry as er, issue_registry as ir
from homeassistant.loader import async_get_loaded_integration

from .matter import matter_nodes, thread_map
from .zigbee import now

LEVELS = ("high", "medium", "low")
# Something that restarts, or a short hiccup of the wifi, is not worth a line.
GONE_AFTER = 15 * 60
# A sensor on a battery reports several times a day; a button at least once a day.
SILENT_AFTER = 3 * 24 * 3600
BATTERY_LOW, BATTERY_EMPTY = 20, 10
ZIGBEE_WEAK, ZIGBEE_FAIR = 30, 70
WIFI_WEAK, THREAD_WEAK = -80, -90

# These are away or switched off as a normal part of the day.
OFTEN_AWAY = {
    "androidtv", "androidtv_remote", "apple_tv", "bluetooth", "braviatv", "brother", "cast", "dlna_dmr", "dlna_dms", "ipp", "jellyfin",
    "kodi", "mobile_app", "philips_js", "ping", "playstation_network", "plex", "ps4", "roku", "samsungtv", "steam_online",
    "wake_on_lan", "webostv", "xbox",
}
SAFETY = {"smoke", "gas", "carbon_monoxide", "moisture", "safety"}
BAD_STATES = {
    ConfigEntryState.SETUP_ERROR: "high", ConfigEntryState.MIGRATION_ERROR: "high",
    ConfigEntryState.SETUP_RETRY: "medium", ConfigEntryState.FAILED_UNLOAD: "medium",
}


def _issue(kind: str, key: str, level: str, group: str, title: str, **values: Any) -> dict:
    return {"id": f"{kind}:{key}", "kind": kind, "level": level, "group": group, "title": title, **values}


def _raise(level: str) -> str:
    """One step heavier, for what keeps the house safe."""
    return LEVELS[max(0, LEVELS.index(level) - 1)]


def _number(value: Any) -> float | None:
    try:
        return float(value)
    except (TypeError, ValueError):
        return None


class Health:
    """Looks around in Home Assistant, Zigbee2MQTT and Matter."""

    def __init__(self, hass, zigbee) -> None:
        self.hass, self.zigbee = hass, zigbee

    async def async_report(self, ignored: list[str]) -> dict:
        devices = self._devices()
        nodes = matter_nodes(self.hass)
        entries, failing = self._entries()
        issues = [*entries, *self._repairs()]
        zigbee = [self._network(network, devices, issues) for network in self.zigbee.networks.values()]
        matter = self._matter(nodes, devices, issues) if nodes else None
        self._broken(devices, failing, issues)
        if self.hass.state is CoreState.running:
            # While starting, half of the house is not there yet.
            issues += await self._automations()
        # A battery that was changed is a new battery: the next time that it runs empty counts again.
        full = {f"battery:{device['id']}" for device in devices.values() if (device["battery"] or 0) > BATTERY_LOW}
        issues.sort(key=lambda item: (LEVELS.index(item["level"]), item["title"].casefold()))
        for item in issues:
            item["ignored"] = item["id"] in ignored
        shown = [
            {key: value for key, value in device.items() if not key.startswith("_")}
            for device in sorted(devices.values(), key=lambda item: item["name"].casefold())
        ]
        return {"issues": issues, "devices": shown, "zigbee": zigbee, "matter": matter, "starting": self.hass.state is not CoreState.running, "recovered": sorted(full.intersection(ignored))}

    # Devices

    def _devices(self) -> dict[str, dict]:
        """Every device with what matters here. Services and what is switched off by hand are left out."""
        areas, entities = ar.async_get(self.hass), er.async_get(self.hass)
        result: dict[str, dict] = {}
        for device in dr.async_get(self.hass).devices.values():
            if device.disabled_by or device.entry_type is dr.DeviceEntryType.SERVICE:
                continue
            entries = [entry for key in device.config_entries if (entry := self.hass.config_entries.async_get_entry(key))]
            domains = {entry.domain for entry in entries}
            states, battery, classes, kinds, seen, away_since, restored = [], None, set(), set(), None, None, True
            for entity in er.async_entries_for_device(entities, device.id):
                kinds.add(entity.domain)
                if (state := self.hass.states.get(entity.entity_id)) is None:
                    continue
                states.append(state)
                device_class = state.attributes.get("device_class")
                if device_class:
                    classes.add(device_class if entity.domain == "binary_sensor" else f"{entity.domain}.{device_class}")
                if state.state == STATE_UNAVAILABLE:
                    away_since = max(away_since or 0, state.last_changed.timestamp())
                    restored = restored and bool(state.attributes.get("restored"))
                    continue
                restored = False
                if state.state != STATE_UNKNOWN:
                    seen = max(seen or 0, state.last_reported.timestamp())
                if device_class != "battery":
                    continue
                if entity.domain == "sensor" and (level := _number(state.state)) is not None and state.attributes.get("unit_of_measurement") == "%":
                    battery = level if battery is None else min(battery, level)
                elif entity.domain == "binary_sensor" and state.state == "on" and battery is None:
                    battery = 0
            if not states:
                continue
            area = areas.async_get_area(device.area_id) if device.area_id else None
            result[device.id] = {
                "id": device.id, "name": device.name_by_user or device.name or device.model or "?", "area": area.name if area else None,
                "maker": device.manufacturer, "model": device.model, "integration": sorted(domains), "battery": battery, "seen": seen,
                "available": any(state.state != STATE_UNAVAILABLE for state in states), "signal": None, "network": None,
                "_since": away_since, "_restored": restored, "_safety": bool(classes & SAFETY), "_zigbee": self._ieee(device),
                "_entries": set(device.config_entries), "_covered": False,
                # A phone, a robot that goes home by itself and the battery of the solar panels are not to be changed.
                "_own_battery": not (
                    "mobile_app" in domains or kinds & {"vacuum", "lawn_mower", "media_player"} or "sensor.energy" in classes or "sensor.energy_storage" in classes
                ),
                "_away": bool(domains & OFTEN_AWAY) or "media_player" in kinds,
            }
        return result

    @staticmethod
    def _ieee(device) -> str | None:
        for item in device.identifiers:
            if len(item) == 2 and item[0] == "mqtt" and "_0x" in str(item[1]) and "bridge" not in str(item[1]):
                return "0x" + str(item[1]).rsplit("_0x", 1)[1]
        return None

    def _broken(self, devices: dict, failing: set[str], issues: list) -> None:
        for device in devices.values():
            level = "medium"
            values = {"device_id": device["id"], "area": device["area"], "safety": device["_safety"]}
            if not device["available"]:
                # One line for the integration or the bridge says it all.
                if device["_covered"] or device["_away"] or device["_entries"] & failing or now() - (device["_since"] or 0) < GONE_AFTER:
                    continue
                kind = "orphan" if device["_restored"] else "unavailable"
                level = "low" if device["_restored"] else level
                issues.append(_issue(kind, device["id"], _raise(level) if device["_safety"] else level, "device", device["name"], since=device["_since"], **values))
            elif device["battery"] is not None and device["_own_battery"] and device["battery"] <= BATTERY_LOW:
                level = "high" if device["battery"] <= BATTERY_EMPTY or device["_safety"] else level
                issues.append(_issue("battery", device["id"], level, "device", device["name"], battery=device["battery"], **values))

    # Networks

    def _network(self, network, devices: dict, issues: list) -> dict:
        info, base = network.info, network.base
        by_ieee = {device["_zigbee"]: device for device in devices.values() if device["_zigbee"]}
        listening = now() - self.zigbee.since
        offline = network.online is False
        if offline:
            issues.append(_issue("bridge", base, "high", "zigbee", "Zigbee2MQTT", base=base))
        else:
            if info.get("restart"):
                issues.append(_issue("bridge_restart", base, "low", "zigbee", "Zigbee2MQTT", base=base))
            if info.get("join"):
                issues.append(_issue("bridge_join", base, "low", "zigbee", "Zigbee2MQTT", base=base))
        shown = []
        for item in network.devices:
            if item["type"] == "Coordinator" or item["disabled"]:
                continue
            name, device = item["name"], by_ieee.get(item["ieee"])
            heard, signal, available = network.heard.get(name), network.signal.get(name), network.available.get(name)
            battery = network.battery.get(name)
            if device:
                device.update(network="zigbee", signal=signal, seen=heard or device["seen"])
                device["_covered"] = offline
            title = device["name"] if device else name
            values = {"device_id": device["id"] if device else None, "area": device["area"] if device else None, "base": base, "safety": bool(device and device["_safety"])}
            step = _raise if values["safety"] else (lambda level: level)
            quiet = item["battery_powered"] and (now() - heard > SILENT_AFTER if heard else listening > SILENT_AFTER)
            if offline:
                pass
            elif item["interview"] == "FAILED":
                issues.append(_issue("interview", item["ieee"], step("medium"), "zigbee", title, **values))
            elif available is False:
                issues.append(_issue("zigbee_offline", item["ieee"], step("medium"), "zigbee", title, since=heard, **values))
                if device:
                    device["_covered"] = True
            elif quiet:
                issues.append(_issue("silent", item["ieee"], step("medium"), "zigbee", title, since=heard, **values))
            elif signal is not None and signal < ZIGBEE_WEAK:
                issues.append(_issue("weak", item["ieee"], "low", "zigbee", title, signal=signal, **values))
            if network.left.get(item["ieee"], 0) > 1:
                issues.append(_issue("left", item["ieee"], step("medium"), "zigbee", title, times=network.left[item["ieee"]], **values))
            shown.append({
                "id": item["ieee"], "title": title, "device_id": values["device_id"], "area": values["area"], "router": item["type"] == "Router",
                "model": f"{item['vendor']} {item['model']}".strip(), "signal": signal, "seen": heard, "available": available is not False and not quiet,
                "battery": battery,
            })
        names = {item["id"]: item["title"] for item in shown}
        network_map = network.map and {**network.map, "nodes": [{**node, "name": names.get(node["ieee"], node["name"])} for node in network.map["nodes"]]}
        return {
            "base": base, "online": network.online, "version": info.get("version"), "coordinator": info.get("coordinator"),
            "channel": info.get("channel"), "devices": shown, "map": network_map, "scanning": network.scanning,
        }

    def _matter(self, nodes: list[dict], devices: dict, issues: list) -> dict:
        shown = []
        for node in nodes:
            device = devices.get(node["device_id"])
            limit = WIFI_WEAK if node["network"] == "wifi" else THREAD_WEAK
            weak = node["available"] and node["rssi"] is not None and node["rssi"] <= limit
            values = {"device_id": node["device_id"], "area": device["area"] if device else None, "safety": bool(device and device["_safety"])}
            if device:
                device.update(network="matter", signal=node["rssi"])
            if not node["available"]:
                level = "high" if values["safety"] else "medium"
                issues.append(_issue("matter_offline", node["id"], level, "matter", node["title"], since=device["_since"] if device else None, network=node["network"], **values))
                if device:
                    device["_covered"] = True
            elif weak:
                issues.append(_issue("matter_weak", node["id"], "low", "matter", node["title"], signal=node["rssi"], network=node["network"], **values))
            shown.append({key: node[key] for key in ("id", "title", "device_id", "available", "network", "role", "rssi", "bridge", "name")} | {"area": values["area"]})
        return {"devices": shown, "map": thread_map(nodes)}

    # Home Assistant itself

    def _entries(self) -> tuple[list[dict], set[str]]:
        issues, failing = [], set()
        for entry in self.hass.config_entries.async_entries(include_ignore=False, include_disabled=False):
            login = any(entry.async_get_active_flows(self.hass, {SOURCE_REAUTH}))
            level = BAD_STATES.get(entry.state)
            if level:
                failing.add(entry.entry_id)
            if not login and (level is None or entry.domain in OFTEN_AWAY):
                continue
            name = self._integration(entry.domain)
            title = name if not entry.title or entry.title == name else f"{name} · {entry.title}"
            issues.append(_issue("login" if login else "integration", entry.entry_id, "high" if login else level, "system", title, domain=entry.domain, reason=entry.reason))
        return issues, failing

    def _integration(self, domain: str) -> str:
        if domain == "homeassistant":
            return "Home Assistant"
        try:
            return async_get_loaded_integration(self.hass, domain).name
        except Exception:  # noqa: BLE001 - not even loaded; its short name will do
            return domain

    def _repairs(self) -> list[dict]:
        return [
            _issue(
                "repair", f"{item.domain}/{item.issue_id}", "medium" if item.severity == ir.IssueSeverity.WARNING else "high", "system", self._integration(item.issue_domain or item.domain),
                domain=item.domain, translation_key=item.translation_key or item.issue_id, placeholders=item.translation_placeholders,
            )
            for item in ir.async_get(self.hass).issues.values() if item.active and not item.dismissed_version
        ]

    async def _automations(self) -> list[dict]:
        entities, devices = er.async_get(self.hass), dr.async_get(self.hass)
        issues = []
        for domain in ("automation", "script"):
            component = self.hass.data.get(domain)
            if domain not in self.hass.config.components or not hasattr(component, "entities"):
                continue
            errors = await self._errors(domain)
            for item in list(component.entities):
                state = self.hass.states.get(item.entity_id)
                if state is None:
                    continue
                key, title = item.unique_id, state.name
                values = {"entity_id": item.entity_id, "edit": key if domain == "automation" else item.entity_id.split(".", 1)[1], "domain": domain}
                if state.state == STATE_UNAVAILABLE:
                    issues.append(_issue("invalid", item.entity_id, "high", domain, title, **values))
                    continue
                if domain == "automation" and state.state == "off":
                    # Off on purpose, probably; then a lost device in it does not matter either.
                    issues.append(_issue("off", item.entity_id, "low", domain, title, **values))
                    continue
                lost = sorted(
                    entity_id for entity_id in item.referenced_entities
                    # Scenes can be made on the spot by the automation itself.
                    if valid_entity_id(entity_id) and not entity_id.startswith("scene.") and self.hass.states.get(entity_id) is None
                    and ((entry := entities.async_get(entity_id)) is None or entry.disabled_by)
                )
                gone = [device_id for device_id in item.referenced_devices if isinstance(device_id, str) and devices.async_get(device_id) is None]
                if lost or gone:
                    issues.append(_issue("lost", item.entity_id, "high", domain, title, missing=lost, devices=len(gone), **values))
                elif key in errors:
                    issues.append(_issue("failed", item.entity_id, "medium", domain, title, reason=errors[key], **values))
        return issues

    async def _errors(self, domain: str) -> dict[str, str]:
        """What went wrong the last time that something ran."""
        if "trace" not in self.hass.config.components:
            return {}
        from homeassistant.components.trace.util import async_list_traces

        last: dict[str, dict] = {}
        for trace in await async_list_traces(self.hass, domain, None):
            known = last.get(trace["item_id"])
            if known is None or str(trace["timestamp"]["start"]) > str(known["timestamp"]["start"]):
                last[trace["item_id"]] = trace
        return {key: trace["error"] for key, trace in last.items() if trace.get("error")}
