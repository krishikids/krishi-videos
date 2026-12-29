# python3 voice13.py plan.json outdir cues.json talk.json caps.json out.srt   (26 Dec 2026)
# Voices as voice4.py, then WORD TIMES measured on the final voice files with a free CTC speech recogniser (sherpa-onnx parakeet 110m).
# Text marks: *word* = highlighted, | = force a new caption. Spoken text never contains the marks.
import json,sys,subprocess,re,difflib,numpy as np,soundfile as sf,os,sherpa_onnx as so
P=json.load(open(sys.argv[1]));o=sys.argv[2];os.makedirs(o,exist_ok=True);L=[];C=[]
clean=lambda s:re.sub(r'\s+',' ',re.sub(r'[*|]',' ' if 0 else '',s)).strip()
for i,s in enumerate(P['shots'],1):
    for j,v in enumerate(s['vo'],1):
        id=f'S{i:02d}_{j}';say=v[4] if len(v)>4 and v[4] else None
        L.append({'id':id,'text':clean(v[1]),'who':v[2],'speed':v[3] if len(v)>3 and v[3] else .95,'say':say});C.append({'id':id,'a':s['t0']+v[0],'text':clean(v[1]),'raw':v[1],'who':v[2],'end':s['t0']+s['d']})
key=json.dumps(L);old=open(o+'/lines.json').read() if os.path.exists(o+'/lines.json') and os.path.exists(o+'/dur.json') else ''
if key!=old:
    open(o+'/lines.json','w').write(key);subprocess.run([sys.executable,'tts4.py',o+'/lines.json',o],check=True,stdout=subprocess.DEVNULL,stderr=subprocess.DEVNULL)
if os.path.exists('fix_'+sys.argv[1]+'.py'): subprocess.run([sys.executable,'fix_'+sys.argv[1]+'.py',o],check=True)
D=json.load(open(o+'/dur.json'));n=int(P['dur']*30)+3;T={}
PIT={'k':1.4,'e':1.4,'r':1.3,'c':1.75,'o':.94,'s':1.75}
d='dl/sherpa-onnx-nemo-parakeet_tdt_ctc_110m-en-36000-int8/'
R=so.OfflineRecognizer.from_nemo_ctc(model=d+'model.int8.onnx',tokens=d+'tokens.txt',num_threads=2)
nz=lambda w:re.sub(r"[^a-z0-9']",'',w.lower())
caps=[]
for k,c in enumerate(C):
    x,sr=sf.read(f"{o}/{c['id']}.wav",dtype='float32');dur=len(x)/sr;c['v']=c['a']+D[c['id']]
    nx=C[k+1]['a'] if k+1<len(C) else 1e9
    if c['v']>nx+.02 or c['v']>c['end']+.3: print('OVERLAP',c['id'],round(c['a'],2),round(c['v'],2),'next',round(nx,2),'shotend',round(c['end'],2),c['text'])
    p=PIT.get(c['who'],1);pad=np.zeros(int(sr/p*.3),'float32')      # play it back at natural adult pitch so the recogniser hears it clearly
    st=R.create_stream();st.accept_waveform(int(sr/p),np.concatenate([pad,x,pad]));R.decode_stream(st);r=st.result
    hw=[];
    for tok,t in zip(r.tokens,r.timestamps):
        t=max(0,(t-.3)/p)
        if tok.startswith(('▁',' ')) or not hw: hw.append([tok.strip('▁ '),t])
        else: hw[-1][0]+=tok
    W=[w for w in c['raw'].replace('|',' | ').split()];S=[w for w in W if w!='|'];sw=[nz(w) for w in S];rw=[nz(w[0]) for w in hw]
    tm=[None]*len(S)
    for m in difflib.SequenceMatcher(None,sw,rw,autojunk=False).get_matching_blocks():
        for q in range(m.size): tm[m.a+q]=hw[m.b+q][1]
    # if the number of words is right, a misspelt word still has a good time
    if len(rw)==len(sw): tm=[hw[q][1] if v is None else v for q,v in enumerate(tm)]
    tm[0]=.015;est=[q for q,v in enumerate(tm) if v is None]
    cum=np.cumsum([0]+[len(w)+1 for w in sw])/sum(len(w)+1 for w in sw)*(dur-.08)
    for q in est:
        a=max(i for i in range(q) if tm[i] is not None);b=next((i for i in range(q+1,len(tm)) if tm[i] is not None),None)
        A=(cum[a],tm[a]);B=(cum[b],tm[b]) if b is not None else (dur-.08,dur-.08);tm[q]=A[1]+(cum[q]-A[0])/max(1e-6,B[0]-A[0])*(B[1]-A[1])
    print(f"{c['id']} {c['who']} {c['a']:.2f}-{c['v']:.2f} | {c['text']} | heard: {' '.join(w[0] for w in hw)}"+(f' | ESTIMATED {[S[q] for q in est]}' if est else ''))
    # group into captions: at | and after . ! ? , only when it helps
    ph=[[]];q=0
    for w in W:
        if w=='|': ph.append([]);continue
        ph[-1].append([w.replace('*',''),c['a']+tm[q],1 if '*' in w else 0]);q+=1
        if re.search(r'[.!?]\*?$',w): ph.append([])
    ph=[x_ for x_ in ph if x_]
    for e,z in enumerate(ph):
        end=ph[e+1][0][1]-.02 if e+1<len(ph) else c['v']-.06;caps.append({'a':z[0][1]-.02,'b':end,'last':e+1==len(ph),'who':c['who'],'text':' '.join(w[0] for w in z),'words':z})
    w=int(sr/30);e=np.array([np.sqrt(np.mean(x[i:i+w]**2)) for i in range(0,len(x)-w,w)]);e=np.clip(e/np.percentile(e,92),0,1)**.7
    e=np.convolve(np.pad(e,1),[.22,.56,.22],'valid');qq=T.setdefault(c['who'],[0]*n);z=int(round(c['a']*30))
    for i,v in enumerate(e):
        if z+i<n:qq[z+i]=round(float(v),2)
for k,c in enumerate(caps):
    nx=caps[k+1]['a'] if k+1<len(caps) else P['dur']
    if c['last']: c['b']=min(c['b']+.28,nx-.02,P['dur']-.03)
    c['a']=round(max(0,c['a']),3);c['b']=round(c['b'],3)
json.dump(C,open(sys.argv[3],'w'));json.dump(T,open(sys.argv[4],'w'));json.dump(caps,open(sys.argv[5],'w'))
f=lambda t:f'{int(t//3600):02d}:{int(t//60%60):02d}:{int(t%60):02d},{int(round(t%1*1000))%1000:03d}'
open(sys.argv[6],'w',encoding='utf-8').write('\n'.join(f"{i}\n{f(c['a'])} --> {f(c['b'])}\n{c['text']}\n" for i,c in enumerate(caps,1)))
print('lines',len(C),'captions',len(caps),'speech',round(sum(D.values()),1),'of',P['dur'])
