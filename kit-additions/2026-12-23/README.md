# Kit additions, 23 December 2026 (KG-003, KG-004)

Code only. Use with KRISHI_KIT_v6 + v7 (extract v6, copy v7 files into its `v5/` folder), then copy `kit-additions/2026-12-22/*` and these files into the same `v5/` folder. 2D only; never the `3d/` folder.

| File | What it adds |
|---|---|
| `fits9.js` | Two new outfits. `sprout`: leaf-green tee with white daisies, denim-navy shorts. `pumpkin`: pumpkin-orange tee with cream dots, olive shorts. Face, hair, skin and body unchanged. |
| `lib9.js` | `palmS(q,'N'|'F')`: screen position of Krishi's near/far palm in side view, so props (a wagon handle, a rope) can follow her hand. |
| `audio9.py` | `audio8.py` plus two new original music styles: `splash` (toy piano, walking upright bass, bubble pops, snaps) and `meadow` (strummed ukulele, glockenspiel, soft bass, brushes). New sound effects: `tap`, `bubbles`, `scrub`, `towel`, `clunk`, `roll`, `clickon`, `crunch`, `squish`. |
| `render9.cjs` | `render8.cjs` that also loads `fits9.js` and `lib9.js`. |
| `make9.sh`, `sheet9.sh` | As `make8.sh` / `sheet7.sh`, using `render9.cjs`, `audio9.py` and `voice4.py` (voice8.py needs the film voice cache). |
| `s21_film.js` | KG-003 "How to Wash Your Hands" (garden mud pies, aqua bathroom basin, step badges, fast-forward 20 s timer). Never reuse the story. |
| `s22_film.js` | KG-004 "The Wobbly Wagon Wheel" (autumn park, red wagon, Gullu lift, Chiku wheel, thank-you moral). Never reuse the story. |

Lessons from this run:
- Badges and timers must be drawn in screen space after `cam()`, or the zoom pushes them off the frame.
- Front-view arms with `aL/aR` about 22 and `bL/bR` about -72 bring both hands together in front of her tummy (washing, holding a towel).
- Pose `aL:150,bL:200` puts a hand over her eye in close-ups; use about 140/165 for "hands up".
- Draw falling leaves or bubbles behind the characters (inside the background), or they cross faces.
- The sandbox runs x264 at veryfast CRF 18, so a 52 s short came out at 38 MB; a 2-pass re-encode at 3300 kbit/s gives about 23 MB with clean picture.
- Speech recognition mishears "Four:" at the start of a line as "or"; "Number four:" is clear.
