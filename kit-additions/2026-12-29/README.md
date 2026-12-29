# Kit additions, 29 December 2026 (KG-017, KG-018)

Code only. Set up as in `kit-additions/2026-12-28/README.md`, then copy these files on top into the same `v5/` folder. 2D only; never the `3d/` folder.
In the working copy of `cast.js`, give `mama()` the parameters `talk=0,mood='',happyEyes=false` and pass them to its `faceBits({...})`.

| File | What it adds |
|---|---|
| `fits16.js` | Outfits `moonpj` (cream pyjama tee with blue moons, coral shorts) and `melon` (watermelon-pink tee with seeds, green shorts). |
| `lib16.js` | `ducky16()` rubber duck that squashes, `teddy16()` teddy, `say16()` big on-screen words in the caption font, `Ik()` outline. |
| `audio16.py` | Music styles `napsneak` ('full' is a small mambo) and `chairwaltz`; sounds `ducky`, `tip`, `doorc`. `MUTE=16.7-18.9` stops the music between two times. |
| `voice16.py` | As `voice13.py`; runs `fix_<plan file>.py` first if there is one, to repair a single voice clip before the word times are measured. |
| `render16.cjs`, `make16.sh`, `sheet16.sh`, `capcheck16.py`, `sync16.py` | As the 28 December versions. Then `bash mux12.sh tag <signature time> NAME`. |
| `s33_film.js` | KG-017: `bed()` little bed from the front, `inBed()`, `hold()` a small hand holding on, `hall()`, `pTip()` Papa on tiptoe. Never reuse the story. |
| `s34_film.js` | KG-018, COOKIE SERIES: `patch()` the patchwork cloth on any shape, `chair()`, `sofa()`, `toes()` walking bare feet, `patch18()` heap, `ckie(x,y,r,n)` the cookie with n bites missing (always the same places), `arm18()` Mama's arm. **Reuse `patch`, `ckie`, `arm18` and the two on-screen texts in every Cookie episode**; never reuse the story. |

Lessons: a lone "Oof!" is spoken badly; it is cut out of "Oof, Papa!" (`fix_plan_s34.json.py`). "Ah, new chair?" is clear, "Ahh!" is not. Split "One bite. Worth it." into two lines or it has a long gap. Papa s about .7 keeps his head below the captions. Keep pictures and curtain rods below y 800 so captions stay on plain wall.
