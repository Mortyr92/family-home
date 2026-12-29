"""Family House: the house side of Home Assistant, next to Family Organizer."""
from __future__ import annotations

import json
from pathlib import Path

from homeassistant.components import frontend, panel_custom
from homeassistant.components.http import StaticPathConfig

from .const import DOMAIN, PANEL_ICON, PANEL_NAME, PANEL_TITLE

STATIC_URL = f"/{DOMAIN}/panel"


async def async_setup_entry(hass, entry):
    """Show the page in the sidebar of Home Assistant."""
    folder = Path(__file__).parent
    manifest = await hass.async_add_executor_job((folder / "manifest.json").read_text)
    if not hass.data.get(DOMAIN):
        # Home Assistant cannot take a path back, so it is registered once and stays until a restart.
        await hass.http.async_register_static_paths(
            [StaticPathConfig(STATIC_URL, str(folder / "panel"), True)]
        )
        hass.data[DOMAIN] = True
    await panel_custom.async_register_panel(
        hass,
        webcomponent_name="family-house-panel",
        frontend_url_path=PANEL_NAME,
        # The version makes browsers fetch the page again after an update.
        module_url=f"{STATIC_URL}/family-house-panel.js?v={json.loads(manifest)['version']}",
        sidebar_title=PANEL_TITLE,
        sidebar_icon=PANEL_ICON,
        require_admin=False,
    )
    return True


async def async_unload_entry(hass, entry):
    """Take the page out of the sidebar."""
    frontend.async_remove_panel(hass, PANEL_NAME)
    return True
