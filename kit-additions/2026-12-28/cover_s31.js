// KG-015 WHAT IS IT? "Whose Giant Feet Are These?"
// Giant webbed footprints in the mud by the pond. SLAP! SLAP! Krishi decides it is a duck as big as a house. Out of the reeds come two enormous
// flippers... with a tiny duckling in them. Everyone marches behind him, and his last stamp lands on the lens: the first footprint again.
// Structure: a reveal in reverse (giant clue first, tiny owner last). Ending: a smooth loop. Never reuse the story.
const G=1690,KS=.5;FIT='drizzle';HAIR='bob';BPM=124;
const shots=[
{d:2.6,title:'Print',music:'full',vo:[[.3,'Look at this *giant* foot!','k',1.0]],sfx:[[.0,'whoosh'],[.14,'bigslap'],[.2,'squish'],[1.5,'boing']]},
{d:2.4,title:'Slap',music:'sneak',vo:[[.62,'What could it be?','k',1.0]],sfx:[[.2,'bigslap'],[.95,'squeak'],[1.7,'bigslap']]},
{d:3.1,title:'Giant duck',music:'play',vo:[[.2,'It must be a giant *duck!*','k',1.0]],sfx:[[.1,'pop'],[.9,'bigslap'],[1.6,'bigslap'],[2.3,'quack'],[2.4,'bigslap']]},
{d:3.3,title:'Follow',music:'sneak',vo:[[1.2,'It is coming closer!','c',.95]],sfx:[[.2,'squish'],[.6,'squish'],[.95,'bigslap'],[1.0,'boing'],[1.6,'squish'],[2.35,'bigslap'],[2.4,'boing']]},
{d:2.6,title:'Hide',music:'sneak',vo:[[.08,'Quick, hide!','k',1.0]],sfx:[[.0,'rustle'],[.45,'whoosh'],[.8,'rustle'],[1.35,'rustle'],[1.75,'bigslap'],[2.1,'rustle']]},
{d:3.3,title:'Flippers',music:'stop',vo:[],sfx:[[.1,'bigslap'],[.75,'bigslap'],[1.5,'whoosh'],[2.2,'cheep'],[2.85,'cheep']]},
{d:3.9,title:'Small',music:'play',vo:[[.2,'You are so *small!*','k',1.0],[2.0,"Those are Papa's flippers!",'k',1.0]],sfx:[[.05,'boing'],[1.3,'cheep'],[1.55,'bigslap'],[1.8,'bigslap']]},
{d:3.3,title:'Parade',music:'full',vo:[[.25,'Big feet, little duck!','e',1.0]],sfx:[[.0,'bigslap'],[.48,'bigslap'],[.97,'bigslap'],[1.45,'bigslap'],[1.94,'bigslap'],[2.0,'squish'],[2.42,'bigslap'],[2.55,'squeak'],[2.9,'bigslap']]},
{d:1.35,title:'Lens',music:'full',vo:[],sfx:[[.05,'cheep'],[.28,'upw'],[.66,'bigslap'],[.7,'squish'],[.95,'slurp']]}];
const C={ink:'#1d1013',mud:'#A8734A',mud2:'#8C5B38',mud3:'#6E4429',fl:'#2E86F0',fl2:'#FFD23F'};
// webbed shape, about 300 long, heel down
const WEB='M-44 140 Q0 182 44 140 L62 20 L142 -112 Q100 -112 76 -150 Q36 -120 0 -168 Q-36 -120 -76 -150 Q-100 -112 -142 -112 L-62 20 Z';
const RIB='M0 90 V-128 M22 80 L88 -108 M-22 80 L-88 -108';
const print_=(x,y,s=1,rot=0,sq=.46)=>`<g transform="translate(${x} ${y}) scale(${s} ${s*sq}) rotate(${rot})"><path d="${WEB}" fill="#C99468" transform="translate(0 16) scale(1.07)"/><path d="${WEB}" fill="${C.mud3}"/><path d="${WEB}" fill="#57331D" transform="translate(0 -10) scale(.9)"/><path d="${RIB}" stroke="#8C5B38" stroke-width="13" stroke-linecap="round" fill="none"/></g>`;
const reeds=(t,x,y,h,n,w,sh=0,seed=1)=>{let o='';for(let k=0;k<n;k++){const X=x+(k/(n-1)-.5)*w+rnd(k+seed)*16,H=h*(.72+rnd(k+seed+4)*.4),a=Math.sin(t*1.9+k*1.3+seed)*2.4+Math.sin(t*31+k*2)*sh+(k/(n-1)-.5)*12,cat=k%3===1;
 o+=`<g transform="translate(${X} ${y}) rotate(${a})">${cat?`<path d="M0 0 V${-H}" stroke="${C.ink}" stroke-width="17" stroke-linecap="round"/><path d="M0 0 V${-H}" stroke="#4E9A48" stroke-width="8" stroke-linecap="round"/><rect x="-19" y="${-H-40}" width="38" height="118" rx="19" fill="#8A4B2A" stroke="${C.ink}" stroke-width="6"/><path d="M0 ${-H-40} v-26" stroke="${C.ink}" stroke-width="7" stroke-linecap="round"/>`:`<path d="M-17 0 Q-22 ${-H*.6} ${k%2?18:-16} ${-H} Q${k%2?26:12} ${-H*.5} 17 0 Z" fill="${['#57B24C','#3D9A4E','#7CC957'][k%3]}" stroke="${C.ink}" stroke-width="6" stroke-linejoin="round"/>`}</g>`}return o};
function pond(t,sx=0,tr=1){let s=`<defs><linearGradient id="pk" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#7FD8D2"/><stop offset=".6" stop-color="#D4F3DA"/><stop offset="1" stop-color="#FFF3C9"/></linearGradient></defs><rect x="-900" y="-700" width="2900" height="2000" fill="url(#pk)"/>`;
 for(let k=0;k<5;k++){const x=((k*520-sx*.08+t*9)%2600+2600)%2600-700;s+=cloud(x,[420,620,330,700,520][k],[.8,.55,.95,.7,.6][k])}
 for(let k=0;k<9;k++){const x=((k*330-sx*.2)%2970+2970)%2970-900;s+=`<ellipse cx="${x}" cy="1180" rx="260" ry="${170+rnd(k)*90}" fill="${k%2?'#63B98B':'#7CC99A'}"/>`}
 s+=`<rect x="-900" y="1120" width="2900" height="260" fill="#3FB3B8"/><rect x="-900" y="1120" width="2900" height="8" fill="#BDF3EC"/>`;
 for(let k=0;k<20;k++){const x=((k*170+rnd(k)*70-sx*.45)%2900+2900)%2900-900,y=1150+rnd(k+4)*110;s+=`<path d="M${x} ${y} q22 -12 44 0 q22 12 44 0" fill="none" stroke="#8FE0DA" stroke-width="7" stroke-linecap="round"/>`}
 for(let k=0;k<7;k++){const x=((k*430+90-sx*.5)%3010+3010)%3010-900,y=1205+(k%3)*32;s+=`<ellipse cx="${x}" cy="${y}" rx="78" ry="21" fill="#4FAE55" stroke="${C.ink}" stroke-width="6"/><path d="M${x} ${y} l70 -16" stroke="#3FB3B8" stroke-width="12"/>${k%2?`<g transform="translate(${x-14} ${y-16})">${[-60,-30,0,30,60].map(a=>`<ellipse rx="12" ry="30" cy="-18" transform="rotate(${a})" fill="#FF9EC4" stroke="${C.ink}" stroke-width="5"/>`).join('')}<circle cy="-8" r="10" fill="#FFD23F"/></g>`:''}`}
 const ox=sx;for(let k=Math.floor((ox-800)/360);k<(ox+1900)/360;k++)if(rnd(k+30)>.25)s+=reeds(t,k*360-ox+rnd(k+3)*110,1370,250+rnd(k+9)*120,6,150,0,k);
 s+=`<path d="M-900 1330 Q-500 1300 -100 1326 T700 1318 T1500 1326 T2000 1316 V2700 H-900 Z" fill="${C.mud}" stroke="${C.ink}" stroke-width="7"/>`;
 for(let k=Math.floor((ox-900)/260);k<(ox+1900)/260;k++){const x=k*260-ox+rnd(k+2)*120,y=1400+rnd(k+6)*560;s+=k%3?`<ellipse cx="${x}" cy="${y}" rx="${50+rnd(k)*50}" ry="12" fill="${C.mud2}" opacity=".7"/>`:`<ellipse cx="${x}" cy="${y}" rx="${90+rnd(k)*60}" ry="22" fill="#8FD9D4"/><ellipse cx="${x-20}" cy="${y-6}" rx="40" ry="5" fill="#E2FBF5"/>`}
 return s}
// a trail of giant prints on the path; sx scrolls it
const trail=(sx,y=1760,from=-3,to=20)=>{let o='';for(let k=from;k<to;k++)o+=print_(k*330-sx,y+(k%2?46:-30),.72,90,.42);return o};
// ---------- the duckling in Papa's flippers. f = 1 faces right. a,b = how far each flipper is lifted (0..1)
const flipper=(lift,s=1)=>`<g transform="translate(0 ${-lift*46}) rotate(${-lift*34}) scale(${s})"><path d="M-38 -30 Q-46 6 -22 10 L60 8 L262 24 Q292 14 262 -4 Q290 -18 258 -30 Q272 -50 232 -52 L64 -46 Q50 -72 6 -70 Q-34 -68 -38 -30 Z" fill="${C.fl}" stroke="${C.ink}" stroke-width="8" stroke-linejoin="round"/><path d="M74 -30 L240 -34 M78 -14 L244 -10" stroke="${C.fl2}" stroke-width="10" stroke-linecap="round"/><path d="M-26 -30 Q10 -50 46 -34" fill="none" stroke="#9CCBFF" stroke-width="9" stroke-linecap="round"/></g>`;
function fduck(p){const {x,y,s=1,f=1,a=0,b=0,jump=0,mouth=0,wing=0,rot=0,blink=false,ds=.6,nb=false}=p;return `<ellipse cx="${x+f*60*s}" cy="${y+8}" rx="${190*s}" ry="${22*s}" fill="#4A2C18" opacity="${.35-Math.min(.2,jump*.001)}"/><g transform="translate(${x} ${y-jump}) rotate(${rot}) scale(${f*s} ${s})"><g transform="translate(34 -8)">${flipper(b,1)}</g><g transform="translate(0 ${-34-(a+b)*14})">${nb?'':duck({x:0,y:0,s:ds,dir:-1,baby:true,wing,mouth,legs:(a-b)*16,blink}).replace(/^<ellipse[^>]*>/,'')}</g><g transform="translate(-26 10)">${flipper(a,1.06)}</g></g>`}
// marching: one slap every P seconds, alternating
const march=(u,P=.485)=>{const q=(u/P)%2,h=v=>v<1&&v>0?Math.pow(Math.sin(PI*Math.pow(v,.7)),.8):0;return {a:h(q),b:h(q-1),ph:q}};
const splat=(u,x,y,n=12,v=900)=>drops(u,x,y,n,v,C.mud2,1.15)+(u>=0&&u<.4?`<ellipse cx="${x}" cy="${y}" rx="${80+u*420}" ry="${18+u*70}" fill="none" stroke="#C99468" stroke-width="${12*(1-u/.4)}"/>`:'');
const K=(p,t)=>krishi2({S:KS,Y:G+40,X:540,talk:talk('k',t),closed:bkk(t)&&!p.oh&&!p.laugh&&!p.happyEyes,...p});
const face_=(m)=>m;
function shot0(t,u){// she lands in the print and measures it
 let o=pond(t,0)+print_(205,1452,.42,24,.4)+print_(800,1475,.44,-18,.4)+print_(540,1858,1.75,180,.62);
 const L=.15,e=u-L;const j=e<0?150*(1-Math.pow(u/L,2)):hops(e,[0.02],34,.24);
 o+=splat(e,400,1760,13,1050)+splat(e,690,1760,13,1050);
 if(e<0)for(let k=0;k<7;k++)o+=`<path transform="translate(${[250,330,760,850,190,900,540][k]} ${[1560,1650,1640,1540,1690,1700,1700][k]})" d="M0 -22 C16 -4 18 16 0 18 C-18 16 -16 -4 0 -22 Z" fill="${C.mud2}" stroke="${C.ink}" stroke-width="5"/>`;
 const jj=hops(e,[.03],46,.34);
 o+=gullu({x:165,y:1640,s:.62,jump:jj,ear:Math.sin(u*9)*12+(e<.5?18:0),tx:-60,ty:lerp(-250,-150,sm(e/.6)),cx:-170,cy:-190,gx:7,gy:9,mouth:e<.8?.7:0,tilt:4,blink:bkk(t,.1)});
 o+=chiku({x:905,y:1640,s:.86,jump:jj*1.2,hL:e<.6?[-150,-440]:[-110,-330],hR:e<.6?[150,-440]:[100,-330],oh:true,gx:-7,gy:8,tail:Math.sin(u*8)*12,blink:bkk(t,.7)});
 const sq=e>0?Math.exp(-e*9)*Math.cos(e*26)*.12:0;
 o+=K({Y:1745,S:.52,jump:j,sy:1-sq,sx:1+sq,...keys(u,[[0,{aL:142,bL:166,aR:142,bR:166,oh:true,hL:16,hR:16,gy:8}],[.55,{aL:70,bL:44,aR:70,bR:44,gy:15,hL:3,hR:3,tilt:-4,mood:'worry'},.2],[1.45,{aL:72,bL:58,aR:72,bR:58,gx:0,gy:-2,hL:6,hR:6,oh:talk('k',t)<.1,tilt:5},.2]]),swL:0},t);
 return cam(540+shake(u,L,.3,9),1265+shake(u,L,.35,16),lerp(1.17,1.1,sm(u/.8))+.04*sm((u-1.4)/1),0,o)}
const splatShape=(k=1)=>{let d='';const n=22;for(let i=0;i<=n;i++){const a=i/n*2*PI,r=(i%2?1.18:.86)*(1+rnd(i%n+3)*.2)*k,x=Math.cos(a)*r*760,y=Math.sin(a)*r*1160;d+=i?`S${Math.cos(a-.09)*r*800} ${Math.sin(a-.09)*r*1220} ${x} ${y}`:`M${x} ${y}`}return d+'Z'};
function draw(t,s,u){const i=TL.indexOf(s);let o='',z=1,cx=540,cy=1150;
 if(i===0)return shot0(t,u);
 if(i===1){// close-up. SLAP! somewhere behind the reeds: everybody hops
  const sl=[.2,1.7],j=hops(u,sl,74,.32);const zq=Math.max(...sl.map(a=>u>a?Math.exp(-(u-a)*9):0));
  o=pond(t,40)+gullu({x:205,y:1790,s:.8,jump:j*.8,ear:zq*28+Math.sin(u*5)*5,tx:-60,ty:-160,cx:-110,cy:-240,gx:u<1?8:-8,gy:-2,blink:zq>.55});
  o+=chiku({x:905,y:1770,s:1.05,jump:j,hL:[-86,-300],hR:[86,-300],oh:true,gx:u<1?-8:8,tail:Math.sin(u*6)*10});
  o+=splat(u-.2,250,1900,8,1000)+splat(u-1.7,860,1900,8,1000);
  o+=K({X:545,Y:2030,S:.84,jump:j,aL:88,bL:152,aR:88,bR:152,mood:'worry',oh:zq>.35,gx:u<.75?0:u<1.35?-17:u<1.75?17:0,gy:zq>.3?-8:0,tilt:u<.75?0:u<1.35?-5:5,sy:1+zq*.03},t);
  z=lerp(1.0,1.06,sm(u/2.2));cx=540;cy=1130+shake(u,.2,.35,16)+shake(u,1.7,.35,16)}
 else if(i===2){// her idea: a duck as big as a house
  o=pond(t,80);const pp=backE(cl((u-.05)/.3)),st=[.9,1.6,2.4],zq=Math.max(...st.map(a=>u>a?Math.exp(-(u-a)*8):0));
  const cyb=915;o+=[[395,1140,16],[430,1106,24]].map(([x,y,r],k)=>`<circle cx="${x}" cy="${y}" r="${r*cl((u-k*.05)/.12)}" fill="#fff" stroke="${C.ink}" stroke-width="7"/>`).join('');
  let b=`<path d="M-400 60 C-470 -30 -410 -150 -300 -150 C-270 -250 -110 -270 -50 -210 C30 -290 190 -260 220 -180 C340 -200 430 -100 392 0 C450 90 370 210 250 190 C190 262 40 262 -20 200 C-110 262 -250 240 -280 180 C-370 200 -440 130 -400 60 Z" fill="#fff" stroke="${C.ink}" stroke-width="10"/><clipPath id="cb"><path d="M-388 60 C-455 -30 -400 -140 -296 -140 C-266 -240 -110 -258 -50 -198 C30 -278 186 -248 216 -168 C334 -188 418 -96 380 0 C438 86 362 198 248 178 C188 250 40 250 -20 188 C-110 250 -248 228 -276 168 C-362 188 -428 126 -388 60 Z"/></clipPath><g clip-path="url(#cb)"><rect x="-480" y="-290" width="960" height="560" fill="#BFEFFF"/><rect x="-480" y="120" width="960" height="160" fill="#8ED06A"/>`;
  const hs=(x,c)=>`<g transform="translate(${x} ${130-zq*26})"><rect x="-38" y="-56" width="76" height="58" fill="${c}" stroke="${C.ink}" stroke-width="6"/><path d="M-52 -54 L0 -102 L52 -54 Z" fill="#E2574C" stroke="${C.ink}" stroke-width="6" stroke-linejoin="round"/><rect x="-11" y="-32" width="22" height="34" fill="#7A4B2C"/></g>`;
  b+=hs(-265,'#FFF0C9')+hs(275,'#FFD9E6')+`<g transform="translate(262 160)"></g>`+duck({x:-18,y:178,s:.92,dir:-1,rot:Math.sin(u*5)*3,jump:Math.abs(Math.sin((u-.2)*4.4))*22,legs:Math.sin((u-.2)*4.4)*20,wing:20+Math.sin(u*12)*22,mouth:u>2.25&&u<2.8?1:0})+`</g>`;
  o+=`<g transform="translate(560 ${cyb+Math.sin(u*3)*6}) scale(${Math.max(.01,pp*.84)})">${b}</g>`;
  o+=gullu({x:850,y:1850,s:.7,ear:10+Math.sin(u*7)*9,tx:-235,ty:-430,cx:-215,cy:-215,gx:-7,gy:-10,mouth:.5,tilt:-6,blink:bkk(t,.2)});
  o+=K({X:370,Y:1900,S:.5,...keys(u,[[0,{aL:20,bL:10,aR:128,bR:158,gx:6,gy:-13,tilt:-4}],[.7,{aL:110,bL:100,aR:110,bR:100,gy:-10,tilt:3,mood:'worry'},.2],[1.35,{aL:140,bL:162,aR:140,bR:162,gy:-12,oh:true,hL:7,hR:7},.2],[2.3,{aL:64,bL:-50,aR:64,bR:-50,mood:'worry',gx:8,tilt:-6},.2]]),jump:hops(u,[1.35],60,.36)},t);
  z=1.0+.02*sm(u/3);cy=1140}
 else if(i===3){// they follow the prints on tiptoe
  const sx=300+u*330,sl=[.95,2.35],j=hops(u,sl,120,.42),fr=Math.max(...sl.map(a=>u>a&&u<a+.42?1:0));
  o=pond(t,sx)+trail(sx*1-200,1775);const bx=Math.sin(u*2)*8;
  const w=Math.sin(u*9);
  o+=gullu({x:150+bx,y:1735,s:.64,jump:j*.55,ear:fr?26:Math.sin(u*8)*8,legs:fr?0:w*13,rot:w*1.5,tx:fr?235:185,ty:fr?-450:-250,cx:fr?210:130,cy:-190,gx:9,squint:fr>0,tail:w*10});
  o+=chiku({x:430+bx,y:1755,s:.8,jump:j*1.15+Math.abs(w)*8,rot:4,hL:fr?[-150,-450]:[60,-290+w*14],hR:fr?[150,-450]:[130,-290-w*14],fL:[-60,fr?-20:-Math.max(0,w)*40],fR:[60,fr?-20:-Math.max(0,-w)*40],gx:8,oh:fr>0,talk:talk('c',t),tail:w*12});
  o+=krishiS({X:735+bx,Y:1800,S:.54,talk:talk('k',t),...(fr?{ta:-4,aN:70,bN:120,aF:60,bF:112,hN:26,kN:34,hF:-10,kF:30,oh:true}:{...tipS(u,1.15),aN:44+Math.sin(u*8)*8,bN:104,aF:58-Math.sin(u*8)*8,bF:112}),jump:j+(fr?0:Math.abs(w)*8),closed:bkk(t)});
  for(const a of sl)o+=splat(u-a,1010,1800,10,1100);
  z=1.1;cx=525;cy=1235+shake(u,.95,.35,14)+shake(u,2.35,.35,14)}
 else if(i===4){// hide! Gullu chooses one small flower
  const q=sm((u-.25)/.45),sh=u>.7?Math.min(1,(u-.7)*1.6)*5:.6,sl=1.75;o=pond(t,1400);
  const fx=430;const tr=Math.sin(u*38)*(u>.9?3:0);
  // friends behind Gullu
  o+=K({X:lerp(560,238,q),Y:1712,S:.5,lean:lerp(0,-3,q),jump:Math.sin(PI*q)*70,...(q<1?{...runPose(u,-1),oh:false}:{aL:96,bL:146,aR:88,bR:150,gx:15,mood:'worry',tilt:-7+tr*.4,closed:u>1.75&&u<2.1})},t);
  o+=gullu({x:fx+tr,y:1770,s:.86,ear:q<1?20:-14,jump:hops(u,[.1,1.78],40,.3),tx:20,ty:-330,cx:-90,cy:-210,blink:u>.8,legs:0,tail:Math.sin(u*20)*8});
  const chx=fx+lerp(240,0,q),chy=lerp(1760,1770-575*.86+18,q)-Math.sin(PI*q)*150;o+=chiku({x:chx+tr,y:chy,s:.7,hL:[-70,-330],hR:[70,-330],fL:[-60,0],fR:[60,0],oh:true,gx:9,jump:hops(u,[1.78],46,.3),tail:Math.sin(u*9)*14}).replace(/^<ellipse[^>]*>/,'');
  // the tiny flower Gullu holds in front of himself
  o+=`<g transform="translate(${fx+20+tr} ${1770-330*.86}) rotate(${Math.sin(u*9)*6})"><path d="M0 110 V-10" stroke="${C.ink}" stroke-width="17" stroke-linecap="round"/><path d="M0 110 V-10" stroke="#3FA85A" stroke-width="8" stroke-linecap="round"/>${[0,72,144,216,288].map(a=>`<ellipse cx="0" cy="-32" rx="20" ry="27" transform="rotate(${a})" fill="#FFF9EA" stroke="${C.ink}" stroke-width="6"/>`).join('')}<circle r="17" fill="#FFC22E" stroke="${C.ink}" stroke-width="6"/></g>`;
  // the reeds shake, and one enormous flipper comes out
  const e=u-1.4;o+=reeds(t,960,1760,640,9,330,sh,21);if(e>0){const l=u<sl?1-Math.pow(cl(e/.35),2):0;o+=`<g transform="translate(${lerp(960,850,cl(e/.3))} 1800) scale(-1.25 1.25)">${flipper(l)}</g>`}
  o+=reeds(t,1010,1830,560,8,330,sh,33)+splat(u-sl,650,1815,12,1050);
  z=lerp(1.08,1.12,sm(u/2.4));cx=lerp(520,560,sm((u-.6)/1));cy=1230+shake(u,sl,.4,17)}
 else if(i===5){// giant flippers... tiny duckling
  const w=u<1.45,q=sm((u-1.45)/.5);o=pond(t,1700);const y=1720;
  const rl=u<.1?1-u/.1:0,l2=u>.35&&u<.75?Math.sin(PI*Math.pow((u-.35)/.4,.8)):0;
  o+=gullu({x:120,y:1690,s:.72,ear:u>1.9?14+Math.sin(u*8)*8:-12,tx:-70,ty:-150,cx:-120,cy:-240,gx:9,gy:8,blink:u<1.75,mouth:u>2.1?.6:0,tilt:u>1.9?6:0});
  o+=K({X:lerp(225,315,q),Y:1800,S:.48,...(u<1.8?{aL:96,bL:146,aR:96,bR:146,mood:'worry',gx:15,gy:8}:keys(u-1.8,[[0,{aL:96,bL:146,aR:96,bR:146,gx:15,gy:12}],[.15,{aL:70,bL:120,aR:70,bR:120,gx:15,gy:13,oh:true,tilt:6},.16],[.85,{aL:24,bL:12,aR:40,bR:30,gx:15,gy:13,tilt:11},.25]]))},t);
  o+=burst(u-1.62,790,1470,12,360,['#FFD23F','#fff','#FF6FA3','#5ED6F2']);
  const hop=hops(u,[2.2,2.82],60,.34);
  o+=reeds(t,1090,1740,560,8,260,1,33)+fduck({x:760,y,s:1.05,f:-1,nb:u<1.44,a:rl,b:l2,jump:hop,mouth:(u>2.18&&u<2.45)||(u>2.82&&u<3.1)?1:0,wing:hop>0?50+Math.sin(u*40)*30:0,blink:u>1.95&&u<2.05});
  o+=splat(u-.1,560,1765,14,900)+splat(u-.75,600,1745,14,900);
  // reeds in front hide who is wearing them, then they part like a curtain
  {const op=Math.pow(cl((u-1.42)/.4),1.5);if(op<1)o+=g(`rotate(${-op*70} 700 1810) translate(${-op*260} ${op*300})`,reeds(t,735,1812,470,7,150,w?4:1,51))+g(`rotate(${op*70} 900 1810) translate(${op*300} ${op*300})`,reeds(t,905,1815,500,9,230,w?4:1,61)+reeds(t,850,1835,360,8,250,w?4:1,71))}
  z=lerp(2.0,1.13,q);cx=lerp(640,565,q);cy=lerp(1640,1270,q)+shake(u,.1,.3,8)+shake(u,.75,.3,8)}
 else if(i===6){// she laughs; the duckling is very proud
  o=pond(t,1700);const la=u<1.6;const m=u>1.3&&u<2.0?{a:Math.max(0,Math.sin(PI*(u-1.3)/.25))*(u<1.55?1:0),b:u>1.55&&u<1.8?Math.sin(PI*(u-1.55)/.25):0}:{a:0,b:0};
  o+=reeds(t,1090,1740,560,8,260,0,33)+chiku({x:905,y:1610,s:.72,hL:la?[-120,-330]:[-60,-300],hR:la?[160,-440]:[60,-300],mouth:la?1:.3,happy:la,jump:la?Math.abs(Math.sin(u*10))*36:0,gx:-7,gy:9,tail:Math.sin(u*8)*14});
  o+=splat(u-1.55,520,1840,8,800)+splat(u-1.8,540,1840,8,800);
  o+=K({X:330,Y:1800,S:.56,...keys(u,[[0,{aL:120,bL:150,aR:120,bR:150,oh:false,gx:14,gy:12,hL:4,hR:4}],[.2,{aL:96,bL:112,aR:96,bR:112,gx:14,gy:12,tilt:6},.18],[1.0,{aL:60,bL:-56,aR:60,bR:-56,laugh:true,tilt:-6},.2],[1.95,{aL:26,bL:12,aR:84,bR:60,gx:15,gy:13,tilt:8},.2],[2.9,{aL:132,bL:164,aR:112,bR:150,tilt:-5,gx:6},.2],[3.35,{aL:60,bL:-52,aR:60,bR:-52,laugh:true},.2]]),jump:(u>1.0&&u<1.9)||u>3.35?Math.abs(Math.sin(u*12))*26:hops(u,[.1],50,.32)},t);
  o+=fduck({x:800,y:1812,s:.98,f:-1,...m,jump:hops(u,[3.3],70,.36),mouth:(u>1.28&&u<1.6)?1:0,wing:u>3.25?50+Math.sin(u*40)*30:Math.max(0,Math.sin(u*5))*20,blink:bkk(t,.8),rot:la?0:Math.sin(u*4)*2});
  // a little arrow of attention: sparkle on the flippers when she names them
  if(u>2.55&&u<3.3)o+=star5(600+Math.sin(u*9)*4,1700,26*Math.sin(PI*(u-2.55)/.75),'#fff',5)+star5(560,1735,18*Math.sin(PI*(u-2.55)/.75),'#FFD23F',5);
  z=lerp(1.06,1.12,sm(u/3.6));cx=lerp(545,565,sm((u-1.8)/.8));cy=lerp(1230,1290,sm((u-1.8)/.8))}
 else if(i===7){// the parade: slap, slap, slap
  const P=.485,sx=2400+u*430,m=march(u,P);o=pond(t,sx);const st=Math.sin(u/P*PI),sg=Math.abs(st);
  // new prints appear behind the duckling
  for(let k=0;k<9;k++){const x=840-(sx-(2400+k*P*430)) ;if(u>k*P-.02&&x>-300)o+=print_(x-30,1895+(k%2?18:-16),.52,90,.4)}
  const hit=u>2.0,eb=hit&&u<2.45;
  o+=gullu({x:120,y:1690,s:.72,jump:sg*34,rot:st*5,legs:st*16,ear:sg*20,tx:-170-sg*30,ty:-150-sg*70,cx:-150,cy:-240,mouth:talk('e',t)*1.0+.1,gx:8,tail:st*18});
  o+=chiku({x:670,y:1700,s:.84,jump:sg*46,rot:-st*6,hL:eb?[-120,-400]:[-150,-130-st*60],hR:eb?[120,-400]:[150,-130+st*60],fL:[-78,-Math.max(0,st)*50],fR:[78,-Math.max(0,-st)*50],mouth:hit?0:.8,oh:hit&&u<2.7,gx:hit?0:8,tail:st*16});
  if(hit){const q=backE(cl((u-2.0)/.14)),yy=1700-sg*46,dr=(u-2)*30;o+=`<g transform="translate(670 ${yy}) rotate(${-st*6}) scale(${.84*q} ${.84*q}) translate(0 -330)"><path d="M-128 -40 C-140 -130 -60 -150 0 -132 C70 -154 146 -120 126 -30 C150 40 104 70 92 ${96+dr} C82 ${70+dr*.4} 66 74 50 62 C40 ${110+dr*1.4} 18 ${112+dr*1.4} 12 66 C-20 84 -44 72 -58 ${84+dr} C-80 ${70+dr*.5} -96 60 -106 40 C-140 20 -124 -10 -128 -40 Z" fill="${C.mud2}" stroke="${C.ink}" stroke-width="7"/>${bkk(t,.1)||u<2.2?`<path d="M-72 -28 h44 M28 -28 h44" stroke="${C.ink}" stroke-width="9" stroke-linecap="round"/>`:`<ellipse cx="-50" cy="-28" rx="25" ry="29" fill="#fff" stroke="${C.ink}" stroke-width="6"/><ellipse cx="50" cy="-28" rx="25" ry="29" fill="#fff" stroke="${C.ink}" stroke-width="6"/><circle cx="-47" cy="-26" r="13" fill="${C.ink}"/><circle cx="53" cy="-26" r="13" fill="${C.ink}"/>`}<path d="M-46 -84 q22 -18 40 -8" stroke="#B98055" stroke-width="9" fill="none" stroke-linecap="round"/></g>`}
  o+=K({X:370,Y:1830,S:.5,lean:st*7,tilt:-st*6,jump:sg*30,aL:20+st*12,bL:14+st*34,aR:20-st*12,bR:14-st*34,hL:st>0?26:4,kL:st>0?-16:0,hR:st<0?26:4,kR:st<0?-16:0,laugh:u<2||u>2.35,oh:u>=2&&u<=2.35,gx:10},t);
  for(let k=0;k<7;k++)o+=splat(u-k*P-.0,990,1905,k===4?20:9,k===4?1400:950);
  o+=fduck({x:815,y:1890,s:.86,f:1,...m,jump:0,wing:24+st*18,mouth:.4+.4*sg});
  if(u>1.82&&u<2.04){const q=(u-1.82)/.2,[x,y]=arc(cl(q),1000,1800,670,1370,90);o+=`<circle cx="${x}" cy="${y}" r="58" fill="${C.mud2}" stroke="${C.ink}" stroke-width="7"/>`}
  z=1.02;cx=540;cy=1170+Math.abs(Math.cos(u/P*PI))*6}
 else{// one last stamp: right on the lens. The mud slides off and it is the first footprint again
  const S=.66;if(u<S){o=pond(t,3900)+reeds(t,150,1700,520,7,260,0,12)+reeds(t,980,1700,560,7,260,0,17);const q=cl((u-.28)/(S-.28));
   if(u<.3){const c=u/.3;o+=fduck({x:500,y:1760+Math.sin(PI*c)*14,s:1.2,f:1,a:0,b:0,mouth:.8,wing:20+Math.sin(u*40)*20})}
   else{const k=1+q*q*q*8,y=lerp(1600,1000,sm(q));o+=`<g transform="translate(540 ${y}) scale(${k})">${g(`translate(0 95) scale(${(1+q*1.6)/k})`,duck({x:-10,y:0,s:.95,dir:-1,baby:true,wing:70,mouth:1}).replace(/^<ellipse[^>]*>/,'').replace(/<g transform="rotate\([^)]*-?\d+ -70\)">.*?<\/g>/g,''))}</g>`+[-1,1].map(d=>`<path d="M${540+d*46*(1+q)} ${y+60} L${540+d*lerp(165,300,q)} ${y+lerp(150,120,q)}" stroke="${C.ink}" stroke-width="46" stroke-linecap="round"/><path d="M${540+d*46*(1+q)} ${y+60} L${540+d*lerp(165,300,q)} ${y+lerp(150,120,q)}" stroke="#FF9A3C" stroke-width="32" stroke-linecap="round"/><g transform="translate(${540+d*lerp(165,300,q)} ${y+lerp(90,20,q)}) scale(${lerp(.75,3.6,q*q)}) rotate(${d*-8})"><path d="${WEB}" fill="${C.fl}" stroke="${C.ink}" stroke-width="9" stroke-linejoin="round"/><path d="${RIB}" stroke="${C.fl2}" stroke-width="12" stroke-linecap="round" fill="none"/></g>`).join('')}
   return cam(540,1180,1.02,0,o)}
  const e=u-S,k=e<.08?.55+.45*backE(e/.08):1,sl=Math.pow(cl((e-.24)/.44),2.2)*3300;
  o=shot0(.0,0);return o+`<g transform="translate(${540+shake(e,0,.2,14)} ${960+sl}) scale(${k})"><path d="${splatShape(1.25)}" fill="${C.mud2}" stroke="${C.ink}" stroke-width="12"/><path d="${splatShape(1.05)}" fill="${C.mud}"/><g transform="scale(4.4)"><path d="${WEB}" fill="${C.mud3}"/><path d="${WEB}" fill="#57331D" transform="translate(0 -4) scale(.92)"/><path d="${RIB}" stroke="${C.mud2}" stroke-width="13" stroke-linecap="round" fill="none"/></g></g>`}
 return cam(cx,cy,z,0,o)}
const FILM={w:1080,h:1920,fps:30,subtitle:(c,t)=>capSub(c,t),audio:{style:'mudstomp',bpm:124,birds:false},shots,draw};
const covT=(l,y,fs)=>`<g font-family="Fredoka" font-weight="700" font-size="${fs}" text-anchor="middle">${l.map(([s,c],i)=>`<text x="540" y="${y+i*fs*1.02}" fill="${c}" stroke="#1d1013" stroke-width="44" paint-order="stroke" stroke-linejoin="round">${s}</text>`).join("")}</g>`;
FILM.draw=(t)=>cam(540,1180,1.16,0,pond(12,1700))+g('translate(740 1800) scale(1.0)',fduck({x:150,y:0,s:1.7,f:-1,a:.75,b:0,mouth:1,wing:40}))+krishi2({X:300,Y:2180,S:.98,aL:30,bL:10,aR:112,bR:150,oh:true,gx:14,gy:10,tilt:6,mood:'worry'})+covT([['WHOSE','#FFF9EA'],['FEET?!','#FFD91F']],330,200);
