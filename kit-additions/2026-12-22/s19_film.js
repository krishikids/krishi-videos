// KG-001 Why Does Gullu Flap His Ears? Tuesday "Animals and nature". Educational.
// Learning objective: animals keep cool in different ways on a hot day: elephants flap their big ears and spray water on their bodies; dogs pant.
// Bob Krishi, new 'tropic' outfit (fits7.js). Gullu (recurring), puppy (recurring).
// Look: blazing hot afternoon yard, saffron-to-peach sky, big smiling sun with turning rays, shimmering heat lines, a shady tree, a blue water tub.
// Camera: wide hook with walk-in, punch-in on flapping ears, close-ups, a low angle for the spray, sun-ray iris transitions. Music: new 'savanna' (balafon + udu), 104 bpm.
const G=1730,KS=.5;FIT='tropic';HAIR='bob';BPM=104;
const shots=[
{d:3.6,title:'So hot',music:'play',vo:[[.25,'Oh! It is so hot today!','k',1.05]],sfx:[[.05,'whoosh'],[.4,'step'],[.8,'step'],[1.2,'step'],[1.6,'step'],[2.6,'swish'],[3.0,'swish']]},
{d:4.2,title:'Flap flap',music:'play',vo:[[.6,'Gullu, why do you flap your ears?','k',1.0]],sfx:[[.1,'flap'],[.5,'flap'],[.9,'flap'],[1.3,'flap'],[2.6,'boing']]},
{d:5.2,title:'Like fans',music:'full',vo:[[.2,'My big ears are like fans. They help me cool down!','e',.95]],sfx:[[2.6,'flap'],[2.95,'flap'],[3.3,'flap'],[3.65,'flap'],[4.4,'twinkle']]},
{d:3.6,title:'Too small',music:'play',vo:[[.3,'My ears are too small!','k',1.05]],sfx:[[.2,'flap'],[.6,'flap'],[1.9,'boing'],[2.5,'pop']]},
{d:4.3,title:'Puppy pants',music:'sneak',vo:[[.4,'The puppy pants to keep cool.','k',.95]],sfx:[[.1,'pant'],[1.9,'pant'],[3.2,'bark']]},
{d:4.6,title:'Spray',music:'full',vo:[[.3,'Elephants spray water to stay cool!','k',1.0]],sfx:[[.2,'slurp'],[1.7,'spray'],[2.6,'spray'],[3.6,'twinkle']]},
{d:3.6,title:'Splash',music:'full',vo:[[1.35,'Now I am cool too!','k',1.05]],sfx:[[.2,'spray'],[.45,'splash1'],[.6,'hop'],[2.6,'hop']]},
{d:4.6,title:'Recap',music:'play',vo:[[.3,'Flap, pant and spray!','k',.95],[2.3,'How do you stay cool?','k',1.0]],sfx:[[.3,'n1'],[.9,'n3'],[1.5,'n5'],[3.6,'tada']],style:'savanna'}];
const C={sky1:'#FFB347',sky2:'#FFE29A',sun:'#FFD23F',ground:'#E9B44C',ground2:'#D99A35',hill:'#F2C46B',leaf:'#3E9B4F',leaf2:'#2E7D3E',trunk:'#8A5A3C',tub:'#3F8FE0',water:'#8FD8FF',ink:'#1d1013'};
function yard(t,heat=1,cool=0,sun=1){let o=`<defs><linearGradient id="sk" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${mix(C.sky1,'#9FDBFF',cool)}"/><stop offset="1" stop-color="${mix(C.sky2,'#E8F7FF',cool)}"/></linearGradient></defs><rect x="-500" y="-500" width="2100" height="2900" fill="url(#sk)"/>`;
 // sun with turning rays and a sleepy smile
 const sx=860,sy=600+(1-sun)*2000,R=104+Math.sin(t*3)*5;o+=`<g transform="translate(${sx} ${sy})"><g transform="rotate(${t*25})">${[...Array(12).keys()].map(i=>`<path transform="rotate(${i*30})" d="M-16 ${-R-24} L0 ${-R-78-(i%2)*24} L16 ${-R-24} Z" fill="#FFB020" stroke="${C.ink}" stroke-width="5"/>`).join('')}</g><circle r="${R}" fill="${C.sun}" stroke="${C.ink}" stroke-width="8"/><path d="M-44 -14 q14 -14 28 0 M16 -14 q14 -14 28 0 M-30 26 q30 26 60 0" fill="none" stroke="${C.ink}" stroke-width="7" stroke-linecap="round"/><circle cx="-56" cy="14" r="14" fill="#FF8A5B" opacity=".6"/><circle cx="56" cy="14" r="14" fill="#FF8A5B" opacity=".6"/></g>`;
 o+=`<path d="M-500 1330 Q-100 1170 300 1290 Q650 1160 1000 1270 Q1300 1200 1600 1300 V1500 H-500 Z" fill="${C.hill}" stroke="${C.ink}" stroke-width="6" opacity=".9"/>`;
 o+=`<rect x="-500" y="1320" width="2100" height="1200" fill="${C.ground}"/>`;for(let k=0;k<14;k++){const x=-300+k*130+rnd(k)*40,y=1400+rnd(k+9)*480;o+=`<path d="M${x} ${y} l-14 -34 M${x+10} ${y} l2 -42 M${x+20} ${y} l16 -32" stroke="${C.ground2}" stroke-width="7" stroke-linecap="round"/>`}
 // heat shimmer lines
 if(heat>0)for(let k=0;k<5;k++){const x=100+k*210,y=1180-((t*120+k*90)%260);o+=`<path d="M${x} ${y} q16 -20 0 -40 t0 -40" fill="none" stroke="#fff" stroke-width="7" stroke-linecap="round" opacity="${.45*heat*Math.sin(PI*(((t*120+k*90)%260)/260))}"/>`}
 return o}
const tree=(t,x=150)=>`<g transform="translate(${x} 0)"><path d="M-40 1400 L-26 980 Q0 940 26 980 L40 1400 Z" fill="${C.trunk}" stroke="${C.ink}" stroke-width="8"/><g transform="rotate(${Math.sin(t*1.5)*1.5} 0 900)">${[[-150,860,150],[40,760,190],[170,900,140],[-40,980,150],[-200,1000,110],[160,1040,110]].map(([dx,dy,r])=>`<circle cx="${dx}" cy="${dy}" r="${r}" fill="${C.leaf}" stroke="${C.ink}" stroke-width="7"/>`).join('')}${[[-120,840],[60,720],[150,900],[-30,950]].map(([dx,dy])=>`<circle cx="${dx}" cy="${dy}" r="42" fill="#5DBB63" opacity=".8"/>`).join('')}</g></g><ellipse cx="${x+40}" cy="1760" rx="360" ry="90" fill="#7A5A20" opacity=".28"/>`;
const tub=(x,y,lv=1,s=1)=>`<g transform="translate(${x} ${y}) scale(${s})"><path d="M-130 -90 L-110 20 Q0 44 110 20 L130 -90 Z" fill="${C.tub}" stroke="${C.ink}" stroke-width="8"/><ellipse cx="0" cy="-90" rx="130" ry="26" fill="${C.water}" stroke="${C.ink}" stroke-width="7"/><ellipse cx="${-30+Math.sin(lv*9)*10}" cy="-92" rx="40" ry="7" fill="#fff" opacity=".7"/><path d="M-120 -40 Q0 -20 120 -40" fill="none" stroke="#2C6FB8" stroke-width="8"/></g>`;
// big leaf fan held in her hand
const fan=(x,y,r)=>`<g transform="translate(${x} ${y}) rotate(${r})"><path d="M0 0 L0 -60" stroke="${C.trunk}" stroke-width="10" stroke-linecap="round"/><path d="M0 -50 C-70 -80 -80 -190 0 -230 C80 -190 70 -80 0 -50 Z" fill="#4CC35A" stroke="${C.ink}" stroke-width="7"/><path d="M0 -60 V-220 M0 -110 l-34 -24 M0 -150 l34 -24 M0 -110 l34 -24 M0 -150 l-34 -24" stroke="#2E7D3E" stroke-width="5" fill="none"/></g>`;
// water drops spraying along an arc from (x0,y0) toward (x1,y1)
function sprayArc(u,x0,y0,x1,y1,h,n=16,dur=1.2){if(u<0||u>dur+.5)return'';let o='';for(let i=0;i<n;i++){const q=((u*1.6)-i*.05);if(q<0||q>1)continue;const [x,y]=arc(q,x0+Math.sin(i*7)*8,y0,x1+Math.sin(i*3)*70,y1+Math.cos(i*5)*40,h);const r=10+rnd(i)*12;o+=`<path transform="translate(${x} ${y}) scale(${r/12})" d="M0 12 C-9 12 -11 3 -8 -3 L0 -20 L8 -3 C11 3 9 12 0 12 Z" fill="${C.water}" stroke="${C.ink}" stroke-width="${30/r}"/>`}return o}
const wind=(u,x,y,dir=-1)=>[0,1,2].map(k=>{const q=(u*2.2+k/3)%1;return `<path d="M${x+dir*q*220} ${y-60+k*60} q${dir*40} -20 ${dir*90} 0" fill="none" stroke="#fff" stroke-width="10" stroke-linecap="round" opacity="${.85*Math.sin(PI*q)}"/>`}).join('');
const K=(p,t)=>krishi2({S:KS,Y:G,talk:talk('k',t),...p,closed:p.closed||(!p.oh&&!p.happyEyes&&!p.laugh&&((t*.43)%1)<.05)});
const E=(p,t)=>gullu({y:G,s:.62,mouth:talk('e',t),blink:((t*.5+.2)%1)<.05,...p});
const D=(p,t)=>puppy({y:G+40,s:.44,blink:((t*.4+.6)%1)<.05,...p});
// puppy tongue for panting (drawn on top of the puppy's mouth)
const tongue=(x,y,s,q)=>`<g transform="translate(${x} ${y}) scale(${s})"><path d="M-22 0 Q-24 ${46+q*26} 0 ${52+q*26} Q24 ${46+q*26} 22 0 Z" fill="#FF7F9A" stroke="${C.ink}" stroke-width="6"/><path d="M0 8 V${36+q*20}" stroke="#D9536F" stroke-width="5"/></g>`;
const icon=(u,x,y,kind,label,col)=>{if(u<0)return'';const k=backE(cl(u/.3));let g='';
 if(kind==='ear')g=`<clipPath id="ci1"><circle r="92"/></clipPath><g clip-path="url(#ci1)">${gullu({x:0,y:150,s:.36,ear:Math.sin(u*14)*26,squint:true})}</g>`;
 else if(kind==='tongue'){const pq=Math.abs(Math.sin(u*9));g=`<clipPath id="ci2"><circle r="92"/></clipPath><g clip-path="url(#ci2)">${puppy({x:0,y:110,s:.4,mouth:.6})}${tongue(-2,110-232*.4+6,.44,pq)}</g>`}
 else g=[[-30,-20],[20,-40],[10,20]].map(([a,b])=>`<path transform="translate(${a} ${b}) scale(1.6)" d="M0 12 C-9 12 -11 3 -8 -3 L0 -20 L8 -3 C11 3 9 12 0 12 Z" fill="${C.water}" stroke="${C.ink}" stroke-width="4"/>`).join('');
 return `<g transform="translate(${x} ${y}) scale(${k})"><circle r="98" fill="#fff" stroke="${col}" stroke-width="14"/>${g}<text y="150" text-anchor="middle" font-family="Poppins, sans-serif" font-weight="700" font-size="54" fill="${col}" stroke="#fff" stroke-width="12" paint-order="stroke">${label}</text></g>`};
function draw(t,s,u){const i=TL.indexOf(s);let o='',z=1,cx=540,cy=960,r=0;
 if(i===0){// hook: Krishi trudges in from the left, fanning herself with a big leaf; sun pulses; heat lines rise
  o+=yard(t,1.3)+tree(t,-40)+tub(900,1745)+E({x:760,ear:Math.sin(t*2)*6,squint:true,tx:-40,ty:-150},t);
  const X=lerp(-80,330,sm(u/1.9)),walking=u<1.9;const fanA=Math.sin(u*14)*22;
  const k={X,...(walking?{...walkPose(u),aL:20+Math.sin(u*8.5)*14,bL:10,aR:105,bR:150+fanA}:keys(u,[[1.9,{aL:30,bL:40,aR:105,bR:150,hL:6,hR:6,tilt:-6,lean:-3,oh:true}],[2.5,{aL:150,bL:230,aR:105,bR:150,hL:10,hR:4,tilt:8,lean:4,sad:true}]])),...(u>2.5?{bR:150+fanA}:{})};
  o+=K(k,t);const [px,py]=palm(k,'R');o+=fan(px,py,-30+(k.bR-150)*.9);
  o+=word(u-2.6,'HOT!',330,790,130,'#FF5A3C',-8,.9);z=lerp(1.25,1.05,sm(u/2.4));cx=lerp(330,460,sm(u/2.4));cy=lerp(1200,1080,sm(u/2.4))}
 else if(i===1){// Gullu flaps his ears hard; wind blows Krishi's fan; she drops her arm, points and asks
  const fl=Math.sin(u*14)*32;o+=yard(t,1)+tree(t,-40)+tub(900,1745)+E({x:760,ear:fl,squint:u<1.2,tx:-60+Math.sin(u*3)*30,ty:-170,jump:bob(u,1.5)*8,legs:Math.sin(u*3)*4},t);
  o+=wind(u,560,1250,-1);
  const k={X:320,...keys(u,[[0,{aL:105,bL:150,aR:105,bR:150,hL:4,hR:4,gx:14,oh:true,lean:-4}],[.5,{aL:40,bL:60,aR:96,bR:96,hL:4,hR:8,gx:16,gy:-4,tilt:-6,lean:-6}],[2.4,{aL:150,bL:200,aR:96,bR:90,hL:12,kL:-20,hR:4,gx:16,tilt:6}],[3.4,{aL:60,bL:120,aR:60,bR:120,hL:4,hR:4,gx:14,tilt:-8,turn:6}]]),jump:hops(u,[2.4],50,.45)};
  o+=K(k,t);const [px,py]=palm(k,'L');if(u<.5)o+=fan(...palm(k,'R'),-20);else o+=fan(px+lerp(0,-60,cl((u-.5)/.3)),Math.min(1735,py+lerp(0,500,cl((u-.5)/.4))),lerp(-20,-95,cl((u-.5)/.4)));
  z=lerp(1,1.18,sm((u-.2)/1.2));cx=lerp(540,640,sm(u/1.4));cy=lerp(1100,1240,sm(u/1.4))}
 else if(i===2){// close-up on Gullu: ears spread wide like fans, then a big flap that blows Krishi's fringe; he smiles
  const fl=u<2.5?lerp(0,-30,sm(u/.6))+Math.sin(u*3)*6:Math.sin((u-2.5)*18)*34;o+=yard(t,.7)+tub(940,1745)+E({x:740,ear:fl,squint:u>4.2,tx:lerp(-100,60,sm((u-.4)/1)),ty:lerp(-170,-260,sm((u-.4)/1)),cx:30,cy:-220,jump:hops(u,[4.2],40,.45),legs:u>4.2?Math.sin(u*12)*10:0},t);
  if(u>2.5)o+=wind(u,480,1180,-1);
  o+=K({X:330,...keys(u,[[0,{aL:60,bL:120,aR:60,bR:120,hL:4,hR:4,gx:16,gy:-6,tilt:-6}],[2.6,{aL:30,bL:20,aR:30,bR:20,hL:4,hR:4,gx:14,closed:true,lean:-8,tilt:-10,laugh:true}],[4.2,{aL:150,bL:200,aR:150,bR:200,hL:16,kL:-20,hR:16,kR:-20,happyEyes:true,lean:-2}]]),jump:hops(u,[4.2],60,.45)},t);
  // ear "fan" arrows
  if(u>.8&&u<2.4){const q=cl((u-.8)/.3);o+=`<g opacity="${q}"><path d="M${740-260} 1260 q-60 -40 -40 -110" fill="none" stroke="#fff" stroke-width="12" stroke-linecap="round"/><path d="M${740+260} 1260 q60 -40 40 -110" fill="none" stroke="#fff" stroke-width="12" stroke-linecap="round"/></g>`}
  z=lerp(1.12,1.08,sm(u/5));cx=lerp(560,545,sm(u/5));cy=lerp(1300,1290,sm(u/5))}
 else if(i===3){// Krishi tries: hands at her ears, flapping fast, hopping; Gullu laughs
  const fl=Math.sin(u*22)*28;o+=yard(t,.8)+tree(t,-40)+tub(900,1745);
  o+=E({x:780,ear:u>1.9?Math.sin(u*10)*14:-10,squint:u>1.9,tx:-140+Math.sin(u*9)*20,ty:-300,jump:u>1.9?bob(u,2.4)*18:0,tilt:u>1.9?Math.sin(u*9)*5:0},t);
  o+=K({X:360,...keys(u,[[0,{aL:150,bL:215+fl,aR:150,bR:215-fl,hL:6,hR:6,gx:0,gy:-6,oh:true}],[1.9,{aL:150,bL:215,aR:150,bR:215,hL:4,hR:4,sad:true,tilt:-10,mood:'worry'}],[2.5,{aL:30,bL:-10,aR:30,bR:-10,hL:4,hR:4,laugh:true,tilt:8,lean:3}]]),jump:u<1.9?bob(u,2.6)*36:0,sx:1+Math.sin(u*22)*.004},t);
  if(u<1.9)o+=wind(u,250,1080,-1);o+=word(u-2.4,'Tiny!',380,800,110,'#7C5CFF',8,.9);
  z=1.18;cx=520;cy=1230}
 else if(i===4){// the puppy lies in the tree shade, tongue out, panting; Krishi crouches down to look, then pants too
  o+=yard(t,.6)+tree(t,150);const pq=Math.abs(Math.sin(u*9));const dx=420,dy=G+40,ps=.62;
  o+=D({x:dx,y:dy,s:ps,mouth:.5+pq*.3,ear:-6,tail:Math.sin(u*6)*16,sy:1+pq*.03,gx:-6},t);o+=tongue(dx-2,dy-232*ps+6,ps*1.1,pq);
  o+=[0,1].map(k=>{const q=(u*1.8+k/2)%1;return `<circle cx="${dx-40-q*60}" cy="${dy-150-q*40}" r="${12+q*14}" fill="#fff" opacity="${.6*(1-q)}"/>`}).join('');
  o+=K({X:760,...keys(u,[[0,{aL:60,bL:130,aR:60,bR:130,hL:4,hR:4,gx:-16,gy:10,turn:-8}],[1.0,{aL:96,bL:96,aR:30,bR:40,hL:4,hR:10,gx:-16,gy:14,turn:-10,lean:-8,tilt:-8}],[2.6,{aL:20,bL:-20,aR:20,bR:-20,hL:4,hR:4,gx:-14,gy:12,lean:-12,tilt:-10,oh:true}],[3.4,{aL:60,bL:100,aR:60,bR:100,hL:6,hR:6,oh:true,gx:0,gy:0}]]),jump:u>3.4?bob(u,4)*10:0},t);
  z=lerp(1.3,1.38,sm(u/4.3));cx=lerp(580,600,sm(u/4.3));cy=1380}
 else if(i===5){// Gullu dips his trunk in the tub, lifts it high and sprays water over his own back; low angle
  o+=yard(t,.5,0)+tub(900,1745);const up=sm((u-1.0)/.6);
  o+=E({x:700,ear:u>1.6?Math.sin(u*10)*16:-6,squint:u>1.7,tx:lerp(170,-40,up),ty:lerp(-70,-600,up),cx:lerp(110,-140,up),cy:lerp(-160,-420,up),tilt:lerp(4,-4,up),sy:u<.9?1+Math.sin(u*20)*.01:1},t);
  if(u>1.6){const tx=700+lerp(170,-40,1)*.62,ty=G+lerp(-70,-600,1)*.62;o+=sprayArc(u-1.6,tx,ty,820,G-200,280,18,1.6)+sprayArc(u-1.7,tx,ty,640,G-210,240,14,1.4)}
  o+=K({X:310,...keys(u,[[0,{aL:20,bL:30,aR:20,bR:30,hL:4,hR:4,gx:18,turn:6}],[1.6,{aL:150,bL:200,aR:150,bR:200,hL:14,kL:-30,hR:14,kR:-30,oh:true,gx:16,gy:-8}],[3.0,{aL:100,bL:60,aR:110,bR:50,hL:4,hR:4,happyEyes:true,tilt:-6}]]),jump:hops(u,[1.7,2.4],50,.45)},t);
  z=lerp(1.0,1.08,sm(u/4.6));cx=560;cy=lerp(1060,1160,sm(u/4.6))}
 else if(i===6){// the trunk turns: a gentle shower lands on Krishi; she squeals, jumps, spins in the drops
  o+=yard(t,.2,.5)+tub(900,1745);const tx=700-150*.62,ty=G-560*.62;
  o+=E({x:700,ear:Math.sin(u*10)*14,squint:true,tx:-150,ty:-560,cx:-160,cy:-380,jump:hops(u,[2.0],30,.45)},t);
  o+=sprayArc(u-.05,tx,ty,330,G-560,160,22,1.4);if(u>.3&&u<2.2)o+=drops((u-.3)%.5,330,G-620,14,700)+drops((u-.55)%.5,330,G-600,10,560);
  const sp=u>1.4&&u<2.6?(u-1.4)/1.2*360:0;const k={X:330,...keys(u,[[0,{aL:60,bL:100,aR:60,bR:100,hL:4,hR:4,gx:14,gy:-10}],[.45,{aL:150,bL:220,aR:150,bR:220,hL:18,kL:-30,hR:18,kR:-30,laugh:true}],[2.6,{aL:150,bL:180,aR:150,bR:180,hL:10,hR:10,happyEyes:true}]]),jump:hops(u,[.5,2.6],70,.5)};
  o+=sp?spinAt(k,Math.sin(sp*PI/180)*12,K({...k,...dance(u,1,.3)},t)):K(k,t);
  o+=word(u-.45,'SPLASH!',640,820,130,'#3F8FE0',-6,.8);z=lerp(1.2,1.08,sm(u/3.6));cx=lerp(420,520,sm(u/3.6));cy=1200}
 else{// recap: under the shady tree, three pop-up badges; Krishi sits cross-legged sipping water, then waves to us
  o+=yard(t,0,.35,0)+tree(t,150)+tub(940,1760,1,.8);o+=D({x:560,y:G+50,mouth:.3,tail:Math.sin(u*10)*24,ear:6},t);
  o+=E({x:880,s:.5,ear:Math.sin(u*5)*16,squint:true,tx:-120,ty:-300,y:G+20},t);
  o+=icon(u-.3,220,620,'ear','Flap','#7C5CFF')+icon(u-.9,540,620,'tongue','Pant','#FF5A7A')+icon(u-1.5,860,620,'water','Spray','#2F7BE0');
  const k={X:260,seat:'cross',...keys(u,[[0,{aL:110,bL:170,aR:40,bR:60,gx:10,gy:-10,tilt:-4}],[2.2,{aL:30,bL:40,aR:150,bR:170+Math.sin(u*12)*25,happyEyes:true,tilt:-8}],[3.6,{aL:150,bL:200,aR:150,bR:200,laugh:true,tilt:6}]])};
  o+=K(k,t);if(u<2.2){const [px,py]=palm(k,'L');o+=`<g transform="translate(${px} ${py+140*KS})"><path d="M-30 -60 L-24 10 Q0 18 24 10 L30 -60 Z" fill="#fff" stroke="${C.ink}" stroke-width="6"/><rect x="-26" y="-34" width="52" height="34" fill="${C.water}"/></g>`}
  z=lerp(1.0,1.05,sm(u/4.6));cy=lerp(1020,990,sm(u/4.6))}
 const st=z!==1||r?cam(cx,cy,z,r,o):o;
 // transition: a sun-ray iris closes and opens (under half a second)
 let w='';const e=s.d-u,q=e<.2?1-e/.2:u<.2&&i?1-u/.2:0;if(q>0){const R=lerp(1400,0,q);w=`<path fill-rule="evenodd" d="M-200 -200 H1300 V2200 H-200 Z M${540-R} 960 a${R} ${R} 0 1 0 ${2*R} 0 a${R} ${R} 0 1 0 ${-2*R} 0 Z" fill="#FFB020"/>`}
 return st+w}
const FILM={w:1080,h:1920,fps:30,capY:t=>360,subStroke:C.ink,subSize:64,subWrap:22,audio:{style:'savanna',bpm:104},shots,draw};
