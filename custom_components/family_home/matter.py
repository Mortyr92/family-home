"""How the Matter devices are connected, read from the Matter integration of Home Assistant.

Everything is read as raw attributes and nothing is asked of the devices themselves, so sleeping ones stay asleep.
"""
from __future__ import annotations

from base64 import b64decode
from typing import Any

THREAD, WIFI, ETHERNET = 4, 1, 2
_KINDS = {THREAD: "thread", WIFI: "wifi", ETHERNET: "ethernet"}
_ROLES = {2: "sleepy", 3: "end", 4: "end", 5: "router", 6: "leader"}


def _field(item: Any, tag: int) -> Any:
    return item.get(str(tag), item.get(tag)) if isinstance(item, dict) else None


def _address(value: Any) -> int | None:
    """The address of a radio, as the neighbours call it."""
    try:
        raw = b64decode(value) if isinstance(value, str) else bytes(value or b"")
    except (TypeError, ValueError):
        return None
    return int.from_bytes(raw, "big") if raw else None


def _number(value: Any) -> int | None:
    return value if isinstance(value, int) and not isinstance(value, bool) else None


def read_node(attributes: dict[str, Any]) -> dict:
    """One device: how it is connected, how well, and which neighbours it hears."""
    interface = next((item for item in attributes.get("0/51/0") or [] if _field(item, 1) and _field(item, 7) in _KINDS), None)
    kind = _KINDS.get(_field(interface, 7))
    result = {"network": kind, "role": None, "rssi": None, "name": None, "address": _address(_field(interface, 4)), "neighbours": []}
    if kind == "wifi":
        result["rssi"] = _number(attributes.get("0/54/4"))
    elif kind == "thread":
        result["role"] = _ROLES.get(attributes.get("0/53/1"))
        result["name"] = attributes.get("0/53/2") if isinstance(attributes.get("0/53/2"), str) else None
        for item in attributes.get("0/53/7") or []:
            if (address := _number(_field(item, 0))) is not None:
                rssi = _number(_field(item, 6))
                result["neighbours"].append({"address": address, "lqi": _number(_field(item, 5)) or 0, "rssi": rssi if rssi is not None else _number(_field(item, 7))})
        heard = [item["rssi"] for item in result["neighbours"] if item["rssi"] is not None]
        result["rssi"] = max(heard) if heard else None
    return result


def thread_map(nodes: list[dict]) -> dict | None:
    """Who hears whom. What is not a Matter device itself is a border router or a device of another system."""
    known = {node["address"]: node["id"] for node in nodes if node["network"] == "thread" and node["address"] is not None}
    links: dict[tuple, dict] = {}
    others: dict[int, dict] = {}
    for node in nodes:
        for item in node["neighbours"]:
            other = known.get(item["address"])
            if other is None:
                other = f"thread-{item['address']:x}"
                others[item["address"]] = {"ieee": other, "name": None, "type": "Router", "failed": False}
            if other == node["id"]:
                continue
            key = tuple(sorted((node["id"], other)))
            # The same scale as Zigbee, for the same picture: Thread itself only says 0 to 3.
            lqi = min(3, item["lqi"]) * 85
            if key not in links or lqi < links[key]["lqi"]:
                links[key] = {"from": node["id"], "to": other, "lqi": lqi, "relation": None}
    if not links:
        return None
    shown = [
        {"ieee": node["id"], "name": node["title"], "type": "Router" if node["role"] in ("router", "leader") else "EndDevice", "failed": not node["available"]}
        for node in nodes if node["network"] == "thread"
    ]
    return {"nodes": [*others.values(), *shown], "links": list(links.values())}


def matter_nodes(hass) -> list[dict] | None:
    """All Matter devices, or nothing when Matter is not used or not running."""
    if "matter" not in hass.config.components:
        return None
    try:
        from homeassistant.components.matter.helpers import get_device_id, get_matter
        from homeassistant.helpers import device_registry as dr

        client = get_matter(hass).matter_client
        registry = dr.async_get(hass)
        result = []
        for node in client.get_nodes():
            device = registry.async_get_device(identifiers={("matter", f"deviceid_{get_device_id(client.server_info, node.endpoints[0])}")})
            info = node.device_info
            result.append({
                "id": str(node.node_id), "device_id": device.id if device else None, "available": bool(node.available),
                "title": (device.name_by_user or device.name if device else None) or node.name or getattr(info, "productName", None) or f"Matter {node.node_id}",
                "bridge": bool(node.is_bridge_device), **read_node(node.node_data.attributes),
            })
        return result
    except (StopIteration, KeyError, AttributeError, ImportError, TypeError, ValueError):
        # A newer Home Assistant that works differently: the rest of the page still has to work.
        return None
