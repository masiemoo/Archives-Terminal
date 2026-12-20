# Archives Terminal · ADAM

Version 0.1.2 lays out the Celestial Card horizontally in wider chats and keeps the original Chronology drawer inside Scene File. Select Chronology to open or close the Bathysphere. Existing ADAM Lab 0.1 presets work unchanged. After updating, hard-refresh each browser.

An experimental SillyTavern UI extension for the Under Glass ADAM Lab preset. ADAM's Celestial Card uses film borders and a viewfinder. The Bathysphere shows story time, elapsed time, optional details and ADAM's note inside a collapsible Chronology drawer.

## Install

1. Put manifest.json, index.js, art.js, fields.js and README.md at the root of a dedicated GitHub repository. Keep the companion chat completion preset private. No build step or server plugin is needed.
2. Install the repository URL using SillyTavern's extension installer. Enable the extension and reload the page.
3. Import the companion ADAM Lab JSON as a **Chat Completion preset**. Use the preset's embedded regex scripts and keep Regex enabled. Select ADAM as the sole Mind. Keep Celestial Card and Chronology on.
4. Start a throwaway chat. Edit an assistant reply to contain the sample below and save it. Expand Scene File if necessary. Check for film edges on the header and the underwater clock. Then try a fresh generation.

## Sample assistant message

```text
<scene_header sky="dusk" location="Lakeshore Road" time="6:40 PM" atmosphere="Cool breeze, wet asphalt" />

He reached for the volume knob and turned it up just as the chorus started.

<sola_hud digest="Day 3 · Dusk · SUSTAIN">
<date>
Day: Day 3
Weekday: Saturday
Calendar: October 12, 2024
Time: Dusk
Clock: 6:42 PM
Elapsed: 2 minutes
Moon Phase: Waxing gibbous
Time Since: 12 minutes since leaving home
Upcoming: 7:30 PM · Dinner at the pier
Mind Note: ADAM — He missed his turn again. I think he likes the drive.
</date>
</sola_hud>
```

## How it works

The preset asks for short scene_header and date blocks. Its display regex adds a data-archives-adam marker to the existing fallback cards. The extension looks up the matching assistant message in the current chat and renders the fields as plain text inside locally drawn artwork. The clock reflects model output. It does not advance by real time, compute lunar phases or maintain a separate calendar. The first release assumes ADAM. Keep other Minds on their own presets.

The viewfinder uses a stylized waterfront and adds the lakeside road for travel-related location names. The time and weather adjust the palette. This is a decorative backdrop. Place names and atmosphere come from the scene. Unknown optional fields stay hidden. Browser reduced-motion settings stop the animations.

The extension makes no network requests, uses no credentials or persistent storage, and does not modify prompts, saved messages or history settings. The separate preset supplies the prompt changes. Reopening an old chat under this preset can restyle matching messages. To revert, switch presets, disable the extension and reload.

## Troubleshooting

- Original cards only? Check the active preset's embedded scripts and reload. The marker must survive the chat renderer. Do not disable sanitization. Unmatched or incomplete entries can fall back to the original cards.
- No card at all? Test the sample first. A pure OOC exchange can omit both cards. A continuing scene usually omits the header.
- If the sample works but generated output does not, inspect the raw assistant reply for the two tags and correct field names. Check for another regex transforming them first.
- This build targets the SillyTavern 1.13.0 source layout. Tested in a local browser harness with sample data, not on a hosted installation.

[Official UI extension guide](https://docs.sillytavern.app/for-contributors/writing-extensions/)
