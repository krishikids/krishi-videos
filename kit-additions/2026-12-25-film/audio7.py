# python3 audio7.py plan.json cues.json voicedir sig.wav out.wav : original music for KR-LF-007 (one tune, 20 arrangements), effects, voices
import ast,json,sys,numpy as np,soundfile as sf
from scipy.signal import resample_poly,butter,lfilter
P=json.load(open(sys.argv[1]));C=json.load(open(sys.argv[2]));SR=48000;n=int(P['dur']*SR);rg=np.random.default_rng(7);hz=lambda m:440*2**((m-69)/12)
M=np.zeros((n,2));F=np.zeros((n,2));V=np.zeros(n);D_=P['dur'];b=.5;ST='x';bpm=120
G=globals()
for fn in('v5/audio11.py','v5/audio12.py'):   # borrow the kit's instruments and effects only (function definitions and tables)
    tr=ast.parse(open(fn).read());keep=[]
    for q in tr.body:
        if isinstance(q,ast.FunctionDef): keep.append(q)
        elif isinstance(q,ast.Assign) and all(isinstance(t,ast.Name) and t.id in('NEW','NG','S') for t in q.targets): keep.append(q)
        elif isinstance(q,ast.Expr) and isinstance(q.value,ast.Call) and ast.unparse(q.value.func) in('NEW.update','NG.update'): keep.append(q)
    old=(dict(G.get('NEW',{})),dict(G.get('NG',{})));exec(compile(ast.Module(keep,[]),fn,'exec'),G);NEW={**old[0],**NEW};NG={**old[1],**NG}
NEW['pluck']=lambda:pluck(72,1.2)
MAJ=[0,2,4,5,7,9,11];MIN=[0,2,3,5,7,8,10]
def deg(d,mode): d-=1;return (MAJ if mode else MIN)[d%7]+12*(d//7)
# the film's own tune (scale degree, beats); 0 = rest
A=[(5,1),(5,.5),(6,.5),(8,1),(6,1),(5,1),(3,1),(5,2),(4,1),(4,.5),(5,.5),(6,1),(4,1),(3,1),(1,1),(2,2),(5,1),(5,.5),(6,.5),(8,1),(9,1),(10,1),(8,1),(6,2),(5,1),(6,.5),(5,.5),(4,1),(2,1),(1,3),(0,1)]
B=[(3,1.5),(4,.5),(5,2),(6,1.5),(5,.5),(3,2),(4,1.5),(3,.5),(2,2),(5,1.5),(4,.5),(3,2),(3,1.5),(4,.5),(5,1),(8,1),(9,1.5),(8,.5),(6,2),(5,1),(4,1),(2,1),(3,1),(1,3),(0,1)]
CHA=[1,1,4,5,1,6,5,1]
def ch(k,mode): return [deg(k,mode),deg(k+2,mode),deg(k+4,mode)]
class Cue:
    def __init__(s,d,bpm,key,mode=1): s.b=60/bpm;s.d=d;s.n=int(d*SR)+SR*4;s.x=np.zeros((s.n,2));s.key=key;s.mode=mode
    def p(s,x,t,g,pan=0):
        i=int(t*SR)
        if i<0 or t>s.d+.2: return
        x=np.asarray(x)[:s.n-i];s.x[i:i+len(x),0]+=x*g*(1-max(0,pan));s.x[i:i+len(x),1]+=x*g*(1+min(0,pan))
    def tune(s,th,inst,g,pan=0,oc=0,t0=0,leg=.95,reps=99,stretch=1,mode=None):
        t=t0;m=s.mode if mode is None else mode
        for _ in range(reps):
            for d,l in th:
                if t>s.d: return
                L=l*s.b*stretch
                if d: s.p(inst(s.key+oc+deg(d,m),max(.12,L*leg)),t,g,pan)
                t+=L
    def bars(s,f,beats=4,prog=CHA,t0=0):
        k=0
        while t0+k*beats*s.b<s.d:
            f(t0+k*beats*s.b,ch(prog[k%len(prog)],s.mode),k);k+=1
acc=lambda m,d:lead(m,d,'accordion');cl_=lambda m,d:clar(m,d);pno=lambda m,d:piano(m,max(d,1.2));cel=lambda m,d:celesta(m,1.3);gl=lambda m,d:glock(m,1.1);strs=lambda m,d:strings([m],d+.15);whs=lambda m,d:whis(m,d);oca=lambda m,d:ocar(m,d);flt=lambda m,d:flute(m,d);hrp=lambda m,d:harpn(m,1.8);piz=lambda m,d:pizz(m,.35);cll=lambda m,d:cello(m,d+.2);vb=lambda m,d:vib(m,1.4);trom=lambda m,d:brass([m],d);mrb=lambda m,d:mar(m,.7)
def mk(st,d,k):
    if st in('harbour','joy','joy2'):      # sea-shanty bounce: accordion, tuba, claps
        c=Cue(d,{'harbour':116,'joy':132,'joy2':138}[st],62,1);B_=c.b
        def f(t,h,i):
            c.p(tuba(c.key-24+h[0],.3),t,.55);c.p(tuba(c.key-24+h[0]+7-12*(h[0]>4),.3),t+2*B_,.45)
            for q in(1,3): [c.p(acc(c.key-12+x+(12 if x<4 else 0),.16),t+q*B_,.09,-.35) for x in h];c.p(clapd() if st!='harbour' else snap(),t+q*B_,.2,.3)
            for q in range(8): c.p(shk(),t+q*B_/2,.06,-.4)
            if st!='harbour': c.p(tamb(),t+B_,.1,.4);c.p(tamb(),t+3*B_,.1,.4);c.p(kick(),t,.4);c.p(kick(),t+2*B_,.4)
        c.bars(f);c.tune(A,acc if st=='harbour' else whs,.17 if st=='harbour' else .16,.1,12);
        if st!='harbour': c.tune(A,gl,.1,-.3,12)
        return c,1.0
    if st=='far':     # lonely little cold: clarinet, celesta drops
        c=Cue(d,66,57,0);c.bars(lambda t,h,i:(c.p(pad([c.key+x for x in h],4*c.b),t,.12),[c.p(cel(c.key+24+h[q%3],1),t+q*c.b+c.b/2,.07,.3-.2*q) for q in range(4)]),prog=[1,6,4,5]);c.tune(B,cl_,.13,-.1,12);return c,.7
    if st=='wind':    # breath in, whoosh out: tremolo strings
        c=Cue(d,150,50,0);t=0;i=0
        while t<d: c.p(strings([c.key+12+(i//8)%3,c.key+19+(i//8)%3],.16)*(1-.4*(i%2)),t,.35);t+=.11;i+=1
        for q in range(int(d/1.2)+1): c.p(timp(c.key-12),q*1.2,.4)
        return c,.8
    if st=='breezy':  # sunny ukulele and whistle
        c=Cue(d,108,67,1);B_=c.b
        def f(t,h,i):
            for q,u in((0,1),(1,1),(1.5,0),(2.5,0),(3,1),(3.5,0)): c.p(ukes([c.key-12+x for x in h]+[c.key+h[0]],.3,bool(u)),t+q*B_,.2,-.25)
            c.p(walkb(c.key-24+h[0]-(12 if h[0]>8 else 0),.4),t,.5);c.p(walkb(c.key-24+h[2]-12,.4),t+2*B_,.4)
            for q in(1,3): c.p(snap(),t+q*B_,.16,.35)
        c.bars(f,prog=[1,6,4,5,1,3,4,5]);c.tune(B,whs,.15,.1,12);return c,.95
    if st in('tip','quiet'):   # careful steps: pizzicato and low clarinet
        c=Cue(d,92 if st=='tip' else 84,57,0);W_=[1,3,5,3,4,6,5,2]
        k=0
        while k*c.b<d:
            c.p(pizz(c.key-12+deg(W_[k%8],0),.3),k*c.b,.6);
            if k%4==3: c.p(wblock(1300),k*c.b+c.b/2,.1,.5)
            k+=1
        c.tune([(0,2),(5,.5),(6,.5),(5,1),(0,2),(3,.5),(4,.5),(2,1),(0,2),(8,.5),(7,.5),(5,1),(0,4)],cl_,.13 if st=='tip' else .1,.1,0);return c,.75 if st=='tip' else .6
    if st=='fly':     # up, up: strings and flute, broad
        c=Cue(d,104,65,1);B_=c.b
        c.bars(lambda t,h,i:(c.p(strings([c.key-12+x for x in h],4*B_*1.05),t,.4),[c.p(harpn(c.key+h[q%3]+12*(q//3),1.0),t+q*B_/2,.12,.4-.1*q) for q in range(8)],c.p(timp(c.key-24+h[0]),t,.3),c.p(cym(),t,.12 if i%4==0 else 0)));c.tune(A,flt,.17,.1,12);c.tune(A,strs,.25,-.2,0);return c,1.1
    if st in('storm','big'):   # tangled washing: quick minor reel
        c=Cue(d,138 if st=='storm' else 152,62,0);B_=c.b
        def f(t,h,i):
            for q in range(8): c.p(pizz(c.key-12+h[[0,1,2,1][q%4]],.2),t+q*B_/2,.35,(.3 if q%2 else -.3))
            c.p(bass(c.key-24+h[0],.3),t,.5);c.p(bass(c.key-24+h[0],.3),t+2*B_,.4);c.p(conga(0),t+B_,.3);c.p(conga(1),t+1.5*B_,.2);c.p(conga(0),t+3*B_,.3)
            if st=='big': c.p(timp(c.key-24+h[0]),t,.6);c.p(kick(),t+2*B_,.5);[c.p(snare(),t+3*B_+q*B_/4,.12) for q in range(4)];c.p(trom(c.key-12+h[0],B_*1.5),t,.3)
        c.bars(f,prog=[1,1,4,5,1,6,5,1]);c.tune(A,cl_ if st=='storm' else trom,.13 if st=='storm' else .2,.1,0 if st=='big' else 12);return c,1 if st=='storm' else 1.2
    if st=='pairs':   # quiz clock then a happy finish
        c=Cue(d,120,60,1);k=0;tt=next(s_['vo'][1][0] for s_ in P['shots'] if s_['id']=='pairs')+1.8
        while k*c.b<d:
            t=k*c.b
            if t<tt: c.p(wblock(1500 if k%2 else 1100),t,.25,(.4 if k%2 else -.4));c.p(mar(c.key+[0,4,7,4,0,5,9,5][k%8],.4),t,.35);c.p(mar(c.key+[7,7,12,7,9,9,12,9][k%8],.3),t+c.b/2,.18)
            k+=1
        q=Cue(d,132,60,1);q.bars(lambda t,h,i:[q.p(ukes([q.key-12+x for x in h],.25),t+z*q.b,.2) for z in range(4)],t0=tt);q.tune(A,gl,.2,0,12,t0=tt);c.x[:min(c.n,q.n)]+=q.x[:min(c.n,q.n)];return c,.8
    if st=='none': c=Cue(d,60,50,0);return c,0
    if st=='sad':     # one cello, one piano
        c=Cue(d,58,57,0);c.bars(lambda t,h,i:[c.p(piano(c.key+x,2.4),t+j*c.b*.5,.14,.2) for j,x in enumerate(h)],prog=[1,6,4,5],beats=4);c.tune(A,cll,.3,-.1,0);return c,.7
    if st in('deep','deep2'):  # under the blanket sea: harp, celesta, slow pad
        c=Cue(d,72,65,1);c.bars(lambda t,h,i:(c.p(pad([c.key-12+x for x in h],4.2*c.b),t,.2),[c.p(harpn(c.key+h[q%3]+12*(q%2),2),t+q*c.b/2,.13,.5*np.sin(q)) for q in range(8)],c.p(bub(500+80*(i%4)),t+2.5*c.b,.12,.3)),prog=[1,2,1,2,6,4,1,5]);c.tune(B,cel if st=='deep' else vb,.17,.1,12);return c,.8
    if st in('night','night2'):  # button stars: guitar and vibraphone
        c=Cue(d,76,57,0 if st=='night' else 1);c.bars(lambda t,h,i:([c.p(nylon(c.key-12+[h[0],h[2],h[1]+12,h[2]][q%4],1.2),t+q*c.b/2,.24,-.2) for q in range(8)],c.p(walkb(c.key-24+h[0],.8),t,.4)),prog=[1,4,6,5]);c.tune(B if st=='night' else A,vb,.16,.2,12);return c,.75
    if st=='blow':    # everybody blow: a tune that fills up
        c=Cue(d,112,60,1);B_=c.b;bl=next(s_['vo'][1][0] for s_ in P['shots'] if s_['id']=='blow')+1.4
        def f(t,h,i):
            g=.35 if t<bl else min(1.2,.5+(t-bl)*.14)
            for q in range(4): c.p(pizz(c.key-12+h[q%3],.25),t+q*B_,.4)
            if t>=bl-2: c.p(strings([c.key-12+x for x in h],4.1*B_),t,.35*g);[c.p(snare(),t+q*B_/2,.1*g) for q in range(8)];c.p(timp(c.key-24+h[0]),t,.4*g);[c.p(brass([c.key+x for x in h],.2),t+q*B_,.09*g) for q in(1,3)]
        c.bars(f);c.tune(A,flt,.12,0,12);c.tune(A,strs,.3,-.2,0,t0=8*B_*1);return c,1
    if st=='glide':   # the tune as a slow boat-waltz: harp, strings, celesta
        c=Cue(d,88,62,1);c.bars(lambda t,h,i:(c.p(strings([c.key-12+x for x in h],4.1*c.b),t,.4),[c.p(harpn(c.key+h[q%3]+(12 if q>2 else 0),1.8),t+q*c.b/2,.15,.4-.1*q) for q in range(8)]));c.tune(A,cel,.2,.1,12);c.tune(A,oca,.12,-.1,12);return c,.95
    if st in('warm0','warm'):   # piano tells the tune gently
        c=Cue(d,72,60,1);c.bars(lambda t,h,i:([c.p(piano(c.key-12+[h[0],h[2],h[1]+12,h[2]][q],1.8),t+q*c.b,.2,-.2) for q in range(4)],c.p(strings([c.key+x for x in h],4.1*c.b),t,.22 if st=='warm' else .1)));c.tune(A if st=='warm' else B,pno,.26,.1,12);return c,.8
    if st=='rise0':   # held breath: rising pad and shimmer
        c=Cue(d,60,62,1);[c.p(pad([50+j*4+k_ for k_ in(0,7,12)],d-j*d/4),j*d/4,.25) for j in range(3)];[c.p(cel(74+deg(1+q%8,1)+(q//8)*12,1),1.6+q*(d-1.8)/16,.1+.008*q,.5*np.sin(q*2)) for q in range(16)];return c,.7
    if st=='rise':    # the sun comes out of the box: full strings and brass
        c=Cue(d,92,62,1);B_=c.b
        def f(t,h,i):
            c.p(strings([c.key-12+x for x in h]+[c.key+h[0]],4.1*B_),t,.6);c.p(brass([c.key-12+x for x in h],3.6*B_),t,.24);c.p(timp(c.key-24+h[0]),t,.7);c.p(timp(c.key-24+h[2]),t+3*B_,.4);c.p(cym(),t,.25 if i%2==0 else .08);[c.p(harpn(c.key+h[q%3]+12*(q//3),1.2),t+q*B_/2,.16,.4-.1*q) for q in range(8)]
        c.bars(f);c.tune(A,strs,.6,-.1,12);c.tune(A,trom,.24,.1,0);c.tune(A,gl,.12,.3,12);return c,1.35
    if st=='warm2':   # afternoon light: guitar, celesta, soft bass
        c=Cue(d,96,65,1);c.bars(lambda t,h,i:([c.p(guitar([c.key-12+x for x in h],.6,q%2==0),t+q*c.b,.18,-.25) for q in(0,1.5,2,3.5)],c.p(walkb(c.key-24+h[0]-(12 if h[0]>8 else 0),.6),t,.45),c.p(snap(),t+c.b,.1,.3),c.p(snap(),t+3*c.b,.1,.3)),prog=[1,5,6,4,1,5,4,1]);c.tune(B,cel,.2,.15,12);return c,.85
    if st=='end':     # everyone aboard: the tune, all together
        c=Cue(d,112,62,1);B_=c.b
        def f(t,h,i):
            g=min(1,.55+t*.06);c.p(tuba(c.key-24+h[0],.35),t,.45);c.p(tuba(c.key-24+h[2]-12*(h[2]>10),.3),t+2*B_,.35);c.p(strings([c.key-12+x for x in h],4.1*B_),t,.42*g)
            for q in(1,3): c.p(ukes([c.key-12+x for x in h],.3),t+q*B_,.2,-.3);c.p(clapd(),t+q*B_,.14*g,.3);c.p(tamb(),t+q*B_,.08*g,.4)
        c.bars(f);c.tune(A,acc,.14,.1,12,reps=1);c.tune(A,gl,.11,-.3,12);c.tune(A,strs,.45,-.1,12,t0=32*B_);c.tune(A,flt,.13,.2,12,t0=0);return c,1.1
    raise SystemExit('no style '+st)
def cym():
    x=noise(1.6,4000,14000);return x/x.std()*np.exp(-np.arange(len(x))/SR*2.2)*np.minimum(1,np.arange(len(x))/SR/.03)*.5
sg=[]
for s_ in P['shots']:
    if sg and sg[-1][0]==s_['style']: sg[-1][2]=s_['t0']+s_['d']
    else: sg.append([s_['style'],s_['t0'],s_['t0']+s_['d']])
for k,(st,a,z) in enumerate(sg):
    last=k==len(sg)-1;c,lv=mk(st,z-a+(0 if last else .25),k);x=c.x[:int((z-a+(0 if last else .5))*SR)];r=np.sqrt(np.mean(x**2))+1e-9
    if lv==0: continue
    x=x*(.075*lv/r);t=np.arange(len(x))/SR;e=np.minimum(1,t/.06)*np.clip((len(x)/SR-t)/(.5 if not last else 1.6),0,1);x=np.tanh(x*e[:,None]*1.4)/1.4
    i=int(a*SR);x=x[:n-i];M[i:i+len(x)]+=x
    print('%-8s %6.1f-%6.1f'%(st,a,z))
# quiet sea or rain bed
def bed(t0,t1,lo,hi,g,sw):
    i,j=int(t0*SR),min(n,int(t1*SR));d=(j-i)/SR;t=np.arange(j-i)/SR
    for c_ in(0,1):
        x=noise(d+.01,lo,hi)[:j-i];x=x/x.std()*(1-sw+sw*np.sin(2*np.pi*.16*t+c_)**2)*np.minimum(1,t/.4)*np.minimum(1,(d-t)/.4);F[i:j,c_]+=x*g
T0={s_['id']:s_ for s_ in P['shots']}
sea_=[('swim','bless2'),('bless3','dive'),('bubbles','found'),('dark','bless4'),('final','final')]
for a,z in sea_: bed(T0[a]['t0'],T0[z]['t0']+T0[z]['d'],250,1400,.011,.7)
for a,z in(('hook','hook'),('real1','real1'),('real2','real2'),('paper','hug')): bed(T0[a]['t0'],T0[z]['t0']+T0[z]['d'],1800,9000,.010,.1)
bed(T0['two']['t0'],T0['two']['t0']+4,1800,9000,.010,.1)
for a in('washing','spin','fall','tele3'): bed(T0[a]['t0'],T0[a]['t0']+T0[a]['d'],300,1100,.02,.8)
for a in('down','ballbox'): bed(T0[a]['t0'],T0[a]['t0']+T0[a]['d'],80,420,.03,.6)
for s_ in P['shots']:
    for e in s_['sfx']: sfx(s_['t0']+e[0],e[1])
duck=np.ones(n);fxd=np.ones(n);PK={}
for c in C:
    x,sr=sf.read(f"{sys.argv[3]}/{c['id']}.wav");x=resample_poly(x,SR//sr,1);x=x*(.088/np.sqrt(np.mean(x[abs(x)>.02]**2)));sn=c['text'] in('Ah... ah...','Ah... ah... ah...')
    if sn: x=x*.8
    i=int(c['a']*SR);x=x[:n-i];V[i:i+len(x)]+=x;lo=max(0,i-int(.15*SR));hi=i+len(x)+int(.25*SR);duck[lo:hi]=.42
    if c['text']!='Hachoo!': fxd[lo:hi]=.55
w=int(.2*SR);k_=np.ones(w)/w;duck=np.convolve(duck,k_,'same');fxd=np.convolve(fxd,k_,'same')
sig,_=sf.read(sys.argv[4]);sig=np.stack([sig,sig],1) if sig.ndim==1 else sig;SG=np.zeros((n,2));sd=np.ones(n)
for t in json.load(open('sig7.json')):
    i=int(t*SR);g=sig[:n-i];SG[i:i+len(g)]+=g;sd[max(0,i-w):i+len(g)]=.35
sd=np.convolve(sd,k_,'same')
mix=M*(duck*sd)[:,None]*.80+F*.62*(fxd*sd)[:,None]+1.7*V[:,None]+SG*.55
mix*=np.minimum(1,(D_-np.arange(n)/SR)/.5)[:,None]
print('voice rms',np.sqrt(np.mean((1.7*V)[V!=0]**2)),'music rms',np.sqrt(np.mean(M**2)));sf.write(sys.argv[5],mix*min(1,.97/abs(mix).max()),SR)
