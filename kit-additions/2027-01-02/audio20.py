# python3 audio.py plan.json cues.json voicedir out.wav  -> original synthesized music + sound effects + narration, ducked
import json,sys,numpy as np,soundfile as sf
from scipy.signal import resample_poly,butter,lfilter
P=json.load(open(sys.argv[1]));C=json.load(open(sys.argv[2]));SR=48000;n=int(P['dur']*SR);rg=np.random.default_rng(sum(map(ord,sys.argv[1])))
M=np.zeros((n,2));F=np.zeros((n,2));V=np.zeros(n)
hz=lambda m:440*2**((m-69)/12)
def put(B,x,t,g=1,pan=0):
    i=int(t*SR)
    if i>=n or i<0:return
    x=x[:n-i];B[i:i+len(x),0]+=x*g*(1-max(0,pan));B[i:i+len(x),1]+=x*g*(1+min(0,pan))
def pluck(m,d=1.6,br=1):
    t=np.arange(int(d*SR))/SR;f=hz(m);x=np.sin(2*np.pi*f*t)*np.exp(-t*3.2)+.35*br*np.sin(4*np.pi*f*t)*np.exp(-t*5.5)+.12*br*np.sin(6*np.pi*f*t)*np.exp(-t*9)
    return x*np.minimum(1,t/.006)*np.minimum(1,(d-t)/.08)
def pad(ms,d):
    t=np.arange(int(d*SR))/SR;x=sum(np.sin(2*np.pi*hz(m)*t+.3*np.sin(2*np.pi*.2*t)) for m in ms)/len(ms);return x*np.minimum(1,t/.9)*np.minimum(1,(d-t)/.9)
def noise(d,lo,hi):
    b,a=butter(2,[lo/(SR/2),hi/(SR/2)],'band');return lfilter(b,a,rg.standard_normal(int(d*SR)))
def env(x,a,r):
    t=np.arange(len(x))/SR;return x*np.minimum(1,t/a)*np.exp(-np.maximum(0,t-a)*r)
CH=[[48,55,64],[45,52,60],[53,57,60],[55,59,62]] # C Am F G
MEL=[[72,0,76,79,0,76,74,0],[72,0,69,72,0,76,0,0],[69,0,72,77,0,76,74,0],[71,0,74,79,0,0,0,0],[76,0,79,84,0,79,76,0],[76,0,72,69,0,72,0,0],[77,0,76,74,0,72,69,0],[74,0,71,72,0,0,0,0]]
def kick():
    t=np.arange(int(.22*SR))/SR;return np.sin(2*np.pi*(48*t+26*(1-np.exp(-t*34))/34*8))*np.exp(-t*15)
def clapd(): return env(noise(.16,900,4200),.002,30)
def shk(): return env(noise(.06,5000,11000),.004,60)
def uke(ms,d=.42):
    o=np.zeros(int((d+.05)*SR))
    for q,m in enumerate(ms):
        x=pluck(m,d,1.6);i=int(q*.011*SR);o[i:i+len(x)]+=x[:len(o)-i]
    return o
def bass(m,d=.36):
    t=np.arange(int(d*SR))/SR;f=hz(m);x=np.sin(2*np.pi*f*t)+.4*np.sin(4*np.pi*f*t)+.15*np.sin(6*np.pi*f*t);return x*np.minimum(1,t/.006)*np.exp(-t*4)*np.minimum(1,(d-t)/.04)
def adsr(x,a,r):
    n_=len(x);t=np.arange(n_)/SR;return x*np.minimum(1,t/a)*np.minimum(1,(n_/SR-t)/r)
def lead(m,d,kind):
    t=np.arange(int(d*SR))/SR;f=hz(m);w=2*np.pi*f*t
    if kind=='tuba':   # clarinet-like
        v=w+.12*np.sin(2*np.pi*5.5*t)*np.minimum(1,t*6);return adsr(np.sin(v)+.36*np.sin(3*v)+.14*np.sin(5*v),.02,.05)*np.exp(-t*1.6)*.9
    if kind=='banjo': return sum(np.sin(w*k)*np.exp(-t*(7+3*k))/k**.8 for k in range(1,8))*np.minimum(1,t/.002)*1.0
    if kind=='accordion':
        return adsr(sum((np.sin(w*k*1.004)+np.sin(w*k*.996))/(k**1.25) for k in(1,2,3,4,5,6)),.03,.06)*.42
    if kind=='robot':
        x=np.sign(np.sin(w+.1*np.sin(2*np.pi*6*t)))*.5+np.sign(np.sin(w*2))*.12;x=lfilter(*butter(2,min(.9,f*5/(SR/2)),'low'),x);return adsr(x,.004,.03)*np.exp(-t*3.5)*.85
    return bell(m,d)
def tuba(m,d):
    t=np.arange(int(d*SR))/SR;f=hz(m);w=2*np.pi*f*t;return adsr(np.sin(w)+.6*np.sin(2*w)+.35*np.sin(3*w)+.15*np.sin(4*w),.025,.06)*np.exp(-t*2.5)*.75
def bell(m,d=.7):
    t=np.arange(int(d*SR))/SR;f=hz(m);return (np.sin(2*np.pi*f*t)+.5*np.sin(2*np.pi*f*3.01*t)*np.exp(-t*12))*np.exp(-t*6)*np.minimum(1,t/.003)*np.minimum(1,(d-t)/.05)

# ---------- v4 music: one original arrangement per film
mood=lambda t:next((s_['music'] for s_ in reversed(P['shots']) if t+.01>=s_['t0']),'play')
ST=P['style'];bpm=P['bpm'];b=60/bpm;LV={'play':1,'full':1.25,'soft':.6,'stop':0,'sneak':.7}
def lp(x,f): return lfilter(*butter(2,min(.95,f/(SR/2)),'low'),x)
def flute(m,d,bend=0):
    t=np.arange(int(d*SR))/SR;f=hz(m)*2**(-bend/12*np.exp(-t*14))*(1+.006*np.sin(2*np.pi*5.2*t)*np.minimum(1,t*3));w=2*np.pi*np.cumsum(f)/SR
    nz=lp(rg.standard_normal(len(t)),4200)*.10;return adsr(np.sin(w)+.28*np.sin(2*w)+.08*np.sin(3*w)+nz,.05,.09)
def drone(m,d=2.6):
    t=np.arange(int(d*SR))/SR;f=hz(m);return sum(np.sin(2*np.pi*f*k*t+.6*np.sin(2*np.pi*.7*k*t))*np.exp(-t*(.9+.25*k))/k**.7 for k in range(1,9))*np.minimum(1,t/.01)*np.minimum(1,(d-t)/.2)*.4
def tab(k):
    d=.35;t=np.arange(int(d*SR))/SR
    if k=='dha': return np.sin(2*np.pi*(82*t+16*(1-np.exp(-t*22))))*np.exp(-t*9)*1.1+.5*np.sin(2*np.pi*392*t)*np.exp(-t*20)
    if k=='na': return np.sin(2*np.pi*523*t)*np.exp(-t*26)*.8+.25*env(noise(d,1500,5000),.001,90)
    return np.sin(2*np.pi*440*t)*np.exp(-t*14)*.5
def pizz(m,d=.32):
    t=np.arange(int(d*SR))/SR;f=hz(m);return sum(np.sin(2*np.pi*f*k*t)*np.exp(-t*(9+4*k))/k for k in(1,2,3,4))*np.minimum(1,t/.003)
def strings(ms,d):
    t=np.arange(int(d*SR))/SR;x=0
    for m in ms:
        for dt in(-.05,.04,.0): ph=hz(m+dt)*t+.002*np.sin(2*np.pi*5*t)*6;x=x+(2*(ph%1)-1)
    return lp(x/len(ms)/3,1500)*np.minimum(1,t/.35)*np.minimum(1,(d-t)/.35)
def box(m,d=1.5):
    t=np.arange(int(d*SR))/SR;f=hz(m);return (np.sin(2*np.pi*f*t)+.35*np.sin(2*np.pi*f*4.05*t)*np.exp(-t*9)+.2*np.sin(2*np.pi*f*6.2*t)*np.exp(-t*16))*np.exp(-t*3.6)*np.minimum(1,t/.002)*np.minimum(1,(d-t)/.1)
def brass(ms,d):
    t=np.arange(int(d*SR))/SR;x=sum(2*((hz(m)*(1+.004*np.sin(2*np.pi*5.5*t)*np.minimum(1,t*4))*t)%1)-1 for m in ms)/len(ms);br=lp(x,900)*.5+lp(x,2600)*np.minimum(1,t/.05)*.6;return adsr(br,.018,.05)
def organ(ms,d):
    t=np.arange(int(d*SR))/SR;return adsr(sum(np.sin(2*np.pi*hz(m)*t)+.5*np.sin(4*np.pi*hz(m)*t)+.3*np.sin(6*np.pi*hz(m)*t) for m in ms)/len(ms),.006,.03)
def snare(): return env(noise(.18,900,7000),.001,26)+.5*np.sin(2*np.pi*190*np.arange(int(.18*SR))/SR)*np.exp(-np.arange(int(.18*SR))/SR*30)
def hat(d=.05): return env(noise(d,6000,14000),.001,70)
def snap(): return env(noise(.09,1400,3600),.001,55)*1.3
def upb(m,d=.5):
    t=np.arange(int(d*SR))/SR;f=hz(m);return (np.sin(2*np.pi*f*t)+.5*np.sin(4*np.pi*f*t)*np.exp(-t*5)+.25*np.sin(6*np.pi*f*t)*np.exp(-t*9))*np.minimum(1,t/.006)*np.exp(-t*3.2)*np.minimum(1,(d-t)/.05)
def clar(m,d):
    t=np.arange(int(d*SR))/SR;w=2*np.pi*hz(m)*t+.1*np.sin(2*np.pi*5*t);return adsr(np.sin(w)+.4*np.sin(3*w)+.16*np.sin(5*w),.025,.06)
def whis(m,d):
    t=np.arange(int(d*SR))/SR;f=hz(m)*(1+.009*np.sin(2*np.pi*6*t));return adsr(np.sin(2*np.pi*np.cumsum(f)/SR),.04,.07)
D_=P['dur'];N8=int(D_/(b/2))
if ST=='bansuri':
    MEL_=[[76,0,79,81,0,79,76,0],[74,0,76,79,0,0,0,0],[81,0,84,81,79,0,76,74],[72,0,74,76,0,0,0,0],[79,81,84,0,86,0,84,81],[79,0,76,74,76,0,0,0],[74,76,79,76,74,0,72,69],[72,0,0,0,79,0,0,0]]
    for e in range(N8):
        t=e*b/2;m=mood(t);lv=LV[m]
        if e%8==0: put(M,drone(48),t,.16*max(lv,.5),-.4);put(M,drone(55),t+b*.5,.11*max(lv,.5),.4);put(M,drone(60),t+b,.09*max(lv,.5),-.2);put(M,drone(60),t+1.5*b,.09*max(lv,.5),.3)
        if not lv: continue
        k={0:'dha',2:'na',3:'tin',4:'dha',5:'dha',6:'na'}.get(e%8)
        if k and m!='soft': put(M,tab(k),t,.30*lv,.15)
        if m=='full': put(M,tab('na'),t+b/4,.11,-.3);put(M,uke([60,64,67,69],.3),t,.07 if e%2 else .04,.3)
        if m!='soft': put(M,shk(),t,.07,-.5)
        x=MEL_[(e//8)%8][e%8]
        if x: nx=next((q for q in range(1,4) if MEL_[((e+q)//8)%8][(e+q)%8]),4);put(M,flute(x-5 if m=='soft' else x,min(nx,3)*b/2*.96,1 if e%4==0 else 0),t,.105*(lv if m!='full' else 1.1),.12)
elif ST=='musicbox':
    CHD=[[53,57,60],[50,57,62],[55,58,62],[48,55,64]];TUN=[[81,0,84,0,89,0],[86,0,84,0,81,0],[82,0,86,0,91,89],[88,0,84,0,0,0],[89,0,86,0,81,84],[86,0,0,0,82,0],[81,0,79,0,82,0],[77,0,0,0,0,0]]
    for e in range(N8):
        t=e*b/2;m=mood(t);lv=LV[m];br=e//6;c=CHD[(br//1)%4]
        if not lv: continue
        if e%6==0: put(M,strings([c[0],c[1]+12,c[2]+12],3*b),t,.15*lv);put(M,pizz(c[0]-12,.6),t,.42*lv)
        if e%6 in(2,4) : put(M,pizz(c[1]),t,.17*lv,-.3);put(M,pizz(c[2]),t,.17*lv,-.3)
        x=TUN[br%8][e%6]
        if x: put(M,box(x),t,.15*lv,.15)
        if m=='full': put(M,box(c[e%3]+24+(12 if e%2 else 0),.6),t,.06,-.4);put(M,hat(),t,.05,.4) 
        if m=='full' and e%6==0: put(M,kick(),t,.35)
elif ST=='ska':
    CH_=[[[57,60,64],45],[[57,62,65],38],[[55,59,62],43],[[55,60,64],36]];RF=[[76,0,0,76,74,0,72,0],[74,0,77,0,74,72,0,0],[71,0,0,74,0,71,67,0],[72,0,76,0,79,0,0,0],[81,0,79,0,76,0,72,74],[77,0,74,0,81,0,77,0],[79,0,74,0,71,0,74,0],[72,0,0,72,0,72,0,0]]
    for e in range(N8):
        t=e*b/2;m=mood(t);lv=LV[m];br=e//8;c,bs=CH_[br%4]
        if not lv: continue
        wb=[0,7,12,7][(e//2)%4]
        if e%2==0: put(M,upb(bs+wb,b*.9),t,.42*lv)
        else: put(M,organ([x+12 for x in c],.11),t,.16*lv,-.35);put(M,uke([x+12 for x in c],.12),t,.10*lv,.35)
        if m=='sneak':
            if e%4==2: put(M,snap(),t,.35)
            continue
        if e%4==0: put(M,kick(),t,.5)
        if e%4==2: put(M,snare(),t,.28)
        put(M,hat(),t,.13,.4)
        x=RF[br%8][e%8]
        if x: put(M,brass([x-12,x-5] if m=='play' else [x-12,x-5,x],b*.42),t,.13*lv,.1)
        if m=='full' and e%2: put(M,hat(.03),t+b/4,.1,-.4)
elif ST=='swing':
    WB=[[45,48,52,51],[50,53,57,54],[45,52,48,47],[52,50,47,44]];RF=[[0,0,69,0,72,71,69,0],[0,65,0,62,0,0,0,0],[0,0,76,75,74,0,72,0],[0,71,0,68,0,0,0,0],[0,0,81,0,80,79,0,76],[0,74,0,77,0,0,76,0],[72,0,69,0,64,0,69,0],[0,0,68,0,69,0,0,0]]
    for e in range(N8+1):
        t=(e//2)*b+(b*.66 if e%2 else 0);m=mood(t);lv=LV[m];br=e//8;q=(e//2)%4
        if not lv or t>D_-.5: continue
        if e%2==0: put(M,upb(WB[br%4][q]-(0 if WB[br%4][q]<50 else 12),b*.8),t,.46*max(lv,.8))
        if e%2==0 and q in(1,3): put(M,snap(),t,.38*lv,.25)
        if m!='sneak': put(M,env(noise(.1,3500,11000),.004,34),t,.10 if e%2==0 else .06,.35)
        x=RF[br%8][e%8]
        if x:
            put(M,clar(x-12 if m=='sneak' else x,b*.4),t,.085*max(lv,.8),-.15)
            if m=='full': put(M,whis(x+12,b*.5),t,.07,.3)
        if m=='full' and e%2==0: put(M,kick(),t,.35);put(M,pizz({0:57,1:60,2:64,3:60}[q]+12),t+b*.66,.14,.3)
if P.get('rain'):
    e_=np.clip((P['rain']-np.arange(n)/SR)/2,0,1);r_=noise(P['dur'],1500,9000)[:n];r2=noise(P['dur'],1500,9000)[:n];F[:,0]+=.028*r_/r_.std()*e_;F[:,1]+=.028*r2/r2.std()*e_
air=noise(P['dur'],250,1400)*(.7+.3*np.sin(np.arange(n)/SR*.5))[:n];F+=.010*air[:,None]/(air.std()+1e-9)
if P.get('birds',False):
    t=1.0
    while t<P['dur']-4:
        if rg.random()<.75:
            for q in range(rg.integers(2,5)):
                d=.09;tt=np.arange(int(d*SR))/SR;f0=rg.uniform(2600,3600);x=np.sin(2*np.pi*(f0*tt+rg.uniform(-3,5)*900*tt**2))*np.sin(np.pi*tt/d)**2;put(F,x,t+q*.16,.022,rg.uniform(-.8,.8))
        t+=rg.uniform(3,7)
def T(d): return np.arange(int(d*SR))/SR
def glide(f0,f1,d,pw=1,h=(1,.3)):
    t=T(d);f=f0*(f1/f0)**((t/d)**pw);ph=2*np.pi*np.cumsum(f)/SR;return adsr(sum(a_*np.sin((i+1)*ph) for i,a_ in enumerate(h)),.02,.05)
def formant(src,fs):
    o=0
    for f,bw,g_ in fs:
        b_,a_=butter(2,[max(40,f-bw)/(SR/2),(f+bw)/(SR/2)],'band');o=o+g_*lfilter(b_,a_,src)
    return o/(abs(o).max()+1e-9)
def saw(f): ph=np.cumsum(f)/SR;return 2*(ph%1)-1
def moo():
    d=1.15;t=T(d);f=150+35*np.sin(np.pi*np.minimum(1,t/d*1.2))-45*(t/d)**2+3*np.sin(2*np.pi*6*t);x=saw(f);q=np.clip(t/.35,0,1);return adsr(formant(x,[(260,80,1)])*(1-q)+formant(x,[(480,140,1),(900,200,.35)])*q,.09,.25)
def quack():
    o=np.zeros(int(.5*SR))
    for s_,d in((0,.17),(.23,.2)):
        t=T(d);f=330-150*t/d+20*np.sin(2*np.pi*40*t);x=formant(saw(f),[(1150,220,1),(2300,300,.6),(600,120,.4)])*np.sin(np.pi*np.minimum(1,t/d))**.5;i=int(s_*SR);o[i:i+len(x)]+=x
    return o
def ribbit():
    o=np.zeros(int(.62*SR))
    for s_,d,a_,b_ in((0,.16,300,420),(.22,.26,330,560)):
        t=T(d);f=a_+(b_-a_)*t/d;x=saw(f*.5)*(0.55+.45*np.sign(np.sin(2*np.pi*52*t)));x=formant(x,[(650,160,1),(1500,250,.6)])*np.sin(np.pi*t/d)**.5;i=int(s_*SR);o[i:i+len(x)]+=x
    return o
def peep():
    return np.concatenate([glide(2300,3100,.07),np.zeros(int(.05*SR)),glide(2300,3300,.08)])
def sneeze():
    d=1.15;t=T(d);x=noise(d,350,5200);x/=x.std()*3.2;e_=np.minimum(1,t/.012)*np.exp(-t*3.2);y=x*e_;p=glide(620,180,.4,.6,(1,.6,.3));y[:len(p)]+=.35*p*np.exp(-T(.4)*5)[:len(p)];return y
def whirl():
    t=T(.8);f=500+320*np.sin(2*np.pi*4.2*t)*np.exp(-t);return adsr(np.sin(2*np.pi*np.cumsum(f)/SR),.03,.2)
def trumpet():
    d=.85;t=T(d);f=np.where(t<.14,430+900*t,556+26*np.sin(2*np.pi*13*t))*(1+.02*rg.standard_normal(len(t)).cumsum()/60);return adsr(formant(saw(f),[(900,300,1),(1900,400,.8),(3000,400,.3)]),.03,.22)
def splash(d,lo,k):
    t=T(d);x=noise(d,lo,7000);x/=x.std()*3;y=x*np.minimum(1,t/.008)*np.exp(-t*k)
    for i in range(int(10*d)):
        s_=rg.uniform(.04,d*.7);p=glide(rg.uniform(500,1000),rg.uniform(1200,2400),.05)*.28;j=int(s_*SR);e__=min(len(y),j+len(p));y[j:e__]+=p[:e__-j]
    b_=np.sin(2*np.pi*(95*t-30*t*t))*np.exp(-t*9);return y+.7*b_
def crash():
    o=np.zeros(int(1.1*SR))
    for s_,f in((0,330),(.07,610),(.15,240),(.24,820),(.36,410),(.5,700),(.66,520)):
        t=T(.2);x=(np.sin(2*np.pi*f*t)+.6*np.sin(2*np.pi*f*2.41*t))*np.exp(-t*24)+.5*env(noise(.2,300,3500),.001,45);i=int(s_*SR);o[i:i+len(x)]+=x*(1-s_)
    return o*.8
def knock():
    o=np.zeros(int(.42*SR))
    for s_ in(0,.2):
        t=T(.14);x=(np.sin(2*np.pi*190*t)+.6*np.sin(2*np.pi*430*t))*np.exp(-t*38)+.5*env(noise(.14,300,2500),.001,60);i=int(s_*SR);o[i:i+len(x)]+=x
    return o
def rattle():
    o=np.zeros(int(.45*SR))
    for i in range(7):
        x=env(noise(.05,500,3800),.001,70);j=int(i*.058*SR);o[j:j+len(x)]+=x*(1-.5*(i%2))
    return o*1.4
def creak():
    t=T(.45);f=190+260*t+30*np.sin(2*np.pi*11*t);return adsr(formant(saw(f),[(900,200,1),(1700,250,.6)]),.04,.12)
def slurp(): return glide(260,1500,.5,2.2,(1,.5,.25))*(.6+.4*np.sin(2*np.pi*27*T(.5)))+.25*env(noise(.5,1200,5000),.2,3)
def squeak(): return glide(900,1500,.12)+0
def beep(f): return lambda:adsr(np.sign(np.sin(2*np.pi*f*T(.2)))*.5+np.sin(2*np.pi*f*T(.2))*.5,.004,.03)
def thud():
    t=T(.4);return np.sin(2*np.pi*(70*t+14*(1-np.exp(-t*30))))*np.exp(-t*11)*1.3+.4*env(noise(.4,100,900),.001,30)
NEW=dict(moo=moo,quack=quack,ribbit=ribbit,peep=peep,sneeze=sneeze,whirl=whirl,trumpet=trumpet,splash1=lambda:splash(.6,900,8),splash2=lambda:splash(.95,600,5),splash3=lambda:splash(1.6,300,2.7),splashdown=lambda:splash(1.1,500,4)[::-1][int(.2*SR):][::-1],crash=crash,knock=knock,rattle=rattle,creak=creak,slurp=slurp,squeak=squeak,thud=thud,
 slideup=lambda:glide(320,1250,.75,1.3),slidedown=lambda:glide(1200,260,.55),beep1=beep(880),beep2=beep(1318),beep3=beep(1046),click=lambda:env(noise(.06,900,5000),.001,80)*1.5+glide(700,900,.06),tick=lambda:env(noise(.05,1500,5000),.001,90)*1.2,plop=lambda:glide(260,900,.12,1.5))
NG=dict(moo=.62,quack=.5,ribbit=.62,peep=.28,sneeze=.95,whirl=.16,trumpet=.42,splash1=.6,splash2=.8,splash3=1.1,splashdown=.5,crash=.6,knock=1.0,rattle=.55,creak=.22,slurp=.34,squeak=.2,thud=1.0,slideup=.17,slidedown=.2,beep1=.22,beep2=.22,beep3=.22,click=.7,tick=.35,plop=.6)

def snore():
    t=T(1.0);return formant(saw(70+14*np.sin(np.pi*t)),[(320,120,1),(700,160,.35)])*np.sin(np.pi*t)**1.5*(.6+.4*np.sin(2*np.pi*24*t))
def tweet(): return np.concatenate([glide(2600,3900,.08,.7),np.zeros(int(.04*SR)),glide(3600,2700,.07),np.zeros(int(.03*SR)),glide(3000,4200,.1)])
def munch():
    o=np.zeros(int(.62*SR))
    for s_ in(0,.2,.4): x=env(noise(.12,350,2400),.006,34);i=int(s_*SR);o[i:i+len(x)]+=x
    return o*1.5
def swish(): x=noise(.3,1200,7000);return x/x.std()*.25*np.sin(np.pi*np.arange(len(x))/len(x))**2
def paper(): return env(noise(.35,1500,9000),.05,9)*(.5+.5*np.sign(np.sin(2*np.pi*31*T(.35))))
def scrib(): t=T(.42);x=noise(.42,1800,6500)*np.abs(np.sin(2*np.pi*7*t));return x/x.std()*.22
def chim():
    o=np.zeros(int(1.6*SR))
    for q,m_ in enumerate([79,83,86,91,95,98]): x=box(m_,1.0);i=int(q*.07*SR);o[i:i+len(x)]+=x[:len(o)-i]
    return o
def pant():
    o=np.zeros(int(1.0*SR))
    for q in range(4):
        x=noise(.16,700,3200)*np.sin(np.pi*np.arange(int(.16*SR))/int(.16*SR))**1.5;i=int(q*.24*SR);o[i:i+len(x)]+=x/x.std()*(.3 if q%2==0 else .2)
    return o
def spray():
    x=noise(1.0,2500,10000);e_=np.minimum(1,np.arange(len(x))/SR/.06)*np.exp(-np.arange(len(x))/SR*2.2);return x/x.std()*e_*.35
def flap(): return env(noise(.2,150,900),.03,20)*1.2
def whine(): return glide(900,620,.55,1.2,(1,.4))*.5
def pour():
    d=1.5;x=noise(d,400,2400);t_=np.arange(len(x))/SR;g=(.6+.4*np.abs(np.sin(2*np.pi*(5+3*t_)*t_)));e_=np.minimum(1,t_/.08)*np.minimum(1,(d-t_)/.3)
    bub=sum(np.sin(2*np.pi*(500+300*k+400*t_)*t_)*np.exp(-((t_-.2*k-.1)%.35)*30) for k in range(3))*.08
    return (x/x.std()*.25*g+bub)*e_
NEW.update(pant=pant,spray=spray,flap=flap,whine=whine,pour=pour);NG.update(pant=.5,spray=.55,flap=.9,whine=.22,pour=.6)
NEW.update(snore=snore,tweet=tweet,munch=munch,swish=swish,paper=paper,scrib=scrib,chim=chim);NG.update(snore=.5,tweet=.3,munch=.55,swish=.8,paper=.5,scrib=.6,chim=.28)
# ---------- v5 music (18 Dec 2026): harp | marimba | sleigh | chip. Original, made in code.
def harpn(m,d=2.2):
    t=T(d);f=hz(m);return sum(np.sin(2*np.pi*f*k*t)*np.exp(-t*(1.3+1.1*k))/k**1.3 for k in range(1,6))*np.minimum(1,t/.004)*np.minimum(1,(d-t)/.2)
def ocar(m,d):
    t=T(d);f=hz(m)*(1+.005*np.sin(2*np.pi*4.6*t)*np.minimum(1,t*2));w=2*np.pi*np.cumsum(f)/SR;return adsr(np.sin(w)+.06*np.sin(2*w)+lp(rg.standard_normal(len(t)),2500)*.05,.07,.12)
def mar(m,d=.7):
    t=T(d);f=hz(m);return (np.sin(2*np.pi*f*t)*np.exp(-t*7)+.45*np.sin(2*np.pi*f*3.93*t)*np.exp(-t*24)+.2*np.sin(2*np.pi*f*9.2*t)*np.exp(-t*50))*np.minimum(1,t/.002)
def wblock(f=900):
    t=T(.12);return np.sin(2*np.pi*f*t)*np.exp(-t*45)
def jingle():
    o=np.zeros(int(.22*SR))
    for q in range(5):
        x=env(noise(.12,6000,13000),.001,45)*(1-q*.15);j=int(q*.018*SR);o[j:j+len(x)]+=x[:len(o)-j]
    return o
def glock(m,d=1.2):
    t=T(d);f=hz(m);return (np.sin(2*np.pi*f*t)+.25*np.sin(2*np.pi*f*2.76*t)*np.exp(-t*8))*np.exp(-t*3)*np.minimum(1,t/.002)
def sq(m,d,duty=.5):
    t=T(d);ph=(hz(m)*t)%1;return adsr(np.where(ph<duty,1.,-1.)*.5,.003,.02)
def tri_(m,d):
    t=T(d);ph=(hz(m)*t)%1;return adsr((2*np.abs(2*ph-1)-1),.003,.02)
if ST=='harp':   # gentle, airy, 88 bpm feel: harp arpeggios, soft pad, ocarina tune, finger cymbal
    CHD=[[50,57,62,66],[47,54,59,62],[43,50,55,59],[45,52,57,61]];TUN=[[78,0,0,76,74,0,0,0],[71,0,74,0,76,0,0,0],[74,0,0,71,67,0,69,0],[69,0,0,0,0,0,0,0],[78,0,81,0,78,76,74,0],[76,0,0,74,71,0,0,0],[74,0,76,0,71,0,69,0],[74,0,0,0,0,0,0,0]]
    for e in range(N8):
        t=e*b/2;m=mood(t);lv=LV[m];br=e//8;c=CHD[br%4]
        if not lv: continue
        if e%8==0: put(M,pad([x+12 for x in c[1:]],8*b/2*1.05),t,.07*lv)
        put(M,harpn(c[e%4]+12*(e%8>=4)),t,.12*lv,(-.4 if e%2 else .4))
        if m!='soft' and e%8==4: put(M,bell(98,.9),t,.05*lv,.5)
        x=TUN[br%8][e%8]
        if x and m!='sneak': nx=next((q for q in range(1,6) if TUN[((e+q)//8)%8][(e+q)%8]),6);put(M,ocar(x-12,min(nx,4)*b/2*.95),t,.11*lv,.1)
        if m=='full' and e%2==0: put(M,shk(),t,.06,-.3)
elif ST=='marimba':   # curious tiptoe mystery in D minor: marimba ostinato, pizzicato bass, woodblocks
    CHD=[[50,53,57],[46,50,53],[48,52,55],[45,49,52]];RF=[[74,0,77,0,76,74,0,0],[0,0,70,0,72,0,74,0],[76,0,79,0,77,76,0,0],[73,0,0,76,0,0,0,0],[81,0,0,77,0,74,0,0],[70,0,72,74,0,0,0,0],[76,0,74,72,0,76,0,0],[74,0,0,0,0,0,0,0]]
    for e in range(N8):
        t=e*b/2;m=mood(t);lv=LV[m];br=e//8;c=CHD[br%4]
        if not lv: continue
        put(M,mar(c[[0,1,2,1][e%4]]+12,.5),t,.16*lv,(.35 if e%2 else -.35))
        if e%4==0: put(M,pizz(c[0]-12,.5),t,.45*lv)
        if e%4==2: put(M,pizz(c[2]-12,.4),t,.3*lv)
        if e%4==3 and m!='soft': put(M,wblock(1200 if e%8==3 else 820),t,.16,.5)
        x=RF[br%8][e%8]
        if x and m!='sneak': put(M,mar(x,.9),t,.2*lv,.1);put(M,mar(x+12,.5),t+.012,.05*lv,-.2)
        if m=='full' and e%2==0: put(M,kick(),t,.3);put(M,shk(),t+b/4,.07,.3)
elif ST=='sleigh':   # snowy and bouncy: sleigh bells, glockenspiel tune, pizzicato walking bass, brush snare
    WB=[[48,52,55,57],[53,57,60,57],[55,59,62,59],[48,55,52,50]];TUN=[[76,0,76,0,76,0,0,0],[76,0,76,0,76,0,0,0],[76,0,79,0,72,0,74,76],[0,0,0,0,0,0,0,0],[77,0,77,0,77,0,77,0],[77,0,76,0,76,0,76,76],[79,0,79,0,77,0,74,0],[72,0,0,0,0,0,0,0]]
    TUN=[[72,0,76,79,0,76,72,0],[74,0,77,81,0,77,74,0],[76,79,84,0,81,0,79,0],[76,0,74,0,72,0,0,0],[79,0,77,76,0,74,72,0],[74,0,76,77,0,79,0,0],[81,0,79,77,76,74,72,74],[72,0,0,0,0,0,0,0]]
    for e in range(N8):
        t=e*b/2;m=mood(t);lv=LV[m];br=e//8;q=(e//2)%4
        if not lv: continue
        if m!='sneak' or e%2==0: put(M,jingle(),t,(.13 if e%2==0 else .07)*lv,.3)
        if e%2==0: put(M,pizz(WB[br%4][q]-12,.4),t,.5*lv)
        if e%4==2 and m!='soft': put(M,env(noise(.2,1500,8000),.01,14),t,.16*lv,-.2)
        if e%4==0 and m=='full': put(M,kick(),t,.35)
        x=TUN[br%8][e%8]
        if x: put(M,glock(x+12 if m!='sneak' else x),t,.12*lv,-.1)
elif ST=='chip':   # bright 8-bit game music: square lead, triangle arpeggio bass, noise drums
    CHD=[[48,52,55],[45,48,52],[41,45,48],[43,47,50]];RF=[[72,0,76,0,79,0,76,0],[84,0,0,79,0,76,0,0],[77,0,81,0,84,0,81,0],[79,0,0,0,74,0,71,0],[72,76,79,84,0,0,79,0],[81,0,79,0,76,0,72,0],[77,0,76,0,74,0,72,0],[71,0,72,0,0,0,0,0]]
    for e in range(N8):
        t=e*b/2;m=mood(t);lv=LV[m];br=e//8;c=CHD[br%4]
        if not lv: continue
        for k in range(2): put(M,tri_(c[(e*2+k)%3]-12,b/4*.9),t+k*b/4,.16*lv)
        if e%4==0 and m!='sneak': put(M,kick(),t,.38)
        if e%4==2 and m!='sneak': put(M,env(noise(.1,2000,9000),.001,40),t,.2)
        if m!='soft': put(M,env(noise(.03,8000,14000),.001,90),t,.05,.4)
        x=RF[br%8][e%8]
        if x and m!='sneak': put(M,sq(x,b/2*.85,.25),t,.06*lv,-.1)
        elif x: put(M,sq(x-12,b/4,.5),t,.04)
        if m=='full' and e%2: put(M,sq(c[2]+24,b/4,.125),t,.025,.4)

# ---------- v7 music (20 Dec 2026 run): new original styles. A shot may set 'style' to change the cue inside one film.
def steelpan(m,d=.6):
    t=T(d);f=hz(m);x=np.sin(2*np.pi*f*t)+.5*np.sin(2*np.pi*f*2.0*t)*np.exp(-t*6)+.35*np.sin(2*np.pi*f*3.02*t)*np.exp(-t*9)+.2*np.sin(2*np.pi*f*4.1*t)*np.exp(-t*14)
    return x*np.exp(-t*4.5)*np.minimum(1,t/.004)
def celesta(m,d=1.4):
    t=T(d);f=hz(m);return (np.sin(2*np.pi*f*t)+.3*np.sin(2*np.pi*f*4*t)*np.exp(-t*10))*np.exp(-t*2.6)*np.minimum(1,t/.002)
def cello(m,d):
    t=T(d);f=hz(m)*(1+.004*np.sin(2*np.pi*5*t)*np.minimum(1,t*2));ph=np.cumsum(f)/SR;x=2*(ph%1)-1;return adsr(lp(x,900),.12,.25)
def guitar(ms,d=.5,down=True):
    o=np.zeros(int((d+.1)*SR));ms=ms if down else ms[::-1]
    for q,m in enumerate(ms):
        t=T(d);f=hz(m);x=sum(np.sin(2*np.pi*f*k*t)*np.exp(-t*(3+2.2*k))/k**1.1 for k in range(1,7))*np.minimum(1,t/.002);i=int(q*.014*SR);o[i:i+len(x)]+=x[:len(o)-i]
    return o*.5
def vib(m,d=1.2):
    t=T(d);f=hz(m);return np.sin(2*np.pi*f*t)*(1+.25*np.sin(2*np.pi*5.5*t))*np.exp(-t*2.2)*np.minimum(1,t/.004)
def conga(hi=True):
    t=T(.25);f=(330 if hi else 220)*(1+.3*np.exp(-t*40));return np.sin(2*np.pi*np.cumsum(f)/SR)*np.exp(-t*14)
def timp(m):
    t=T(1.2);return np.sin(2*np.pi*hz(m)*t*(1+.02*np.exp(-t*8)))*np.exp(-t*3)+.3*env(noise(1.2,60,300),.002,8)
NEWST={'steel','waltz','journey','tiptoe2','dusk','fiesta','savanna','raindrop'}
# ---------- v8 music (22 Dec 2026 run, KG-001/KG-002): two new original styles
def balafon(m,d=.5):   # wooden bar with a buzzy gourd: bright attack, quick decay
    t=T(d);f=hz(m);x=np.sin(2*np.pi*f*t)*np.exp(-t*9)+.45*np.sin(2*np.pi*f*3.9*t)*np.exp(-t*22)+.18*np.sin(2*np.pi*f*9.2*t)*np.exp(-t*40)
    return x*(1+.12*np.sin(2*np.pi*31*t))*np.minimum(1,t/.002)
def piano(m,d=1.6):    # soft felt piano: detuned partials, hammer thump, long decay
    t=T(d);f=hz(m);x=sum((np.sin(2*np.pi*f*k*t*(1+.0004*k*k))+.6*np.sin(2*np.pi*f*k*1.0015*t))/k**1.6*np.exp(-t*(1.6+1.1*k)) for k in range(1,7))
    return lp(x,2600)*np.minimum(1,t/.004)*np.minimum(1,(d-t)/.1)
def udu():             # low hollow pot drum
    t=T(.35);f=110*(1+.5*np.exp(-t*25));return np.sin(2*np.pi*np.cumsum(f)/SR)*np.exp(-t*9)
def style_at(t):
    s_=next((x for x in reversed(P['shots']) if t+.01>=x['t0']),P['shots'][0]);return s_.get('style') or ST
if ST in NEWST or any(x.get('style') for x in P['shots']):
    N8b=int(D_/(b/2))
    for e in range(N8b):
        t=e*b/2;m=mood(t);lv=LV[m];br=e//8;st=style_at(t)
        if not lv: continue
        if st=='steel':   # sunny calypso: steel pan tune, congas, bouncy bass, shaker
            CHD=[[48,52,55],[53,57,60],[55,59,62],[48,52,55]];TUN=[[76,0,79,76,0,72,0,74],[76,0,0,0,72,0,0,0],[77,0,81,77,0,74,0,76],[77,0,0,0,74,0,0,0],[79,0,79,81,79,76,0,72],[77,0,76,0,74,0,72,0],[74,0,76,0,77,0,79,0],[72,0,0,0,0,0,0,0]];c=CHD[br%4]
            if e%8 in(0,3,6): put(M,bass(c[0]-12,.3),t,.5*lv)
            if e%2==1: put(M,steelpan(c[1]+12,.25),t,.05*lv,.4);put(M,steelpan(c[2]+12,.25),t,.04*lv,-.4)
            put(M,conga(e%4!=0),t,.14*lv,.3 if e%2 else -.3)
            if m!='soft': put(M,shk(),t,.07,-.4)
            if e%4==0 and m=='full': put(M,kick(),t,.35)
            x=TUN[br%8][e%8]
            if x and m!='sneak': put(M,steelpan(x,.6),t,.15*lv,.05)
            elif x: put(M,steelpan(x-12,.3),t,.07)
        elif st=='waltz':   # warm storybook waltz in 3/4: celesta tune, cello, soft pizzicato chords
            CHD=[[50,57,62,66],[43,50,59,62],[48,55,60,64],[45,52,57,61]];TUN=[[78,0,81,0,78,0],[76,0,74,0,0,0],[71,0,74,0,79,0],[78,0,0,0,76,0],[74,0,78,0,81,0],[83,0,81,0,78,0],[79,0,76,0,73,0],[74,0,0,0,0,0]]
            br3=e//6;c=CHD[br3%4]
            if e%6==0: put(M,cello(c[0],3*b*.95),t,.14*lv);put(M,pad([c[1]+12,c[2]+12],3*b),t,.05*lv)
            if e%6 in(2,4): put(M,pizz(c[2]),t,.12*lv,-.3);put(M,pizz(c[3]),t,.10*lv,.3)
            x=TUN[br3%8][e%6]
            if x: put(M,celesta(x),t,.13*lv*(1.1 if m=='full' else 1),.1)
            if m=='full' and e%6==0: put(M,bell(x+12 if x else 86,.8),t,.04)
        elif st=='journey':   # open-air adventure: strummed guitar, whistle-flute tune, light hand drums
            CHD=[[50,57,62,66,69],[47,54,59,62,66],[43,50,55,59,62],[45,52,57,61,64]];TUN=[[74,0,78,0,81,0,78,76],[74,0,71,0,74,0,0,0],[79,0,78,76,74,0,71,0],[73,0,74,76,0,0,0,0],[78,0,81,0,83,81,78,0],[76,0,74,0,71,0,74,0],[79,78,76,74,73,0,71,0],[74,0,0,0,0,0,0,0]];c=CHD[br%4]
            if e%8 in(0,3,4,6) : put(M,guitar(c,.6,e%8!=3),t,.11*lv,-.25)
            if e%4==0: put(M,bass(c[0]-12,.45),t,.38*lv)
            if m!='soft': put(M,conga(e%2==0),t,.09*lv,.35)
            if m=='full' and e%4==2: put(M,snare(),t,.12)
            x=TUN[br%8][e%8]
            if x and m not in('sneak','soft'): nx=next((q for q in range(1,4) if TUN[((e+q)//8)%8][(e+q)%8]),4);put(M,flute(x,min(nx,3)*b/2*.95),t,.085*lv,.15)
        elif st=='tiptoe2':   # curious searching cue: vibraphone, plucked bass on off-beats, soft clicks
            CHD=[[57,60,64],[53,57,60],[50,53,57],[52,56,59]];RF=[[69,0,72,0,0,76,0,0],[74,0,0,72,0,69,0,0],[65,0,69,0,0,72,0,74],[71,0,0,0,68,0,0,0]];c=CHD[br%4]
            if e%2==1: put(M,pizz(c[(e//2)%3]-12,.3),t,.3*lv)
            if e%4==0: put(M,vib(c[1]+12,.9),t,.06*lv,-.3)
            if e%4==2: put(M,wblock(1000),t,.08,.4)
            x=RF[br%4][e%8]
            if x: put(M,vib(x,1.0),t,.12*lv,.1)
        elif st=='dusk':   # gentle evening cue: slow guitar arpeggios and celesta, no drums
            CHD=[[48,55,60,64],[45,52,57,60],[41,48,53,57],[43,50,55,59]];c=CHD[(e//8)%4]
            put(M,guitar([c[e%4]+12],.9),t,.10*lv,(.3 if e%2 else -.3))
            if e%8==0: put(M,pad([c[1]+12,c[2]+12,c[3]+12],4*b),t,.05*lv)
            x=[76,0,0,74,72,0,0,0,79,0,0,77,76,0,0,0][e%16] if (e//16)%2 else 0
            if x: put(M,celesta(x),t,.08*lv)
        elif st=='fiesta':   # celebration finale: guitar strums, steel pan, congas, timpani hits on phrase starts
            CHD=[[50,57,62,66],[55,59,62,67],[52,57,61,64],[57,61,64,69]];TUN=[[78,0,78,81,0,78,76,0],[79,0,0,79,78,76,0,0],[76,0,76,78,0,76,73,0],[81,0,0,0,78,0,0,0]];c=CHD[br%4]
            if e%2==0: put(M,guitar(c,.35,e%4==0),t,.12*lv,-.2)
            put(M,conga(e%3!=0),t,.12*lv,.3)
            if e%4==0: put(M,kick(),t,.38);put(M,bass(c[0]-12,.3),t,.45)
            if e%4==2: put(M,snare(),t,.14)
            if e%32==0: put(M,timp(c[0]-12),t,.25)
            x=TUN[br%4][e%8]
            if x: put(M,steelpan(x,.5),t,.14*lv)

        elif st=='savanna':   # sunny animal walk in G pentatonic: balafon riff, udu pot drum, shaker, whistled tune
            CHD=[[43,50,55,59],[40,47,52,55],[45,52,57,60],[38,45,50,54]];RF=[[79,0,76,74,0,76,79,0],[81,0,79,0,76,0,74,0],[76,0,79,81,0,83,81,79],[76,0,74,0,71,0,0,0],[74,76,79,0,81,0,79,76],[74,0,71,0,74,0,76,0],[79,0,81,79,76,74,0,71],[74,0,0,0,79,0,0,0]];c=CHD[br%4]
            put(M,balafon(c[[1,2,3,2][e%4]]+12,.4),t,.10*lv,(.35 if e%2 else -.35))
            if e%4==0: put(M,udu(),t,.42*lv);put(M,bass(c[0]-12,.35),t,.3*lv)
            if e%4==3: put(M,udu(),t,.22*lv,.2)
            if m!='soft': put(M,shk(),t,.07,-.4);put(M,shk(),t+b/4,.04,.4)
            x=RF[br%8][e%8]
            if x and m!='sneak': put(M,balafon(x,.6),t,.17*lv,.1);put(M,whis(x+12,b*.42),t,.035*lv,-.2)
            elif x: put(M,balafon(x-12,.3),t,.08)
            if m=='full' and e%8==0: put(M,kick(),t,.3)
        elif st=='raindrop':   # gentle rainy-day story in F: felt piano, music-box drops, warm pad, soft brushes
            CHD=[[41,48,53,57,60],[38,45,50,53,57],[46,53,58,62,65],[48,55,60,64,67]];TUN=[[72,0,0,74,77,0,76,0],[74,0,72,0,69,0,0,0],[70,0,74,0,77,0,79,77],[76,0,0,0,72,0,0,0],[77,0,76,74,72,0,74,0],[69,0,0,72,74,0,0,0],[74,0,77,0,76,0,72,0],[72,0,0,0,0,0,0,0]];c=CHD[br%4]
            if e%8==0: put(M,pad([c[2],c[3],c[4]],4*b*1.05),t,.06*lv);put(M,piano(c[0],4*b),t,.20*lv)
            if e%2==1: put(M,piano(c[1+(e//2)%4]+12,1.2),t,.07*lv,(.3 if e%4==1 else -.3))
            if m!='soft' and e%4==2: put(M,env(noise(.16,2500,9000),.02,16),t,.05,.3)
            x=TUN[br%8][e%8]
            if x and m!='sneak': put(M,piano(x,1.6),t,.16*lv,.05)
            if x and m=='full': put(M,box(x+12,1.0),t,.05,-.2)
            if m=='sneak' and e%4==0: put(M,box(c[4]+12,.8),t,.05,.3)

# ---------- v9 music (22 Dec 2026 film run, KR-LF-003): five new original styles
def clarinet(m,d):
    t=T(d);f=hz(m)*(1+.003*np.sin(2*np.pi*5.2*t)*np.minimum(1,t*3));ph=np.cumsum(f)/SR;x=np.sin(2*np.pi*ph)+.45*np.sin(6*np.pi*ph)+.2*np.sin(10*np.pi*ph);return adsr(x,.03,.08)
def nylon(m,d=.9):
    t=T(d);f=hz(m);x=sum(np.sin(2*np.pi*f*k*t)*np.exp(-t*(2.4+1.8*k))/k**1.3 for k in range(1,6));return lp(x,2400)*np.minimum(1,t/.003)
def harp2(m,d=2.0):
    t=T(d);f=hz(m);return (np.sin(2*np.pi*f*t)+.25*np.sin(4*np.pi*f*t)*np.exp(-t*4))*np.exp(-t*1.8)*np.minimum(1,t/.003)
def synbrass(ms,d):
    o=0
    for m in ms:
        t=T(d);f=hz(m);ph=np.cumsum(f*(1+.002*np.sin(2*np.pi*6*t)))/SR;o=o+lp(2*(ph%1)-1,2600)*(0.6+0.4*np.exp(-t*8))
    return adsr(o/len(ms),.02,.1)
def slapbass(m,d=.28):
    t=T(d);f=hz(m);x=np.sin(2*np.pi*f*t)+.5*np.sin(4*np.pi*f*t)*np.exp(-t*30)+.3*np.sign(np.sin(2*np.pi*f*t))*np.exp(-t*40);return x*np.exp(-t*7)*np.minimum(1,t/.002)
def clock(hi=True):
    t=T(.06);return np.sin(2*np.pi*(2400 if hi else 1800)*t)*np.exp(-t*90)
NEWST|={'polka','bossa','hush','disco','lullaby'}
if any(x.get('style') in ('polka','bossa','hush','disco','lullaby') for x in P['shots']):
    for e in range(int(D_/(b/2))):
        t=e*b/2;m=mood(t);lv=LV[m];br=e//8;st=style_at(t)
        if not lv: continue
        if st=='polka':   # bouncy kitchen polka in F: oom-pah pizzicato bass, clarinet tune, glockenspiel sparkles, woodblock
            CHD=[[41,57,60,65],[48,55,60,64],[48,55,58,64],[41,57,60,65]];TUN=[[72,0,74,76,77,0,77,0],[79,0,77,0,76,0,74,0],[72,0,74,76,77,0,79,0],[81,0,0,0,79,0,0,0],[76,0,77,79,81,0,79,77],[76,0,74,0,72,0,70,0],[69,0,72,0,76,0,74,0],[72,0,0,0,77,0,0,0]];c=CHD[br%4]
            if e%2==0: put(M,pizz(c[0]-12 if e%4==0 else c[0]-5,.3),t,.5*lv)
            else: put(M,pizz(c[2],.18),t,.16*lv,-.3);put(M,pizz(c[3],.18),t,.14*lv,.3)
            if e%4==2 and m!='soft': put(M,wblock(1100),t,.08,.4)
            x=TUN[br%8][e%8]
            if x and m!='sneak': nx=next((q for q in range(1,4) if TUN[((e+q)//8)%8][(e+q)%8]),4);put(M,clarinet(x-12 if m=='soft' else x,min(nx,3)*b/2*.9),t,.07*lv,.1)
            if x and m=='full': put(M,glock(x+12,.6),t,.05,-.2)
            if m=='sneak' and e%4==0: put(M,glock(c[3]+12,.5),t,.05,.2)
        elif st=='bossa':   # sunny garden bossa in G: nylon guitar comping, soft rim and shaker, flute melody
            CHD=[[43,55,59,62,66],[45,57,60,64,67],[50,57,60,62,66],[43,55,59,62,66]];TUN=[[79,0,0,78,76,0,74,0],[76,0,0,0,72,0,0,0],[74,0,76,78,79,0,81,0],[78,0,0,0,74,0,0,0],[83,0,0,81,79,0,78,0],[76,0,79,0,0,0,0,0],[78,0,76,0,74,0,72,0],[71,0,0,0,0,0,0,0]];c=CHD[br%4]
            if e%8 in (0,3,6): put(M,nylon(c[0]-12,.8),t,.3*lv)
            if e%8 in (1,3,4,6,7): put(M,sum(nylon(q,.4) for q in c[1:]),t,.05*lv,-.25)
            if m!='soft': put(M,shk(),t,.05,.4)
            if e%8 in (0,3,6) and m!='soft': put(M,env(noise(.05,1500,4500),.001,80),t+b/4,.12,-.3)
            x=TUN[br%8][e%8]
            if x and m not in ('sneak',): nx=next((q for q in range(1,4) if TUN[((e+q)//8)%8][(e+q)%8]),4);put(M,flute(x,min(nx,3)*b/2*.95),t,.07*lv,.15)
        elif st=='hush':   # secret tiptoe: ticking clock, low pizzicato steps, high bell question
            CHD=[[45,52,57],[41,48,53],[43,50,55],[40,47,52]];c=CHD[br%4]
            put(M,clock(e%2==0),t,.05,(.4 if e%2 else -.4))
            if e%2==0: put(M,pizz(c[(e//2)%3]-12,.25),t,.32*max(lv,.7))
            if e%16==6: put(M,celesta(c[2]+24,1.2),t,.06);put(M,celesta(c[1]+24+2,1.0),t+b/2,.05)
        elif st=='disco':   # party: four-on-the-floor kick, slap bass, synth brass stabs, claps, sparkle bells
            CHD=[[45,57,60,64],[50,57,62,65],[43,55,59,62],[48,55,60,64]];RF=[[76,0,76,0,79,0,76,74],[77,0,0,0,74,0,0,0],[74,0,74,0,77,0,74,71],[72,0,0,0,76,0,0,0]];c=CHD[br%4]
            if e%2==0: put(M,kick(),t,.42)
            put(M,hat(.04),t+(b/4 if e%2==0 else 0),.08,.4)
            if e%4==2: put(M,clapd(),t,.25,-.2)
            put(M,slapbass(c[0]-12+(12 if e%2 else 0),.24),t,.36*lv)
            if e%8 in (1,4): put(M,synbrass([q+12 for q in c[1:]],.18),t,.06*lv,.25)
            x=RF[br%4][e%8]
            if x and m=='full': put(M,glock(x+12,.5),t,.05,-.3)
            elif x: put(M,vib(x,.6),t,.08*lv)
        elif st=='lullaby':   # evening on the sofa: slow harp arpeggios and a soft clarinet, 3/4 feel
            CHD=[[48,55,60,64,67],[45,52,57,60,64],[41,48,53,57,60],[43,50,55,59,62]];c=CHD[(e//6)%4]
            put(M,harp2(c[[0,2,3,4,3,2][e%6]]+(12 if e%6 else 0),2.2),t,.11*lv,(.3 if e%2 else -.3))
            if e%6==0: put(M,pad([c[1]+12,c[2]+12],3*b),t,.04*lv)
            x=[76,0,0,0,74,0,72,0,0,0,0,0,79,0,0,0,77,0,76,0,0,0,0,0][e%24] if (e//24)%2==0 else 0
            if x: put(M,clarinet(x-12,b*1.4),t,.05*lv,.1)



# ---------- 23 Dec 2026 (KG-003, KG-004): two new original styles and new sound effects
def toyp(m,d=.9):   # toy piano: bright tine with a metallic overtone
    t=T(d);f=hz(m);return (np.sin(2*np.pi*f*t)+.45*np.sin(2*np.pi*f*2.76*t)*np.exp(-t*10)+.2*np.sin(2*np.pi*f*5.4*t)*np.exp(-t*20))*np.exp(-t*4.5)*np.minimum(1,t/.002)*np.minimum(1,(d-t)/.05)
def bub(f0=500):    # one water bubble: quick upward pitch sweep
    t=T(.09);f=f0*(1+3*t/.09);return np.sin(2*np.pi*np.cumsum(f)/SR)*np.sin(np.pi*t/.09)
def walkb(m,d=.4):  # round upright bass
    t=T(d);f=hz(m);return (np.sin(2*np.pi*f*t)+.3*np.sin(4*np.pi*f*t))*np.exp(-t*5)*np.minimum(1,t/.01)*np.minimum(1,(d-t)/.05)
def ukes(ms,d=.35,down=True):
    o=np.zeros(int((d+.06)*SR))
    for q,m in enumerate(ms if down else ms[::-1]):
        x=pluck(m,d,1.9);i=int(q*.014*SR);o[i:i+len(x)]+=x[:len(o)-i]
    return o
NEWST|={'splash','meadow'}
if any(x.get('style') in ('splash','meadow') for x in P['shots']) or ST in ('splash','meadow'):
    for e in range(int(D_/(b/2))):
        t=e*b/2;m=mood(t);lv=LV[m];br=e//8;st=style_at(t)
        if not lv: continue
        if st=='splash':   # bubbly bathroom bop in A: toy piano tune, walking upright bass, bubble pops, finger snaps
            CHD=[[45,57,61,64],[50,57,62,66],[52,56,59,64],[45,57,61,64]];TUN=[[81,0,83,85,0,83,81,0],[78,0,0,81,0,0,0,0],[78,0,81,83,0,81,78,0],[76,0,0,0,80,0,0,0],[85,0,83,81,0,83,85,0],[86,0,85,83,0,81,0,0],[83,0,81,80,0,76,0,80],[81,0,0,0,0,0,0,0]];c=CHD[br%4]
            if e%2==0: put(M,walkb(c[0]-12+[0,4,7,9][(e//2)%4],b*.9),t,.42*lv)
            if e%4==2: put(M,snap(),t,.28*lv,.3)
            if e%4==3 and m!='soft': put(M,bub(rg.uniform(380,700)),t,.10*lv,rg.uniform(-.6,.6))
            if e%8==0: put(M,pad([c[1]+12,c[2]+12,c[3]+12],4*b),t,.035*lv)
            if m!='soft': put(M,hat(.04),t,.06,-.4)
            if m=='full' and e%4==0: put(M,kick(),t,.3)
            x=TUN[br%8][e%8]
            if x and m!='sneak': put(M,toyp(x),t,.15*lv,.08)
            elif x: put(M,toyp(x-12,.4),t,.07)
        elif st=='meadow':   # warm autumn walk in D: strummed ukulele, glockenspiel tune, soft bass, brushed snare
            CHD=[[50,62,66,69],[55,62,67,71],[57,61,64,69],[47,62,66,71]];TUN=[[78,0,76,74,0,76,78,0],[79,0,78,76,0,0,0,0],[76,0,78,0,81,0,78,0],[74,0,0,0,0,0,0,0],[81,0,79,78,0,79,81,0],[83,0,81,79,0,78,0,0],[76,0,74,0,73,0,76,0],[74,0,0,0,0,0,0,0]];c=CHD[br%4]
            if e%8 in(0,2,3,5,6): put(M,ukes([x for x in c[1:]]+[c[1]+12],.38,e%8 in(0,3,6)),t,.10*lv,-.25)
            if e%4==0: put(M,walkb(c[0]-12,.5),t,.40*lv)
            if m!='soft' and e%4==2: put(M,env(noise(.2,2200,8000),.01,14),t,.07,.3)
            x=TUN[br%8][e%8]
            if x and m not in('sneak',): put(M,glock(x,1.1),t,.12*lv*(.7 if m=='soft' else 1),.1)
            if m=='full' and e%8==4: put(M,kick(),t,.25)
def tapw():   # running tap water
    d=1.6;x=noise(d,700,6000);x=x/x.std();t=T(d);y=x*(.7+.3*np.sin(2*np.pi*13*t))*np.minimum(1,t/.05)*np.minimum(1,(d-t)/.25)*.22
    for i in range(14):
        s_=rg.uniform(0,d-.1);p=bub(rg.uniform(500,1100))*.25;j=int(s_*SR);y[j:j+len(p)]+=p[:len(y)-j]
    return y
def bubbles():
    y=np.zeros(int(.8*SR))
    for i in range(9):
        p=bub(rg.uniform(350,900));j=int(rg.uniform(0,.7)*SR);y[j:j+len(p)]+=p[:len(y)-j]
    return y
def scrubs():
    d=.9;t=T(d);x=noise(d,1500,7000);return x/x.std()*.25*np.abs(np.sin(2*np.pi*4*t))
def towel():
    d=.7;t=T(d);x=noise(d,300,2500);return x/x.std()*.3*np.abs(np.sin(2*np.pi*3*t))**1.5
def clunk():
    t=T(.3);return (np.sin(2*np.pi*140*t)+.5*np.sin(2*np.pi*370*t))*np.exp(-t*18)+.4*env(noise(.3,200,2000),.001,30)
def roll():
    d=1.4;t=T(d);x=noise(d,150,900);return x/x.std()*.25*(.6+.4*np.sin(2*np.pi*9*t))*np.sin(np.pi*t/d)
def clickon():
    t=T(.12);return (np.sin(2*np.pi*1800*t)+.5*np.sin(2*np.pi*3100*t))*np.exp(-t*60)
def crunch():
    y=np.zeros(int(.35*SR))
    for i in range(5):
        x=env(noise(.06,1000,6000),.001,50);j=int(i*.055*SR);y[j:j+len(x)]+=x[:len(y)-j]
    return y
def squish():
    t=T(.35);return lp(noise(.35,100,1500),900)*np.sin(np.pi*t/.35)*1.5+.3*np.sin(2*np.pi*(180-200*t)*t)*np.exp(-t*8)
NEW.update(tap=tapw,bubbles=bubbles,scrub=scrubs,towel=towel,clunk=clunk,roll=roll,clickon=clickon,crunch=crunch,squish=squish)
NG.update(tap=.6,bubbles=.35,scrub=.55,towel=.5,clunk=.8,roll=.6,clickon=.4,crunch=.5,squish=.5)
# ---------- 25 Dec 2026 (KG-009, KG-010): two new original styles and new sound effects
NEWST|={'snowhop','lumpwalk'}
if ST in ('snowhop','lumpwalk'):
    for e in range(int(D_/(b/2))):
        t=e*b/2;m=mood(t);lv=LV[m];br=e//8;sw=(b*.10 if e%2 else 0)
        if not lv: continue
        if ST=='snowhop':   # crisp winter hop in D: skipping pizzicato, wooden flute tune, celesta icicles, soft brushes
            CHD=[[50,57,62,66],[47,54,59,62],[52,59,64,67],[45,57,61,64]];TUN=[[74,0,78,0,76,74,0,81],[0,78,0,74,71,0,0,0],[76,0,79,0,78,76,0,83],[0,81,0,79,76,0,0,0],[86,0,85,83,0,81,78,0],[83,0,81,78,0,74,0,0],[79,78,76,0,74,0,73,0],[74,0,0,0,69,0,0,0]];c=CHD[br%4]
            if e%8 in (0,3,4,7): put(M,pizz(c[0]-12 if e%8 in (0,3) else c[1]-12,.34),t+sw,.5*lv)
            if e%2: put(M,pizz(c[2],.16),t+sw,.13*lv,-.35);put(M,pizz(c[3],.16),t+sw,.12*lv,.35)
            if m!='soft': put(M,env(noise(.12,3000,9000),.01,26),t+sw,.07 if e%4 else .11,.2)
            if e%8==6: put(M,celesta(c[3]+24,1.1),t,.06*lv,-.4);put(M,celesta(c[2]+24,1.0),t+b/4,.05*lv,.4)
            if m=='full' and e%4==0: put(M,kick(),t,.28)
            x=TUN[br%8][e%8]
            if x and m!='sneak': nx=next((q for q in range(1,4) if TUN[((e+q)//8)%8][(e+q)%8]),4);put(M,flute(x,min(nx,3)*b/2*.9),t+sw,.085*lv,.1)
            elif x: put(M,celesta(x,.8),t+sw,.06)
        else:   # sneaky living-room mystery in C minor: low clarinet riff, bongos, toy-piano answers, big tuba finish
            CHD=[[48,55,60,63],[44,51,56,60],[41,53,56,60],[43,50,55,59]];RF=[[48,0,51,0,53,54,0,55],[0,0,51,0,48,0,0,0],[44,0,48,0,51,53,0,56],[0,0,55,0,53,0,50,0]];AN=[[0]*8,[0,84,0,87,0,86,84,0],[0]*8,[0,83,0,86,0,0,79,0]];c=CHD[br%4]
            x=RF[br%4][e%8]
            if x: put(M,clarinet(x,b*.42),t+sw,.17*lv)
            put(M,conga(e%4!=0),t+sw,(.13 if e%2==0 else .08)*lv,.3 if e%2 else -.3)
            if e%8==4 and m!='soft': put(M,snap(),t,.2*lv,.25)
            x=AN[br%4][e%8]
            if x: put(M,toyp(x-12 if m=='sneak' else x,.6),t+sw,.12*lv,.15)
            if m in ('play','full') and e%4==0: put(M,tuba(c[0]-12,b*.7),t,.26*lv)
            if m=='full' and e%2: put(M,pizz(c[2]+12,.15),t+sw,.12,-.3);put(M,pizz(c[3]+12,.15),t+sw,.12,.3)
def chatter():   # shivering: quick light clicks with a wobbling "brrr"
    y=np.zeros(int(.62*SR))
    for i in range(12):
        x=env(noise(.03,1800,5000),.001,120);j=int(i*.047*SR);y[j:j+len(x)]+=x[:len(y)-j]
    t=T(.62);return y+.35*np.sin(2*np.pi*(210+20*np.sin(2*np.pi*3*t))*t)*(np.sin(2*np.pi*21*t)>0)*np.sin(np.pi*t/.62)
def flump():   # snow falling in a soft heap
    t=T(.5);return lp(noise(.5,80,1400),700)*np.exp(-t*9)*2.2
def patpat():
    y=np.zeros(int(.5*SR))
    for i in range(3):
        x=env(noise(.09,150,1100),.002,45);j=int(i*.15*SR);y[j:j+len(x)]+=x[:len(y)-j]
    return y
NEW.update(chatter=chatter,flump=flump,patpat=patpat);NG.update(chatter=.5,flump=.9,patpat=1.1)
# ---------- 26 Dec 2026 (KG-011, KG-012): two new original styles, three new sounds
NEWST|={'hoedown','roofdisco','seagalop','loungecall','mudstomp','sockrag','napsneak','chairwaltz','panrumba','heavyho','broomrock','footlull','campkazoo','washboard','peekaboo','gumshoe'}
def banjo(m,d=.3):
    t=T(d);f=hz(m);x=sum(np.sin(2*np.pi*f*k*t)*np.exp(-t*(7+3.2*k))/k**.7 for k in range(1,8));return x*np.minimum(1,t/.001)*np.minimum(1,(d-t)/.02)*.6
if ST in ('hoedown','roofdisco'):
    for e in range(int(D_/(b/2))):
        t=e*b/2;m=mood(t);lv=LV[m];br=e//8
        if not lv or style_at(t)!=ST: continue
        if ST=='hoedown':   # barnyard tug-of-war in G: rolling banjo, oom-pah tuba, fiddle-like whistle, claps on two and four
            CHD=[[55,59,62,67],[55,59,62,67],[48,55,60,64],[50,57,62,66]];TUN=[[79,0,83,0,86,83,79,0],[81,83,81,79,76,0,74,0],[76,0,79,0,84,0,81,79],[78,0,81,0,74,0,0,0],[86,0,86,88,86,83,79,0],[81,0,83,81,79,0,76,0],[84,81,79,76,79,0,84,0],[78,81,78,74,79,0,0,0]];c=CHD[br%4]
            if e%4==0: put(M,tuba(c[0]-12 if e%8==0 else c[2]-24,b*.6),t,.30*lv)
            for q,k in enumerate(((3,2),(1,3),(2,1),(3,2))[e%4]): put(M,banjo(c[k]+12,.26),t+q*b/4,.095*lv,.35)
            if e%4==2: put(M,clapd(),t,.22*lv,-.25)
            if m!='sneak' and e%2: put(M,env(noise(.07,2500,9000),.002,45),t,.09*lv,.2)
            x=TUN[br%8][e%8]
            if x and m!='sneak': put(M,whis(x,b*.45),t,.075*lv,-.15)
            elif x and e%2==0: put(M,pizz(x-12,.2),t,.14,-.15)
        else:   # roof party in E minor: four-on-the-floor, slap bass, rhythm organ stabs, vibes hook. Stops dead for every freeze
            CHD=[[40,55,59,64],[45,57,60,64],[38,54,57,62],[43,55,59,62]];RF=[[88,0,86,83,0,79,0,83],[84,0,0,81,0,79,76,0],[78,0,81,0,86,0,85,86],[83,0,0,79,0,0,0,0]];BL=[0,None,12,0,None,7,12,10];c=CHD[br%4]
            if e%2==0: put(M,kick(),t,.46*lv)
            put(M,hat(.05),t+(b/4 if e%2==0 else 0),.09,.35)
            if e%4==2: put(M,clapd(),t,.26,-.2)
            if BL[e%8] is not None: put(M,slapbass(c[0]+BL[e%8],.22),t,.40*lv)
            if e%8 in (1,3,6): put(M,organ([q+12 for q in c[1:]],.14),t,.10*lv,.3)
            x=RF[br%4][e%8]
            if x: put(M,vib(x,.5),t,.10*lv,-.2)
def tick(): return clock(True)
def scratch():   # the music is stopped by hand
    t=T(.28);return lp(noise(.28,600,6000),3500)*np.abs(np.sin(2*np.pi*(9-14*t)*t))*np.sin(np.pi*t/.28)*1.6
def strain():   # stretched rope
    t=T(.55);f=170+60*t/.55+9*np.sin(2*np.pi*13*t);x=lp(saw(f+0*t),1400)*(np.sin(2*np.pi*24*t)>-.2);return x*np.sin(np.pi*t/.55)
NEW.update(tick=tick,scratch=scratch,strain=strain);NG.update(tick=.35,scratch=.7,strain=.22)

# 27 Dec 2026 (KG-013, KG-014): two new original styles and a few sounds
if ST in ('seagalop','loungecall'):
    for e in range(int(D_/(b/2))):
        t=e*b/2;m=mood(t);lv=LV[m];br=e//8
        if not lv: continue
        if ST=='seagalop':   # seaside galop in D: tuba oom, accordion pah, galloping snare, xylophone tune, piccolo answers
            CHD=[[50,57,62,66],[50,57,62,66],[45,57,61,64],[50,57,62,66],[55,59,62,67],[50,57,62,66],[45,55,61,64],[50,57,62,66]];c=CHD[br%8]
            TUN=[[78,79,81,0,81,83,81,78],[74,0,78,0,81,0,0,0],[79,81,79,76,73,0,76,0],[78,0,74,0,69,0,0,0],[83,0,86,83,79,0,83,0],[81,83,81,78,74,0,78,0],[76,78,79,81,79,76,73,76],[74,0,81,0,86,0,0,0]]
            if m=='sneak':
                if e%4==0: put(M,pizz(c[0],.35),t,.30)
                if e%8==6: put(M,wblock(700),t,.16)
                x=TUN[br%8][e%8]
                if x and e%4==0: put(M,pizz(x-12,.25),t,.15,.3)
                continue
            if e%2==0: put(M,tuba(c[0]-12 if e%4==0 else c[1]-12,b*.45),t,.30*lv)
            else: put(M,sum(lead(q,b*.32,'accordion') for q in c[1:]),t,.075*lv,.3)
            for o,gn in ((0,.10),(b/4,.05)): put(M,snare(),t+o,gn*lv*(1.5 if e%2 else 1),-.2)
            x=TUN[br%8][e%8]
            if x: put(M,mar(x,.4),t,.17*lv,-.25);put(M,glock(x+12,.4),t,.035*lv,-.25)
            if br%2 and e%8>=4: put(M,flute([90,93,90,86][e%4],b*.45),t,.05*lv,.35)
        else:   # cosy lounge in F: nylon guitar off-beats, upright bass, brushes, vibraphone tune; grows into a small rocket march when 'full'
            CHD=[[41,57,60,64],[46,58,62,65],[43,58,62,65],[48,58,60,64]];TUN=[[0,0,76,0,72,0,69,72],[74,0,0,0,0,70,72,74],[0,77,0,74,0,70,0,67],[72,0,70,0,67,0,0,0]];c=CHD[br%4]
            if e%8 in (0,3,4,7): put(M,upb(c[0]+(7 if e%8 in (3,7) else 0),.45),t,.34*lv)
            if e%8 in (1,3,6): put(M,sum(nylon(q,.5) for q in c[1:]),t,.085*lv,.3)
            put(M,shk(),t,.10*lv*(1.4 if e%2 else 1),-.3)
            if e%4==2: put(M,snap(),t,.12*lv,.2)
            x=TUN[br%4][e%8]
            if x: put(M,vib(x,.9),t,.12*lv,-.2)
            if m=='full':
                for o in (0,b/4): put(M,snare(),t+o,.055)
                if e%4==0: put(M,brass([q+0 for q in c[1:]],b*.8),t,.09)
def flutter():   # cloth flapping in the wind
    t=T(.5);x=noise(.5,250,2400);return x/x.std()*.22*(np.abs(np.sin(2*np.pi*11*t))**2)*np.sin(np.pi*t/.5)
def gust():
    t=T(1.0);x=noise(1.0,350,1700);return x/x.std()*.24*np.sin(np.pi*t/1.0)**1.5
def fallw():   # slide whistle down
    return glide(1500,320,.42,.8,(1,.15))
def upw(): return glide(320,1500,.42,1.3,(1,.15))
def rumble():
    t=T(1.6);x=noise(1.6,50,260);return x/x.std()*.4*np.minimum(1,t/.7)*np.minimum(1,(1.6-t)/.2)
def bigsplash():
    t=T(.8);x=noise(.8,400,5200);return x/x.std()*.35*np.minimum(1,t/.01)*np.exp(-t*5)
NEW.update(flutter=flutter,gust=gust,fallw=fallw,upw=upw,rumble=rumble,bigsplash=bigsplash);NG.update(flutter=.5,gust=.55,fallw=.22,upw=.22,rumble=.9,bigsplash=.9)

# 28 Dec 2026 (KG-015, KG-016): two new original styles and a few sounds
if ST in ('mudstomp','sockrag'):
    for e in range(int(D_/(b/2))):
        t=e*b/2;m=mood(t);lv=LV[m];br=e//8
        if not lv: continue
        if ST=='mudstomp':   # swampy stomp in D dorian: low drum and tuba feet, marimba ostinato, clarinet tune, frog-like guiro
            CHD=[[38,57,62,65],[38,57,62,65],[43,59,62,67],[45,57,60,64]];TUN=[[74,0,77,74,0,72,69,0],[74,77,79,0,77,74,0,0],[79,0,83,79,0,77,74,0],[76,0,72,0,69,0,0,0],[81,0,79,77,0,74,77,0],[79,77,74,0,72,69,0,0],[83,0,79,0,77,79,0,74],[76,72,69,72,74,0,0,0]];c=CHD[br%4]
            if e%4==0: put(M,tuba(c[0]-(0 if e%8 else 0),b*.6),t,.34*lv);put(M,timp(c[0]),t,.20*lv)
            if m=='sneak':
                x=TUN[br%8][e%8]
                if x and e%2==0: put(M,pizz(x-12,.25),t,.17,.2)
                if e%8 in (3,7): put(M,wblock(520),t,.13,-.3)
                continue
            put(M,mar(c[1+(e%3)],.25),t,.12*lv,.35)
            if e%4==2: put(M,clapd(),t,.20*lv,-.2);put(M,env(noise(.12,1500,5200),.03,16)*(np.sign(np.sin(2*np.pi*46*T(.12)))*.5+.5),t+b/4,.10*lv,.3)
            x=TUN[br%8][e%8]
            if x: put(M,clar(x-12 if br%8<4 else x,b*.5),t,.10*lv,-.2)
            if m=='full' and x and e%2==0: put(M,glock(x+12,.5),t,.04*lv,.2)
        else:   # washing-line rag in F: strolling bass, off-beat ukulele, swung toy piano tune, brushes; 'soft' is a night version with celesta and pad
            sw=b*.16 if e%2 else 0;CHD=[[41,60,65,69],[38,60,62,66],[43,58,62,65],[48,58,60,64]];TUN=[[77,0,76,77,81,0,77,0],[78,0,81,78,74,0,72,0],[74,0,77,79,82,0,79,77],[76,0,79,76,72,0,0,0],[84,0,81,84,86,84,81,77],[78,0,74,0,78,81,0,0],[82,79,77,74,70,0,74,77],[76,79,82,79,77,0,0,0]];c=CHD[br%4];x=TUN[br%8][e%8]
            if m=='soft':
                if e%8==0: put(M,pad(c[1:],b*4),t,.13)
                if x and e%2==0: put(M,celesta(x,1.2),t+sw,.13,.2)
                if e%4==0: put(M,upb(c[0]+(7 if e%8 else 0),.6),t,.18)
                continue
            if e%2==0: put(M,walkb(c[0]+[0,7,12,7][(e//2)%4],.4),t,.36*lv)
            else: put(M,uke(c[1:],.2),t+sw,.12*lv,.35);put(M,snap(),t+sw,.05*lv,-.3)
            put(M,shk(),t+sw,.10*lv*(1.4 if e%2 else 1),-.3)
            if x: put(M,toyp(x,.6),t+sw,.13*lv,-.15)
            if m=='full' and x and e%2==0: put(M,whis(x,b*.45),t,.05*lv,.3);put(M,clapd(),t,.10 if e%4==2 else 0)
def bigslap():   # a wet flipper slapped on mud
    t=T(.38);x=noise(.38,180,2600);x=x/x.std()*.34*np.exp(-t*17);return x+np.sin(2*np.pi*(74*t+1.4*(1-np.exp(-t*30))))*np.exp(-t*13)*.9
def dig():
    y=np.zeros(int(.5*SR))
    for i in range(2):
        x=env(noise(.2,500,3200),.04,20);j=int(i*.22*SR);y[j:j+len(x)]+=x[:len(y)-j]
    return y
def cheep(): return np.concatenate([glide(2300,3300,.09,.7),np.zeros(int(.05*SR)),glide(2500,3500,.11,.7)])
NEW.update(bigslap=bigslap,dig=dig,cheep=cheep);NG.update(bigslap=1.0,dig=.8,cheep=.3)

# 29 Dec 2026 (KG-017, KG-018): two new original styles and a few sounds
if ST=='napsneak':   # secret-agent tiptoe in G minor: pizzicato bass, muted vibes, finger snaps; 'full' is a tiny victory mambo in G major
    for e in range(int(D_/(b/2))):
        t=e*b/2;m=mood(t);lv=LV[m];br=e//8
        if not lv: continue
        sw=b*.10 if e%2 else 0
        if m=='full':
            CHD=[[43,59,62,67],[48,60,64,67],[50,57,60,66],[43,59,62,67]];TUN=[[79,0,83,79,0,86,0,83],[84,0,79,84,0,88,86,84],[81,0,78,81,0,84,83,81],[79,83,86,0,91,0,0,0]];c=CHD[br%4];x=TUN[br%4][e%8]
            if e%8 in (0,3,6): put(M,tuba(c[0]-12 if e%8!=3 else c[0]-5,b*.5),t,.30*lv)
            if e%8 in (1,2,4,5,7): put(M,brass(c[1:],b*.2),t,.12*lv,.25)
            if e%4==2: put(M,clapd(),t,.22*lv,-.2)
            put(M,shk(),t,.13*lv*(1.4 if e%2 else 1),-.3)
            if e%8 in (0,3,6): put(M,wblock(900),t,.10*lv,.3)
            if x: put(M,mar(x,.4),t,.19*lv,-.2);put(M,glock(x+12,.35),t,.035*lv,.2)
        else:
            BL=[[43,0,46,0,50,0,49,0],[48,0,46,0,45,0,43,0],[43,0,46,0,50,0,51,0],[50,0,48,0,45,0,42,0]];TUN=[[0,0,0,67,70,0,73,74],[0,0,0,72,0,70,69,0],[0,0,0,67,70,0,74,79],[78,0,0,0,74,0,0,0]]
            y=BL[br%4][e%8];x=TUN[br%4][e%8]
            if y: put(M,pizz(y,.4),t,.42*lv);put(M,upb(y,.3),t,.16*lv)
            if e%4==2: put(M,snap(),t,.17*lv,.25)
            if e%8==7: put(M,wblock(620),t+sw,.10*lv,-.3)
            if x: put(M,vib(x,.6),t+sw,.15*lv,-.15)
if ST=='chairwaltz':   # musette waltz for tiptoeing furniture, in A minor turning to C major: pizzicato oom, accordion pah-pah, clarinet tune
    bt=0
    while bt*b<D_:
        t=bt*b;m=mood(t);lv=LV[m];br=bt//3;q=bt%3;bt+=1
        if not lv: continue
        CHD=[[45,57,60,64],[40,56,59,64],[45,57,60,64],[41,57,60,65],[48,55,60,64],[43,55,59,62],[41,57,60,65],[40,56,59,64]];c=CHD[br%8]
        TUN=[[(76,0),(0,0),(75,76)],[(71,0),(0,0),(74,0)],[(72,0),(74,72),(71,72)],[(69,0),(0,0),(77,0)],[(76,0),(79,0),(84,0)],[(83,0),(81,79),(74,0)],[(77,0),(76,74),(72,0)],[(71,0),(68,0),(71,74)]];x=TUN[br%8][q]
        if q==0: put(M,pizz(c[0],.5),t,.46*lv);put(M,tuba(c[0],b*.7),t,.13*lv)
        elif m!='sneak': put(M,sum(lead(k,b*.35,'accordion') for k in c[1:]),t,.075*lv,.3)
        else: put(M,sum(pizz(k,.2) for k in c[1:]),t,.07,.3)
        if q and m!='sneak': put(M,shk(),t,.10*lv,-.3)
        for o,k in enumerate(x):
            if k and not(m=='sneak' and o): put(M,lead(k-(12 if m=='sneak' else 0),b*(.45 if x[1] else .85),'tuba'),t+o*b/2,(.11 if m=='sneak' else .10)*lv/(.7 if m=='sneak' else 1),-.2)
            if k and m=='full': put(M,glock(k+12,.5),t+o*b/2,.035*lv,.2)
def ducky():   # rubber duck stepped on
    t=T(.42);f=np.where(t<.2,900+900*np.sin(np.pi*np.minimum(t,.2)/.2*.5),1500-1500*(t-.2));ph=2*np.pi*np.cumsum(f)/SR;x=np.sin(ph)+.45*np.sin(2*ph)+.25*np.sin(3*ph)+.15*rg.standard_normal(len(t));return x*np.minimum(1,t/.012)*np.minimum(1,(.42-t)/.1)*(1-.45*np.exp(-((t-.21)/.025)**2))
def tip():   # one soft tiptoe on wood, with a tiny plucked note
    x=env(noise(.1,200,900),.003,48);y=pizz(69,.12);n_=min(len(x),len(y));x[:n_]+=.5*y[:n_];return x
def doorc():   # door closing very gently
    y=np.zeros(int(.5*SR));t=T(.3);cr=lp(saw(240+60*t),1200)*(np.sin(2*np.pi*31*t)>.1)*np.sin(np.pi*t/.3)*.18;y[:len(cr)]+=cr[:len(y)];k=env(noise(.12,150,1500),.001,45);i=int(.34*SR);y[i:i+len(k)]+=k[:len(y)-i];return y
NEW.update(ducky=ducky,tip=tip,doorc=doorc);NG.update(ducky=.30,tip=.9,doorc=.7)
# 30 Dec 2026 (KG-019, KG-020): two new original styles and a few sounds
def potk(f=640,d=.16):   # a saucepan tapped with a spoon
    t=T(d);return sum(np.sin(2*np.pi*f*r*t)*np.exp(-t*(16+9*i))/(1+i) for i,r in enumerate((1,2.76,5.4)))*.6
if ST=='panrumba':   # kitchen rumba in E minor: tumbao bass, nylon guitar, saucepans on the clave, clarinet question and steel-pan answer
    for e in range(int(D_/(b/2))):
        t=e*b/2;m=mood(t);lv=LV[m];br=e//8
        if not lv: continue
        CHD=[[40,59,64,67],[45,57,60,64],[47,57,63,66],[40,59,64,67]];BL=[0,None,None,7,12,None,7,None];c=CHD[br%4]
        TUN=[[0,76,79,0,78,76,0,71],[0,72,76,0,74,72,69,0],[0,75,78,0,81,78,75,0],[76,0,0,71,76,0,0,0],[0,83,0,81,79,0,78,76],[0,81,0,79,76,0,72,0],[78,0,75,78,81,0,83,81],[79,78,76,0,0,0,0,0]];x=TUN[br%8][e%8]
        if BL[e%8] is not None: put(M,walkb(c[0]+BL[e%8],.45),t,.38*lv)
        if e%16 in (0,3,6,10,12): put(M,potk(700 if e%16 in (0,6,12) else 940),t,.17*lv,-.35)
        if m!='sneak' and e%8 in (2,5,7): put(M,nylon(c[1]+0,.3),t,.10*lv,.3);put(M,nylon(c[2],.3),t+.01,.10*lv,.3);put(M,nylon(c[3],.3),t+.02,.10*lv,.3)
        put(M,shk(),t,.09*lv*(1.5 if e%2 else 1),.3)
        if e%4==3: put(M,conga(e%8==7),t,.24*lv,.15)
        if x: put(M,clar(x-12,b*.45) if br%8<4 or m=='sneak' else steelpan(x,.5),t,(.12 if br%8<4 or m=='sneak' else .15)*lv,-.15)
if ST=='heavyho':   # work song for a man with too many bags, B flat: slow tuba, wood block, low clarinet, whistled tune; 'full' adds brass and bells
    for e in range(int(D_/(b/2))):
        t=e*b/2;m=mood(t);lv=LV[m];br=e//8
        if not lv: continue
        sw=b*.14 if e%2 else 0
        CHD=[[46,58,62,65],[43,58,62,67],[51,58,63,67],[41,57,60,63]];TUN=[[74,0,0,77,74,0,70,0],[70,0,0,74,70,0,67,0],[67,0,70,0,75,0,79,0],[77,0,75,72,69,0,0,0],[82,0,0,81,82,0,77,0],[79,0,77,0,74,0,70,0],[75,0,79,0,82,0,79,75],[77,75,72,69,70,0,0,0]];c=CHD[br%4];x=TUN[br%8][e%8]
        if e%4==0: put(M,tuba(c[0]-12 if e%8==0 else c[0]-7,b*.7),t,.36*lv)
        if e%4==2: put(M,wblock(480),t,.15*lv,-.3);put(M,brass(c[1:],b*.22) if m!='sneak' else pizz(c[1],.2),t,.10*lv,.3)
        if m!='sneak': put(M,snare(),t+sw,.05*lv*(1.6 if e%4==2 else .7),.1)
        if x: put(M,whis(x,b*.5) if m!='sneak' else clar(x-24,b*.5),t+sw,(.075 if m!='sneak' else .13)*lv,-.15)
        if x and m=='full': put(M,glock(x+12,.5),t+sw,.045*lv,.25)
def ringt():   # telephone: two quick trills
    y=np.zeros(int(.62*SR))
    for o in (0,.32):
        for q in range(6):
            z=glock(86 if q%2 else 90,.12)+.5*potk(1400,.12);i=int((o+q*.042)*SR);z=z[:len(y)-i];y[i:i+len(z)]+=z
    return y
def clang():
    t=T(.55);f=rg.uniform(330,520);return sum(np.sin(2*np.pi*f*r*t)*np.exp(-t*(7+5*i))/(1+.6*i) for i,r in enumerate((1,2.32,3.9,5.7)))*.7+env(noise(.55,1500,7000),.001,40)
def dingdong():
    y=np.zeros(int(1.3*SR));a=glock(88,.9);z=glock(84,.9);y[:len(a)]+=a;i=int(.36*SR);y[i:i+len(z)]+=z[:len(y)-i];return y
def dial():
    y=np.zeros(int(.5*SR))
    for q,(f,g) in enumerate(((770,1336),(852,1209),(941,1477))):
        t=T(.09);z=(np.sin(2*np.pi*f*t)+np.sin(2*np.pi*g*t))*.5*np.minimum(1,t/.005)*np.minimum(1,(.09-t)/.01);i=int(q*.13*SR);y[i:i+len(z)]+=z
    return y
def eggs():   # shells, then something soft
    y=np.zeros(int(.6*SR));z=env(noise(.12,1800,9000),.001,45)*1.2
    for o in (0,.06,.13): i=int(o*SR);y[i:i+len(z)]+=z[:len(y)-i]
    q=glide(420,120,.3,1.5)*.5+.5*env(noise(.3,200,1200),.05,10);i=int(.2*SR);y[i:i+len(q)]+=q[:len(y)-i];return y
def stretch():
    t=T(.7);f=140*2**(1.6*t/.7)+12*np.sin(2*np.pi*9*t);return lp(saw(f),1600)*np.sin(np.pi*t/.7)*.8+.4*glide(300,900,.7,1.4)[:len(t)]
NEW.update(ringt=ringt,clang=clang,dingdong=dingdong,dial=dial,eggs=eggs,stretch=stretch);NG.update(ringt=.42,clang=.30,dingdong=.40,dial=.22,eggs=.7,stretch=.25)

# 31 Dec 2026 (KG-021, KG-022): two new original styles
NEW_ST=ST
def pchord(m,d,mute=False):   # overdriven electric guitar, root + fifth + octave
    t=T(d);x=sum(2*((hz(m+k)*(1+e)*t)%1)-1 for k in (0,7,12) for e in (-.0025,.0025));x=np.tanh(x*1.5);x=lp(x,2300);x=lfilter(*butter(2,120/(SR/2),'high'),x)
    return x*np.minimum(1,t/.004)*np.exp(-t*(16 if mute else 1.8))*np.minimum(1,(d-t)/.02)
def eglead(m,d):
    t=T(d);f=hz(m)*(2**(-1/12*np.exp(-t*22)))*(1+.007*np.sin(2*np.pi*6*t)*np.minimum(1,t*4));p=np.cumsum(f)/SR;x=np.tanh((2*(p%1)-1+.5*np.sin(2*np.pi*p*2))*2.2);return adsr(lp(x,3000),.006,.05)
if ST=='broomrock':   # living-room rock in A: power chords, big drums, a singing lead guitar
    for e in range(int(D_/(b/2))):
        t=e*b/2;m=mood(t);lv=LV[m];br=e//8
        if not lv: continue
        R=[45,48,50,45][br%4];RIFF=[(0,0),(0,1),(3,0),None,(5,0),(3,1),(0,0),(0,1)];q=RIFF[e%8]
        TUN=[[69,0,72,74,0,76,74,72],[76,0,0,79,76,0,74,0],[74,0,77,0,81,0,79,77],[76,74,72,0,69,0,0,0],[81,0,0,84,81,0,79,0],[84,0,83,0,79,0,76,0],[86,0,84,81,0,79,81,0],[81,79,76,74,72,0,69,0]];x=TUN[br%8][e%8]
        if q: put(M,pchord(R+q[0]-(12 if m=='sneak' else 0),b*.5 if not q[1] else .16,bool(q[1]) or m=='sneak'),t,(.085 if m!='sneak' else .06)*lv,-.35)
        put(M,walkb(R-12+(q[0] if q else 0),b*.48),t,.34*lv)
        if e%8 in (0,3,4): put(M,kick(),t,.55*lv)
        if e%4==2: put(M,snare(),t,.26*lv)
        put(M,hat(.05),t,.09*lv*(1.5 if e%2==0 else 1),.35)
        if br%4==3 and e%8>=6: put(M,snare(),t+b/4,.18*lv);put(M,snare(),t,.2*lv)
        if x and m!='sneak': put(M,eglead(x,b*.5),t,.075*lv,.3)
if ST=='footlull':   # a lullaby in F that is far too serious; 'full' turns the same tune into a ticklish galop
    for e in range(int(D_/(b/2))):
        t=e*b/2;m=mood(t);lv=LV[m];br=e//6
        if not lv: continue
        CHD=[[41,57,60,65],[46,58,62,65],[48,58,60,64],[41,57,60,65]];TUN=[[77,0,81,84,0,81],[82,0,79,77,0,74],[79,0,76,82,0,79],[81,0,0,77,0,0],[84,0,86,84,0,81],[82,0,86,89,0,86],[84,82,79,76,0,79],[77,0,0,0,0,0]];c=CHD[br%4];x=TUN[br%8][e%6]
        if m=='full':
            for h in range(2):
                t2=t+h*b/4;put(M,pizz(c[1+(e*2+h)%3],.16),t2,.17*lv,.3)
            put(M,tuba(c[0]-(0 if e%2 else 7)+(0),.16),t,.30*lv);put(M,snare(),t+b/4,.10*lv,.1);put(M,wblock(620 if e%2 else 480),t,.12*lv,-.3)
            if x: put(M,clar(x,b*.22),t,.13*lv,-.1);put(M,glock(x+12,.3),t,.06*lv,.25);put(M,clar(x+2,b*.2),t+b/4,.10*lv,-.1)
        else:
            if e%6==0: put(M,strings(c[1:],b*3),t,.10*lv);put(M,bass(c[0],b*1.2),t,.28*lv)
            if e%2==0: put(M,box(c[1+(e//2)%3]+12,.9),t,.10*lv,.3)
            if x: put(M,box(x+12 if m!='sneak' else x,1.1),t,.13*lv,-.15)
def flick():
    t=T(.12);return glide(500,1500,.1,.7)[:len(t)]*np.exp(-T(.1)*14)
def fizz():   # pins and needles
    y=np.zeros(int(.9*SR))
    for k in range(26):
        z=env(noise(.03,3500,11000),.001,130);i=int(rg.uniform(0,.85)*SR);y[i:i+len(z)]+=z[:len(y)-i]*rg.uniform(.4,1)
    return y
def strum():
    y=np.zeros(int(1.3*SR));x=pchord(45,1.25)+.5*pchord(57,1.25);y[:len(x)]+=x;return y*.6
def feedback():   # a guitar that stops with a squeal
    t=T(.5);f=1500*np.exp(-t*2.2)+300;return adsr(np.tanh(3*np.sin(2*np.pi*np.cumsum(f)/SR)),.01,.2)
NEW.update(flick=flick,fizz=fizz,strum=strum,feedback=feedback);NG.update(flick=.45,fizz=.9,strum=.42,feedback=.2)

# 1 Jan 2027 (KG-023, KG-024): two new original styles
def kazoo(m,d):   # a proud buzzing kazoo
    t=T(d);f=hz(m)*(1+.011*np.sin(2*np.pi*5.6*t)*np.minimum(1,t*5))*(2**(-1.2/12*np.exp(-t*26)));p=np.cumsum(f)/SR
    x=np.tanh((2*(p%1)-1)*1.8)+.35*np.sin(2*np.pi*p*3);x=lfilter(*butter(2,[380/(SR/2),3400/(SR/2)],'band'),x);x*=1+.35*np.sign(np.sin(2*np.pi*p*2));return adsr(x,.012,.04)*.75
def wboard(d=.11):   # a thimble across a washboard
    y=np.zeros(int((d+.03)*SR))
    for k in range(5):
        z=env(noise(.018,2200,7000),.001,190);i=int(k*d/5*SR);y[i:i+len(z)]+=z[:len(y)-i]*(.6+.12*k)
    return y
if ST=='campkazoo':   # campsite march in D: strummed ukulele, tuba, stamping feet, and a kazoo that is sure of itself
    for e in range(int(D_/(b/2))):
        t=e*b/2;m=mood(t);lv=LV[m];br=e//8
        if not lv: continue
        CHD=[[50,57,62,66],[50,57,62,66],[55,59,62,67],[57,61,64,69]];c=CHD[br%4]
        TUN=[[74,0,78,81,0,78,81,0],[86,0,85,83,81,0,78,0],[83,0,79,83,0,86,83,79],[81,0,83,81,79,78,76,0],[74,0,78,81,0,86,85,86],[90,0,88,86,81,0,83,85],[86,83,79,0,83,81,79,0],[78,76,73,76,74,0,0,0]];x=TUN[br%8][e%8]
        if e%4==0: put(M,tuba(c[0]-12 if e%8==0 else c[1]-12,b*.6),t,.32*lv);put(M,env(noise(.2,70,420),.004,26),t,.5*lv)
        if e%4==2: put(M,clapd(),t,.20*lv,-.25)
        if e%2 or m=='full': put(M,ukes(c[1:],.26,e%4<2),t,.17*lv,.3)
        if m!='sneak': put(M,shk(),t+b/4,.10*lv,-.35)
        if x and m!='sneak': put(M,kazoo(x-12 if m!='full' else x,b*.42),t,.105*lv,-.1)
        elif x and e%2==0: put(M,pizz(x-24,.3),t,.24,-.1)
        if m=='full' and x: put(M,whis(x+12,b*.4),t,.05,.25)
if ST=='washboard':   # laundry-day shuffle in E minor: walking bass, washboard, toy piano; each part of the pile adds a player
    for e in range(int(D_/(b/2))):
        sw=b*.15 if e%2 else 0;t=e*b/2+sw;m=mood(e*b/2);lv=LV[m];br=e//8
        if not lv: continue
        WB=[[40,43,45,46],[47,46,45,43],[45,48,50,51],[47,45,42,43]];CHD=[[55,59,64],[55,59,64],[57,60,64],[54,57,63]]
        TUN=[[76,0,79,78,0,76,71,0],[74,0,0,71,74,0,76,0],[76,79,0,81,79,0,76,72],[75,0,78,0,71,0,0,0],[83,0,81,79,0,76,79,0],[78,0,76,74,0,71,74,0],[84,0,83,81,0,79,76,0],[75,78,81,0,83,0,0,0]];x=TUN[br%8][e%8];c=CHD[br%4]
        if e%2==0: put(M,walkb(WB[br%4][(e//2)%4],b*.8),t,.46*lv)
        if e%4==2: put(M,snap(),t,.17*lv,.3)
        put(M,wboard(.10 if e%2==0 else .06),t,(.20 if e%2==0 else .11)*lv,-.35)
        if m=='sneak':
            if x and e%4==0: put(M,toyp(x,.7),t,.11,.2)
        else:
            if e%2: put(M,sum(toyp(k+12,.3) for k in c),t,.055*lv,.35)
            if x: put(M,clar(x-12 if m=='play' else x,b*.45),t,.15*lv,-.15)
            if m=='full':
                if x: put(M,vib(x,.5),t,.09,.25)
                if e%4==0: put(M,tuba(WB[br%4][0]-0,b*.5),t,.18)
                if e%8 in (3,6): put(M,brass([k+12 for k in c],b*.22),t,.10,.2)
def keysj():   # a bunch of keys
    y=np.zeros(int(.5*SR))
    for k in range(9):
        f=rg.uniform(3200,7200);t=T(.12);z=(np.sin(2*np.pi*f*t)+.6*np.sin(2*np.pi*f*1.47*t))*np.exp(-t*42);i=int(rg.uniform(0,.34)*SR);y[i:i+len(z)]+=z*rg.uniform(.4,1)
    return y
def zipz():
    t=T(.5);n_=noise(.5,1500,8000);return n_*(np.sin(2*np.pi*np.cumsum(40+150*t)/SR*1)>0)*np.minimum(1,t/.03)*np.minimum(1,(.5-t)/.05)
def sproing():   # a very big spring
    t=T(.95);f=130+240*np.exp(-t*3)+70*np.sin(2*np.pi*(15-7*t)*t)*np.exp(-t*2.2);x=np.sin(2*np.pi*np.cumsum(f)/SR)+.5*np.sin(4*np.pi*np.cumsum(f)/SR);y=x*np.exp(-t*3.6)*np.minimum(1,t/.004);z=env(noise(.3,200,3000),.001,20);y[:len(z)]+=z*.8;return y
def blinky():   # two eyes blink
    y=np.zeros(int(.5*SR))
    for o,mm in ((0,84),(.22,88)):
        z=pizz(mm,.16);i=int(o*SR);y[i:i+len(z)]+=z[:len(y)-i]
    return y
def sniffs(): t=T(.16);x=noise(.16,1500,6500);return x*np.sin(np.pi*(t/.16)**1.8)
def scuffle():   # a fight in a dust cloud
    y=np.zeros(int(2.2*SR));t=T(2.2);y+=lp(noise(2.2,150,1600),1200)*(.5+.5*np.abs(np.sin(2*np.pi*4.2*t)))*.8*np.minimum(1,(2.2-t)/.2)
    for k in range(11):
        z=[thud,lambda:env(noise(.09,700,3000),.001,40),lambda:pizz(int(rg.integers(55,80)),.2)][k%3]();i=int((.05+k*.19)*SR);y[i:i+len(z)]+=z[:len(y)-i]*.7
    return y
NEW.update(keysj=keysj,zipz=zipz,sproing=sproing,blinky=blinky,sniff=sniffs,scuffle=scuffle);NG.update(keysj=.30,zipz=.55,sproing=.52,blinky=.42,sniff=.75,scuffle=.55)
# 2 Jan 2027 (KG-025, KG-026): two new original styles and a few sounds
if ST=='peekaboo':   # hide-and-seek in F: tiptoe pizzicato, glockenspiel that peeps out between the beats, clarinet tune, soft shaker
    for e in range(int(D_/(b/2))):
        t=e*b/2;m=mood(t);lv=LV[m];br=e//8
        if not lv: continue
        CHD=[[53,57,60],[50,57,60],[46,58,62],[48,58,64]];c=CHD[br%4]
        TUN=[[77,0,0,81,0,0,84,0],[81,0,77,0,0,0,74,0],[74,0,0,77,0,0,82,0],[79,0,76,0,72,0,0,0],[84,0,0,81,0,84,89,0],[86,0,81,0,0,77,0,0],[82,0,86,82,0,79,0,77],[76,0,79,0,77,0,0,0]];x=TUN[br%8][e%8]
        if e%4==0: put(M,pizz(c[0]-12 if e%8==0 else c[0]-5,.4),t,.52*lv)
        if e%4==2: put(M,pizz(c[1],.22),t,.20*lv,-.3);put(M,pizz(c[2],.22),t,.20*lv,.3)
        put(M,shk(),t,(.05 if e%2 else .10)*lv,.35)
        if x and m=='sneak': put(M,pizz(x-12,.22),t,.20,-.1)
        elif x:
            put(M,clar(x-12,b*.42),t,.16*lv,-.15);put(M,glock(x+12,.5),t+b/4,.045*lv,.3)
        if m=='full':
            if e%4==0: put(M,tuba(c[0]-12,b*.5),t,.20)
            if e%2: put(M,ukes([k+12 for k in c],.2),t,.13,-.3)
            if e%8==6: put(M,wblock(1100),t,.20,.2);put(M,wblock(820),t+b/4,.20,.2)
if ST=='gumshoe':   # a small detective in C minor: walking bass, brushes, vibraphone questions, muted brass answers
    for e in range(int(D_/(b/2))):
        sw=b*.16 if e%2 else 0;t=e*b/2+sw;m=mood(e*b/2);lv=LV[m];br=e//8
        if not lv: continue
        WB=[[36,39,43,45],[46,45,43,39],[41,44,48,46],[43,41,38,35]];CHD=[[58,63,67],[58,63,69],[56,60,65],[59,65,68]]
        TUN=[[72,0,0,75,0,0,79,78],[77,0,75,0,72,0,0,0],[80,0,0,77,0,75,72,0],[71,0,74,0,79,0,0,0],[84,0,82,0,79,0,75,0],[78,79,0,75,0,72,0,0],[80,79,77,0,75,0,77,0],[79,0,77,74,71,0,0,0]];x=TUN[br%8][e%8];c=CHD[br%4]
        if e%2==0: put(M,walkb(WB[br%4][(e//2)%4],b*.8),t,.50*lv)
        put(M,env(noise(.12,2500,9000),.02,26),t,(.05 if e%2 else .09)*lv,-.3)
        if e%4==2: put(M,snap(),t,.19*lv,.3)
        if x: put(M,vib(x,.6),t,(.13 if m!='sneak' else .10)*lv,-.15)
        if m in('play','full') and e%8 in (3,6): put(M,brass([k for k in c],b*.2),t,.11*lv,.3)
        if m=='full':
            if x: put(M,clar(x,b*.4),t,.11,.2)
            if e%4==0: put(M,kick(),t,.30)
def clinkl():   # porcelain touching porcelain
    y=np.zeros(int(.4*SR))
    for o,f in ((0,2350),(.035,3120),(.11,2780)):
        t=T(.28);z=(np.sin(2*np.pi*f*t)+.5*np.sin(2*np.pi*f*2.63*t))*np.exp(-t*24)*np.minimum(1,t/.001);i=int(o*SR);y[i:i+len(z)]+=z[:len(y)-i]
    return y
def dishes():   # a tall tower of dishes arrives
    y=np.zeros(int(1.1*SR))
    for k in range(17):
        f=rg.uniform(1300,3700);t=T(.2);z=(np.sin(2*np.pi*f*t)+.6*np.sin(2*np.pi*f*2.4*t))*np.exp(-t*30)+env(noise(.2,900,5000),.001,60)*.6;i=int(rg.uniform(0,.85)*SR);y[i:i+len(z)]+=z[:len(y)-i]*rg.uniform(.35,1)
    return y
def boop():   # a paw on a phone
    t=T(.16);return np.sin(2*np.pi*(880*t+900*t**2))*np.exp(-t*15)*np.minimum(1,t/.004)
def bones():   # squeaky rubber bone
    a=glide(700,1500,.10,1,(1,.5,.3));c=glide(1450,640,.14,1,(1,.5,.3));return np.concatenate([a,c])
def boxes():   # a landslide of cardboard
    y=np.zeros(int(1.0*SR));z=lp(noise(1.0,80,900),700);y+=z/z.std()*.16*np.exp(-T(1.0)*2.2)
    for k in range(8):
        z=env(noise(.2,70,560),.003,24);i=int((.02+k*.1)*SR);y[i:i+len(z)]+=z[:len(y)-i]*rg.uniform(.5,1.1)
    return y
NEW.update(clinkl=clinkl,dishes=dishes,boop=boop,bones=bones,boxes=boxes,bub1=lambda:bub(560));NG.update(clinkl=.20,dishes=.26,boop=.60,bones=.34,boxes=1.0,bub1=.35)
if P.get('fin',1):
    for q,m_ in enumerate({'bansuri':[60,67,72,76],'musicbox':[77,81,84,89],'ska':[60,64,67,72],'swing':[57,60,64,69],'harp':[74,78,81,86],'marimba':[62,65,69,74],'lumpwalk':[72,75,79,84],'sleigh':[72,76,79,84],'chip':[72,76,79,84]}.get(ST,[74,78,81,86])): put(M,(box if ST!='ska' else lambda z:pluck(z,1.0))(m_),D_-.6+q*.06,.13)
S={'n1':72,'n2':74,'n3':76,'n4':79,'n5':84}
def sfx(t,name):
    if name in S: put(F,pluck(S[name],1.4),t,.30)
    elif name=='low': put(F,pluck(48,2.2),t,.42)
    elif name=='hop': put(F,env(noise(.25,70,420),.004,26),t,1.6);put(F,pluck(67,.6),t,.12)
    elif name=='clap': put(F,env(noise(.18,800,3200),.002,34),t,.9)
    elif name=='step': put(F,env(noise(.14,120,700),.004,40),t,.55)
    elif name=='plip':
        tt=np.arange(int(.16*SR))/SR;put(F,np.sin(2*np.pi*(700*tt+3200*tt**2))*np.exp(-tt*24)*np.minimum(1,tt/.003),t,.5)
    elif name=='breeze':
        x=noise(4,300,1500);put(F,x/x.std()*np.sin(np.pi*np.arange(len(x))/len(x))**2,t,.04)
    elif name=='boing':
        tt=np.arange(int(.5*SR))/SR;put(F,np.sin(2*np.pi*(240*tt+6*np.sin(2*np.pi*9*tt)*np.exp(-tt*5)))*np.exp(-tt*8)*np.minimum(1,tt/.01),t,.25)
    elif name in NEW: put(F,NEW[name](),t,NG.get(name,.5))
    elif name=='bark':
        for o in(0,.2):
            tt=np.arange(int(.13*SR))/SR;f=620-2600*tt;ph=2*np.pi*np.cumsum(f)/SR;x=(np.sign(np.sin(ph))*.35+np.sin(ph)*.6+np.sin(2*ph)*.4)*np.sin(np.pi*np.minimum(1,tt/.13))**.6;x=lfilter(*butter(2,[350/(SR/2),2600/(SR/2)],'band'),x+.25*rg.standard_normal(len(x)));put(F,x,t+o,.75)
    elif name=='kick': put(F,env(noise(.12,200,1800),.001,38),t,1.3);sfx(t+.02,'whoosh')
    elif name=='whoosh':
        x=noise(.42,500,3500);e2=np.sin(np.pi*np.arange(len(x))/len(x))**2;put(F,x*e2,t,.55)
    elif name=='bonk':
        tt=np.arange(int(.25*SR))/SR;put(F,(np.sin(2*np.pi*520*tt)+.5*np.sin(2*np.pi*1370*tt))*np.exp(-tt*22),t,.6)
    elif name=='bounce':
        tt=np.arange(int(.2*SR))/SR;put(F,np.sin(2*np.pi*(150*tt+260*tt**2))*np.exp(-tt*16)*np.minimum(1,tt/.004),t,.65)
    elif name=='rustle':
        for o in(0,.13,.26): put(F,env(noise(.12,1800,7000),.02,22),t+o,.45)
    elif name=='pop':
        tt=np.arange(int(.09*SR))/SR;put(F,np.sin(2*np.pi*(380*tt+5200*tt**2))*np.exp(-tt*30)*np.minimum(1,tt/.002),t,.65)
    elif name=='tada':
        for q,m in enumerate([72,76,79,84]): put(F,pluck(m,1.1),t+q*.06,.26)
    elif name=='twinkle':
        for q in range(6): put(F,pluck(84+[0,4,7,12,16,19][q],.5),t+q*.06,.13,rg.uniform(-.6,.6))
    else: print('UNKNOWN SFX',name)
for s in P['shots']:
    for e in s['sfx']: sfx(s['t0']+e[0],e[1])
    if s.get('walk'):
        a,z=s['walk'];u=a+.18
        while u<z: sfx(s['t0']+u,'step');u+=np.pi/8.5
duck=np.ones(n)
for c in C:
    x,sr=sf.read(f"{sys.argv[3]}/{c['id']}.wav");x=resample_poly(x,SR//sr,1);x=x*(.088/np.sqrt(np.mean(x[abs(x)>.02]**2)))
    i=int(c['a']*SR);x=x[:n-i];V[i:i+len(x)]+=x;duck[max(0,i-int(.15*SR)):i+len(x)+int(.25*SR)]=P.get('duck',.42)
w=int(.2*SR);duck=np.convolve(duck,np.ones(w)/w,'same')
fade=np.minimum(1,(P['dur']-np.arange(n)/SR)/1.2)
import os
for q in filter(None,os.environ.get('MUTE','').split(',')):   # MUTE=16.75-19 : the music stops for a joke
    a_,z_=map(float,q.split('-'));g_=np.ones(n);g_[int(a_*SR):int(z_*SR)]=0;w_=int(.05*SR);M=M*np.convolve(g_,np.ones(w_)/w_,'same')[:,None]
mix=(M*P.get('mvol',.62)*duck[:,None]+F*.8*np.sqrt(duck)[:,None])*fade[:,None]+1.7*V[:,None]
sf.write(sys.argv[4],mix*min(1,.97/abs(mix).max()),SR);print('peak',abs(mix).max())
