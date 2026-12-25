#!/bin/bash
# bash mux12.sh <tag> <signature start seconds> "<out name>"  : mixes the Krishi signature tune into <tag>.wav (music dipped under it), then loudness-normalises and muxes like make9.sh
set -e;T=$1;S=$2;O=$3
python3 - "$T.wav" krishi_signature.wav "$S" "${T}_sig.wav" <<'PY'
import sys,numpy as np,soundfile as sf
x,sr=sf.read(sys.argv[1]);g,sr2=sf.read(sys.argv[2]);assert sr==sr2;s=float(sys.argv[3]);i=int(s*sr)
if g.ndim==1:g=np.stack([g,g],1)
n=min(len(g),len(x)-i);d=np.ones(len(x));w=int(.15*sr)
d[max(0,i-w):i+n]=.6;d=np.convolve(d,np.ones(w)/w,'same')
x=x*d[:,None];x[i:i+n]+=g[:n]*.55;x*=min(1,.97/abs(x).max());sf.write(sys.argv[4],x,sr)
PY
L=$(ffmpeg -hide_banner -i ${T}_sig.wav -af loudnorm=I=-14:TP=-1.5:LRA=11:print_format=json -f null - 2>&1 | sed -n '/^{/,/^}/p')
g(){ echo "$L" | python3 -c "import json,sys;print(json.load(sys.stdin)['$1'])"; }
ffmpeg -y -loglevel error -i $T.mp4 -i ${T}_sig.wav -c:v copy -af "loudnorm=I=-14:TP=-1.5:LRA=11:measured_I=$(g input_i):measured_TP=$(g input_tp):measured_LRA=$(g input_lra):measured_thresh=$(g input_thresh),aresample=48000" -c:a aac -b:a 192k -movflags +faststart -shortest "out/$O.mp4"
ffmpeg -hide_banner -i "out/$O.mp4" -af ebur128=peak=true -f null - 2>&1 | grep -E "I:  |Peak:" | tail -2; ls -la "out/$O.mp4"
