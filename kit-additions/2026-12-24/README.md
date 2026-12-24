# Kit additions, 24 December 2026 (KG-007, KG-008)

Code only. Use with KRISHI_KIT_v6 + v7 (extract v6, copy v7 files into its `v5/` folder), then copy `kit-additions/2026-12-22/*`, `kit-additions/2026-12-22-film/fits8.js`, `kit-additions/2026-12-23/*` and these files into the same `v5/` folder, plus `kit-additions/krishi-signature/krishi_signature.wav`. 2D only; never the `3d/` folder.

| File | What it adds |
|---|---|
| `fits10.js` | Two new outfits. `jumper`: cranberry-red top with white snowflakes, forest-green shorts. `peach`: peach tee with sky-blue stars, teal shorts. Also `flake(x,y,r)` snowflake helper. Face, hair, skin and body unchanged. |
| `lib10.js` | Series helpers: `qcard()` the fixed question-card style (cream card, raspberry outline, "?" badge) and `seriesSub()` (question line as a card, other lines as captions at y 380); `papaReach(p,side,x,y)` arm IK so Papa's hands hold props; `papaHand()`; `snowIn()` snow through a window. |
| `render10.cjs` | `render9.cjs` that also loads `fits10.js` and `lib10.js`; x264 veryfast. |
| `make10.sh`, `sheet10.sh` | As `make9.sh` / `sheet9.sh`, using `render10.cjs`. |
| `mux10.sh` | `bash mux10.sh <tag> <seconds> "<name>"`: mixes the unchanged Krishi signature tune in at the reveal (music dipped under it), then -14 LUFS and faststart. |
| `s23_film.js` | KG-007 "Who Took My Present?" (Christmas living room, walking present box, taped-up Papa, Chiku as the present). Never reuse the story. |
| `s24_film.js` | KG-008 "Papa Tries Rolling a Round Roti" (kitchen counter, rolling pin, sock / jump-rope / hat rotis, bowl trick). Never reuse the story. |

Lessons from this run:
- `cam()` must be used even when the zoom is exactly 1, or the camera centre is ignored on that frame (the first frame jumped).
- The speech checker mishears very short lines ("Hey!", "Puppy?", "Papa?"); "Puppy, was it you?" and "Oh no!" are clear. Chiku's "Surprise!" is swallowed by his high voice; "It is me!" is clear.
- Papa behind a counter: put his feet off-screen (y about 1880 at scale 0.8) so his shoulders sit just above the counter and his hands can reach a board.
- Keep held props (a roti, a rope) below Papa's chin or beside his head, never across a face.
