# Kit additions, 25 December 2026 film run (KR-LF-007 "The Sneezy Sea")

Code only. Uses the kit's rigs, instruments and voices (KRISHI_KIT_v6 + v7, extracted, with the earlier kit-additions copied into `v5/`). Put these files in a work folder next to a link called `v5`. 2D only.

| File | What it adds |
|---|---|
| `f7_lib.js` | Outfit `paperboat`. The cut-paper blanket sea (`seaBack`, `seaFront`, `sea`, 8 colour moods in `PAL`), cardboard-box boat with crew and sails (`boat`, `crewD`), cotton clouds, buttons, quilt hill, armchair with quilt (`mamaChair`), real room with rain-to-sun window (`roomBG`, `window7`), props (present, paper sun, big sun, socks, slippers, pyjamas, keys, colander, paper hat, telescope), sneeze poses and wind. |
| `f7_script.js` | The story as data: lines, music cue and shortest length for each shot. Never reuse the story. |
| `f7_shots.js` | 62 hand-animated shots. Each is a function of time and of the real voice times `V`, so actions land on the words. |
| `layout7.py`, `voice7.py` | Fit shots to the voices; subtitles and mouth curves. |
| `audio7.py` | One original tune (theme A and B) in 20 arrangements, each cue at its own speed and level, plus effects, sea and rain beds. |
| `r7.cjs`, `render.sh`, `sheet.sh`, `thumb.js` | Renderer (30 pictures a second, resumable sections), contact sheets, thumbnail. |

`cast.js` needs one small change for Mama's mouth to move with her voice: give `mama()` the options `talk`, `mood` and `happyEyes` and pass them to `faceBits` (saved as `cast7.js`). Her drawing is unchanged.

Steps: `layout7.py`, `node r7.cjs plan plan7.json`, `voice7.py`, `audio7.py`, `bash sheet.sh "shot ids" ".2 .5 .8" 3 name`, then `bash render.sh`. About 1.5 to 2 seconds of work per second of film.

Lessons:
- Never let Chiku say "sock": his high voice turns it into something that sounds rude to the speech checker.
- "Ah... ah..." from the voice model is heard as other words. Build the breath before a sneeze from the single sound "Aah." twice, the second a little higher.
- If the sneeze is written in big letters on the picture, leave out its subtitle so text never overlaps.
- Keep the boat's crew in layers: Gullu in front of Papa's arm, Chiku high on the mast, glow behind Krishi, never over her face.
- White tee with coloured sleeves: add the raglan shoulder patches in `print`, or the shoulder joint shows as a dot.
- The big kit downloads can stop early: download the archive to a file and check its size before unpacking.
