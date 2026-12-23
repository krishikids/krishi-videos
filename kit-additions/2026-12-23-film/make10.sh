#!/bin/bash
# bash make4.sh <film.js> <tag> "<out name>"   SKIP=1 reuses the rendered picture
set -e; export NODE_PATH=$(npm root -g); F="$1";T="$2";O="$3"; mkdir -p out voice
node render10.cjs $F plan plan_$T.json; python3 voice10.py plan_$T.json voice/$T cues_$T.json talk_$T.json; python3 audio10.py plan_$T.json cues_$T.json voice/$T $T.wav
[ -n "$PRE" ] && exit 0
[ -n "$SKIP" ] || CUES=cues_$T.json TALK=talk_$T.json node render10.cjs $F full $T.mp4 | tail -1
L=$(ffmpeg -hide_banner -i $T.wav -af loudnorm=I=-14:TP=-1.5:LRA=11:print_format=json -f null - 2>&1 | sed -n '/^{/,/^}/p')
g(){ echo "$L" | python3 -c "import json,sys;print(json.load(sys.stdin)['$1'])"; }
ffmpeg -y -loglevel error -i $T.mp4 -i $T.wav -c:v copy -af "loudnorm=I=-14:TP=-1.5:LRA=11:measured_I=$(g input_i):measured_TP=$(g input_tp):measured_LRA=$(g input_lra):measured_thresh=$(g input_thresh),aresample=48000" -c:a aac -b:a 192k -movflags +faststart -shortest "out/$O.mp4"
cp cues_$T.srt "out/$O.srt"; ffprobe -v error -show_entries stream=codec_name,width,height,r_frame_rate,duration -of compact "out/$O.mp4"
ffmpeg -hide_banner -i "out/$O.mp4" -vf blackdetect=d=0.1,freezedetect=n=0.0005:d=1.5 -af ebur128=peak=true -f null - 2>&1 | grep -E "black_start|freeze_start|I:  |Peak:" | tail -8; ls -la "out/$O.mp4"
