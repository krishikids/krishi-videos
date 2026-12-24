# python3 sigmix.py in.wav krishi_signature.wav times.json out.wav : the unchanged Krishi signature tune at each reveal, music dipped under it
import sys,json,numpy as np,soundfile as sf
x,sr=sf.read(sys.argv[1]);g,sr2=sf.read(sys.argv[2]);assert sr==sr2
if g.ndim==1:g=np.stack([g,g],1)
d=np.ones(len(x));w=int(.15*sr)
for s in json.load(open(sys.argv[3])):
    i=int(s*sr);n=min(len(g),len(x)-i);d[max(0,i-w):i+n]=np.minimum(d[max(0,i-w):i+n],.6)
d=np.convolve(d,np.ones(w)/w,'same');x=x*d[:,None]
for s in json.load(open(sys.argv[3])):
    i=int(s*sr);n=min(len(g),len(x)-i);x[i:i+n]+=g[:n]*.55
x*=min(1,.97/abs(x).max());sf.write(sys.argv[4],x,sr);print('ok',len(x)/sr)
