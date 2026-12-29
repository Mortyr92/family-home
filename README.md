# Family House

The house side of Home Assistant, next to [Family Organizer](https://github.com/Mortyr92/family-organizer): one button in
the sidebar for the family and one for the house, with the same look.

Family House is built step by step. This first version has the look and its settings; there are no pages for the house yet.

## What it does now

- A page of its own in the sidebar of Home Assistant
- Settings: light, dark or the same as Home Assistant, six color themes, and the menu at the left, right, top or bottom
- When Family Organizer (0.16.0 or newer) is installed too, those choices are the same in both, whichever you change them
  in, and each has a button to the other. Without it Family House works on its own
- English and Dutch, on a computer, a tablet and a phone

![Settings of Family House](docs/screenshots/settings.png)

## Install

1. Copy `custom_components/family_house` to the `custom_components` folder of Home Assistant, or add this repository to HACS
   as a custom repository of the type integration. HACS can only do that while the repository is public.
2. Restart Home Assistant.
3. Go to **Settings > Devices & services > Add integration** and choose **Family House**.

## Develop

`scripts/build_frontend.sh` checks, tests and builds the page. Commit the result in `custom_components/family_house/panel`.

`frontend/src/look.ts` and `frontend/src/palette-styles.ts` are the same files as in Family Organizer. Change them in both
projects, so the two keep the same look.

## License

MIT. See [THIRD_PARTY_NOTICES.md](THIRD_PARTY_NOTICES.md) for what comes from other projects.
