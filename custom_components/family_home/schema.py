"""What a saved house and menu look like. Anything else is refused, so a mistake never ends up on every device."""
from __future__ import annotations

import math

import voluptuous as vol

MAX_PICTURE = 1_500_000


def number(low: float, high: float):
    def check(value):
        if isinstance(value, bool) or not isinstance(value, (int, float)) or not math.isfinite(value):
            raise vol.Invalid("Expected a number")
        if not low <= value <= high:
            raise vol.Invalid(f"Expected a number from {low} to {high}")
        return value
    return check


def text(length: int):
    return vol.All(str, vol.Length(max=length))


ID = vol.All(str, vol.Match(r"^[A-Za-z0-9_-]{1,40}$"))
COLOR = vol.All(str, vol.Match(r"^#[0-9a-fA-F]{6}$"))
ENTITY = vol.Any("", vol.All(str, vol.Match(r"^[a-z0-9_]+\.[a-z0-9_]+$")))
ICON = vol.Any("", vol.All(str, vol.Match(r"^[a-z0-9]+:[a-z0-9-]+$"), vol.Length(max=80)))
PLACE, SIZE, ANGLE = number(-500, 500), number(0, 100), number(-3600, 3600)


def shape(fields: dict):
    # Fields of a newer version of the page are left out instead of refused.
    return vol.Schema(fields, extra=vol.REMOVE_EXTRA)


ROOM = shape({
    vol.Required("id"): ID, vol.Required("name"): text(80), vol.Required("floor"): text(20), vol.Required("wall"): COLOR,
    vol.Required("points"): vol.All([vol.All([PLACE], vol.Length(min=2, max=2))], vol.Length(min=3, max=60)),
    vol.Optional("outdoor"): bool, vol.Optional("sensor"): ENTITY, vol.Optional("air"): vol.All([vol.All(str, vol.Match(r"^sensor\.[a-z0-9_]+$"))], vol.Length(max=8)), vol.Optional("area"): text(100), vol.Optional("hidden"): bool,
    vol.Optional("lights"): vol.All([vol.All(str, vol.Match(r"^(group:[A-Za-z0-9_-]{1,40}|[a-z0-9_]+\.[a-z0-9_]+)$"))], vol.Length(max=60)),
})
COVER = shape({
    vol.Required("kind"): vol.In(["shutter", "screen", "awning", "curtain", "sheer", "blind", "pleated", "venetian", "vertical"]),
    vol.Optional("entity"): ENTITY, vol.Optional("invert"): bool,
})
OPENING = shape({
    vol.Required("id"): ID, vol.Required("kind"): vol.In(["window", "door", "frontdoor", "doubledoor", "slidingdoor", "glassdoor", "french", "gardendoor", "gap", "garage"]),
    vol.Required("x"): PLACE, vol.Required("y"): PLACE, vol.Required("width"): SIZE, vol.Required("height"): SIZE, vol.Required("sill"): SIZE,
    vol.Optional("entity"): ENTITY, vol.Optional("open"): bool, vol.Optional("flip"): bool,
    vol.Optional("swing"): bool, vol.Optional("bars"): bool, vol.Optional("cover"): COVER, vol.Optional("cover2"): COVER,
})
LAMP = shape({
    vol.Required("id"): ID, vol.Required("kind"): vol.In([
        "spot", "ceiling", "pendant", "wall", "floor", "table", "strip", "chandelier", "track", "tube", "updown", "bollard", "string", "column", "gardenspot",
    ]),
    vol.Required("x"): PLACE, vol.Required("y"): PLACE, vol.Required("z"): number(-10, 20), vol.Required("beam"): number(5, 360),
    vol.Required("angle"): ANGLE, vol.Required("length"): SIZE, vol.Required("lumen"): number(0, 50000), vol.Optional("entity"): ENTITY,
    vol.Optional("parts"): vol.All([ENTITY], vol.Length(max=6)), vol.Optional("tilt"): number(0, 180),
})
# The gas of a boiler, split into heating and hot water: by a rule, or by entities such as those of EMS-ESP.
GAS = shape({
    vol.Required("meter"): vol.All(str, vol.Match(r"^sensor\.[a-z0-9_]+$")), vol.Required("mode"): vol.In(["rule", "entity"]),
    vol.Optional("climates"): vol.All([vol.All(str, vol.Match(r"^climate\.[a-z0-9_]+$"))], vol.Length(max=20)),
    vol.Optional("power"): ENTITY, vol.Optional("watts"): number(0, 10000), vol.Optional("heating"): ENTITY, vol.Optional("tapwater"): ENTITY,
})
ITEM = shape({
    vol.Required("id"): ID, vol.Required("kind"): text(30), vol.Required("x"): PLACE, vol.Required("y"): PLACE,
    vol.Required("w"): SIZE, vol.Required("d"): SIZE, vol.Required("h"): SIZE, vol.Required("angle"): ANGLE, vol.Required("color"): COLOR,
    vol.Optional("z"): number(0, 20), vol.Optional("flip"): bool, vol.Optional("entity"): ENTITY, vol.Optional("name"): text(80), vol.Optional("icon"): ICON,
    vol.Optional("gas"): GAS,
})
ROOF = shape({
    vol.Required("id"): ID, vol.Required("kind"): vol.In(["gable", "hip", "shed", "flat"]), vol.Required("x"): PLACE, vol.Required("y"): PLACE,
    vol.Required("w"): SIZE, vol.Required("d"): SIZE, vol.Required("angle"): ANGLE, vol.Required("pitch"): number(0, 75), vol.Required("color"): COLOR,
    vol.Optional("chimney"): bool,
})
UNDERLAY = shape({
    # Only a picture made by the page itself; never an address that would be loaded from somewhere else.
    vol.Required("src"): vol.All(str, vol.Match(r"^data:image/jpeg;base64,[A-Za-z0-9+/=]+$"), vol.Length(max=MAX_PICTURE)),
    vol.Required("x"): PLACE, vol.Required("y"): PLACE, vol.Required("width"): number(0.1, 500), vol.Required("ratio"): number(0.01, 100),
})
FLOOR = shape({
    vol.Required("id"): ID, vol.Required("name"): text(80), vol.Required("height"): number(1, 10),
    vol.Required("rooms"): vol.All([ROOM], vol.Length(max=80)), vol.Required("openings"): vol.All([OPENING], vol.Length(max=200)),
    vol.Required("lamps"): vol.All([LAMP], vol.Length(max=200)), vol.Required("items"): vol.All([ITEM], vol.Length(max=400)),
    vol.Optional("roofs", default=list): vol.All([ROOF], vol.Length(max=20)), vol.Optional("underlay"): UNDERLAY,
})
GROUP = shape({vol.Required("id"): ID, vol.Required("name"): text(80), vol.Required("entities"): vol.All([ENTITY], vol.Length(max=100))})
# Where the 3D picture starts, for all devices: turned and tilted in degrees, and how close.
START = shape({
    vol.Required("turn"): number(-360, 360), vol.Required("tilt"): number(0, 90), vol.Required("zoom"): number(0.05, 5),
    vol.Required("x"): number(-100, 100), vol.Required("y"): number(-100, 100),
})
# A button on the screen, over the picture. Its place is a part of the screen, so it is at the same edge on every device.
BUTTON = shape({
    vol.Required("id"): ID, vol.Required("shape"): vol.In(["round", "square", "push"]), vol.Required("size"): vol.In(["s", "m", "l"]),
    vol.Required("color"): COLOR, vol.Required("x"): number(0, 1), vol.Required("y"): number(0, 1), vol.Optional("entity"): ENTITY,
    vol.Optional("name"): text(80), vol.Optional("icon"): ICON, vol.Optional("label"): bool, vol.Optional("tap"): vol.In(["act", "card"]),
})
HOUSE = shape({
    vol.Required("version"): 1, vol.Required("north"): number(-360, 360), vol.Required("floors"): vol.All([FLOOR], vol.Length(min=1, max=8)),
    vol.Required("outside"): shape({
        vol.Required("wall"): vol.In(["brick", "plaster", "boards"]), vol.Required("color"): COLOR, vol.Required("frame"): COLOR, vol.Required("door"): COLOR,
    }),
    vol.Optional("groups"): vol.All([GROUP], vol.Length(max=60)), vol.Optional("names"): bool,
    vol.Optional("weather"): vol.Match(r"^(off|weather\.[a-z0-9_]+)$"),
    vol.Optional("start"): shape({vol.Optional("cut"): START, vol.Optional("outside"): START}),
    vol.Optional("buttons"): vol.All([BUTTON], vol.Length(max=40)),
})
# What the alarm page shows; the alarm itself is Alarmo.
# The cameras that guard along: which sensors of Frigate set off the alarm or send a message, to which phones, and after how many seconds.
WATCH = shape({
    vol.Required("on"): bool,
    vol.Optional("sources", default=list): vol.All([shape({
        vol.Required("entity"): vol.All(str, vol.Match(r"^binary_sensor\.[a-z0-9_]+$")), vol.Required("action"): vol.In(["message", "alarm"]),
    })], vol.Length(max=60)),
    vol.Optional("phones", default=list): vol.All([vol.All(str, vol.Match(r"^mobile_app_[a-z0-9_]+$"))], vol.Length(max=40)),
    # Without modes in every mode of the alarm.
    vol.Optional("modes"): vol.All([vol.In(["away", "home", "night", "vacation", "custom"])], vol.Length(min=1, max=5)),
    vol.Optional("delay", default=0): vol.All(int, number(0, 300)),
})
ALARM = shape({
    vol.Optional("cameras"): vol.All([vol.All(str, vol.Match(r"^camera\.[a-z0-9_]+$"))], vol.Length(max=40)),
    vol.Optional("watch"): WATCH,
})
# The camera that is the baby cam, for all devices.
BABYCAM = shape({vol.Required("on"): bool, vol.Optional("camera"): vol.Any("", vol.All(str, vol.Match(r"^camera\.[a-z0-9_]+$")))})
# A page of Family Home, or a link to another page of Home Assistant.
MENU = vol.All([shape({
    vol.Required("id"): ID, vol.Optional("name"): text(40), vol.Optional("icon"): ICON, vol.Optional("hidden"): bool,
    vol.Optional("path"): vol.All(str, vol.Match(r"^/(?!/)[^\s\\]*$"), vol.Length(max=300)),
})], vol.Length(max=30))
