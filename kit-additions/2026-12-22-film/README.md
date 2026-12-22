# Kit additions, 22 December 2026 film run (KR-LF-003 "Krishi's Surprise for Mama")

Code only. Use with KRISHI_KIT_v6 + v7 (extract v6, copy v7 files into its `v5/` folder), then copy `kit-additions/2026-12-22/` and these files into the same `v5/` folder. 2D only; never the `3d/` folder.

| File | What it adds |
|---|---|
| `fits8.js` | New outfit `party`: sunny-yellow tee with small coral hearts, teal shorts (front and side view). Face, hair, skin and body unchanged. |
| `audio8.py` | `audio7.py` plus five new original music styles: `polka` (pizzicato oom-pah, clarinet, glockenspiel), `bossa` (nylon guitar, flute, shaker), `hush` (ticking clock, low pizzicato, celesta), `disco` (four-on-the-floor, slap bass, synth brass), `lullaby` (harp, soft clarinet). |
| `render8.cjs`, `make8.sh`, `sheet8.sh` | As the v7 tools, loading `fits8.js` and `audio8.py`. `CRF` environment variable sets the picture quality of the intermediate render (default 21). |
| `voice8.py` | `voice4.py` that reuses voice lines already made by the layout tool (`vcache3.json`) instead of synthesising them again (saves about 15 minutes per long film). |
| `lf3_tpl.js` | The story as data (59 shots, 8 acts). Never reuse the story. |
| `lf3_draw.js` | New places and props: kitchen (fridge, calendar, oven, sink, step stool), craft room, home garden with flower beds and Chiku's tree, living room (sofa, curtain, door, light switch, balloons, streamers, HAPPY BIRTHDAY bunting), cake in many states (pan, whole, broken, cake mountain, smiling face, candles and smoke), card, bouquet, basket, balloon pump, surprise list board. |
| `lf3_cast.js` | Performance modes: Krishi `KP()` returns her pose so props can sit in her hands (`KH`, `KM`); new modes stir, pour, wash, draw, pick, carry, give, sniff, step back, worried, surprise, sitSofa. New modes for Papa (crack, oven, pump, switch, candle, dance), Mama (walk in and out, oh, read, hug, blow, sit), Gullu (blow, spray, hide), Chiku (drop, pick, wet, peek), Bip (roll, draw, sprinkle, reach, dance), puppy (sniff, sad, chaseUp, eat). |
| `lf3_main.js` | Draw order, props, act transitions (heart, whisk, crayon, petal, balloon, star, fade), on-screen list pop-up, 16:9 subtitles. |
| `lf3_layout.py` | Fits shot lengths to the real voice lengths and writes `lf3_film.js`; voices cached in `vcache3.json`. |
| `lf3_thumb_src.js` | Thumbnail still. |

Steps (in `v5/`): `python3 lf3_layout.py`, then `export W=1920 H=1080; PRE=1 bash make8.sh lf3_film.js lf3 x`, `python3 asr.py voice/lf3/S*.wav`, stills with `CUES=cues_lf3.json TALK=talk_lf3.json node render8.cjs lf3_film.js still 1,2,3 st_`, then `CRF=14 bash make8.sh lf3_film.js lf3 "KR-LF-003"`. Final encode: two-pass x264 to 60-90 MB.

Lessons from this run:
- Papa and Mama arms: `a` is the upper arm (0 down, + outward), `b` the forearm direction (0 down, negative points inward). Holding something in front: about a 20, b -70. Krishi: a 30, b -55.
- Tables for Krishi must be low (top at GY-170) or bowls and cakes cover her chin.
- Chiku's high voice is only understood on very short words ("Oh no!", "For you, Mama!"). Krishi: "secret", "Quick", "How, Papa?" were misheard; use plain alternatives.
- A character hiding behind a curtain must stick out past its edge, or viewers cannot see the joke.
