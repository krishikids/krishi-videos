# Kit additions, 22 December 2026 (KG-001, KG-002)

Code only. Use with KRISHI_KIT_v6 + v7 (extract v6, copy v7 files into its `v5/` folder), then copy these files into the same `v5/` folder. 2D only; never the `3d/` folder.

| File | What it adds |
|---|---|
| `fits7.js` | Two new outfits. `tropic`: aqua tee with white leaf prints, coral-red shorts. `berry`: raspberry dress with white dots and a butter-yellow band. Face, hair, skin and body unchanged. |
| `audio7.py` | `audio6.py` plus two new original music styles: `savanna` (balafon riff, udu pot drum, shaker, whistle, G pentatonic) and `raindrop` (felt piano, music box, warm pad). New sound effects: `pant`, `spray`, `flap`, `whine`, `pour`. |
| `render7.cjs` | `render6.cjs` that also loads `fits7.js`; encodes with x264 preset medium, CRF 21 so 30-60 s shorts stay under 25 MB. |
| `make7.sh`, `sheet7.sh` | As `make6.sh` / `sheet6.sh`, using `render7.cjs` and `audio7.py`. |
| `s19_film.js` | KG-001 "Why Does Gullu Flap His Ears?" (hot yard, Gullu, puppy, water tub, leaf fan, recap badges). Never reuse the story. |
| `s20_film.js` | KG-002 "The Puppy's Water Bowl" (rainy living room, Mama, Bip, puppy, jug pouring, rainbow window). Never reuse the story. |

Steps (in `v5/`): `bash ../setup.sh` once, `ln -sfn ../dl dl` if needed, then
`PRE=1 bash make7.sh sN_film.js sN x` (voices + overlap check), `python3 asr.py voice/sN/S*.wav`,
`CUES=cues_sN.json TALK=talk_sN.json bash sheet7.sh sN_film.js sN 0.5,2,...` (look at the stills), and
`bash make7.sh sN_film.js sN "KG-00N"`.

Lessons from this run:
- Run renders one at a time with plain `nohup bash -c "..." &`. `setsid ... &` returns at once, so a second launch can write the same file twice and corrupt it.
- Kokoro reads "Flap! Pant! Spray!" badly; a calm list ("Flap, pant and spray!") on its own line is clear.
- Bip is full size by default (about 840 px); scale him to about 0.5-0.62 next to Krishi (see `B()` in `s20_film.js`).
- Put a dog's bowl beside the puppy, not in front of his feet, or he looks as if he sits in it.
