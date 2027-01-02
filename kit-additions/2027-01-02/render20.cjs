// node render4.cjs <film.js> still 1,2 outprefix | full out.mp4 | plan plan.json   env NOSUB CUES TALK FPS
const {chromium}=require('playwright'),fs=require('fs'),{spawn}=require('child_process');
(async()=>{const [,,film,mode,arg,pre='still_']=process.argv;const rd=f=>fs.readFileSync(__dirname+'/'+f,'utf8'),opt=(e)=>process.env[e]?fs.readFileSync(process.env[e],'utf8'):null;
const fsrc=fs.readFileSync(film,'utf8'),is3=fsrc.includes('THREE.');
const src=['rig4.js','rig4_side.js','fits4.js','lib.js','cast.js','cast4.js','fits5.js','fits6.js','fits7.js','fits8.js','fits9.js','fits10.js','fits12.js','fits13.js','fits14.js','fits15.js','fits16.js','fits17.js','fits18.js','fits19.js','fits20.js','lib6.js','lib9.js','lib10.js','lib13.js','lib15.js','lib16.js','lib17.js','lib18.js','lib19.js','lib20.js'].filter(f=>fs.existsSync(__dirname+'/'+f)).map(rd).join('\n');
const html=`<meta charset=utf8><style>@font-face{font-family:Fredoka;font-weight:700;src:url(data:font/woff2;base64,${fs.readFileSync(__dirname+'/fredoka700.woff2').toString('base64')})}*{margin:0}body{overflow:hidden;background:#fff}#gl{position:absolute;left:0;top:0}#a{position:absolute;left:0;top:0}</style>${rd('sprites.html')}${rd('tex.html')}${is3?'<canvas id=gl width=1080 height=1920></canvas>':''}<div id=a></div>${is3?`<script>${rd('three.min.js')}</script>`:''}<script>window.IGV=${!!process.env.IG};window.NOSUB=${!!process.env.NOSUB};window.CUES=${opt('CUES')||'[]'};window.TALKD=${opt('TALK')||'{}'};
const talk=(w,t)=>{const a=TALKD[w];if(!a)return 0;const i=t*30,k=Math.floor(i);return (a[k]||0)*(1-(i-k))+(a[k+1]||0)*(i-k)};
${src}\n${fsrc}\n${rd('engine.js')}\nwindow.META={...(FILM.audio||{}),w:FILM.w,h:FILM.h,fps:FILM.fps||30,dur:DUR,shots:TL.map(s=>({t0:s.t0,d:s.d,vo:s.vo,music:s.music,sfx:s.sfx,title:s.title,style:s.style}))}</script>`;
const b=await chromium.launch({args:['--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader','--ignore-gpu-blocklist']});
const mk=async()=>{const p=await b.newPage({viewport:{width:+(process.env.W||1080),height:+(process.env.H||1920)}});p.on('pageerror',e=>{console.log('ERR',String(e),String(e.stack).slice(0,300));process.exitCode=1});p.on('console',m=>m.type()==='error'&&console.log('C',m.text().slice(0,300)));await p.setContent(html);await p.evaluate(()=>document.fonts.load('700 88px Fredoka'));const m=await p.evaluate(()=>META);return[p,m]};
const [p0,m]=await mk();
if(mode==='plan'){fs.writeFileSync(arg,JSON.stringify(m));console.log('duration',m.dur);return b.close()}
const shot=async(p,t)=>{await p.evaluate(x=>{if(window.render3)render3(x);document.getElementById('a').innerHTML=frame(x)},t);return p.screenshot({type:'jpeg',quality:93})};
if(mode==='still'){for(const t of arg.split(','))fs.writeFileSync(`${pre}${t}.jpg`,await shot(p0,+t));return b.close()}
const F=m.fps,n=Math.round(m.dur*F),from=+(process.env.FROM||0),to=+(process.env.TO||n);const N=2,ps=[p0];for(let i=1;i<N;i++)ps.push((await mk())[0]);
const ff=spawn('ffmpeg',['-y','-loglevel','error','-f','image2pipe','-c:v','mjpeg','-r',F,'-i','-','-c:v','libx264','-preset','veryfast','-crf',process.env.CRF||'21','-pix_fmt','yuv420p','-r',30,arg],{stdio:['pipe','inherit','inherit']});
const T0=Date.now();for(let i=from;i<to;i+=N){const bs=await Promise.all(ps.map((p,k)=>i+k<to?shot(p,(i+k)/F):null));for(const x of bs)if(x&&!ff.stdin.write(x))await new Promise(r=>ff.stdin.once('drain',r));if(i%120===0)console.log(i,'/',n,((Date.now()-T0)/1000)|0,'s')}
ff.stdin.end();await new Promise(r=>ff.on('close',r));await b.close()})()
