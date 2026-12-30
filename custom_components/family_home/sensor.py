"""Two meters of Family Home: the gas of the boiler for heating and for hot water."""
from __future__ import annotations

import time

from homeassistant.components.sensor import RestoreSensor, SensorDeviceClass, SensorStateClass
from homeassistant.const import UnitOfVolume
from homeassistant.core import callback
from homeassistant.helpers.dispatcher import async_dispatcher_connect
from homeassistant.helpers.event import async_track_state_change_event

from .const import CHANGED, DOMAIN
from .gas import GONE, Setup, Split, doing


def boiler_setup(hass) -> Setup | None:
    """The first boiler in the house that has the gas split switched on."""
    house = (hass.data.get(DOMAIN, {}).get("store") and hass.data[DOMAIN]["store"].data.get("house")) or {}
    for floor in house.get("floors", []):
        for item in floor.get("items", []):
            if (setup := Setup.from_item(item)) is not None:
                return setup
    return None


async def async_setup_entry(hass, entry, async_add_entities):
    heating, hot = GasMeter("heating"), GasMeter("hot_water")
    async_add_entities([heating, hot])
    gas = GasSplitter(hass, heating, hot)
    entry.async_on_unload(gas.stop)
    entry.async_on_unload(async_dispatcher_connect(hass, CHANGED, gas.restart))
    gas.restart()


class GasMeter(RestoreSensor):
    """All the gas the boiler used for one thing: grows like the meter, so Home Assistant keeps its history."""

    _attr_has_entity_name = True
    _attr_should_poll = False
    _attr_device_class = SensorDeviceClass.GAS
    _attr_state_class = SensorStateClass.TOTAL_INCREASING
    _attr_native_unit_of_measurement = UnitOfVolume.CUBIC_METERS
    _attr_suggested_display_precision = 3

    def __init__(self, kind: str) -> None:
        self._attr_translation_key = f"gas_{kind}"
        self._attr_unique_id = f"{DOMAIN}_gas_{kind}"
        self.entity_id = f"sensor.{DOMAIN}_gas_{kind}"
        self._attr_native_value = 0.0
        self._attr_available = False

    async def async_added_to_hass(self) -> None:
        if (last := await self.async_get_last_sensor_data()) is not None:
            try:
                self._attr_native_value = float(last.native_value or 0)
            except (TypeError, ValueError):
                pass

    @callback
    def add(self, gas: float) -> None:
        self._attr_native_value = round(float(self._attr_native_value or 0) + gas, 4)
        self.async_write_ha_state()

    @callback
    def show(self, available: bool) -> None:
        if self._attr_available != available:
            self._attr_available = available
            if self.hass:
                self.async_write_ha_state()


class GasSplitter:
    """Follows the gas meter and what the boiler does, for the boiler chosen in the house."""

    def __init__(self, hass, heating: GasMeter, hot: GasMeter) -> None:
        self.hass, self.heating, self.hot = hass, heating, hot
        self.setup: Setup | None = None
        self.split = Split()
        self._stop = None

    @callback
    def stop(self) -> None:
        if self._stop:
            self._stop()
            self._stop = None

    @callback
    def restart(self) -> None:
        setup = boiler_setup(self.hass)
        if setup == self.setup:
            return
        self.stop()
        self.setup, self.split = setup, Split()
        for meter in (self.heating, self.hot):
            meter.show(setup is not None)
        if setup is None:
            return
        state = self.hass.states.get
        now = time.monotonic()
        self.split.note(now, *doing(setup, state))
        if (meter := state(setup.meter)) is not None and meter.state not in GONE:
            self.split.reading(now, meter.state)
        self._stop = async_track_state_change_event(self.hass, setup.watched(), self._changed)

    @callback
    def _changed(self, event) -> None:
        setup = self.setup
        if setup is None:
            return
        now, state = time.monotonic(), self.hass.states.get
        if event.data["entity_id"] == setup.meter:
            new = event.data.get("new_state")
            if new is not None and new.state not in GONE:
                heat, tap = self.split.reading(now, new.state)
                if heat:
                    self.heating.add(heat)
                if tap:
                    self.hot.add(tap)
        self.split.note(now, *doing(setup, state))
