# plan -> per-line wavs (cached), cues.json (subtitles), talk.json (30 Hz mouth curves), srt
import json,shutil,numpy as np,soundfile as sf,os
P=json.load(open('plan7.json'));VC=json.load(open('vc7.json'));os.makedirs('v7',exist_ok=True);C=[];n=int(P['dur']*30)+3;T={}
for s in P['shots']:
    for j,v in enumerate(s['vo']):
        id=s['id']+str(j);p,d=VC[v[2]+'|'+v[1]];shutil.copy(p,f'v7/{id}.wav');C.append({'id':id,'a':s['t0']+v[0],'v':s['t0']+v[0]+d,'text':v[1],'who':v[2],'end':s['t0']+s['d']})
for k,c in enumerate(C):
    nx=C[k+1]['a'] if k+1<len(C) else 1e9;assert c['v']<=min(nx,c['end']),c;c['b']=min(c['v']+.4,nx-.03,c['end'])
    x,sr=sf.read(f"v7/{c['id']}.wav");w=int(sr/30);e=np.array([np.sqrt(np.mean(x[i:i+w]**2)) for i in range(0,len(x)-w,w)]);e=np.clip(e/np.percentile(e,92),0,1)**.7;e=np.convolve(np.pad(e,1),[.22,.56,.22],'valid');q=T.setdefault(c['who'],[0]*n);z=int(round(c['a']*30))
    for i,v in enumerate(e):
        if z+i<n:q[z+i]=round(float(v),2)
json.dump(C,open('cues7.json','w'));json.dump(T,open('talk7.json','w'))
sh={s['id']:s for s in P['shots']};json.dump([sh['found']['t0']+.45,sh['sunrise']['t0']+.35],open('sig7.json','w'));print('lines',len(C))
