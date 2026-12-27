import json,subprocess,sys,numpy as np,soundfile as sf,os
from trim8 import segs,clean1
def build(sr,step=.78):
    os.makedirs('vo/cnt',exist_ok=True)
    W=['It is five.','It is four.','It is three.','It is two.','It is one.']
    json.dump([dict(id='c',who='k',text='Five... four... three... two... one... go!',speed=.8),dict(id='d',who='k',text='Five. Four. Three. Two. One. Go!',speed=.9)],open('vo/cnt.json','w'))
    subprocess.run([sys.executable,'v5/tts4.py','vo/cnt.json','vo/cnt'],check=True,capture_output=True)
    for f in 'dc':
        x,_=sf.read(f'vo/cnt/{f}.wav');S=[s for s in segs(x,sr) if s[1]-s[0]>.3*sr];print(f,len(S),[round((b-a)/sr,2) for a,b in S])
        if len(S)==6: break
    P=[clean1(x[a:b],sr) for a,b in S];o=np.zeros(int(sr*(step*5+len(P[5])/sr+.05)));off=[]
    for i,p in enumerate(P):
        a=int(i*step*sr);o[a:a+len(p)]+=p[:len(o)-a];off.append(round(i*step,2))
    return o,off
if __name__=='__main__':
    x,off=build(24000);sf.write('vo/cntt.wav',x,24000);print(off,len(x)/24000)
