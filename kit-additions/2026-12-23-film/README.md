# Kit additions, 23 December 2026 film run (KR-LF-004 "Krishi and the Lost Teddy")

Code only. Use with KRISHI_KIT_v6 + v7 (extract v6, copy v7 files into its `v5/` folder), then copy `kit-additions/2026-12-22/`, `kit-additions/2026-12-23/`, `kit-additions/2026-12-22-film/` and these files into the same `v5/` folder. 2D only; never the `3d/` folder.

| File | What it adds |
|---|---|
| `fits10.js` | New outfit `plum`: plum-purple tee with small yellow stars, mustard shorts (front and side view). Face, hair, skin and body unchanged. |
| `audio10.py` | `audio9.py` plus eight new original cues: `toybox` (music box, pizzicato), `clue` (walking pizzicato bass, vibraphone, snaps), `sandbox` (whistle tune, marimba, claps), `river` (harp ripples, flute, 6/8), `gears` (tuba oom-pah, toy piano, woodblocks), `reunion` (piano, strings, celesta), `picnic` (3/4 musette: organ, clarinet, tambourine), `starry` (celesta and piano lullaby, 3/4). New effect `clink`. |
| `render10.cjs`, `make10.sh` | As the v8/v9 tools, loading `fits9.js`, `fits10.js`, `lib9.js` and `audio10.py`. |
| `voice10.py` | `voice8.py` with its own voice cache (`vcache4.json`). |
| `lf4_tpl.js` | The story as data (56 shots, 7 acts). Never reuse the story. |
| `lf4_draw.js` | Honey the teddy bear (toy prop: clean, muddy, wet), bedroom (day and night, bed with blanket front layer), park with sandpit, slide and Chiku's tree, river bank (water front layer for Gullu standing in water), Bip's workshop (turning gears, drawers, wall screen), home yard with washing line and pegs, picnic blanket; small props (sock, ball, blocks, drum, duck, bucket, spade, shell, glove, coconut, brush, banana, apple, star sticker, tea cup, bread bag, fruit bowl); transitions star, sand, ripple, gear, sock, heart, fade. |
| `lf4_cast.js` | New Krishi modes (`KPX`): dig, toss, think, hugT, carryT, sniffT, waveT, reachUp, bed, pourTea. Mama: bread, carryBowl, pointR, unpeg, tuck. Gullu: bath, think, point, give, take (trunk tip via `gTip`). Chiku: dig, take, hug. Bip: scan, holdB, project (green eyes). Puppy: dig. |
| `lf4_main.js` | Draw order, map of yesterday with numbered pop-ups, Bip's "memory" picture, props in hands, 16:9 subtitles. |
| `lf4_layout.py` | Fits shot lengths to the real voice lengths and writes `lf4_film.js`. |
| `lf4_thumb_src.js`, `sh4.sh` | Thumbnail still; contact-sheet helper. |

Steps (in `v5/`): `python3 lf4_layout.py`, then `export W=1920 H=1080; PRE=1 bash make10.sh lf4_film.js lf4 x`, `python3 asr.py voice/lf4/S*.wav`, stills with `bash sh4.sh tag "t1,t2"`, then `CRF=14 bash make10.sh lf4_film.js lf4 "KR-LF-004"`. Final encode: two-pass x264 to 60-90 MB. Render speed here: about 2 s per second of film (7.7 min film in about 15 min).

Lessons from this run:
- Keep characters clear of washing-line posts and table legs; a post through Krishi's body reads as a mistake.
- Props held up (the glove) must sit above her hands, not at them, or they cover her face during the lift.
- Chiku's high voice: "Yes! I will help you!" and "A blue spade!" are understood; "Let us dig!" and "A spade!" were not. Papa's "Whoa! Sand everywhere!" was heard as "World, send everywhere".
- A teddy held by Krishi needs scale about .5 (origin 88 px below her mid-palm) to read clearly without covering her face.
