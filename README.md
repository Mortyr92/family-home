# Family Home

The house side of Home Assistant, next to [Family Organizer](https://github.com/Mortyr92/family-organizer): one button in
the sidebar for the family and one for the house, with the same look.

Family Home is built step by step. It now has the house itself: a live 3D picture that you build in the page.

![The house in the evening](docs/screenshots/house.png)

## The house

- **Live.** A lamp that is on lights its room from where it hangs, with the walls, doors and furniture in between. A ceiling
  spot shines 120 degrees down unless you choose another angle. A shutter that is half closed is half closed in the picture,
  and lets in half the sun. Doors with a sensor open and close. An air conditioner blows small red waves when it heats and
  blue ones when it cools.
- **Buttons on the screen.** Round, square or a real push button, in your own color, size and icon, each linked to a lamp, shutter,
  scene or other device. They lie over the picture, at the edge or wherever you drag them in Build house, and stay there when you
  turn the house. A tap works the device at once and the button lights up along; its ring shows how bright the lamp is or how far
  the shutter is closed. Hold it to dim or to choose the position. A garage door shows its card first, and a lock always does.
- **Your own start position.** In Build house you turn, tilt and zoom the house the way you want to see it. Every device opens
  like that, and the whole house fits on a phone as well as on a tablet.
- **A large catalogue.** More than 160 pieces of furniture, devices and garden things in 15 categories, with a picture and a
  search field; nine kinds of shutters, blinds and curtains (one outside and one inside per window), and nine kinds of
  doors and windows. Doors can be mirrored both ways: hinges left or right, and opening in or out.
- **Alarm.** The page to use [Alarmo](https://github.com/nielsfaber/alarmo), the alarm center for Home Assistant: switch it on and off,
  with a code if Alarmo asks for one, see which door or window is open, also on the floor plan, and look at the cameras. A red bar
  on every page when the alarm goes off. Alarmo itself is installed separately and guards the house, also when no page is open.
- **Cameras that guard along.** With [Frigate](https://frigate.video) you choose for each camera, or each zone in its picture, what happens
  when it sees a person while the alarm is on: nothing, a message on the phone with a photo, or the alarm of Alarmo. You can take some
  time first to switch it off when you come home yourself. In both cases the photos are kept. When the alarm is switched off, Family
  Home shows them so you can say who was all right and who was not. This runs in Home Assistant, so no page has to be open.
- **A tablet on the wall that locks with the alarm.** In Settings each device can choose to only show the keys for the code while the
  alarm is on: on every page of Home Assistant, and without the photo frame of Family Organizer. It is a lock on the page, not on the
  tablet; use the kiosk mode of the tablet as well if nobody may leave the browser. Fully Kiosk Browser: switch on its JavaScript
  interface (PLUS), or switch off its own screensaver, so that does not cover the keys.
- **Lamps that shine up or sideways.** A LED strip on top of a cabinet, a garden spot or an up-downlight can shine down, sideways,
  up or anything in between. Inside, light that goes up comes back from the ceiling; outside you see the beam.
- **Washing machines that run.** A washing machine or dryer linked to [WashData](https://github.com/3dg1luk43/ha_washdata), its own
  integration (Home Connect, Miele, LG, Samsung…) or a smart plug turns its drum while it runs, and its display shows the time
  left. Tap it for the program, the phase and when it is ready. A tap never switches it off.
- **A bar at the top.** Wherever the menu is: the time and the date, the agenda and tasks of today from
  [Family Organizer](https://github.com/Mortyr92/family-organizer), and the weather, doors and windows, the temperature inside and
  the climate. Family Organizer has the same bar, with what goes on in the house.
- **Air quality.** Link CO₂, fine dust, VOC or humidity sensors to a room. When the air is bad the room gets a colored haze and its
  name shows what to do, such as "Too much CO₂: open a window now".
- **Made for a tablet on the wall.** The house is there at once and the light follows, nothing is drawn while nothing moves,
  it stays ready when you open another page, and a slow screen gets fewer pixels only while something moves.
- **Energy.** Tabs for an overview, electricity, gas, water and the devices, for a day, week, month or year, back in time and
  compared with the period before; tap a bar for that day or month. What each device used and cost in that period, with its
  own chart and a table per month, day or hour, and a download for a spreadsheet. Everything of the Energy dashboard of Home Assistant: the
  grid both ways with costs and compensation, solar panels with their forecast, a home battery, gas, water, devices inside
  other devices, where the energy came from and went, how self-sufficient the house was, and how green the grid was (with
  Electricity Maps). Also the power right now, the price per hour with the cheapest hours, each room in color and the power
  that is always on at night. Set up the Energy dashboard first.
- **Weather and the sun in 3D.** The sun shines from where it really is, by the time of day and the direction of the house.
  Clouds dim it; rain, snow, fog and thunder come from the weather of Home Assistant; snow stays on the ground and the roof.
  In Build house you turn a dial to where north is on your plan; then the sun comes in from the right side.
- **Gas for heating and hot water.** On the boiler in Build house, the gas of the meter can be split in two meters of their own:
  by a rule (a thermostat heats, otherwise hot water; with the power of the boiler if you like) or by entities that say it, such
  as heating active and tapwater active of EMS-ESP.
- **Link automatically.** In Build house, one button finds the areas of the rooms and the devices of lamps, machines, TVs, air
  conditioners, shutters and thermometers by their area and name. You see the list first and untick what is not right.
- **Rooms and groups.** A room can be linked to an area of Home Assistant and then has its name. Tap a room for its lamps; in
  the configurator you choose which lamps and groups that are. Groups come from Home Assistant or are made here. Names of rooms
  can be hidden, one by one or all together.
- **Works with a tap.** Tap a lamp to switch it; tap a window for its shutter or curtains. Shutters, locks and garage doors
  never move from a single tap.
- **Three views:** from above, from the outside with the roof on, and inside, where you walk around at eye height.

## Build it yourself

Go to **Settings > Open management > Build house**. Only administrators of Home Assistant see this.

1. Draw the rooms on the floor plan; the walls come by themselves. You can put a photo or drawing of your floor plan
   underneath and trace it.
2. Put in doors, windows, lamps and furniture, on the plan or in 3D, and drag them to their place.
3. Choose the device of Home Assistant that belongs to a lamp, shutter, door or room.
4. Add buttons (**Buttons on the screen**) and drag them to their place, and choose **Use as start position** in the 3D picture when you like how it looks.
5. Add floors, a roof and the look of the outside walls, and save. Every device shows the new house at once.

![The configurator](docs/screenshots/builder.png)

Under **House file**, in the same place as the outside of the house, you can:

- **Export** the house to a file, to keep a copy
- **Import** such a file; nothing is saved until you press Save, and you can undo it
- **Download 3D** as a `.glb` file for other 3D programs, with the colors of the house itself (without the light and the
  state of devices)

The house file holds your floor plan and the names of your devices, so do not share it publicly.

Under **Edit menu** an administrator changes the names, icons and order of the menu, hides pages and adds links to other
pages of Home Assistant.

## Look

- Light, dark or the same as Home Assistant, six color themes or the theme of Home Assistant itself (also one you installed),
  and the menu at the left, right, top or bottom
- **Devices.** All devices by room with battery and signal. The button Needs attention shows what is wrong and what to do: empty
  batteries, devices without a connection, integrations that do not start, repairs, and automations that fail or use something
  that is gone. Below it the Zigbee network (Zigbee2MQTT, through MQTT) and the Matter network, each with its problems and a map.
- **Baby cam.** Switch it on in Settings and choose the camera. A bright button BABYcam at the top right opens the live picture
  and sound of one camera. When no picture comes in for more than 20 seconds it beeps and says so in red. Home Assistant and the
  photo frame stay away until it is stopped. The device has to stay on, with the page open.
- **Doorbell.** When somebody rings, the live picture of the doorbell fills the screen, on every page of Family Home and Family
  Organizer and over the photo frame. Works with a Reolink doorbell and with every doorbell event of Home Assistant; the camera
  is found by itself. Each device chooses whether it does this, which camera and how long.
- Photo frame when nobody touches the screen, with the users, folder and minutes of Family Organizer.
- Kiosk mode for each device: the menu of Home Assistant is hidden, the button Home Assistant brings it back, and after a
  minute without touching the screen it goes away again (Home Assistant 2026.1 or newer)
- When Family Organizer (0.16.1 or newer) is installed too, those choices are the same in both, and each has a button to
  the other. Without it Family Home works on its own
- English and Dutch, on a computer, a tablet and a phone

## Install

1. Copy `custom_components/family_home` to the `custom_components` folder of Home Assistant, or add this repository to HACS
   as a custom repository of the type integration. HACS can only do that while the repository is public.
2. Restart Home Assistant.
3. Go to **Settings > Devices & services > Add integration** and choose **Family Home**.

## Develop

`scripts/build_frontend.sh` checks, tests and builds the page. Commit the result in `custom_components/family_home/panel`.

`frontend/src/look.ts` and `frontend/src/palette-styles.ts` are the same files as in Family Organizer. Change them in both
projects, so the two keep the same look.

## License

MIT. See [THIRD_PARTY_NOTICES.md](THIRD_PARTY_NOTICES.md) for what comes from other projects.
