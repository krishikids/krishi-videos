import json,soundfile as sf,subprocess,sys,os,re
C=json.load(open('cues8.json'));x,sr=sf.read(sys.argv[1]);os.makedirs('mx',exist_ok=True);x=x.mean(1) if x.ndim>1 else x;F=[]
for c in C:
    f=f"mx/{c['id']}.wav";sf.write(f,x[max(0,int((c['clip']-.1)*sr)):int((c['v']+.25)*sr)],sr);F.append(f)
r=subprocess.run([sys.executable,'v5/asr.py']+F,capture_output=True,text=True).stdout.splitlines()
n=lambda s:re.sub('[^a-z ]','',s.lower()).split()
for c,l in zip(C,r):
    h=l.split('|')[1]
    if n(h)!=n(c['text']): print(c['who'],c['text'],'=>',h)
print('CHECKED',len(C))
