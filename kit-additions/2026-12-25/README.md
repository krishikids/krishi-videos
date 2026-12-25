# Kit additions, 25 December 2026 (KG-009, KG-010)

Code only. Use with KRISHI_KIT_v6 + v7 (extract v6, copy v7 files into its `v5/` folder), then copy `kit-additions/2026-12-22/*`, `2026-12-22-film/fits8.js`, `2026-12-23/*`, `2026-12-24/*` and these files into the same `v5/` folder, plus `krishi-signature/krishi_signature.wav`. 2D only; never the `3d/` folder.

| File | What it adds |
|---|---|
| `fits12.js` | Two new outfits. `clementine`: orange winter coat, cream collar, purple boots (front and side view). `cloudy`: violet tee with white clouds, lime shorts. Face, hair, skin and body unchanged. |
| `audio12.py` | `audio9.py` plus two original music styles: `snowhop` (winter hop: pizzicato, wooden flute, celesta) and `lumpwalk` (sneaky low clarinet, bongos, toy piano). New sounds: `chatter`, `flump`, `patpat`. |
| `render12.cjs`, `make12.sh`, `sheet12.sh`, `mux12.sh` | As the 24 December versions, loading the new files. |
| `s25_film.js` | KG-009 "The Tree Is Cold!": `fir()` a little tree with a bauble face that can shiver, wave and wear scarf, hat, mittens and jumper; `papaTree()` Papa in tinsel and baubles; snowy yard. Never reuse the story. |
| `s26_film.js` | KG-010 "What Is Under the Blanket?": `lump()` a patchwork blanket with bumps and walking feet; `reach()` Mama's teal-sleeved arm; sunny living room. Never reuse the story. |
| `cover_s25.js`, `cover_s26.js` | Cover pictures (`NOSUB=1 node render12.cjs cover_s25.js still 0.3 cov_`). |

Lessons from this run:
- Draw star bursts and shiver marks BEFORE the characters: in front, a single star can land on a face.
- In side view, raised arms cross Krishi's face; carry big props in front of her at chest height instead.
- Speech checker: Krishi's "A hat!" and "leaf" are misheard; "You need a hat!" and "Are you hungry?" are clear.
- With a zoomed-out wide opening, start shot 2 as a close-up so a face fills the screen before 5 seconds.
