import json,subprocess,sys
for tag,k in [q for q in(('s35','019'),('s36','020')) if len(sys.argv)<2 or sys.argv[1]==q[0]]:
    fs=[]
    for i,c in enumerate(json.load(open(f'caps_{tag}.json'))):
        t=min(c['b']-.04,c['words'][-1][1]+.15);f=f'cc_{k}_{i:02d}.jpg';subprocess.run(['ffmpeg','-loglevel','error','-y','-ss',f'{t:.2f}','-i',f'out/KG-{k}.mp4','-frames:v','1','-vf','scale=280:-1',f]);fs.append(f)
    subprocess.run(['montage',*fs,'-tile','7x','-geometry','+3+3',f'cc_{k}.jpg'])
