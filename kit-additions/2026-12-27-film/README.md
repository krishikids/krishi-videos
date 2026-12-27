# Kit additions, 27 December 2026 film run (KR-LF-008 "The Wake-Up Machine")

Code only. Uses the kit's rigs, instruments and voices (KRISHI_KIT_v6 + v7, extracted, with the earlier kit-additions copied into `v5/`) and the general helpers at the top of `../2026-12-25-film/f7_lib.js`. Put these files, `f7_lib.js` and a link called `v5` in one work folder. 2D only.

| File | What it adds |
|---|---|
| `f8_lib.js` | Outfit `cog`. A doll's-house of five rooms side by side (`house(t, cam)` draws only the rooms in view). A chain-reaction machine whose parts are each drawn from one progress number: `ramps` + `ballAt`, `books`, `seesaw` + `flyAt`, `bucketRig`, `pinwheel` + `flagLine`, `bipT` with feather. Papa asleep in bed (`bedP`, `sleeper`, `nightcap`, `zzz`), cookie dream (`dreamBG`, `cookieRun`), clocks, funfair bus, big wheel, tents. Subtitles for section 5B (`sub8`). |
| `f8_script.js` | The story as data: lines (with `*highlighted*` words), music cue and shortest length for each shot. Never reuse the story. |
| `f8_shots.js` | 65 hand-animated shots, gear wipes. |
| `trim8.py` | Removes the low murmur Krishi's voice sometimes has before the first sound of a sentence, and evens the pauses. Speech is recognised much better afterwards. |
| `cnt8.py` | A slow, evenly spaced "five, four, three, two, one, go". |
| `layout8.py`, `voice8.py` | Fit shots to voices; subtitles, mouth curves and SRT from the measured start and end of each final voice clip. |
| `audio8b.py` | Original tunes (wake-up, sleepy, machine, funfair waltz) in 26 cues, new effects. The race cue gains one instrument for each part of the machine. |
| `r8.cjs`, `render.sh`, `sheet.sh`, `mixcheck.py`, `thumb8.js` | Renderer (resumable, checks every section's picture count), contact sheets, speech check of the final mix, thumbnail. |

`cast.js` needs the same small change as in the 25 December film so that Mama's mouth moves (saved as `cast8.js`).

Lessons:
- Single-word lines ("Roll!") are hard to understand in Krishi's voice. Use a short sentence ("The ball will roll!").
- Chiku should not say "Ready!" or "Again!"; "I am ready!" and "One more time!" are clear.
- Start long renders with `setsid`, or they stop when the tool call ends.
