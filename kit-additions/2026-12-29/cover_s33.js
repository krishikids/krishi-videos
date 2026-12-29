// KG-017 PAPA COMEDY: "The Nap Time Escape"
// Krishi is asleep at last. Papa only has to leave the room. He steps on the squeaky duck, she holds his hand in her sleep, he leaves Teddy in his place,
// and tiptoes out... with Krishi and Puppy tiptoeing right behind him. In the hallway: "I did it!" "We did it!" Later Papa sleeps in the little bed,
// Krishi tiptoes out, and SQUEAK. Structure: a secret mission with one big surprise. Ending: twist, the roles swap. Never reuse the story.
const G=1790,KS=.5;FIT='moonpj';HAIR='bob';BPM=104;
const shots=[
{d:2.8,title:'Squeak',music:'stop',vo:[[.62,'Please do not wake *up!*','p',.95]],sfx:[[0,'ducky'],[.3,'boing'],[2.4,'tip']]},
{d:2.6,title:'Hand',music:'sneak',vo:[[1.05,'Papa, stay.','k',.92]],sfx:[[.05,'tip'],[.4,'tip'],[.82,'pop'],[.86,'boing'],[2.1,'strain']]},
{d:3.2,title:'Teddy',music:'sneak',vo:[[.95,'Here is *Teddy.*','p',1.0]],sfx:[[.1,'swish'],[1.95,'pop'],[2.15,'flump'],[2.7,'twinkle']]},
{d:2.4,title:'Peek',music:'sneak',vo:[],sfx:[[.05,'tip'],[.42,'tip'],[.8,'tip'],[1.0,'rustle'],[1.18,'boing'],[1.5,'tip'],[1.9,'tip']]},
{d:3.0,title:'Tiptoe train',music:'sneak',vo:[[.5,'Almost there!','p',.95]],sfx:[[0,'tip'],[.33,'tip'],[.66,'tip'],[1.65,'tip'],[2.0,'tip'],[2.32,'tip'],[2.6,'doorc']]},
{d:5.0,title:'We did it',music:'full',vo:[[.28,'I did it!','p',1.05],[1.78,'We did it!','k',1.0]],sfx:[[.05,'pop'],[1.5,'whoosh'],[2.75,'scratch'],[2.8,'boing'],[3.7,'bark']]},
{d:2.4,title:'Papa sleeps',music:'sneak',vo:[[.95,'Good night, Papa.','k',.95]],sfx:[[.05,'snore'],[.6,'patpat'],[1.95,'tip']]},
{d:3.2,title:'Squeak again',music:'stop',vo:[[1.25,'Please do not wake up!','k',1.0]],sfx:[[0,'tip'],[.3,'tip'],[.62,'ducky'],[.75,'boing']]}];
const C={ink:'#1d1013',wall:'#6E83DD',wall2:'#7F93E6',floor:'#4A4C9C',fl2:'#41438C',hall:'#FFB9A0',hall2:'#FFC8B2',hf:'#B5543F',wood:'#F2A65A',wd2:'#D98A3D',q1:'#22B8A8',q2:'#FFD23F'};
const bk=(t,o=.4)=>((t*.43+o)%1)<.05;
const K=(p,t)=>krishi2({S:KS,Y:G,talk:talk('k',t),...p,closed:p.closed||(!p.oh&&!p.happyEyes&&!p.laugh&&!p.nb&&bk(t))});
const Kd=(p,t)=>krishiS({S:KS,Y:G,talk:talk('k',t),...p,closed:p.closed||bk(t)});
const P=(p,t)=>papa({s:.72,talk:talk('p',t),...p,closed:p.closed||(!p.oh&&!p.happyEyes&&!p.nb&&bk(t,.6))});
const PU=(p,t)=>puppy({s:.6,blink:bk(t,.1),...p});
const starw=(x,y,r,c)=>`<path transform="translate(${x} ${y}) scale(${r})" d="M0 -10 L3 -3 L10 -2 L5 3 L6 10 L0 6 L-6 10 L-5 3 L-10 -2 L-3 -3 Z" fill="${c}"/>`;
function room(t){let s=`<rect x="-900" y="-900" width="3000" height="2400" fill="${C.wall}"/>`;for(let k=0;k<18;k++)for(let r=0;r<8;r++)s+=starw(-860+k*170+(r%2)*85,-100+r*165,1.5,C.wall2);
 // round window with a sleepy evening sky
 s+=`<g transform="translate(620 905) scale(.78) translate(-620 -800)"><circle cx="620" cy="800" r="150" fill="#2C2F78" stroke="#fff" stroke-width="24"/><circle cx="620" cy="800" r="163" fill="none" ${Ik(7)}/><path d="M650 730 A62 62 0 1 0 690 826 A50 50 0 1 1 650 730 Z" fill="#FFE58A"/>${[[540,760],[560,860],[690,730],[620,900]].map(([x,y],i)=>`<circle cx="${x}" cy="${y}" r="${5+Math.sin(t*4+i*2)*2}" fill="#fff"/>`).join('')}<path d="M470 800 H770 M620 650 V950" stroke="#fff" stroke-width="13"/></g>`;
 // warm star lamp
 s+=`<circle cx="905" cy="1010" r="${190+Math.sin(t*3)*6}" fill="#FFE9A8" opacity=".28"/><rect x="820" y="1130" width="180" height="180" rx="14" fill="#FF8FA8" ${Ik(8)}/><circle cx="910" cy="1220" r="13" fill="#fff" ${Ik(5)}/><path d="M905 1130 V1075" stroke="${C.ink}" stroke-width="18"/><path transform="translate(905 1010) scale(7.2)" d="M0 -10 L3 -3 L10 -2 L5 3 L6 10 L0 6 L-6 10 L-5 3 L-10 -2 L-3 -3 Z" fill="#FFD84F" stroke="${C.ink}" stroke-width="1.1" stroke-linejoin="round"/>`;
 s+=`<rect x="-900" y="1290" width="3000" height="44" fill="#fff" ${Ik(7)}/><rect x="-900" y="1330" width="3000" height="1500" fill="${C.floor}"/>`;for(let k=0;k<8;k++)s+=`<path d="M-900 ${1390+k*k*9+k*48} H2100" stroke="${C.fl2}" stroke-width="7"/>`;
 return s+`<ellipse cx="560" cy="1770" rx="640" ry="190" fill="#F7A8C4" ${Ik(8)}/><ellipse cx="560" cy="1770" rx="560" ry="152" fill="none" stroke="#fff" stroke-width="13" stroke-dasharray="30 24"/>`}
// little bed seen from the front. (x,y)=pillow centre. who = svg drawn between pillow and quilt; lift = quilt pushed down
function bed(x,y,s,who,o={}){const Q=o.q??150,h=o.h||470,br=Math.sin((o.t||0)*2.4)*5;let q='';for(let r=0;r<7;r++)for(let c=-3;c<4;c++)q+=`<rect x="${c*88-44}" y="${Q+r*88-20}" width="88" height="88" fill="${(r+c)&1?C.q1:'#8FE3D6'}"/>`+((r+c)&1?starw(c*88,Q+r*88+24,1.9,C.q2):'');const id='qb'+(++UID);const d=`M-206 ${Q+16} Q-100 ${Q-26-br} 0 ${Q-6-br} Q100 ${Q-26-br} 206 ${Q+16} L214 ${h} H-214 Z`;
 return `<g transform="translate(${x} ${y}) scale(${s})"><ellipse cx="0" cy="${h+52}" rx="290" ry="26" fill="#14143a" opacity=".3"/><path d="M-236 ${h-10} V-150 Q-230 -262 0 -270 Q230 -262 236 -150 V${h-10} Z" fill="${C.wood}" ${Ik(9)}/><path transform="translate(0 -205) scale(3.6)" d="M0 -10 L3 -3 L10 -2 L5 3 L6 10 L0 6 L-6 10 L-5 3 L-10 -2 L-3 -3 Z" fill="${C.wd2}"/><rect x="-212" y="-120" width="424" height="${h+110}" rx="36" fill="#FFF9EF" ${Ik(8)}/><path d="M-176 -84 Q0 -128 176 -84 Q206 0 176 92 Q0 124 -176 92 Q-206 0 -176 -84 Z" fill="#fff" ${Ik(7)}/>${o.raw?'':who||''}<clipPath id="${id}"><path d="${d}"/></clipPath><g clip-path="url(#${id})">${q}</g><path d="${d}" fill="none" ${Ik(9)}/><path d="M-206 ${Q+16} Q-100 ${Q-26-br} 0 ${Q-6-br} Q100 ${Q-26-br} 206 ${Q+16} L206 ${Q+60} Q100 ${Q+22-br} 0 ${Q+42-br} Q-100 ${Q+22-br} -206 ${Q+60} Z" fill="#FFF3DC" ${Ik(8)}/>${o.over||''}<path d="M-246 ${h+40} V${h-60} Q-240 ${h-92} -206 ${h-92} H206 Q240 ${h-92} 246 ${h-60} V${h+40} Z" fill="${C.wood}" ${Ik(9)}/><path d="M-190 ${h-34} H190" stroke="${C.wd2}" stroke-width="13" stroke-linecap="round"/></g>`}
// Krishi's head on the pillow, in bed coordinates
const inBed=(p,t)=>krishi2({X:-8,Y:478,S:.42,ground:false,aL:20,bL:10,aR:20,bR:10,closed:true,...p,talk:talk('k',t)});
// a sleeve and a small hand that holds on (screen coordinates)
function hold(x0,y0,x1,y1){const mx=(x0+x1)/2+20,my=(y0+y1)/2+34,p=`M${x0} ${y0} Q${mx} ${my} ${x1} ${y1}`;const F=FITS[FIT];return `<path d="${p}" fill="none" stroke="${C.ink}" stroke-width="64" stroke-linecap="round"/><path d="${p}" fill="none" stroke="${skin}" stroke-width="52" stroke-linecap="round"/><path d="${p}" pathLength="100" fill="none" stroke="${C.ink}" stroke-width="82" stroke-dasharray="52 200"/><path d="${p}" pathLength="100" fill="none" stroke="${F.sleeve}" stroke-width="70" stroke-dasharray="49 200"/>`+
 `<circle cx="${x1}" cy="${y1}" r="37" fill="${skin}" ${Ik(7)}/>${[-24,-8,8,24].map(k=>`<path d="M${x1+6} ${y1+k} H${x1+40}" stroke="${C.ink}" stroke-width="22" stroke-linecap="round"/>`).join('')}${[-24,-8,8,24].map(k=>`<path d="M${x1+2} ${y1+k} H${x1+39}" stroke="${skin}" stroke-width="12" stroke-linecap="round"/>`).join('')}`}
const blk=(x,y,c,r=0)=>`<g transform="translate(${x} ${y}) rotate(${r})"><rect x="-34" y="-68" width="68" height="68" rx="10" fill="${c}" ${Ik(7)}/>${starw(0,-34,1.9,'#fff')}</g>`;
const ball16=(x,y,r=40)=>`<g transform="translate(${x} ${y-r})"><circle r="${r}" fill="#FF7A2E" ${Ik(7)}/><path d="M${-r} 0 Q0 ${r*.6} ${r} 0" fill="none" stroke="#fff" stroke-width="10"/></g>`;
// tiptoe legs for Papa, front view: q = phase
const pTip=(a,o={})=>{const s=Math.sin(a),l=Math.max(0,s),r=Math.max(0,-s);return{hL:4+l*48,kL:-l*92,hR:4+r*48,kR:-r*92,jump:Math.abs(s)*12,aL:78+s*8,bL:150+s*10,aR:78-s*8,bR:150-s*10,tilt:s*5,lean:s*2,...o}};
const wob=(u,a=1)=>Math.sin(u*17)*a;
function duckPose(u,t0=0){// frozen on one leg on the duck, arms out
 const e=Math.exp(-(u-t0)*1.1);return{hL:3,hR:50,kR:-104,aL:58+wob(u,12)*e,bL:72+wob(u,20)*e,aR:84-wob(u,16)*e,bR:114-wob(u,24)*e,lean:wob(u,4.5)*e-3,tilt:4-wob(u,4)*e}}
function door(x,y,open=0,c='#fff'){return `<rect x="${x-190}" y="${y-620}" width="380" height="625" fill="#2C2F78" ${Ik(9)}/><path d="M${x-172} ${y-602} L${x-172+344*(1-open*.75)} ${y-602+open*40} V${y+open*26} L${x-172} ${y} Z" fill="${c}" ${Ik(8)}/>${open<.5?`<circle cx="${x+126-open*230}" cy="${y-290}" r="17" fill="#FFD23F" ${Ik(6)}/>`:''}<path d="M${x-206} ${y} V${y-638} H${x+206} V${y}" fill="none" stroke="${C.ink}" stroke-width="44"/><path d="M${x-206} ${y} V${y-638} H${x+206} V${y}" fill="none" stroke="${C.wood}" stroke-width="30"/>`}
function hall(t){let s=`<rect x="-900" y="-900" width="3000" height="2400" fill="${C.hall}"/>`;for(let k=0;k<20;k++)s+=`<rect x="${-900+k*150}" y="-900" width="66" height="2300" fill="${C.hall2}"/>`;
 s+=door(250,1360,0,'#7F93E6')+starw(250,960,6,'#FFD84F');
 s+=`<g transform="translate(0 120)"><path d="M640 800 H1000" stroke="${C.ink}" stroke-width="30" stroke-linecap="round"/><path d="M640 800 H1000" stroke="${C.wood}" stroke-width="18" stroke-linecap="round"/><path d="M700 806 v60 M930 806 v50" stroke="${C.ink}" stroke-width="11"/><path d="M650 860 Q700 834 752 860 L770 1030 H632 Z" fill="#3FAE5A" ${Ik(8)}/><path d="M664 940 H738 V1000 H664 Z" fill="#8FDC8F" ${Ik(6)}/><path d="M884 850 Q930 822 976 850 L1010 1080 Q930 1106 852 1080 Z" fill="#FFD23F" ${Ik(8)}/></g>`;
 s+=`<rect x="-900" y="1330" width="3000" height="44" fill="#fff" ${Ik(7)}/><rect x="-900" y="1370" width="3000" height="1500" fill="${C.hf}"/>`;for(let k=0;k<8;k++)s+=`<path d="M-900 ${1430+k*k*9+k*48} H2100" stroke="#A04836" stroke-width="7"/>`;
 return s+`<path d="M-200 1640 H1300 L1420 1890 H-320 Z" fill="#4DB7E8" ${Ik(8)}/><path d="M-200 1670 H1310 M-300 1856 H1400" stroke="#fff" stroke-width="12" stroke-dasharray="34 24"/>`}
function draw(t,s,u){const i=TL.indexOf(s);let o='',z=1,cx=540,cy=1200,fg='';
 if(i===0){// frame one: Papa balancing on a squashed duck next to the sleeping child
  const sq=u<.5?Math.max(0,1-u*1.3)*(.85+Math.sin(u*40)*.15):.35;
  const stir=u>1.9?Math.sin((u-1.9)*9)*4:0;
  o+=room(t)+bed(255,1120,1.02,inBed({tilt:-6+stir},t),{t});o+=blk(440,1760,'#FF5A5F',-8);
  const dp=u<2.35?duckPose(u):{...duckPose(2.35),...pTip((u-2.35)*7+PI,{})};
  const px=735,dh=84*(1-sq*.5);
  o+=ducky16(px+14,1860,1.2,sq,1)+P({x:px,y:1860-dh,s:.69,...dp,oh:u<.62||(u>1.95&&u<2.3),mood:'worry',gx:-16,gy:u<.5?10:0,nb:u<.6,shadow:false},t);
  if(u<.62){const q=cl((u+.1)/.1);fg+=say16([['SQUEAK!','#FFD91F']],330,1850,100,q*(1-sm((u-.5)/.12)))}
  for(let k=0;k<3&&u<.55;k++){const a=-2.6+k*.45,r=130+u*160;fg+=`<path d="M${px+20+Math.cos(a)*r} ${1810+Math.sin(a)*r*.6} l${Math.cos(a)*46} ${Math.sin(a)*34}" stroke="#fff" stroke-width="13" stroke-linecap="round"/>`}
  z=lerp(1.12,1.17,sm(u/2.8));cx=545;cy=1192;if(u<.5)cx+=Math.sin(u*70)*6*(1-u*2)}
 else if(i===1||i===2){// close: her hand holds on; Teddy takes his place
  const L2=i===2,uu=L2?u+2.6:u;const grab=sm((uu-.78)/.14),swap=L2?sm((u-1.9)/.22):0;
  o+=room(t)+bed(300,1130,1.12,inBed({tilt:-6+(uu>.8&&uu<1.2?Math.sin(uu*26)*3:0)+swap*4,happyEyes:swap>.8,closed:!(swap>.8)},t),{t});
  // Papa's hand, held near the edge of the quilt
  const tug=uu>1.95&&uu<2.6?Math.sin((uu-1.95)*20)*10:0;const HX=560+tug,HY=1400;
  const free=L2&&u>1.95;const lx=lerp(890,820,sm(u/.75));
  let p={x:i===0?0:(L2?800+(free?sm((u-1.95)/.3)*46:0):lerp(830,850,sm((u-.4)/.4))),y:2080,s:.8,aR:22,bR:12,tilt:-7,gx:-17,gy:6,mood:'worry',shadow:false};
  if(!L2){p={...p,...(u<.78?pTip(u*8,{y:2080,gx:16,tilt:5,mood:'',happyEyes:false,aL:38,bL:26}):{oh:u<1.5,tilt:-8,lean:u<1.1?-4+Math.sin(u*30)*2:-2})};}
  const reach=(uu>.78&&!free)?papaReach(p,'L',HX+54,HY-4,-1):(!L2?papaReach(p,'L',620,1420,-1):{aL:40,bL:70});Object.assign(p,reach);
  if(L2){p.happyEyes=u>2.35;p.gx=u<.75?14:-15;p.mood=u>2.3?'':'worry';p.jump=hops(u,[2.4],22,.35);
   // Teddy: fetched, shown, then swapped in
   const tx=u<.7?lerp(960,770,sm(u/.7)):lerp(770,392,swap),ty=u<.7?lerp(1700,1440,sm(u/.7)):lerp(1440,1425,swap);
   if(!free)Object.assign(p,papaReach(p,'R',Math.max(tx+66,p.x+60),ty+60,1));else Object.assign(p,{aR:60,bR:150});
   o+=P(p,t);
   if(!free)o+=hold(410,1400,HX+swap*-60,HY)+teddy16(tx,ty,1.02,Math.sin(u*9)*6*(1-swap));
   else o+=teddy16(tx,ty,1.02,6*Math.sin((u-1.95)*20)*Math.exp(-(u-1.95)*5)-6)+hold(300,1480,452,1452);}
  else{o+=P(p,t);if(grab>0)o+=hold(lerp(330,410,grab),lerp(1440,1400,grab),lerp(360,HX,grab),lerp(1440,HY,grab))}
  if(L2&&u>2.3){const q=(u-2.3)/.9;for(let k=0;k<3;k++)fg+=heart16(300+k*40-40+Math.sin(u*6+k)*10,920-q*90-k*26,.5+.18*k,1-q)}
  z=L2?lerp(1.13,1.18,sm(u/3.2)):lerp(1.95,1.12,sm((u-.6)/.26));cx=L2?525:lerp(345,525,sm((u-.6)/.26));cy=L2?1235:lerp(1160,1235,sm((u-.6)/.26))}
 else if(i===3){// Papa tiptoes away in front; behind him she sits up, wide awake
  const up=backE(cl((u-1.02)/.26))*(u>1.02?1:0),grin=u>1.25;
  const kid=u<1.02?inBed({tilt:-4},t):krishi2({X:-8,Y:478-up*150,S:.42,ground:false,aL:up*40+20,bL:up*140,aR:up*40+20,bR:up*140,noblink:true,oh:!grin,laugh:grin,gx:16,tilt:grin?6:0});
  o+=room(t)+bed(270,1140,1.05,u<1.02?kid:'',{t})+(u>=1.02?`<g>${bedUp(270,1140,1.05,kid,t)}</g>`:'')+(u<1.6?teddy16(370,1385,.8,-8):'');
  const x=lerp(745,840,u/2.4);o+=blk(520,1840,'#FF5A5F',-8)+ball16(985,1720,46);
  o+=P({x,y:1890,s:.7,...pTip(u*8.4),aL:48+Math.sin(u*8.4)*6,bL:158,aR:60,bR:150,gx:12,mood:'worry'},t);
  z=lerp(1.1,1.2,sm(u/2.4));cx=lerp(560,510,sm((u-.8)/.6));cy=1240}
 else if(i===4){// the tiptoe train: Papa, Krishi, Puppy
  o+=room(t);const w=u*9.6;const adv=u*150;
  o+=door(1210,1420,.8,'#FFF9EF');
  const px=700+adv,kx=338+adv,ppx=78+adv;
  o+=blk(610,1560,'#FF5A5F',-8)+ball16(230,1540,40);
  o+=g(`translate(${2*ppx} 0) scale(-1 1)`,PU({x:ppx,y:1850,s:.6,legs:Math.sin(w)*22,jump:Math.abs(Math.sin(w))*16,rot:-5,tail:Math.sin(u*16)*18,ear:Math.sin(w)*10,gx:-5},t));
  const peek=u>1.55&&u<2.5;
  o+=Kd({X:kx,Y:1840,S:.5,...tipS(u,1.53),dir:1,aN:52+Math.sin(w)*8,bN:98,aF:66-Math.sin(w)*8,bF:106,...(peek?{happyEyes:true}:{})},t);
  o+=P({x:px,y:1850,s:.68,...pTip(w),gx:16,tilt:4+Math.sin(w)*4,happyEyes:u>1.6},t);
  z=1.06;cx=495+u*128;cy=1235}
 else if(i===5){// the hallway: a silent victory dance, times three
  const pull=sm((u-1.42)/.3),fr=u>2.75;const bt=Math.min(u,2.75)*(104/60)*PI;const s1=Math.sin(bt),a1=Math.abs(s1);
  o+=hall(t);
  const D={aL:s1>0?152:52,bL:s1>0?166:-28,aR:s1>0?52:152,bR:s1>0?-28:166,hL:s1>0?6:30,kL:s1>0?0:-34,hR:s1>0?30:6,kR:s1>0?-34:0,lean:s1*7,tilt:s1*7};
  let pp={x:710,y:1810,s:.7,...D,jump:a1*34,happyEyes:true};
  if(fr){const q=u-2.75;pp={x:710,y:1810,s:.7,aL:152,bL:166,aR:52,bR:-28,hL:6,hR:26,kR:-30,tilt:lerp(6,-9,sm((q-.35)/.3)),gx:q<.35?0:-18,gy:q<.35?0:13,oh:q>.05,nb:true};if(q>1.35)Object.assign(pp,{aL:lerp(152,16,sm((q-1.35)/.3)),bL:lerp(166,8,sm((q-1.35)/.3)),aR:lerp(52,16,sm((q-1.35)/.3)),bR:lerp(-28,8,sm((q-1.35)/.3)),hR:4,kR:0,oh:false,mood:'worry',sy:lerp(1,.965,sm((q-1.35)/.3)),gx:q>1.75?0:-18,gy:q>1.75?0:13,closed:q>1.95&&q<2.1})}
  o+=P(pp,t);
  const kk={X:285,Y:1840,S:.54,...D,jump:a1*40,laugh:true,gx:6};
  if(fr){const q=u-2.75;Object.assign(kk,q<1.2?{aL:152,bL:166,aR:52,bR:-28,hL:6,kL:0,hR:30,kR:-34,lean:0,tilt:6,laugh:false,oh:false,gx:18,gy:-12,nb:true}:{aL:55,bL:-55,aR:55,bR:-55,hL:4,kL:0,hR:4,kR:0,lean:0,tilt:lerp(6,-6,sm((q-1.2)/.2)),laugh:true,gx:14,gy:-8})}
  if(u>1.42)o+=PU({x:505,y:1945,s:.5,jump:fr?0:a1*60,tail:Math.sin(u*20)*24,ear:s1*14,tilt:fr?-10:s1*10,gx:7,gy:-3,mouth:u>3.68&&u<4.1?1:.4},t)+K(kk,t);
  z=lerp(1.4,1.1,pull);cx=lerp(810,500,pull);cy=lerp(1075,1165,pull);if(u>3.0){const q=sm((u-3)/1.2);z=lerp(z,1.2,q);cy=lerp(cy,1215,q)}}
 else if(i===6){// later: Papa is the one asleep in the tiny bed
  o+=room(t);const ph=Math.sin(u*3)*4;
  const big=papaBed({x:0,y:850,s:.7,closed:true,shadow:false,aL:14,bL:4,aR:14,bR:4,tilt:-5+ph*.4,talk:.25+.25*Math.sin(u*3)});
  o+=bed(390,1130,1.12,big,{t,q:195,h:500});
  o+=feet16(330,1722,u)+teddy16(560,1410,.95,lerp(16,-8,sm(u/.55)));
  const pt=u>.5&&u<1.0?Math.sin(u*26)*8:0;
  o+=Kd({X:850,Y:1830,S:.54,dir:-1,ta:7,ha:4,aN:lerp(60,74,sm(u/.4))+pt,bN:lerp(70,86,sm(u/.4))+pt,aF:60,bF:74,hN:4,hF:-6,happyEyes:u>1.6},t);
  fg+=ztext(u+1,560,1010);z=lerp(1.1,1.14,sm(u/2.4));cx=545;cy=1235}
 else{// she tiptoes out... and steps on the duck. The same pose as Papa in frame one
  const hit=u>=.6,q=u-.6;o+=room(t);
  const big=papaBed({x:0,y:850,s:.7,closed:!(q>.12&&q<.62),shadow:false,aL:14,bL:4,aR:14,bR:4,tilt:-5+(q>0&&q<.5?Math.sin(q*40)*4:0),talk:.2+.2*Math.sin(u*3)});
  o+=bed(265,1120,1.02,big,{t,q:195,h:500})+feet16(207,1648,u,.9)+teddy16(150,1400,.8,8);
  const sq=hit?(q<.5?Math.max(.35,1-q*1.3):.35):0,dh=70*(1-sq*.5);o+=ducky16(735,1860,1.1,sq,1);
  if(!hit){const x=lerp(590,765,u/.6);o+=K({X:x,Y:1845,S:.6,...tiptoe(u,1,2.4),gx:14,nb:true},t)}
  else{const dp=duckPose(q*1.0);o+=K({X:765,Y:1860-dh,S:.6,hL:0,kL:0,hR:34,kR:-60,aL:dp.aL,bL:dp.bL,aR:dp.aR,bR:dp.bR,lean:dp.lean,tilt:dp.tilt,oh:q<.62,mood:'worry',gx:-18,gy:q<.4?8:0,nb:q<1,ground:false},t);
   if(q<.62)fg+=say16([['SQUEAK!','#FFD91F']],330,1850,100,cl(q/.1)*(1-sm((q-.5)/.12)))}
  if(u<.5||q>.8)fg+=ztext(u+3,420,980,2);
  z=lerp(1.1,1.16,sm(u/3.2));cx=545;cy=1225;if(hit&&q<.5)cx+=Math.sin(q*70)*6*(1-q*2)}
 return cam(cx,cy,z,0,o+fg)}
const papaBed=p=>{const id='pb'+(++UID);return `<clipPath id="${id}"><rect x="-500" y="-500" width="1000" height="820"/></clipPath><g clip-path="url(#${id})">${papa(p)}</g>`};
const heart16=(x,y,s,op=1)=>`<path opacity="${cl(op)}" transform="translate(${x} ${y}) scale(${s})" d="M0 34 C-60 -6 -44 -50 -14 -40 Q-2 -36 0 -22 Q2 -36 14 -40 C44 -50 60 -6 0 34 Z" fill="#FF5A7F" ${Ik(9)}/>`;
// bed with the child sitting up in front of the pillow, quilt down
const bedUp=(x,y,s,kid,t)=>bed(x,y,s,kid,{t,q:190});
// Papa's big bare feet over the end of the tiny bed
const feet16=(x,y,u,s=1)=>[0,1].map(k=>`<g transform="translate(${x+k*128*s} ${y}) rotate(${(k?9:-9)+Math.sin(u*3+k*2)*5}) scale(${.86*s})"><path d="M-52 -50 C-62 0 -66 44 -46 62 C-20 82 24 82 46 60 C64 40 58 0 50 -50 Z" transform="scale(1 -1)" fill="${skin}" ${Ik(9)}/>${[-38,-18,2,21,38].map((a,j)=>`<circle cx="${k?a:-a}" cy="${-66+Math.abs(j-1)*4}" r="${16-j*1.6}" fill="${skin}" ${Ik(7)}/>`).join('')}<path d="M-38 -48 Q0 -66 38 -48 V-30 H-38 Z" fill="${skin}"/></g>`).join('');
const FILM={w:1080,h:1920,fps:30,subtitle:(c,t)=>capSub(c,t),audio:{style:'napsneak',bpm:104,birds:false},shots,draw};

const covT=(l,y,fs)=>`<g font-family="Fredoka" font-weight="700" font-size="${fs}" text-anchor="middle">${l.map(([s,c],i)=>`<text x="540" y="${y+i*fs*1.02}" fill="${c}" stroke="#1d1013" stroke-width="44" paint-order="stroke" stroke-linejoin="round">${s}</text>`).join("")}</g>`;
FILM.draw=(t)=>cam(560,1100,1.25,0,room(1))+bed(250,1270,1.2,inBed({tilt:-6},1),{t:1})+ducky16(790,1880,1.7,.45,1)+papa({x:765,y:1880-100,s:.82,hL:3,hR:50,kR:-104,aL:52,bL:40,aR:96,bR:140,lean:-3,tilt:-7,oh:true,mood:'worry',gx:-15,gy:10,shadow:false})+covT([['DO NOT','#FFF9EA'],['WAKE UP!','#FFD91F']],270,176);
