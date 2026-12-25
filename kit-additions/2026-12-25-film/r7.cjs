// node r7.cjs still 1,2 prefix | shot id:frac,... prefix | full out.mp4 (FROM TO CRF FPS) | plan plan.json     env FILM (extra js), CUES, TALK, NOSUB
const {chromium}=require('playwright'),fs=require('fs'),{spawn}=require('child_process');
(async()=>{const [,,mode,arg,pre='st/s_']=process.argv;const K=__dirname+'/v5/',rd=f=>fs.readFileSync(f,'utf8'),opt=e=>process.env[e]&&fs.existsSync(process.env[e])?rd(process.env[e]):null;
const src=[K+'rig4.js',K+'rig4_side.js',K+'fits4.js',K+'lib.js','cast7.js',K+'cast4.js',K+'fits5.js',K+'fits6.js',K+'lib9.js',K+'lib11.js','f7_time.js','f7_script.js','f7_lib.js','f7_shots.js'].filter(f=>fs.existsSync(f)).map(rd).join('\n');
const html=`<meta charset=utf8><style>*{margin:0}body{overflow:hidden;background:#fff}#a{position:absolute;left:0;top:0}</style>${rd(K+'sprites.html')}<div id=a></div><script>window.NOSUB=${!!process.env.NOSUB};window.CUES=${opt('CUES')||'[]'};window.TALKD=${opt('TALK')||'{}'};
const talk=(w,t)=>{const a=TALKD[w];if(!a)return 0;const i=t*30,k=Math.floor(i);return (a[k]||0)*(1-(i-k))+(a[k+1]||0)*(i-k)};
${src}\n${process.env.EXTRA?rd(process.env.EXTRA):''}\n${rd(K+'engine.js')}\nwindow.META={w:1920,h:1080,dur:DUR,shots:TL.map(s=>({id:s.id,act:s.act,t0:s.t0,d:s.d,vo:s.vo,style:s.style,sfx:s.sfx}))}</script>`;
const b=await chromium.launch();
const mk=async()=>{const p=await b.newPage({viewport:{width:1920,height:1080}});p.on('pageerror',e=>{console.log('ERR',String(e),String(e.stack).slice(0,300));process.exitCode=1});p.on('console',m=>m.type()==='error'&&console.log('C',m.text().slice(0,300)));await p.setContent(html);return[p,await p.evaluate(()=>window.META)]};
const [p0,m]=await mk();if(!m){await b.close();return}
if(mode==='plan'){fs.writeFileSync(arg,JSON.stringify(m));console.log('duration',m.dur);return b.close()}
const shot=async(p,t,q=94)=>{await p.evaluate(x=>{document.getElementById('a').innerHTML=frame(x)},t);return p.screenshot({type:'jpeg',quality:q})};
if(mode==='still'){for(const t of arg.split(','))fs.writeFileSync(`${pre}${t}.jpg`,await shot(p0,+t));return b.close()}
if(mode==='shot'){let i=0;for(const a of arg.split(',')){const [id,f]=a.split(':'),s=m.shots.find(x=>x.id===id);fs.writeFileSync(`${pre}${String(i++).padStart(3,'0')}.jpg`,await shot(p0,f.endsWith('s')?s.t0+parseFloat(f):s.t0+s.d*f,85))}return b.close()}
const F=+(process.env.FPS||30),n=Math.round(m.dur*F),from=+(process.env.FROM||0),to=Math.min(n,+(process.env.TO||n)),N=2,ps=[p0];for(let i=1;i<N;i++)ps.push((await mk())[0]);
const ff=spawn('ffmpeg',['-y','-loglevel','error','-f','image2pipe','-c:v','mjpeg','-r',F,'-i','-','-c:v','libx264','-preset','veryfast','-crf',process.env.CRF||'12','-pix_fmt','yuv420p',arg],{stdio:['pipe','inherit','inherit']});
const T0=Date.now();for(let i=from;i<to;i+=N){const bs=await Promise.all(ps.map((p,k)=>i+k<to?shot(p,(i+k)/F):null));for(const x of bs)if(x&&!ff.stdin.write(x))await new Promise(r=>ff.stdin.once('drain',r));if((i-from)%300===0)console.log(i,'/',to,((Date.now()-T0)/1000)|0,'s')}
ff.stdin.end();await new Promise(r=>ff.on('close',r));await b.close()})()
