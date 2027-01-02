# word starts re-measured on the finished MP4 audio against the captions
import sys,json,subprocess,numpy as np,sherpa_onnx as so,re
d='dl/sherpa-onnx-nemo-parakeet_tdt_ctc_110m-en-36000-int8/';R=so.OfflineRecognizer.from_nemo_ctc(model=d+'model.int8.onnx',tokens=d+'tokens.txt',num_threads=2)
P={'k':1.4,'r':1.3,'c':1.75}
for tag,k in [q for q in(('s41','025'),('s42','026')) if len(sys.argv)<2 or sys.argv[1]==q[0]]:
    x=np.frombuffer(subprocess.run(['ffmpeg','-loglevel','error','-i',f'out/KG-{k}.mp4','-ac','1','-ar','24000','-f','f32le','-'],capture_output=True).stdout,'float32')
    dv=[]
    import soundfile as sf
    for c in json.load(open(f'cues_{tag}.json')):
        v,_=sf.read(f"voice/{tag}/{c['id']}.wav",dtype='float32');i=int(c['a']*24000);w=int(.3*24000);seg=x[max(0,i-w):i+len(v)+w]
        off=np.argmax(np.correlate(seg,v,'valid'))/24000+max(0,i-w)/24000-c['a'];dv.append(off)
    print(k,'voice offset in final MP4 (s): max',round(max(map(abs,dv)),3))
    for c in json.load(open(f'caps_{tag}.json')):
        p=P.get(c['who'],1);a=max(0,int((c['a']-.12)*24000));seg=x[a:int((c['b']+.02)*24000)]
        st=R.create_stream();st.accept_waveform(int(24000/p),np.concatenate([np.zeros(6000,'float32'),seg*1.0,np.zeros(6000,'float32')]).astype('float32'));R.decode_stream(st)
        print('  %.2f-%.2f %-28s heard: %s'%(c['a'],c['b'],c['text'],st.result.text))
