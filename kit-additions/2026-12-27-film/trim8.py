# clean a voice clip: remove the low murmur the model sometimes adds before the first sound of a sentence
import numpy as np
from scipy.signal import butter,lfilter
def segs(x,sr):
    w=int(sr*.01);e=np.array([np.sqrt(np.mean(x[i:i+w]**2)) for i in range(0,len(x)-w,w)]);q=e<.004;out=[];s=0;i=0
    while i<len(q):
        if q[i]:
            j=i
            while j<len(q) and q[j]: j+=1
            if j-i>=9 and i>0 and j<len(q): out.append((s*w,(i+2)*w));s=j-2
            i=j
        else: i+=1
    out.append((s*w,len(x)));return out
def clean1(x,sr):
    w=int(sr*.01);n=len(x)//w
    if n<20: return x
    b,a=butter(2,1500/(sr/2),'high');h=lfilter(b,a,x)
    e=np.array([np.sqrt(np.mean(x[i*w:(i+1)*w]**2)) for i in range(n)]);g=np.array([np.sqrt(np.mean(h[i*w:(i+1)*w]**2)) for i in range(n)])
    e=np.convolve(e,np.ones(3)/3,'same');g=np.convolve(g,np.ones(3)/3,'same');pk=np.percentile(e,95);first=int(np.argmax(e>.45*pk))
    if first<6 or first>45: return x
    k=first
    while k>0 and e[k-1]<=e[k]*1.02: k-=1        # down to the dip before the first strong sound
    while k>0 and g[k-1]>.45*e[k-1] and e[k-1]>.003: k-=1   # keep s, f, sh, t, p noises
    k=max(0,k-1);y=x[k*w:].copy();f=int(sr*.012);y[:f]*=np.linspace(0,1,f);return y
def clean(x,sr,gap=.2):
    S=segs(x,sr);o=[]
    for i,(a,b) in enumerate(S):
        y=clean1(x[a:b],sr)
        if len(y)<sr*.06: continue
        if o: o.append(np.zeros(int(sr*gap)))
        o.append(y)
    return np.concatenate(o)
