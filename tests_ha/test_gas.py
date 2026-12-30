"""The gas of the boiler, split into heating and hot water."""
from types import SimpleNamespace

import pytest
from homeassistant.setup import async_setup_component

from custom_components.family_home.gas import Setup, Split, doing

DOMAIN = "family_home"


def state(value, **attributes):
    return SimpleNamespace(state=value, attributes=attributes)


def test_gas_is_shared_out_by_the_time_of_each():
    split = Split()
    split.note(0, True, False)
    assert split.reading(0, "100.000") == (0.0, 0.0)  # the first reading
    split.note(600, False, True)  # 10 minutes heating, then hot water
    heat, hot = split.reading(900, "100.300")  # and 5 minutes hot water
    assert round(heat, 3) == 0.2 and round(hot, 3) == 0.1
    # Nothing counted since the last reading: what it does now decides.
    assert split.reading(900, "100.400") == (0.0, pytest.approx(0.1))
    # A new meter that starts lower is no gas.
    assert split.reading(1000, "3.0") == (0.0, 0.0)
    assert split.reading(1000, "unknown") == (0.0, 0.0)


def test_what_the_boiler_does_by_rule_or_by_entity():
    rule = Setup.from_item({"kind": "boiler", "gas": {"meter": "sensor.gas", "mode": "rule", "climates": ["climate.woonkamer", "climate.zolder"]}})
    states = {"climate.woonkamer": state("heat", hvac_action="idle"), "climate.zolder": state("heat", hvac_action="heating")}
    assert doing(rule, states.get) == (True, False)
    states["climate.zolder"] = state("heat", hvac_action="idle")
    assert doing(rule, states.get) == (False, True)
    # With the power of the boiler: only a burning boiler makes hot water.
    rule.power, rule.watts = "sensor.ketel_power", 40
    states["sensor.ketel_power"] = state("12")
    assert doing(rule, states.get) == (False, False)
    states["sensor.ketel_power"] = state("85")
    assert doing(rule, states.get) == (False, True)
    ems = Setup.from_item({"kind": "boiler", "gas": {"meter": "sensor.gas", "mode": "entity", "heating": "binary_sensor.boiler_heating_active", "tapwater": "binary_sensor.boiler_tapwater_active"}})
    assert doing(ems, {"binary_sensor.boiler_tapwater_active": state("on")}.get) == (False, True)
    assert Setup.from_item({"kind": "boiler", "gas": {"meter": "sensor.gas", "mode": "entity"}}) is None
    assert Setup.from_item({"kind": "washer", "gas": {"meter": "sensor.gas", "mode": "rule"}}) is None


async def test_two_gas_meters_follow_the_boiler(hass, hass_ws_client, enable_custom_integrations, freezer):
    hass.config.components.update({"frontend", "panel_custom"})
    for component in ("http", "websocket_api"):
        assert await async_setup_component(hass, component, {})
    flow = await hass.config_entries.flow.async_init(DOMAIN, context={"source": "user"})
    await hass.config_entries.flow.async_configure(flow["flow_id"], {})
    await hass.async_block_till_done()
    assert hass.states.get("sensor.family_home_gas_heating").state == "unavailable"

    hass.states.async_set("sensor.gas", "1000.000", {"unit_of_measurement": "m³", "device_class": "gas"})
    hass.states.async_set("climate.woonkamer", "heat", {"hvac_action": "heating"})
    client = await hass_ws_client(hass)
    boiler = {"id": "k", "kind": "boiler", "x": 1, "y": 1, "w": 0.45, "d": 0.36, "h": 0.75, "angle": 0, "color": "#eeeeee",
              "gas": {"meter": "sensor.gas", "mode": "rule", "climates": ["climate.woonkamer"], "extra": 1}}
    house = {"version": 1, "north": 0, "outside": {"wall": "brick", "color": "#a67466", "frame": "#2c2e33", "door": "#2f4f49"},
             "floors": [{"id": "f", "name": "Begane grond", "height": 2.6, "level": 0, "rooms": [], "walls": [], "openings": [], "lamps": [], "items": [boiler]}]}
    await client.send_json({"id": 1, "type": f"{DOMAIN}/save_house", "house": house})
    assert (await client.receive_json())["success"]
    await hass.async_block_till_done()
    heating, hot = (lambda: float(hass.states.get("sensor.family_home_gas_heating").state)), (lambda: float(hass.states.get("sensor.family_home_gas_hot_water").state))
    assert heating() == 0 and hot() == 0
    assert hass.states.get("sensor.family_home_gas_heating").attributes["state_class"] == "total_increasing"

    hass.states.async_set("sensor.gas", "1000.250", {"unit_of_measurement": "m³"})
    await hass.async_block_till_done()
    assert heating() == pytest.approx(0.25) and hot() == 0
    hass.states.async_set("climate.woonkamer", "heat", {"hvac_action": "idle"})
    await hass.async_block_till_done()
    hass.states.async_set("sensor.gas", "1000.350", {"unit_of_measurement": "m³"})
    await hass.async_block_till_done()
    assert heating() == pytest.approx(0.25, abs=0.01) and hot() == pytest.approx(0.1, abs=0.01)

    # Without a boiler with a gas split the meters are unavailable, and keep their value.
    house["floors"][0]["items"] = []
    await client.send_json({"id": 2, "type": f"{DOMAIN}/save_house", "house": house})
    assert (await client.receive_json())["success"]
    await hass.async_block_till_done()
    assert hass.states.get("sensor.family_home_gas_heating").state == "unavailable"


async def test_house_keeps_weather(hass):
    """The weather entity of the 3D picture is kept, and only weather entities or off are allowed."""
    from custom_components.family_home.schema import HOUSE
    import voluptuous as vol
    base = {"version": 1, "north": 0, "floors": [{"id": "f1", "name": "Begane grond", "height": 2.6, "rooms": [], "openings": [], "lamps": [], "items": [], "roofs": []}], "outside": {"wall": "brick", "color": "#a98577", "frame": "#2c2e33", "door": "#2f4f49"}}
    assert HOUSE({**base, "weather": "weather.forecast_thuis"})["weather"] == "weather.forecast_thuis"
    assert HOUSE({**base, "weather": "off"})["weather"] == "off"
    try:
        HOUSE({**base, "weather": "sensor.temp"})
        raise AssertionError("a sensor is not weather")
    except vol.Invalid:
        pass
