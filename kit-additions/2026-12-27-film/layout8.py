# fits every shot to the real voice lengths -> f8_time.js ; voices cached in vc8.json
import json,subprocess,sys,os,hashlib
import re
raw=json.loads(subprocess.run(['node','-e',open('f8_script.js').read()+';console.log(JSON.stringify(SCRIPT))'],capture_output=True,text=True,check=True).stdout)
for r in raw: r.insert(1,0); [v.__setitem__(1,v[1].replace('*','')) for v in r[4]]
VC=json.load(open('vc8.json')) if os.path.exists('vc8.json') else {}
SP=json.load(open('say8.json')) if os.path.exists('say8.json') else {}
os.makedirs('vo',exist_ok=True);miss=[]
for r in raw:
    for v in r[4]:
        k=v[0]+'|'+v[1]
        if k not in VC and k not in [m['k'] for m in miss]:
            o=SP.get(k,{});miss.append({'k':k,'id':hashlib.md5(k.encode()).hexdigest()[:10],'who':v[0],'text':o.get('say',v[1]),'speed':o.get('speed',.93)})
if miss:
    json.dump(miss,open('vo/miss.json','w'));subprocess.run([sys.executable,'v5/tts4.py','vo/miss.json','vo'],check=True,capture_output=True);d=json.load(open('vo/dur.json'))
    import soundfile as sf
    from trim8 import clean
    for m in miss:
        f='vo/'+m['id']+'.wav';x,sr=sf.read(f);x=clean(x,sr)
        if m['text'].startswith('Five'):   # count-down: spread the words evenly
            import numpy as np
            w_=[subprocess.run([sys.executable,'v5/tts4.py','vo/cnt.json','vo/cnt'],check=True,capture_output=True)] if False else 0
            from cnt8 import build
            x,off=build(sr);open('f8_cnt.js','w').write('const CNT='+json.dumps(off)+';\n')
        sf.write(f,x,sr);VC[m['k']]=[f,round(len(x)/sr,2)]
    json.dump(VC,open('vc8.json','w'),indent=0);print('new',len(miss))
T={};tot=0
for r in raw:
    t=.35;V=[]
    for v in r[4]:
        t+=(v[2] if len(v)>2 else 0);d=VC[v[0]+'|'+v[1]][1];V.append([round(t,2),round(t+d,2)]);t+=d+.3
    d=round(max(r[2],(V[-1][1]+.75) if V else 0),2);T[r[0]]={'d':d,'V':V};tot+=d
open('f8_time.js','w').write('const TM='+json.dumps(T)+';\n');print('shots',len(raw),'total %.1f'%tot,'speech %.1f'%sum(b-a for x in T.values() for a,b in x['V']))
