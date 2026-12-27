# plan -> per-line wavs, cues8.json (subtitles), talk8.json (30 Hz mouths), KR-LF-008.srt. Times = measured start and end of each final voice clip
import json,shutil,re,numpy as np,soundfile as sf,os,subprocess
P=json.load(open('plan8.json'));VC=json.load(open('vc8.json'));os.makedirs('v8',exist_ok=True);C=[];n=int(P['dur']*30)+3;T={}
R=json.loads(subprocess.run(['node','-e',open('f8_script.js').read()+';console.log(JSON.stringify(SCRIPT))'],capture_output=True,text=True).stdout)
marks={r[0]:[v[1] for v in r[3]] for r in R}
for s in P['shots']:
    for j,v in enumerate(s['vo']):
        id=s['id']+str(j);mk=marks[s['id']][j];tx=mk.replace('*','');p,d=VC[v[2]+'|'+tx];shutil.copy(p,f'v8/{id}.wav');x,sr=sf.read(p);k=np.where(abs(x)>.02)[0];a=s['t0']+v[0];C.append(dict(id=id,a=a+k[0]/sr,clip=a,v=a+k[-1]/sr,text=tx,mark=mk,who=v[2],end=s['t0']+s['d']))
for k,c in enumerate(C):
    nx=C[k+1]['a'] if k+1<len(C) else P['dur'];c['b']=min(max(c['v']+.35,c['a']+1.05,c['a']+len(c['text'])/15+.02),nx-.05,P['dur']-.05)
    cps=len(c['text'])/(c['b']-c['a'])
    if cps>15.2 or c['b']-c['a']<1: print('READ',c['id'],round(cps,1),round(c['b']-c['a'],2),c['text'])
    x,sr=sf.read(f"v8/{c['id']}.wav");w=int(sr/30);e=np.array([np.sqrt(np.mean(x[i:i+w]**2)) for i in range(0,len(x)-w,w)]);e=np.clip(e/np.percentile(e,92),0,1)**.7;e=np.convolve(np.pad(e,1),[.22,.56,.22],'valid');q=T.setdefault(c['who'],[0]*n);z=int(round(c['clip']*30))
    for i,v in enumerate(e):
        if z+i<n:q[z+i]=round(float(v),2)
json.dump(C,open('cues8.json','w'));json.dump(T,open('talk8.json','w'))
def f(t): ms=int(round(t*1000));return '%02d:%02d:%02d,%03d'%(ms//3600000,ms//60000%60,ms//1000%60,ms%1000)
def wrap(s,n=38):
    o=['']
    for w in s.split():
        if len((o[-1]+' '+w).strip())>n:o.append('')
        o[-1]=(o[-1]+' '+w).strip()
    return o
for c in C: assert len(wrap(c['text']))<=2
open('KR-LF-008.srt','w',encoding='utf-8').write('\n'.join(f"{i+1}\n{f(c['a'])} --> {f(c['b'])}\n"+'\n'.join(wrap(c['text']))+'\n' for i,c in enumerate(C)))
hl=[m for c in C for m in re.findall(r'\*(\w+)\*',c['mark'])];print('lines',len(C),'highlights',hl)
sh={s['id']:s for s in P['shots']};json.dump([sh['mine']['t0']+sh['mine']['vo'][0][0]+.75,sh['wheel']['t0']+.1],open('sig8.json','w'))
