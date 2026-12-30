"""Splitting the gas of a central heating boiler into heating and hot water.

Two ways to know what the boiler does: a rule (a thermostat that is heating, and if you like the power of the boiler on its
smart plug), or entities that say it (EMS-ESP: heating active and tapwater active). Between two readings of the gas meter
the time of each is counted, and the gas is shared out by that time.
"""
from __future__ import annotations

from dataclasses import dataclass, field

GONE = ("unavailable", "unknown", "", None)


@dataclass
class Setup:
    """What the user chose for the boiler, from its item in the house."""

    meter: str
    mode: str  # "rule" or "entity"
    climates: list[str] = field(default_factory=list)
    power: str | None = None
    watts: float = 30
    heating: str | None = None
    tapwater: str | None = None

    @classmethod
    def from_item(cls, item: dict) -> "Setup | None":
        gas = item.get("gas") or {}
        if item.get("kind") != "boiler" or not gas.get("meter") or gas.get("mode") not in ("rule", "entity"):
            return None
        if gas["mode"] == "entity" and not (gas.get("heating") or gas.get("tapwater")):
            return None
        return cls(gas["meter"], gas["mode"], list(gas.get("climates") or []), gas.get("power") or None, float(gas.get("watts", 30)), gas.get("heating") or None, gas.get("tapwater") or None)

    def watched(self) -> list[str]:
        return [entity for entity in [self.meter, *self.climates, self.power, self.heating, self.tapwater] if entity]


def doing(setup: Setup, state) -> tuple[bool, bool]:
    """Whether the boiler heats the house, and whether it makes hot water, now. `state(id)` gives a state object or None."""
    def on(entity):
        value = state(entity) if entity else None
        return value is not None and value.state == "on"
    if setup.mode == "entity":
        return on(setup.heating), on(setup.tapwater)
    heating = any((value := state(entity)) is not None and value.attributes.get("hvac_action") in ("heating", "preheating") for entity in setup.climates)
    if setup.power:
        value = state(setup.power)
        try:
            burning = value is not None and float(value.state) >= setup.watts
        except ValueError:
            burning = False
        # The boiler burns while no room asks for heat: that is hot water.
        return heating, burning and not heating
    return heating, not heating


class Split:
    """Counts how long the boiler heats and makes hot water, and shares the gas out between two readings."""

    def __init__(self) -> None:
        self.last: float | None = None
        self.since: float | None = None
        self.now_doing = (False, False)
        self.heat = 0.0
        self.tap = 0.0

    def note(self, now: float, heating: bool, tapwater: bool) -> None:
        if self.since is not None and now > self.since:
            seconds = now - self.since
            if self.now_doing[0]:
                self.heat += seconds
            if self.now_doing[1]:
                self.tap += seconds
        self.since = now
        self.now_doing = (heating, tapwater)

    def reading(self, now: float, value) -> tuple[float, float]:
        """A new reading of the gas meter: the gas for heating and for hot water since the last one."""
        self.note(now, *self.now_doing)
        try:
            value = float(value)
        except (TypeError, ValueError):
            return 0.0, 0.0
        last, self.last = self.last, value
        if last is None or value <= last:
            # The first reading, no gas, or a new meter: nothing to share out.
            if last is not None and value < last:
                self.heat = self.tap = 0.0
            return 0.0, 0.0
        gas = value - last
        heat, tap = self.heat, self.tap
        self.heat = self.tap = 0.0
        if heat + tap > 0:
            share = heat / (heat + tap)
        else:
            heating, tapwater = self.now_doing
            share = 1.0 if heating or not tapwater else 0.0
        return gas * share, gas * (1 - share)
