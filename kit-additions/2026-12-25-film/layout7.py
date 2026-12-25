# fits every shot to the real voice lengths -> f7_time.js ; voices cached in vc7.json
import json,subprocess,sys,os,hashlib
raw=json.loads(subprocess.run(['node','-e',open('f7_script.js').read()+';console.log(JSON.stringify(SCRIPT))'],capture_output=True,text=True,check=True).stdout)
VC=json.load(open('vc7.json')) if os.path.exists('vc7.json') else {}
SP=json.load(open('say7.json')) if os.path.exists('say7.json') else {}
os.makedirs('vo',exist_ok=True);miss=[]
for r in raw:
    for v in r[4]:
        k=v[0]+'|'+v[1]
        if k not in VC and k not in [m['k'] for m in miss]:
            o=SP.get(k,{});miss.append({'k':k,'id':hashlib.md5(k.encode()).hexdigest()[:10],'who':v[0],'text':o.get('say',v[1]),'speed':o.get('speed',.93)})
if miss:
    json.dump(miss,open('vo/miss.json','w'));subprocess.run([sys.executable,'v5/tts4.py','vo/miss.json','vo'],check=True,capture_output=True);d=json.load(open('vo/dur.json'))
    for m in miss: VC[m['k']]=['vo/'+m['id']+'.wav',d[m['id']]]
    json.dump(VC,open('vc7.json','w'),indent=0);print('new',len(miss))
T={};tot=0
for r in raw:
    t=.35;V=[]
    for v in r[4]:
        t+=(v[2] if len(v)>2 else 0);d=VC[v[0]+'|'+v[1]][1];V.append([round(t,2),round(t+d,2)]);t+=d+.3
    d=round(max(r[2],(V[-1][1]+.75) if V else 0),2);T[r[0]]={'d':d,'V':V};tot+=d
open('f7_time.js','w').write('const TM='+json.dumps(T)+';\n');print('shots',len(raw),'total %.1f'%tot,'speech %.1f'%sum(b-a for x in T.values() for a,b in x['V']))
