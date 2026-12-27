# python3 audio7.py plan.json cues.json voicedir sig.wav out.wav : original music for KR-LF-007 (one tune, 20 arrangements), effects, voices
import ast,json,sys,numpy as np,soundfile as sf
from scipy.signal import resample_poly,butter,lfilter
P=json.load(open(sys.argv[1]));C=json.load(open(sys.argv[2]));SR=48000;n=int(P['dur']*SR);rg=np.random.default_rng(8);hz=lambda m:440*2**((m-69)/12)
M=np.zeros((n,2));F=np.zeros((n,2));V=np.zeros(n);D_=P['dur'];b=.5;ST='x';bpm=120
G=globals()
for fn in('v5/audio11.py','v5/audio14.py'):   # borrow the kit's instruments and effects only (function definitions and tables)
    tr=ast.parse(open(fn).read());keep=[]
    for q in tr.body:
        if isinstance(q,ast.FunctionDef): keep.append(q)
        elif isinstance(q,ast.Assign) and all(isinstance(t,ast.Name) and t.id in('NEW','NG','S') for t in q.targets): keep.append(q)
        elif isinstance(q,ast.Expr) and isinstance(q.value,ast.Call) and ast.unparse(q.value.func) in('NEW.update','NG.update'): keep.append(q)
    old=(dict(G.get('NEW',{})),dict(G.get('NG',{})));exec(compile(ast.Module(keep,[]),fn,'exec'),G);NEW={**old[0],**NEW};NG={**old[1],**NG}
NEW['pluck']=lambda:pluck(72,1.2)
MAJ=[0,2,4,5,7,9,11];MIN=[0,2,3,5,7,8,10]
def deg(d,mode): d-=1;return (MAJ if mode else MIN)[d%7]+12*(d//7)
# the film's own tunes (scale degree, beats); 0 = rest. WK = the wake-up tune, SL = Papa's sleepy tune, RN = the machine runs
WK=[(1,.5),(1,.5),(3,.5),(5,.5),(8,1),(5,1),(6,.5),(5,.5),(4,.5),(3,.5),(2,2),(2,.5),(2,.5),(4,.5),(6,.5),(9,1),(7,1),(8,.5),(7,.5),(6,.5),(5,.5),(3,2),(1,.5),(1,.5),(3,.5),(5,.5),(10,1),(8,1),(9,.5),(8,.5),(6,.5),(4,.5),(6,2),(5,.5),(0,.5),(5,.5),(0,.5),(4,.5),(3,.5),(2,.5),(7,.5),(8,1),(5,.5),(3,.5),(1,1),(0,1)]
SL=[(5,2),(3,1),(6,2),(5,1),(4,1),(3,1),(2,1),(5,3),(6,2),(4,1),(3,2),(1,1),(2,1),(3,1),(4,1),(1,3)]
RN=[(1,.5),(2,.5),(3,.5),(1,.5),(5,.5),(3,.5),(1,1),(1,.5),(2,.5),(3,.5),(5,.5),(6,1),(5,1),(8,.5),(7,.5),(6,.5),(5,.5),(6,.5),(4,.5),(2,1),(3,.5),(4,.5),(5,.5),(2,.5),(1,1),(0,1)]
FR=[(3,1),(5,1),(8,1),(8,2),(7,1),(6,1),(7,1),(6,1),(5,3),(2,1),(4,1),(6,1),(6,2),(5,1),(4,1),(3,1),(2,1),(3,3),(3,1),(5,1),(8,1),(10,2),(9,1),(8,1),(6,1),(4,1),(6,3),(5,1),(6,1),(5,1),(4,1),(2,1),(7,1),(8,3),(8,1),(0,2)]
A=WK;B=SL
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
toy=lambda m,d:toyp(m,.9);stl=lambda m,d:steelpan(m,.6);org=lambda m,d:organ([m],d);nyl=lambda m,d:nylon(m,.9)
def oom(c,bpmb=2,low=tuba,hi=None,perc=1):
    B_=c.b
    def f(t,h,i):
        c.p(low(c.key-24+h[0],.26),t,.5);c.p(low(c.key-24+h[2]-12*(h[2]>8),.26),t+2*B_,.42)
        for q in(1,3):
            for x in h: c.p((hi or (lambda m:pizz(m,.2)))(c.key-12+x),t+q*B_,.16,-.3)
            if perc: c.p(snap(),t+q*B_,.16,.35)
    return f
def mk(st,d,k):
    if st=='clatter':   # pots and pans: busy and silly
        c=Cue(d,150,67,1);B_=c.b;c.bars(oom(c));
        def f(t,h,i):
            for q in range(8): c.p(wblock(700+300*((q*3)%4)),t+q*B_/2,.12,.5-.14*q)
            c.p(kick(),t,.4);c.p(snare(),t+2*B_,.2)
        c.bars(f);c.tune(WK,cl_,.15,.1,0);c.tune(WK,toy,.1,-.2,12);return c,1.0
    if st=='snooze':    # Papa's sleepy tune: tuba breathing, clarinet
        c=Cue(d,76,60,1);B_=c.b;c.bars(lambda t,h,i:(c.p(tuba(c.key-24+h[0],.9*B_),t,.5),[c.p(vb(c.key+x,1),t+q*B_,.09,.3) for q in(1,2) for x in h]),beats=3,prog=[1,4,2,5,4,1,2,1]);c.tune(SL,cl_,.14,-.1,0);return c,.6
    if st=='morning':   # bright ukulele walk
        c=Cue(d,116,65,1);B_=c.b
        def f(t,h,i):
            for q,u in((0,1),(1,1),(1.5,0),(2,1),(3,1),(3.5,0)): c.p(ukes([c.key-12+x for x in h],.28,bool(u)),t+q*B_,.17,-.3)
            c.p(walkb(c.key-24+h[0],.4),t,.5);c.p(walkb(c.key-24+h[2]-(12 if h[2]>8 else 0),.4),t+2*B_,.4);[c.p(snap(),t+q*B_,.14,.35) for q in(1,3)]
        c.bars(f,prog=[1,2,1,1,1,4,5,1]);c.tune(WK,whs if k%2 else flt,.13,.1,12);return c,.85
    if st=='dream':     # floating harp and celesta
        c=Cue(d,84,68,1);c.bars(lambda t,h,i:(c.p(pad([c.key-12+x for x in h]+[c.key+11],4.2*c.b),t,.2),[c.p(harpn(c.key+h[q%3]+12*(q//3%2),1.8),t+q*c.b/2,.14,.6*np.sin(q)) for q in range(8)]),prog=[1,6,2,5]);c.tune(SL,cel,.18,.1,12);c.tune(SL,ocar,.1,-.2,0);return c,.95
    if st=='title':
        c=Cue(d,150,67,1)
        for q,(m,l_) in enumerate([(1,0),(3,.25),(5,.5),(8,.75),(10,1.1),(12,1.4)]): c.p(brass([c.key-12+deg(m,1),c.key-12+deg(m+2,1)],.3),l_,.3);c.p(gl(c.key+deg(m,1),1),l_,.25)
        c.p(cym(),1.1,.3);c.p(timp(43),1.1,.6);return c,1.1
    if st=='plan':      # thinking caps: vibraphone, brushes, upright bass
        c=Cue(d,124,60,1);B_=c.b;W_=[1,3,5,6,8,6,5,3]
        c.bars(lambda t,h,i:([c.p(walkb(c.key-24+deg(W_[q+4*(i%2)],1)+(h[0] if h[0]<8 else h[0]-12),.35),t+q*B_,.42) for q in range(4)],[c.p(hat(),t+q*B_,.12,.4) for q in(1,1.66,3,3.66)],[c.p(vib(c.key+x,.6),t+1.66*B_,.1,-.3) for x in h]),prog=[1,1,4,1,2,5,1,1]);c.tune(WK,mrb,.24,.1,0);return c,.85
    if st=='tick':      # the clock
        c=Cue(d,120,60,1);k_=0
        while k_*c.b<d: c.p(mar(c.key+[0,7,4,7,2,7,5,7][k_%8],.4),k_*c.b,.3);c.p(piz(c.key-12,1),k_*c.b,.3 if k_%4==0 else 0);k_+=1
        c.tune([(5,.5),(6,.5),(5,.5),(3,.5),(8,2)],gl,.12,0,12);return c,.6
    if st=='build':     # tools and steps: bassoon-like tuba, marimba
        c=Cue(d,108,62,1);c.bars(oom(c));c.bars(lambda t,h,i:[c.p(wblock(1200),t+q*c.b,.13,.5) for q in(.5,1.5,2.5,3.5)]);c.tune(RN,mrb,.3,.1,0);return c,.8
    if st=='chase':
        c=Cue(d,168,67,1);B_=c.b
        def f(t,h,i):
            for q in range(4): c.p(tuba(c.key-24+(h[0] if q%2==0 else h[2]-12*(h[2]>8)),.18),t+q*B_,.45);[c.p(pizz(c.key-12+x,.15),t+(q+.5)*B_,.2,-.3) for x in h];c.p(snare(),t+(q+.5)*B_,.1,.2)
        c.bars(f);c.tune(RN,whs,.13,.1,12);c.tune(RN,acc,.08,-.2,0);return c,1.0
    if st=='tiptoe':
        c=Cue(d,96,57,0);i=0;W_=[1,3,5,6,5,3,2,7]
        while i*c.b<d: c.p(pizz(c.key-12+deg(W_[i%8],0),.3),i*c.b,.6);c.p(wblock(1500),(i+.5)*c.b,.07 if i%2 else 0,.5);i+=1
        c.tune([(0,1),(8,.5),(7,.5),(5,1),(0,1),(6,.5),(5,.5),(3,1),(0,2),(4,.5),(5,.5),(6,1),(0,1),(5,.5),(2,.5),(1,1)],cl_,.12,.1,0);return c,.7
    if st=='hold':      # held breath
        c=Cue(d,60,62,0);c.p(strings([50,57,62],d+.4)*.6,0,.4);i=0
        while i*.5<d: c.p(pizz(74 if i%2 else 69,.2),i*.5,.16,.3);i+=1
        return c,.45
    if st=='tumble':
        c=Cue(d,160,60,1);B_=c.b
        for q in range(int(d/(B_/2))): c.p(mar(c.key+24-deg(1+q%15,1),.3),1.5+q*B_/2,.35,.4-.05*(q%16))
        c.bars(lambda t,h,i:(c.p(tuba(c.key-24+h[0],.3),t,.45),c.p(snare(),t+2*B_,.15)),t0=1.5);return c,.85
    if st=='monkey':    # steel pan and congas
        c=Cue(d,122,65,1);B_=c.b
        c.bars(lambda t,h,i:([c.p(conga(q%3==0),t+q*B_/2,.3 if q%3==0 else .18,.3) for q in range(8)],c.p(slapbass(c.key-24+h[0],.3),t,.4),c.p(slapbass(c.key-24+h[0]+7-12*(h[0]>4),.2),t+1.5*B_,.3),c.p(slapbass(c.key-24+h[0],.2),t+2.5*B_,.3),[c.p(shk(),t+q*B_/2,.08,-.4) for q in range(8)],[c.p(guitar([c.key-12+x for x in h],.2,True),t+q*B_,.12,-.3) for q in(1,3)]),prog=[1,1,4,5]);c.tune(RN,stl,.22,.1,0);return c,.95
    if st=='windy':     # rushing strings
        c=Cue(d,140,64,1);B_=c.b
        c.bars(lambda t,h,i:([c.p(strings([c.key+h[q%3]+12*(q//3%2)],B_/2),t+q*B_/2,.3,.5*np.sin(q)) for q in range(8)],c.p(timp(c.key-24+h[0]),t,.4)),prog=[1,4,2,5]);c.tune(WK,flt,.16,.1,12);return c,.9
    if st=='soft':      # piano and glockenspiel, very gentle
        c=Cue(d,80,67,1);c.bars(lambda t,h,i:[c.p(piano(c.key-12+[h[0],h[2],h[1]+12,h[2]][q%4],1.6),t+q*c.b,.2,-.2) for q in range(4)],prog=[1,6,4,5]);c.tune(SL,gl,.1,.2,12);c.tune(SL,strs,.12,0,0);return c,.65
    if st=='ticklebop': # tickly synth and claps
        c=Cue(d,132,62,1);B_=c.b
        c.bars(lambda t,h,i:([c.p(sq(c.key+h[q%3]+12*(q%2),.09),t+q*B_/2,.06,.5*np.sin(q*2)) for q in range(8)],c.p(kick(),t,.4),c.p(kick(),t+2*B_,.4),c.p(clapd(),t+B_,.16),c.p(clapd(),t+3*B_,.16),c.p(bass(c.key-24+h[0],.3),t,.5),c.p(bass(c.key-24+h[0],.2),t+1.5*B_,.4)),prog=[1,4,5,1]);c.tune(RN,toy,.18,.1,12);return c,.85
    if st=='march':     # get ready: snare and low brass
        c=Cue(d,112,60,1);B_=c.b
        c.bars(lambda t,h,i:([c.p(snare(),t+q*B_,.13) for q in(0,1,1.5,2,3,3.25,3.5,3.75)],c.p(tuba(c.key-24+h[0],.3),t,.5),c.p(tuba(c.key-24+h[2]-12*(h[2]>8),.3),t+2*B_,.4)),prog=[1,1,4,5]);c.tune(WK,trom,.16,.1,0);return c,.8
    if st in('race','race0'):  # the machine runs: one instrument more for every part
        c=Cue(d,144,62,1);B_=c.b;tl=[(s_['id'],s_['t0']) for s_ in P['shots']];t0=dict(tl);z=t0['roll'];st_=[t0[x]-z for x in('roll','tumble','fly','blow','tickle','boom')] if st=='race' else [0,99,99,99,99,99]
        def f(t,h,i):
            n_=sum(t>=x-.4 for x in st_);[c.p(pizz(c.key-12+h[[0,1,2,1][q%4]],.2),t+q*B_/2,.32,(.3 if q%2 else -.3)) for q in range(8)];c.p(walkb(c.key-24+h[0],.3),t,.5);c.p(walkb(c.key-24+h[0],.3),t+2*B_,.4)
            if n_>=2: [c.p(snare(),t+q*B_,.12) for q in(1,3)];c.p(kick(),t,.4);c.p(kick(),t+2*B_,.4)
            if n_>=3: [c.p(guitar([c.key-12+x for x in h],.25,True),t+q*B_,.13,-.3) for q in(.5,1.5,2.5,3.5)]
            if n_>=4: c.p(strings([c.key-12+x for x in h]+[c.key+h[0]],4.1*B_),t,.4)
            if n_>=5: [c.p(brass([c.key-12+x for x in h],.3),t+q*B_,.13) for q in(0,1.5,3)];c.p(tamb(),t+B_,.1);c.p(tamb(),t+3*B_,.1)
            if n_>=6: c.p(cym(),t,.25);c.p(timp(c.key-24+h[0]),t,.6);[c.p(snare(),t+q*B_/2,.1) for q in range(8)]
        c.bars(f,prog=[1,1,4,5,1,6,5,1]);c.tune(RN,mrb,.28,.1,0);
        if st=='race': c.tune(RN,flt,.13,-.1,12,t0=st_[1]//(16*B_)*16*B_+16*B_);c.tune(RN,trom,.15,.2,0,t0=st_[3]//(16*B_)*16*B_+16*B_)
        return c,1.15 if st=='race' else .85
    if st=='worry':
        c=Cue(d,88,57,0);c.bars(lambda t,h,i:([c.p(pizz(c.key-12+h[q%3],.3),t+q*c.b,.4) for q in range(4)],c.p(strings([c.key-12+x for x in h],4*c.b),t,.2)),prog=[1,4,1,5]);c.tune(SL,cl_,.12,0,0,mode=0);return c,.7
    if st=='heart':     # cello and felt piano
        c=Cue(d,66,65,1);c.bars(lambda t,h,i:([c.p(piano(c.key-12+[h[0],h[2],h[1]+12][q%3],2),t+q*c.b,.22,-.2) for q in range(3)],c.p(pad([c.key-12+x for x in h],3.2*c.b),t,.12)),beats=3,prog=[1,4,2,5,4,1,2,1]);c.tune(SL,cll,.3,.1,0);return c,.8
    if st=='hush8':     # a secret: high strings and single celesta notes
        c=Cue(d,60,64,1);c.p(strings([64,71],d+.3)*np.linspace(.3,1,int((d+.3)*SR)+9)[:len(strings([64,71],d+.3))],0,.3);i=0
        while i*.75<d: c.p(cel(76+deg(1+[0,2,4,6][i%4],1),1),i*.75,.14,.4*np.sin(i));i+=1
        return c,.5
    if st=='none': return Cue(d,60,50,0),0
    if st in('busride','busride2'):   # rolling along, then slower and sleepier
        c=Cue(d,104 if st=='busride' else 74,67,1);B_=c.b;c.bars(oom(c,low=walkb,hi=lambda m:nylon(m,.4),perc=st=='busride'),prog=[1,1,4,1,4,1,5,1]);c.tune(WK if st=='busride' else SL,acc if st=='busride' else vb,.12 if st=='busride' else .16,.1,12 if st=='busride' else 0);return c,.8 if st=='busride' else .6
    if st in('fair','fairsoft','fairend'):   # fairground organ waltz
        c=Cue(d,{'fair':184,'fairsoft':120,'fairend':176}[st],60,1);B_=c.b;lt=st=='fairsoft'
        def f(t,h,i):
            c.p((walkb if lt else tuba)(c.key-24+h[0],.3),t,.45)
            for q in(1,2): [c.p((nylon(c.key-12+x,.5) if lt else organ([c.key-12+x],.16)),t+q*B_,.12 if lt else .1,-.3) for x in h]
            if not lt: c.p(kick(),t,.35);c.p(tamb(),t+B_,.08,.4);c.p(tamb(),t+2*B_,.08,.4);c.p(cym(),t,.12 if i%8==0 else 0)
        c.bars(f,beats=3,prog=[1,1,4,1,2,2,5,1,1,1,6,4,5,5,1,1]);c.tune(FR,cel if lt else org,.2 if lt else .16,.1,12);c.tune(FR,gl,.07 if lt else .12,-.3,12);
        if not lt: c.tune(FR,flt,.1,.3,12)
        return c,.75 if lt else 1.1
    raise SystemExit('no style '+st)
# this film's own effects
def nz_(d,lo,hi): x=noise(d,lo,hi);return x/x.std()
def clang(): t=T(.7);return sum(a_*np.sin(2*np.pi*f_*t)*np.exp(-t*k_) for f_,a_,k_ in((930,.6,7),(1490,.5,10),(2360,.35,14),(3710,.2,20)))+env(nz_(.7,2000,8000)*.2,.001,50)
def ding8(): return bell(88,1.2) if True else 0
def ring8():
    o=np.zeros(int(1.3*SR))
    for i in range(16):
        x=bell(93 if i%2 else 97,.25)[:int(.25*SR)];a_=int(i*.07*SR);o[a_:a_+len(x)]+=x[:len(o)-a_]*.6
    return o
def cheer8():
    o=np.zeros(int(1.2*SR))
    for i,m in enumerate([72,76,79,84,88]): x=glide(hz(m)*.8,hz(m),.4,.6,(1,.4,.2));a_=int(i*.05*SR);o[a_:a_+len(x)]+=x*.35*np.sin(np.pi*np.arange(len(x))/len(x))
    for i in range(9): x=clapd();a_=int((.25+i*.09)*SR);o[a_:a_+len(x)]+=x[:len(o)-a_]*.35
    return o
def harp8():
    o=np.zeros(int(2.2*SR))
    for i in range(12): x=harpn(68+deg(1+i,1),1.4);a_=int(i*.055*SR);o[a_:a_+len(x)]+=x[:len(o)-a_]*.5
    return o
def tk(f_): t=T(.06);return np.sin(2*np.pi*f_*t)*np.exp(-t*90)
def rollf8(): t=T(1.15);x=nz_(1.15,90,520);return x*(.5+.5*np.sin(2*np.pi*np.cumsum(7+8*t)/SR))*np.sin(np.pi*t/1.15)**.6*.35
def knock1(): t=T(.09);return np.sin(2*np.pi*(420-1200*t)*t)*np.exp(-t*55)+env(nz_(.09,900,4000)*.25,.001,70)
def books8():
    o=np.zeros(int(1.35*SR))
    for i in range(8): x=knock1();a_=int(i*.16*SR);o[a_:a_+len(x)]+=x*(.8+.2*(i%2))
    return o
def skid8(): t=T(.4);return glide(1300,700,.4,1,(1,.6,.4))*.4*np.sin(np.pi*t/.4)
def sniff8(): x=nz_(.16,1800,6000)*np.sin(np.pi*np.arange(int(.16*SR))/(.16*SR))[:int(.16*SR)] if False else env(nz_(.16,1800,6000),.06,14);return np.concatenate([x,np.zeros(int(.09*SR)),x])*.35
def mchat8():
    o=[]
    for i in range(6): o+= [glide(900+80*(i%3),1500+120*(i%2),.06,.8,(1,.5,.3)),np.zeros(int(.035*SR))]
    return np.concatenate(o)*.6
def gulp8(): return np.concatenate([glide(420,160,.13,1,(1,.3)),glide(180,460,.12,1,(1,.3))])
def inhale8(): t=T(.55);return nz_(.55,900,5000)*(t/.55)**1.5*.35*np.clip((.55-t)/.05,0,1)
def blow8(): t=T(.9);return nz_(.9,500,2600)*np.sin(np.pi*t/.9)**1.2*.35
def bub8(): return np.concatenate([glide(300,700,.35,1.5,(1,.2)),glide(700,900,.2)])*np.linspace(.2,1,int(.35*SR)+int(.2*SR))[:len(glide(300,700,.35))+len(glide(700,900,.2))]
def gig(b_): 
    o=np.zeros(int(.75*SR))
    for i in range(7): x=mar(b_+[7,4,7,3,5,2,4][i],.22);a_=int(i*.09*SR);o[a_:a_+len(x)]+=x[:len(o)-a_]*(1-.08*i);y=glide(hz(b_+12),hz(b_+16),.05,.7);o[a_:a_+len(y)]+=y*.12
    return o
def honk8(): t=T(.32);x=np.sign(np.sin(2*np.pi*311*t))*.3+np.sign(np.sin(2*np.pi*392*t))*.3;return lp(x,2200)*np.clip(t/.01,0,1)*np.clip((.32-t)/.04,0,1)
def motor8(): t=T(3);x=nz_(3,60,260)*.5+saw(np.full(len(t),62.))*.25;return lp(x,500)*(.8+.2*np.sin(2*np.pi*11*t))*np.sin(np.pi*t/3)**.5
def brake8(): t=T(.7);return glide(1500,1100,.7,1,(1,.4))*.22*np.sin(np.pi*t/.7)+nz_(.7,2500,8000)*.12*np.exp(-((t-.55)/.1)**2)
def yawn8(): t=T(.9);return glide(300,520,.9,1,(1,.5,.25))*(1-t/.9)*.5*np.clip(t/.1,0,1) if False else np.concatenate([glide(330,520,.35,1,(1,.4)),glide(520,240,.55,1,(1,.4))])*.5
def fairb8(): return np.concatenate([bell(m,.4)[:int(.13*SR)] for m in(84,88,91,96)]+[bell(96,1)])*.7
for n_,f_,g_ in(('clang',clang,.15),('ding8',ding8,.3),('ring8',ring8,.3),('cheer8',cheer8,.42),('harp8',harp8,.35),('tick8',lambda:tk(2100),.4),('tick8b',lambda:tk(1500),.4),('rollf8',rollf8,.75),('knock1',knock1,.5),('books8',books8,.5),('skid8',skid8,.3),('sniff8',sniff8,.5),('mchat8',mchat8,.22),('gulp8',gulp8,.5),('inhale8',inhale8,.5),('blow8',blow8,.6),('bub8',bub8,.3),('gigk8',lambda:gig(79),.28),('gigp8',lambda:gig(60),.45),('honk8',honk8,.5),('motor8',motor8,.24),('brake8',brake8,.8),('yawn8',yawn8,.16),('fairb8',fairb8,.3)): NEW[n_]=f_;NG[n_]=g_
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
for a in('mill','toomuch'): bed(T0[a]['t0']+(2.6 if a=='mill' else 0),T0[a]['t0']+T0[a]['d']-(0 if a=='mill' else 3),300,1200,.02,.8)
for a,z in(('bus','yawn'),): bed(T0[a]['t0'],T0[z]['t0']+T0[z]['d'],70,300,.016,.3)
for a,z in(('fair','rides'),): bed(T0[a]['t0'],T0[z]['t0']+T0[z]['d'],300,1800,.008,.5)
for s_ in P['shots']:
    for e in s_['sfx']: sfx(s_['t0']+e[0],e[1])
duck=np.ones(n);fxd=np.ones(n);PK={}
for c in C:
    x,sr=sf.read(f"{sys.argv[3]}/{c['id']}.wav");x=resample_poly(x,SR//sr,1);x=x*(.088/np.sqrt(np.mean(x[abs(x)>.02]**2)));sn=False
    if sn: x=x*.8
    i=int(c['clip']*SR);x=x[:n-i];V[i:i+len(x)]+=x;lo=max(0,i-int(.15*SR));hi=i+len(x)+int(.25*SR);duck[lo:hi]=.36
    fxd[lo:hi]=.32
w=int(.2*SR);k_=np.ones(w)/w;duck=np.convolve(duck,k_,'same');fxd=np.convolve(fxd,k_,'same')
sig,_=sf.read(sys.argv[4]);sig=np.stack([sig,sig],1) if sig.ndim==1 else sig;SG=np.zeros((n,2));sd=np.ones(n)
for t in json.load(open('sig8.json')):
    i=int(t*SR);g=sig[:n-i];SG[i:i+len(g)]+=g;sd[max(0,i-w):i+len(g)]=.35
sd=np.convolve(sd,k_,'same')
mix=M*(duck*sd)[:,None]*.80+F*.62*(fxd*sd)[:,None]+1.7*V[:,None]+SG*.55
mix*=np.minimum(1,(D_-np.arange(n)/SR)/.5)[:,None]
print('voice rms',np.sqrt(np.mean((1.7*V)[V!=0]**2)),'music rms',np.sqrt(np.mean(M**2)));sf.write(sys.argv[5],mix*min(1,.97/abs(mix).max()),SR)
