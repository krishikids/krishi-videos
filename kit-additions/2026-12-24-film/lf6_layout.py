# python3 lf3_layout.py -> lf6_film.js with shot lengths fitted to the real voice lengths (voices cached in dur_text3.json)
import json,subprocess,sys,os
VC=json.load(open('vcache6.json')) if os.path.exists('vcache6.json') else {};DT={k:v[1] for k,v in VC.items()}
raw=json.loads(subprocess.run(['node','-e',"global.GY=985;global.SOFA={seat:685};"+'const RAW='+open('lf6_tpl.js').read().split('const RAW=')[1].split('const shots=')[0]+";console.log(JSON.stringify(RAW.map(s=>({d:s.d,vo:s.vo}))))"],capture_output=True,text=True).stdout)
miss=[];T=[];tot=0
for s in raw:
    for v in s['vo']:
        k=v[0]+'|'+v[1]
        if k not in DT and k not in [m['who']+'|'+m['text'] for m in miss]: miss.append({'id':'m%d'%len(miss),'who':v[0],'text':v[1],'speed':.95})
if miss:
    import time;od='voice/m6_%d'%int(time.time());os.makedirs(od,exist_ok=True);json.dump(miss,open(od+'/miss.json','w'));subprocess.run([sys.executable,'tts4.py',od+'/miss.json',od],check=True,capture_output=True)
    dd=json.load(open(od+'/dur.json'))
    for m in miss: k=m['who']+'|'+m['text'];VC[k]=[od+'/'+m['id']+'.wav',dd[m['id']]];DT[k]=dd[m['id']]
    json.dump(VC,open('vcache6.json','w'));print('synthesized',len(miss))
for s in raw:
    t=.45;vo=[]
    for v in s['vo']:
        k=v[0]+'|'+v[1];t+=(v[2] if len(v)>2 else 0);vo.append([round(t,2),v[1],v[0],.95]);t+=DT[k]+.4
    d=round(max(s['d'],t+.6),2);T.append({'d':d,'vo':vo});tot+=d
src=open('lf6_tpl.js').read().replace('/*TIMING*/','const TIMING='+json.dumps(T)+';')
open('lf6_film.js','w').write(src+'\n'+open('lf3_draw.js').read()+'\n'+open('lf4_draw.js').read()+'\n'+open('lf6_draw.js').read()+'\n'+open('lf3_cast.js').read()+'\n'+open('lf4_cast.js').read()+'\n'+open('lf6_cast.js').read()+'\n'+open('lf6_main.js').read())
print('shots',len(T),'total',round(tot,1))
