# Kit additions, 28 December 2026 (KG-015, KG-016)

Code only. Set up as in `kit-additions/2026-12-27/README.md`, then copy these files on top into the same `v5/` folder. 2D only; never the `3d/` folder.
Also give Mama a moving mouth: in the working copy of `cast.js`, add `talk=0` to the parameters of `mama()` and pass `talk` on to its `faceBits({...})`.

| File | What it adds |
|---|---|
| `fits15.js` | Outfits `drizzle` (coral tee, white raindrops, navy shorts) and `sunny` (sky-blue tee, yellow suns, tangerine shorts). |
| `lib15.js` | `bkk()` blinking, `ztext()` sleeping letters, `mamaReach()` Mama's hand to a point on screen. |
| `audio15.py` | Music styles `mudstomp` and `sockrag` (with a `soft` night version); sounds `bigslap`, `dig`, `cheep`. |
| `render15.cjs`, `make15.sh`, `sheet15.sh`, `capcheck15.py`, `sync15.py` | As the 27 December versions, loading the new files. Then `bash mux12.sh tag <signature time> NAME`. |
| `s31_film.js` | KG-015: `pond()` scrolling pond with reeds, `print_()` giant webbed footprints, `fduck()` duckling in swim flippers, muddy print on the lens. Never reuse the story. |
| `s32_film.js` | KG-016: `balc()` balcony by day, evening, night and dawn, `tree()` bare tree with hanging `sock()`s, `can()`, `stream()`, `remote()`. Never reuse the story. |

Lessons: put a night tint on the background only, never over people, or skin colours change. Do not play digging, pouring or thumping sounds during a spoken word: the speech check on the final mix misses that word. To hide who is there until a reveal, leave the character out of the drawing, not only behind reeds.
