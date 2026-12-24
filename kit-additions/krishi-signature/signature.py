# KRISHI SIGNATURE TUNE. Original, composed 24 Dec 2026. Five notes, about 2 seconds. Play it once at the reveal of every episode. NEVER change it.
# python3 signature.py krishi_signature.wav      notes: G5 C6 E6 (skip) D6, then a held G6: "kri-shi, look at THIS!"
import numpy as np,sys,soundfile as sf
SR=48000
NOTES=[(0.00,79,.35),(0.17,84,.35),(0.34,88,.45),(0.62,86,.35),(0.84,91,1.15)]   # (start s, midi, length s)
hz=lambda m:440*2**((m-69)/12)
def note(m,d):
    n=int(d*SR);t=np.arange(n)/SR;f=hz(m)
    bell=(np.sin(2*np.pi*f*t)+.28*np.sin(2*np.pi*f*2.76*t)*np.exp(-t*9))*np.exp(-t*3.2)
    wood=(np.sin(2*np.pi*f/2*t)+.4*np.sin(2*np.pi*f/2*3.93*t)*np.exp(-t*22))*np.exp(-t*6)
    v=f*(1+.007*np.sin(2*np.pi*6*t)*np.minimum(1,t*4));wh=np.sin(2*np.pi*np.cumsum(v)/SR)*np.minimum(1,t/.03)*np.exp(-t*1.5)
    return (.55*bell+.55*wood+.22*wh)*np.minimum(1,t/.002)*np.minimum(1,(d-t)/.08)
def signature():
    o=np.zeros(int(2.0*SR))
    for s,m,d in NOTES:
        x=note(m,d);i=int(s*SR);o[i:i+len(x)]+=x[:len(o)-i]
    for q,m in enumerate((60,67,72,76)):   # soft warm chord under the last note
        x=note(m+12,1.1)*.22;i=int((.84+q*.012)*SR);o[i:i+len(x)]+=x[:len(o)-i]
    return .8*o/abs(o).max()
if __name__=='__main__': sf.write(sys.argv[1],signature(),SR)
