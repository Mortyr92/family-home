"""Constants of Family Home."""
DOMAIN = "family_home"
PANEL_NAME = "family-home"
PANEL_TITLE = "Family Home"
PANEL_ICON = "mdi:home-city"
STORE_VERSION = 1
# Up to 0.0.2 the integration was called Family House; what was saved then comes along.
OLD_DOMAIN = "family_house"
# Sent when the house, the menu or the alarm settings are saved.
CHANGED = f"{DOMAIN}_changed"
# Sent when a camera saw somebody, or when that was judged.
SEEN = f"{DOMAIN}_seen"
