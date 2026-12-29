"""Family Home: the house side of Home Assistant, next to Family Organizer."""
from __future__ import annotations

import json
from pathlib import Path

from homeassistant.components import frontend, panel_custom
from homeassistant.components.http import StaticPathConfig
from homeassistant.helpers.storage import Store

from .const import DOMAIN, OLD_DOMAIN, PANEL_ICON, PANEL_NAME, PANEL_TITLE, STORE_VERSION
from .websocket_api import async_register as async_register_websocket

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
    if "registered" not in data:
        # Home Assistant cannot take these back, so they are registered once and stay until a restart.
        await hass.http.async_register_static_paths(
            [StaticPathConfig(STATIC_URL, str(folder / "panel"), True)]
        )
        async_register_websocket(hass)
        data["registered"] = True
    await panel_custom.async_register_panel(
        hass,
        webcomponent_name="family-home-panel",
        frontend_url_path=PANEL_NAME,
        # The version makes browsers fetch the page again after an update.
        module_url=f"{STATIC_URL}/family-home-panel.js?v={json.loads(manifest)['version']}",
        sidebar_title=PANEL_TITLE,
        sidebar_icon=PANEL_ICON,
        require_admin=False,
    )
    return True


async def async_unload_entry(hass, entry):
    """Take the page out of the sidebar."""
    frontend.async_remove_panel(hass, PANEL_NAME)
    hass.data[DOMAIN].pop("store", None)
    return True
