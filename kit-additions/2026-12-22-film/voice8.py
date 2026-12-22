# python3 voice4.py plan.json outdir cues.json talk.json -> wav per line, overlap check, srt, 30 Hz mouth curves per character
import json,sys,subprocess,numpy as np,soundfile as sf,os
P=json.load(open(sys.argv[1]));o=sys.argv[2];L=[];C=[];os.makedirs(o,exist_ok=True)
for i,s in enumerate(P['shots'],1):
    for j,v in enumerate(s['vo'],1):
        id=f'S{i:02d}_{j}';L.append({'id':id,'text':v[1],'who':v[2],'speed':v[3] if len(v)>3 and v[3] else .95,'say':v[4] if len(v)>4 else None});C.append({'id':id,'a':s['t0']+v[0],'text':v[1],'who':v[2],'end':s['t0']+s['d']})
import shutil
VC=json.load(open('vcache3.json'));CM={k:x[0] for k,x in VC.items()};CD={k:x[1] for k,x in VC.items()}
need=[l for l in L if l['who']+'|'+l['text'] not in CM or l.get('say')];DUR={}
for l in L:
    k=l['who']+'|'+l['text']
    if l in need: continue
    shutil.copy(CM[k],f"{o}/{l['id']}.wav");DUR[l['id']]=CD[k]
if need:
    json.dump(need,open(o+'/lines.json','w'));subprocess.run([sys.executable,'tts4.py',o+'/lines.json',o],check=True,stdout=subprocess.DEVNULL,stderr=subprocess.DEVNULL);DUR.update(json.load(open(o+'/dur.json')))
json.dump(DUR,open(o+'/dur.json','w'))
D=json.load(open(o+'/dur.json'));n=int(P['dur']*30)+3;T={}
for k,c in enumerate(C):
    c['v']=c['a']+D[c['id']];nx=C[k+1]['a'] if k+1<len(C) else 1e9
    if c['v']>min(nx+.02,c['end']+.35): print('OVERLAP %s %.2f-%.2f next %.2f shotend %.2f %s'%(c['id'],c['a'],c['v'],nx,c['end'],c['text']))
    c['b']=min(c['v']+.45,nx-.03,max(c['end'],c['v']))
    x,sr=sf.read(f"{o}/{c['id']}.wav");w=int(sr/30);e=np.array([np.sqrt(np.mean(x[i:i+w]**2)) for i in range(0,len(x)-w,w)]);e=np.clip(e/np.percentile(e,92),0,1)**.7
    e=np.convolve(np.pad(e,1),[.22,.56,.22],'valid');q=T.setdefault(c['who'],[0]*n);z=int(round(c['a']*30))
    for i,v in enumerate(e):
        if z+i<n:q[z+i]=round(float(v),2)
json.dump(C,open(sys.argv[3],'w'));json.dump(T,open(sys.argv[4],'w'))
f=lambda t:f'{int(t//3600):02d}:{int(t//60%60):02d}:{int(t%60):02d},{int(t%1*1000):03d}'
open(sys.argv[3].replace('.json','.srt'),'w').write('\n'.join(f"{i}\n{f(c['a'])} --> {f(c['b'])}\n{c['text']}\n" for i,c in enumerate(C,1)))
print('lines',len(C),'speech',round(sum(D.values()),1),'of',P['dur'])
