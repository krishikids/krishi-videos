import sys,json,numpy as np,soundfile as sf,subprocess
o=sys.argv[1];json.dump([{'id':'oof','text':'Oof, Papa!','who':'m','speed':.9}],open('oof.json','w'));subprocess.run([sys.executable,'tts4.py','oof.json','voice/oof'],check=True,stderr=subprocess.DEVNULL)
x,sr=sf.read('voice/oof/oof.wav');w=int(.01*sr);e=np.array([np.sqrt(np.mean(x[i:i+w]**2)) for i in range(0,len(x)-w,w)])
a=int(.2/.01);b=int(.62/.01);c=a+int(np.argmin(e[a:b]));y=x[:c*w].copy();f=int(.04*sr);y[-f:]*=np.linspace(1,0,f);sf.write(o+'/S04_2.wav',y,sr);D=json.load(open(o+'/dur.json'));D['S04_2']=round(len(y)/sr,2);json.dump(D,open(o+'/dur.json','w'));print('oof cut at',c*.01,'of',len(x)/sr)
