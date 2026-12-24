# Kit additions, 24 December 2026 film run (KR-LF-006 "Who Took It? The Great Picnic Mystery")

Code only. Use with KRISHI_KIT_v6 + v7 (extract v6, copy v7 files into its `v5/` folder), then copy `kit-additions/2026-12-22/`, `kit-additions/2026-12-22-film/`, `kit-additions/2026-12-23/`, `kit-additions/2026-12-23-film/`, `kit-additions/krishi-signature/` and these files into the same `v5/` folder. 2D only; never the `3d/` folder.

| File | What it adds |
|---|---|
| `fits11.js` | New outfit `cherry`: cream tee with small red cherries, denim-blue shorts (front and side view). Face, hair, skin and body unchanged. |
| `lib11.js` | `papaReach()` / `papaHand()` arm helpers (copied from `kit-additions/2026-12-24/lib10.js`) so Papa's hands hold props. |
| `render11.cjs`, `make11.sh`, `voice11.py` | As the v10 film tools, also loading `fits11.js` and `lib11.js`; voice cache `vcache6.json`. |
| `audio11.py` | `audio10.py` plus six new original cues: `sunny` (ukulele, ocarina, D), `tiptoe3` (sneaky pizzicato and clarinet, E minor), `pondjig` (6/8 flute jig, G), `blossom` (3/4 harp and ocarina, F), `playpark` (balafon, walking bass, claps, B-flat), `treetop` (brass, strings, celesta celebration, C). |
| `sigmix.py` | Mixes the unchanged Krishi signature tune at several reveal times (music dipped under it). |
| `lf6_tpl.js` | The story as data (60 shots, 5 mini-episodes). Never reuse the story. |
| `lf6_draw.js` | Picnic meadow (moods `sun`, `flower`, `gold`), the big old tree, props (sandwich, star sandwiches, parasol open and closed, lemonade jug and cups, cake and cake box, picnic basket, banana peels, monkey footprints, elephant footprint, smiley leaf, big leaf, butterfly, ball, bushes, reeds, gingham blanket, blanket lump with Papa's shoes, bunting), the curly-tail grab (`grabD`), flying parasol, Chiku's surprise picnic (`partyD`), title card, transitions leaf, petal, peel. |
| `lf6_cast.js` | New poses: Krishi join-in (`bino`: point left, point right, shrug), `cheeks`, `hugC`, `giveR`; Papa `holdS`/`holdStar` (bite and chomp), `empty` (palms-up shrug), `bino`, `tip`, `up`, `carryP`, `slide` (down the park slide), `brow`, `sneeze`, `hugF`; Mama `pourJ`, `waveM`, `holdC`, `cheekM`, `kneelM`, `bino`, `hugF`; Chiku `pop`, `bino`, `sorry`, `present`, `giggle`; Gullu `leaf` (leaf umbrella), `bino`. |
| `lf6_main.js` | Draw order, held props, clues, 16:9 subtitles. |
| `lf6_layout.py` | Fits shot lengths to the real voice lengths and writes `lf6_film.js`. |
| `lf6_thumb_src.js`, `sheets.sh` | Thumbnail overlay; contact-sheet helper. |

Steps (in `v5/`): `python3 lf6_layout.py`, `export W=1920 H=1080; PRE=1 bash make11.sh lf6_film.js lf6 x`, `python3 asr.py voice/lf6/S*.wav`, stills with `bash sheets.sh lf6_film.js plan_lf6.json f .55`, then render in sections (`FROM`/`TO` frames, `CRF=14`), join, `python3 sigmix.py lf6.wav krishi_signature.wav sig_times.json lf6_sig.wav`, loudness -14 LUFS, two-pass x264 to 60-90 MB. Render speed here: about 2 s per second of film.

Lessons from this run:
- The rigs cannot reach the eyes or forehead (hands end up behind the ears or on top of the head), so "binocular" or "hand over eyes" gestures fail. Point left, point right, shrug reads clearly and children can copy it.
- `kneel`, `carry` and Mama's default hold poses press both hands on the tummy: override the arms (for example `aL:45,bL:100,aR:45,bR:100`, palms up) whenever nothing is held.
- On the park slide platform (y 470) Papa only fits in frame at scale about .34 with the camera at zoom 1; grow him back to .5 as he slides down.
- Speech checker: Krishi's "Shh!" turns into noise, and "Look, look! Who took it?" was heard as "who took at him"; "Look, look, who took it?" is clear. Chiku's "Surprise! It is me!" and "It was me!" are clear; "It is me!" alone and "Look, look! I took it!" were not. Bip is clear with "I see ..." and unclear with "Found! ...". "Cake for Gullu! Cake for Bip!" from Krishi was not understood; "Cake for everyone!" is.
- Put the signature tune in a speech gap: `sigAfter` (2 s after the end of a line) instead of a fixed time.
