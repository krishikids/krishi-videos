#!/bin/bash
# PRE=1 bash make18.sh film.js tag : voices, word timings, captions, music.   bash make18.sh film.js tag : also renders the picture. Then: bash mux12.sh tag <signature s> NAME
set -e; export NODE_PATH=$(npm root -g); F="$1";T="$2"; mkdir -p out voice
node render18.cjs $F plan plan_$T.json; python3 voice16.py plan_$T.json voice/$T cues_$T.json talk_$T.json caps_$T.json $T.srt; python3 audio18.py plan_$T.json cues_$T.json voice/$T $T.wav
[ -n "$PRE" ] || CUES=caps_$T.json TALK=talk_$T.json node render18.cjs $F full $T.mp4 | tail -1
