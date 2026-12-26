# Kit additions, 26 December 2026 (KG-011, KG-012)

Code only. Set up as in `kit-additions/2026-12-25/README.md` (v6 + v7 + all earlier short additions + `fits8.js` + the signature WAV in one `v5/` folder), then copy these files on top. 2D only; never the `3d/` folder.
One extra free download for word timing, into `dl/`: `sherpa-onnx-nemo-parakeet_tdt_ctc_110m-en-36000-int8.tar.bz2` from the k2-fsa/sherpa-onnx `asr-models` release.

| File | What it adds |
|---|---|
| `voice13.py` | Voices as before, then the start time of every word measured on the final voice files (high voices are slowed to natural pitch so they are heard correctly). Writes `caps_<tag>.json` and the SRT. In a script line, `*word*` highlights and `|` forces a new caption. Prints OVERLAP and ESTIMATED warnings. |
| `lib13.js` | `capSub()` the caption style: Fredoka Bold 88 px, cream with dark outline, word by word, fixed place near y 352. Keep heads below about y 460. |
| `fredoka700.woff2` | Caption font (SIL Open Font License, licence included). |
| `render13.cjs`, `make13.sh`, `sheet13.sh` | As before, with captions. `PRE=1 bash make13.sh film.js tag` for voices and music only; without PRE it also renders (about 50 s). Then `bash mux12.sh tag <signature time> NAME`. |
| `capcheck.py`, `sync.py` | Checks on the finished MP4: one frame for every caption, and captions against the speech in its audio. |
| `fits13.js` | Outfits `poppy` (orange tee, cream dots, blue shorts) and `glow` (lemon tee, purple stars, magenta shorts). |
| `audio13.py` | Music styles `hoedown` and `roofdisco`; sounds `tick`, `scratch`, `strain`. |
| `s27_film.js`, `s28_film.js`, `cover_*.js` | The two films and covers. Never reuse the stories. |

Lessons: "Pull!" and "Freeze!" alone are spoken badly; "Pull hard, Gullu!" and "Now freeze!" are clear. Draw flying leaves and confetti BEFORE the characters. Sitting side view (SIT) needs Y about 50 lower than the ground line.
