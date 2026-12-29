"""Setting up, showing the page and taking it away again."""
import json
from pathlib import Path

import pytest
from homeassistant.data_entry_flow import FlowResultType
from homeassistant.setup import async_setup_component

DOMAIN = "family_house"
FOLDER = Path(__file__).parents[1] / "custom_components" / DOMAIN


@pytest.fixture(autouse=True)
async def home(hass, enable_custom_integrations):
    hass.config.components.update({"frontend", "panel_custom"})
    for component in ("http", "websocket_api"):
        assert await async_setup_component(hass, component, {})


async def add(hass):
    flow = await hass.config_entries.flow.async_init(DOMAIN, context={"source": "user"})
    assert flow["type"] is FlowResultType.FORM
    result = await hass.config_entries.flow.async_configure(flow["flow_id"], {})
    await hass.async_block_till_done()
    assert result["type"] is FlowResultType.CREATE_ENTRY
    return result["result"]


async def test_page_is_in_the_sidebar_and_can_be_fetched(hass, hass_client):
    entry = await add(hass)
    panel = hass.data["frontend_panels"]["family-house"]
    assert panel.sidebar_title == "Family House" and not panel.require_admin
    page = panel.config["_panel_custom"]
    version = json.loads((FOLDER / "manifest.json").read_text())["version"]
    assert page["name"] == "family-house-panel" and page["module_url"].endswith(f"?v={version}")
    response = await (await hass_client()).get(page["module_url"])
    assert response.status == 200 and "family-house-panel" in await response.text()

    # A reload, and removing it, leave no second page and no error behind.
    assert await hass.config_entries.async_reload(entry.entry_id)
    assert "family-house" in hass.data["frontend_panels"]
    await hass.config_entries.async_remove(entry.entry_id)
    assert "family-house" not in hass.data["frontend_panels"]


async def test_only_once(hass):
    await add(hass)
    again = await hass.config_entries.flow.async_init(DOMAIN, context={"source": "user"})
    assert again["type"] is FlowResultType.ABORT
