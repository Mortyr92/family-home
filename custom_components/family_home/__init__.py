"""Family Home: the house side of Home Assistant, next to Family Organizer."""
from __future__ import annotations

import json
from pathlib import Path

from homeassistant.components import frontend, panel_custom
from homeassistant.components.http import StaticPathConfig
from homeassistant.helpers.storage import Store

from .const import DOMAIN, OLD_DOMAIN, PANEL_ICON, PANEL_NAME, PANEL_TITLE, STORE_VERSION
from .health import Health
from .watch import PhotoView, Watch
from .websocket_api import async_register as async_register_websocket
from .zigbee import Zigbee

STATIC_URL = f"/{DOMAIN}/panel"


class HouseStore:
    """The house and the menu, the same for every device."""

    def __init__(self, hass) -> None:
        self._hass = hass
        self._store = Store(hass, STORE_VERSION, DOMAIN)
        self.data: dict = {}

    async def async_load(self) -> None:
        data = await self._store.async_load()
        if data is None and (data := await Store(self._hass, STORE_VERSION, OLD_DOMAIN).async_load()):
            # Copied, not moved: the old integration may still be there.
            await self._store.async_save(data)
        self.data = data or {}

    def zigbee_map(self, base: str, value: dict | None = None) -> dict | None:
        """The last map of a Zigbee network. Making one takes minutes, so it is kept over a restart."""
        maps = self.data.setdefault("zigbee_maps", {}) if value else self.data.get("zigbee_maps", {})
        if value:
            maps[base] = value
            self._store.async_delay_save(lambda: self.data, 5)
        return maps.get(base)

    async def async_save(self) -> None:
        await self._store.async_save(self.data)


async def async_setup_entry(hass, entry):
    """Show the page in the sidebar of Home Assistant."""
    folder = Path(__file__).parent
    manifest = await hass.async_add_executor_job((folder / "manifest.json").read_text)
    store = HouseStore(hass)
    await store.async_load()
    data = hass.data.setdefault(DOMAIN, {})
    data["store"] = store
    version = json.loads(manifest)["version"]
    if "registered" not in data:
        # Home Assistant cannot take these back, so they are registered once and stay until a restart.
        await hass.http.async_register_static_paths(
            [StaticPathConfig(STATIC_URL, str(folder / "panel"), True)]
        )
        async_register_websocket(hass)
        hass.http.register_view(PhotoView(hass))
        data["registered"] = True
    await panel_custom.async_register_panel(
        hass,
        webcomponent_name="family-home-panel",
        frontend_url_path=PANEL_NAME,
        # The version makes browsers fetch the page again after an update.
        module_url=f"{STATIC_URL}/family-home-panel.js?v={version}",
        sidebar_title=PANEL_TITLE,
        sidebar_icon=PANEL_ICON,
        require_admin=False,
    )
    # Loaded on every page, so a screen that has to lock with the alarm does so wherever it is.
    data["lock"] = f"{STATIC_URL}/family-home-lock.js?v={version}"
    if frontend.DATA_EXTRA_MODULE_URL in hass.data:
        frontend.add_extra_js_url(hass, data["lock"])
    zigbee = Zigbee(hass, store.zigbee_map)
    zigbee.async_start()
    entry.async_on_unload(zigbee.async_stop)
    data["health"] = Health(hass, zigbee)
    data["watch"] = Watch(hass, entry, store)
    await data["watch"].async_start()
    # The gas of the boiler for heating and for hot water.
    await hass.config_entries.async_forward_entry_setups(entry, ["sensor"])
    return True


async def async_unload_entry(hass, entry):
    """Take the page out of the sidebar."""
    await hass.config_entries.async_unload_platforms(entry, ["sensor"])
    frontend.async_remove_panel(hass, PANEL_NAME)
    if (store := hass.data[DOMAIN].pop("store", None)) and store.data:
        # A new map may still be waiting to be written.
        await store.async_save()
    hass.data[DOMAIN].pop("health", None)
    if watch := hass.data[DOMAIN].pop("watch", None):
        await watch.async_stop()
    if (url := hass.data[DOMAIN].pop("lock", None)) and frontend.DATA_EXTRA_MODULE_URL in hass.data:
        frontend.remove_extra_js_url(hass, url)
    return True
