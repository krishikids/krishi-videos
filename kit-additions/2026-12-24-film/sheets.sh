# bash sheets.sh film.js plan.json prefix frac  -> sheet_<prefix><g>.jpg, 20 shots per sheet
export NODE_PATH=$(npm root -g) W=1920 H=1080
T=$(python3 -c "
import json;P=json.load(open('$2'));print(','.join('%.2f'%(s['t0']+s['d']*$4) for s in P['shots']))")
rm -f st/$3_*; node render11.cjs $1 still $T st/$3_ 2>&1 | grep -v '^$' | head -3
python3 - "$T" $3 <<'PY'
import subprocess,sys
T=sys.argv[1].split(',');p=sys.argv[2]
for g in range((len(T)+19)//20):
    fs=['st/%s_%s.jpg'%(p,t) for t in T[g*20:(g+1)*20]]
    subprocess.run(['montage',*fs,'-tile','5x','-geometry','384x216+2+2','sheet_%s%d.jpg'%(p,g)])
PY
