// KG-021 MAMA COMEDY: "Mama's Secret Concert"
// Mama thinks she is alone. A broom is her guitar, a tea towel is her cape, and the floor fan is "her biggest fan". Behind her the family creeps in, one by one, with popcorn.
// "I cannot hear you!" ... and then she does. She pretends to sweep: "I was only cleaning!" Papa has a mop: "Can we clean too?"
// Structure: the audience grows behind her back, viewers see it first. Ending: the cover story comes back as the joke. Never reuse the story.
const G=1850,KS=.56;FIT='cherry';HAIR='pig';BPM=132;
const shots=[
{d:2.5,title:'Hello, living room',music:'full',vo:[[.62,'Hello, living room!','m',1.0]],sfx:[[0,'strum'],[.36,'thud'],[.4,'boing'],[1.9,'whoosh']]},
{d:2.9,title:'My biggest fan',music:'play',vo:[[.15,'This song is for','m',1.0],[1.36,'my biggest *fan!*','m',.95]],sfx:[[0,'whoosh'],[2.3,'twinkle']]},
{d:2.5,title:'The fan',music:'full',vo:[],sfx:[[0,'gust'],[.5,'creak'],[.62,'pop'],[1.5,'bark']]},
{d:2.5,title:'Come quick',music:'sneak',vo:[[.2,'Papa, come quick!','k',.97]],sfx:[[1.2,'hop'],[1.45,'boing'],[1.95,'munch']]},
{d:4.6,title:'The audience grows',music:'full',vo:[[2.75,'I cannot hear you!','m',1.0]],sfx:[[.1,'pop'],[.6,'pop'],[1.1,'pop'],[1.6,'pop'],[2.05,'munch'],[4.2,'whoosh']]},
{d:2.4,title:'More',music:'stop',vo:[[.34,'We want *more*, Mama!','k',1.0]],sfx:[[0,'feedback'],[1.55,'clap'],[1.72,'clap'],[1.89,'clap'],[2.06,'clap']]},
{d:3.0,title:'Three songs',music:'stop',vo:[[.1,'How long have you been there?','m',1.02],[1.75,'For three songs!','k',.97]],sfx:[[1.7,'hop'],[2.6,'munch']]},
{d:2.3,title:'Only cleaning',music:'stop',vo:[[.3,'I was only cleaning!','m',1.0]],sfx:[[.02,'swish'],[.4,'scrub'],[.95,'scrub'],[1.5,'scrub'],[2.0,'plip']]},
{d:2.9,title:'Can we clean too',music:'stop',vo:[[.2,'Can we clean too?','p',1.0]],sfx:[[0,'pop'],[1.3,'boing'],[1.75,'whoosh'],[1.8,'strum'],[2.25,'thud'],[2.55,'whoosh']]}];
const C={ink:'#1d1013',wall:'#FF9C74',wall2:'#FFAC89',fl:'#3D4DB0',fl2:'#5261C6',rug:'#E0408A',rug2:'#FFB0D2',sofa:'#FFD23F',sofa2:'#F2B51F',door:'#7C5CFF',door2:'#9B82FF'};
const bk=(t,o=.4)=>((t*.43+o)%1)<.05;
const K=(p,t)=>krishi2({S:KS,Y:G,talk:talk('k',t),swL:Math.sin(t*7)*6,swR:Math.sin(t*7+1)*6,...p,closed:p.closed||(!p.oh&&!p.happyEyes&&!p.laugh&&!p.nb&&bk(t))});
const P=(p,t)=>papa({s:.62,talk:talk('p',t),...p,closed:p.closed||(!p.oh&&!p.happyEyes&&!p.nb&&bk(t,.6))});
const MA=(p,t)=>mama({s:.72,talk:talk('m',t),...p,closed:p.closed||(!p.oh&&!p.happyEyes&&!p.nb&&bk(t,.2))});
const PU=(p,t)=>puppy({s:.6,blink:bk(t,.1),...p});
const GU=(p,t)=>gullu({s:.7,blink:bk(t,.3),ear:Math.sin(t*8)*9,...p});
const CH=(p,t)=>chiku({s:.8,blink:bk(t,.5),tail:Math.sin(t*6)*8,...p});
const bt=t=>t*132/60*PI; // half a beat = PI/2
function room(t,o={}){let s=`<rect x="-900" y="-900" width="3000" height="2500" fill="${C.wall}"/>`;for(let r=0;r<12;r++)for(let c=0;c<26;c++)if((r+c)&1)s+=`<circle cx="${-860+c*110}" cy="${330+r*100}" r="15" fill="${C.wall2}"/>`;
 if(o.win!==false)s+=`<g transform="translate(${o.wx||150} 0)"><rect x="-140" y="800" width="280" height="330" rx="20" fill="#9FE3FF" ${Ik(9)}/><circle cx="60" cy="890" r="38" fill="#fff"/><circle cx="20" cy="900" r="30" fill="#fff"/><path d="M-136 1060 Q-60 990 10 1050 Q80 1000 136 1050 V1126 H-136 Z" fill="#6DBB55"/><path d="M0 800 V1130 M-140 960 H140" stroke="#fff" stroke-width="18"/><rect x="-140" y="800" width="280" height="330" rx="20" fill="none" stroke="#fff" stroke-width="22"/><rect x="-153" y="787" width="306" height="356" rx="26" fill="none" ${Ik(8)}/><path d="M-190 770 H190" ${Ik(26)}/><path d="M-176 780 C-190 900 -176 1040 -200 1170 H-128 C-104 1040 -110 900 -92 780 Z M176 780 C190 900 176 1040 200 1170 H128 C104 1040 110 900 92 780 Z" fill="${C.rug}" ${Ik(8)}/></g>`;
 s+=`<rect x="-900" y="1500" width="3000" height="1500" fill="${C.fl}"/>`;for(let k=0;k<9;k++)s+=`<path d="M-900 ${1560+k*80} H2100" stroke="${C.fl2}" stroke-width="7"/>`;s+=`<rect x="-900" y="1478" width="3000" height="34" fill="#fff" ${Ik(7)}/>`;
 let dr='';if(o.door!==undefined){const a=o.door,X=o.dx||640;dr=`<rect x="${X-190}" y="850" width="380" height="650" fill="#fff" ${Ik(9)}/><rect x="${X-160}" y="880" width="320" height="620" fill="${a>.02?'#FFE08A':'#4A2F74'}" ${Ik(8)}/>${o.inDoor||''}`+(a<.99?`<path d="M${X+160} 880 L${X+160-320*(1-a*.8)} ${880+a*40} V${1500+a*46} L${X+160} 1500 Z" fill="${C.door}" ${Ik(9)}/><circle cx="${X+160-320*(1-a*.8)+34*(1-a*.6)}" cy="1210" r="15" fill="#FFD23F" ${Ik(6)}/>`:'')}
 if(o.rug!==false)s+=`<ellipse cx="540" cy="1820" rx="600" ry="170" fill="${C.rug}" ${Ik(8)}/><ellipse cx="540" cy="1820" rx="520" ry="134" fill="none" stroke="${C.rug2}" stroke-width="15" stroke-dasharray="34 24"/>`;
 return s+stage18(t,o.on??1)+dr}
// SOFA from the front. people behind it are drawn before; people on it after
const sofa=(x,y,w,s=1)=>`<g transform="translate(${x} ${y}) scale(${s})"><path d="M${-w/2+40} -60 V-300 Q${-w/2+40} -370 ${-w/2+110} -370 H${w/2-110} Q${w/2-40} -370 ${w/2-40} -300 V-60 Z" fill="${C.sofa}" ${Ik(10)}/><path d="M${-w/6} -360 V-190 M${w/6} -360 V-190" stroke="${C.sofa2}" stroke-width="12"/><rect x="${-w/2+30}" y="-200" width="${w-60}" height="150" rx="36" fill="#FFDF75" ${Ik(9)}/><rect x="${-w/2}" y="-250" width="104" height="236" rx="46" fill="${C.sofa}" ${Ik(10)}/><rect x="${w/2-104}" y="-250" width="104" height="236" rx="46" fill="${C.sofa}" ${Ik(10)}/><path d="M${-w/2+90} -60 H${w/2-90} V-16 H${-w/2+90} Z" fill="${C.sofa2}" ${Ik(9)}/></g>`;
// MAMA THE STAR: broom guitar, cape. o.a angle, o.st strum amount
const BR=(p,o={})=>{const s=p.s,a=o.a??-24,cx=p.x+(o.ox||0)*s,cy=p.y-(p.jump||0)+(-748+(o.oy||0))*s;const at=(d,n=0)=>[cx+(Math.cos(rad(a))*d-Math.sin(rad(a))*n)*s,cy+(Math.sin(rad(a))*d+Math.cos(rad(a))*n)*s];return{a,cx,cy,at}};
function rock(p0,t,o={}){const p={...p0},l=p.lean||0;p.lean=0;const b=BR(p,o),str=Math.sin(bt(t)*2)*(o.st??44);const h1=b.at(-46,str),h2=b.at(o.neck??215+Math.sin(bt(t)/2)*26);
 if(!o.freeL)Object.assign(p,mamaReach(p,'L',h1[0],h1[1],1));if(!o.freeR)Object.assign(p,mamaReach(p,'R',h2[0],h2[1]+10*p.s,1));
 return `<g transform="rotate(${l} ${p.x} ${p.y-(p.jump||0)})">${cape18(p,t,o.cape??.55,o.cd??-1)}${MA(p,t)}${knot18(p)}${broom18(b.cx,b.cy,p.s*.92,b.a)}${o.freeR?'':grip(h2[0]+14*p.s,h2[1],p.s*1.25,1,b.a+88,3)}${o.freeL?'':grip(h1[0]-6*p.s,h1[1],p.s*1.25,-1,b.a+70,3)}</g>`}
const JUMP={hL:58,kL:-14,hR:56,kR:-118},WIDE={hL:20,kL:-6,hR:20,kR:-6};
const groove=t=>{const a=Math.sin(bt(t));return{lean:a*5,tilt:-a*7+Math.sin(bt(t)*2)*3,jump:Math.abs(Math.sin(bt(t)))*24,hL:16+Math.max(0,a)*14,kL:-Math.max(0,a)*22,hR:16+Math.max(0,-a)*14,kR:-Math.max(0,-a)*22}};
const lift=(q)=>Math.sin(cl(q)*PI);
// popping up from behind the sofa
const up=(u,a,h)=>{const q=(u-a)/.3;return q<=0?h:h*(1-backE(cl(q)))};
const PCORN=(p,t,o)=>{const q={...p};Object.assign(q,papaReach(q,'L',p.x-20*p.s-(o.dx||0),p.y-700*p.s,1));const e=o.eat||0;Object.assign(q,papaReach(q,'R',lerp(p.x+70*p.s,p.x+30*p.s,e),lerp(p.y-800*p.s,p.y-1120*p.s,e),1));return P(q,t)+popc18(p.x-30*p.s,p.y-730*p.s,p.s*1.35,Math.sin(t*5)*3,t)+grip(p.x-150*p.s,p.y-700*p.s,p.s*1.3,-1,0,3)};
function crowd(u,t,o={}){const J=o.j||0,h=k=>Math.abs(Math.sin(bt(t)/1+k))*(o.b??10)+J*lift(((u*2.2+k*.31)%1))*46;const gx=o.gx||0;let s='';
 const a=o.a||[-9,-9,-9,-9];
 // Gullu, Chiku, Papa, Krishi behind the sofa
 if(u>a[2])s+=GU({x:735,y:1372+up(u,a[2],420)-h(2),s:.72,tx:J?70:-60,ty:J?-620:-230,cx:J?150:-20,cy:J?-420:-190,mouth:J?.9:.4,gx:gx*.6,gy:4,tilt:Math.sin(bt(t)/2)*4},t);
 if(u>a[3])s+=CH({x:392,y:1330+up(u,a[3],420)-h(3),s:.86,hL:J?[-150,-430]:[-120,-180],hR:J?[150,-430]:[120,-180],mouth:J?1:.5,gx:gx*.6,gy:4,tilt:-Math.sin(bt(t)/2)*5},t);
 if(u>a[1])s+=J?P({x:925,y:1790-h(1),s:.62,aL:20,bL:10,aR:150,bR:170,laugh:true,gx:-10},t):PCORN({x:925,y:1790+up(u,a[1],620)-h(1)*.6,s:.62,gx:gx-6,gy:5,happyEyes:u>a[1]+.5&&!o.still&&((t*.9)%1)<.5,tilt:Math.sin(bt(t)/2)*4,oh:o.oh},t,{eat:sm(Math.sin(u*4.2)*1.6)});
 if(u>a[0])s+=K({X:212,Y:1640+up(u,a[0],620)-h(0),S:.53,...(J?{aL:148,bL:170,aR:148,bR:170,laugh:true}:o.still?{aL:16,bL:8,aR:16,bR:8,nb:true}:{aL:58,bL:128,aR:58,bR:128,laugh:u>a[0]+.4}),gx:gx+8,gy:3,tilt:-Math.sin(bt(t)/2)*6,...(o.kk||{})},t);
 return `<clipPath id="cw${++UID}"><rect x="-900" y="0" width="3000" height="1640"/></clipPath><g clip-path="url(#cw${UID})">${s}</g>`}
function draw(t,s,u){const i=TL.indexOf(s);let o='',z=1,cx=540,cy=1200,fg='';
 if(i===0){// frame one: Mama in mid-air with her broom guitar, Puppy blown back on the sofa
  const air=u<.36,j=air?210*Math.cos(u/.36*PI/2):0,land=u>.36?Math.exp(-(u-.36)*7)*Math.abs(Math.sin((u-.36)*15)):0;
  o+=room(t,{wx:140})+sofa(850,1590,620,.86);
  const sc=u<1.1;o+=PU({x:872,y:1450,s:.66,ear:sc?62:Math.sin(u*9)*10,tilt:sc?9:-5,jump:u<.5?34*lift(u/.5+.2):hops(u,[1.3,1.8],26,.35),mouth:sc?.9:.5,gx:-8,gy:-4,tail:sc?-20:Math.sin(u*20)*20,legs:u<.5?20:0},t);
  const p={x:485,y:1870,s:.74,jump:j,sy:1-land*.07,...(air?{...JUMP,lean:-9,tilt:8,laugh:true}:{...groove(t),...(u<.9?{jump:0,...WIDE}:{})}),gx:u<.36?6:0,happyEyes:u>1.55,nb:u<1.5};
  if(u>1.7){const q=sm((u-1.7)/.3);p.lean=(p.lean||0)-q*6}
  o+=rock(p,t,{cape:air?1:.45+land*.3,a:air?-34:-24});
  if(air||u<.75){for(let k=0;k<9;k++){const a=k/9*2*PI;fg+=''}}
  o+=(u>.36?puff(u-.36,485,1880,'#FFD6EA'):'');fg+=notes18(t,800,1060,4,260);
  z=lerp(1.06,1.11,sm(u/2.5));cx=522;cy=1192+(u>.36&&u<.7?Math.sin(u*70)*7*(1-(u-.36)/.34):0)}
 else if(i===1){// close: the broom is a microphone. She points at us... at whom?
  const pt=sm((u-1.32)/.16);o+=room(t,{win:false,rug:false});
  const p={x:445,y:2560,s:1.32,tilt:-6+Math.sin(bt(t)/2)*6,lean:Math.sin(bt(t)/2)*2.4,gx:pt?12:0,gy:2,happyEyes:u<.95,closed:false,nb:u>.95,shadow:false};
  const mic=[lerp(305,275,pt),1370+Math.sin(bt(t))*8];Object.assign(p,mamaReach(p,'L',mic[0],mic[1]+130,-1));
  if(pt>0)Object.assign(p,mamaReach(p,'R',lerp(760,905,pt),lerp(1700,1290,pt),-1));else Object.assign(p,{aR:30,bR:62});
  o+=cape18(p,t,.25)+MA(p,t)+knot18(p)+broom18(mic[0]+42,mic[1]+415,1.06,-97)+grip(mic[0]+26,mic[1]+130,1.75,-1,-8,3);
  if(pt>0){const [hx,hy]=mHand(p,1,40);if(u>1.45&&u<2.1)for(let k=0;k<3;k++)fg+=`<path d="M${hx+70+k*8} ${hy-70+k*62} l${46} ${(k-1)*22}" stroke="#FFD91F" stroke-width="15" stroke-linecap="round" opacity="${(2.1-u)*1.6}"/>`}
  if(u>2.2)fg+=star(612,1008,40*lift((u-2.2)/.6),u*160,'#fff');
  z=lerp(1.0,1.07,sm(u/2.8));cx=lerp(520,560,pt);cy=1072}
 else if(i===2){// her biggest fan is a floor fan. Behind them a door opens
  const op=sm((u-.45)/.25);
  const kk=op>0?K({X:535,Y:1600,S:.47,...keys(u,[[0,{aL:14,bL:6,aR:14,bR:6}],[.62,{aL:62,bL:-30,aR:18,bR:10,oh:true,lean:-5,tilt:-5},.16],[1.5,{aL:110,bL:165,aR:18,bR:10,oh:true,lean:4,tilt:6},.2]]),gx:16,gy:2,nb:true},t):'';
  o+=room(t,{win:false,door:op,dx:545,inDoor:kk?`<clipPath id="dk"><rect x="389" y="600" width="312" height="1010"/></clipPath><g clip-path="url(#dk)">${kk}</g>`:''});
  const nod=lift(((u*1.1)%1));
  const p={x:872,y:1900,s:.68,...groove(t),gx:-16,gy:-2,happyEyes:u>1.0&&u<1.9,laugh:u<.8};p.jump*=.6;
  o+=rock(p,t,{cape:.95,cd:1,a:-24,neck:170});
  o+=fan18(215,1890,1.06,t,{turn:Math.sin(u*2.6)*.8+.3,nod});
  fg+=wind18(t,330,1330,300,4,210)+(u>1.2?heart17(215+Math.sin(u*5)*16,880-(u-1.2)*70,.8*sm((u-1.2)/.2),1.6-(u-1.2)):'');
  z=lerp(1.06,1.13,sm(u/2.5));cx=540;cy=1225}
 else if(i===3){// at the door: "Papa, come quick!"
  const pin=sm((u-1.25)/.28);o+=`<g transform="translate(540 1500) scale(1.55) translate(-590 -1500)">${room(t,{win:false,rug:false,door:.999,dx:590})}</g>`;
  const p={x:lerp(1200,672,pin),y:2035,s:.76,gx:-13,gy:-2,tilt:pin<1?-9:Math.sin(u*6)*3-3,lean:(1-pin)*9,oh:u>1.3&&u<1.95,happyEyes:u>1.98};
  o+=`<clipPath id="dp"><path d="M${290} 400 H790 V2600 H290 Z"/></clipPath><g clip-path="url(#dp)">${u>1.2?PCORN(p,t,{eat:u>1.75?sm((u-1.75)/.18)*(1-sm((u-2.2)/.2)):0}):''}</g>`;
  const wv=u<1.3?Math.sin(u*17)*22:0;
  const k={X:352,Y:2110,S:.72,...keys(u,[[0,{aL:96,bL:150,aR:20,bR:-14,gx:16,gy:-6,lean:-5}],[1.35,{aL:20,bL:10,aR:20,bR:10,gx:-16,gy:-2,happyEyes:false,lean:5,tilt:5},.2]]),jump:hops(u,[.1,.55],30,.4),nb:true,oh:u<.18};if(u<1.3){k.bR=120+wv;k.aR=74;k.aL=16;k.bL=8}else k.laugh=true;
  o+=K(k,t);
  // the stage lights fall on them
  z=lerp(1.02,1.07,sm(u/2.5));cx=520;cy=1130}
 else if(i===4){// one long look: the audience grows behind her back
  o+=room(t,{win:false,rug:false});const sl=Math.sin(u*1.7)*34;
  o+=`<g transform="translate(0 -30)">`+crowd(u,t,{a:[.1,.6,1.1,1.6],gx:sl*.12})+sofa(545,1690,1180,1.0)+PU({x:300,y:1530,s:.5,jump:hops(u,[1.9,2.3],40,.36),tail:Math.sin(u*20)*20,gx:7,mouth:.5},t)+`</g>`;
  const ear=sm((u-2.62)/.2);const g0=groove(t);const p={x:548+sl*(1-ear),y:2230,s:.80,...g0,happyEyes:u<2.5,laugh:false,gx:ear?-6:0,shadow:false};
  if(ear>0){p.jump*=1-ear;p.lean=lerp(g0.lean,-7,ear);p.tilt=lerp(g0.tilt,-13,ear);p.aL=lerp(40,72,ear);p.bL=lerp(20,214,ear);p.nb=true;p.closed=u>3.4&&u<4.0}
  o+=rock(p,t,{freeL:ear>0,st:ear>0?0:44,cape:.3});
  if(u>3.2&&u<4.6)for(let k=0;k<3;k++){const q=((u-3.2)*1.3+k/3)%1;fg+=`<path d="M${270-q*70} ${1270} q-44 60 0 120" fill="none" stroke="#FFD91F" stroke-width="${13*(1-q)+2}" stroke-linecap="round" opacity="${1-q}"/>`}
  z=lerp(1.04,1.09,sm(u/4.4));cx=545;cy=1185}
 else if(i===5){// "More, Mama! More!" The lights go on
  const CU=u>.95;o+=room(t,{win:false,rug:false,on:0});
  o+=`<g transform="translate(0 -30)">`+(CU?GU({x:825,y:1375-lift((u*2)%1)*30,s:.66,tx:70,ty:-620,cx:150,cy:-420,mouth:.9,blink:true},t)+CH({x:262,y:1335-lift((u*2+.4)%1)*30,s:.74,hL:[-150,-430],hR:[150,-430],mouth:1,happy:true},t):crowd(u+2,t,{j:1,b:0,gx:0}))+sofa(545,1690,1180,1.0)+(CU?'':PU({x:318,y:1530,s:.5,jump:hops(u,[.05,.5],70,.4),tail:Math.sin(u*24)*24,mouth:.9},t))+`</g>`;
  if(u<.5)for(let k=0;k<5;k++)o+=kernel(925+(k-2)*90*cl(u/.5)*1.4,790-lift(u/.5+.1)*110+Math.abs(k-2)*50,u*400+k*50);
  const fr=u<.16?1+Math.sin(u/.16*PI)*.05:1;
  const p={x:548,y:2230,s:.80*fr,oh:true,nb:true,gx:u>1.55?(u>1.95?12:-12):0,gy:u>1.5?-6:0,lean:u<.12?0:0,tilt:Math.sin(u*40)*1.2*(u<.7?1:0),aL:58,bL:128,shadow:false};
  o+=rock(p,0,{freeL:true,cape:.02,st:0});
  fg+=sweat17(t,650,1010,2,1);
  if(u<.6)for(const d of [-1,1])for(let k=0;k<3;k++)fg+=`<path d="M${548+d*250} ${1010+k*80} l${d*58} ${(k-1)*26}" stroke="#fff" stroke-width="15" stroke-linecap="round" opacity="${1-u*1.6}"/>`;
  const zz=CU?1:0;z=CU?1.5+(u-.95)*.05:lerp(1.1,1.12,u);cx=lerp(545,552,zz);cy=lerp(1190,1215,zz)}
 else if(i===6){// two-shot: "How long have you been there?" "Three songs!"
  o+=room(t,{win:false,rug:false,on:0});
  const nod=u>2.35?Math.sin((u-2.35)*18)*6:0;
  o+=P({x:900,y:1700,s:.60,gx:-15,gy:0,...{},tilt:nod,aL:16,bL:8},t)+GU({x:640,y:1290,s:.62,tx:-90,ty:-240,cx:-30,cy:-200,gx:-6,mouth:.3,tilt:nod},t);
  o+=sofa(770,1660,900,.92);
  o+=PCORN({x:940,y:1700,s:.60,gx:-15,gy:0,tilt:nod,happyEyes:u>2.4},t,{eat:u>2.45?lift((u-2.45)/.5):0}).replace(/^/,'').slice(0,0);
  const k={X:725,Y:1905,S:.57,...keys(u,[[0,{aL:18,bL:10,aR:18,bR:10,happyEyes:false}],[1.65,{aL:18,bL:8,aR:112,bR:158,laugh:false},.18],[2.5,{aL:55,bL:-55,aR:55,bR:-55,tilt:6},.2]]),jump:hops(u,[1.7],64,.42)};k.gx=-17;k.gy=-8;k.tilt=(k.tilt||0)+nod*.5;
  o+=PU({x:935,y:1890,s:.64,gx:-8,gy:-6,tail:Math.sin(u*20)*22,tilt:u>1.7?-8:4,mouth:.4},t)+popc18(935,1615,.62,Math.sin(u*4)*4)+K(k,t);
  const p={x:262,y:1880,s:.73,gx:17,gy:3,mood:'worry',tilt:u<1.6?4:-6,lean:u>1.75?-4:2,oh:u>2.25,nb:true,aL:28,bL:8};
  const vb=[p.x-150,1880];Object.assign(p,mamaReach(p,'L',118,1330,-1));p.aR=u<1.6?lerp(18,24,sm(u/.2)):18;p.bR=u<1.6?lerp(8,36,sm(u/.2))+Math.sin(u*9)*6:10;
  o+=cape18(p,t,.03)+MA(p,t)+knot18(p)+broom18(122,1440,.74,90)+grip(110,1335,.95,-1,0,3)+(u>2.25?sweat17(t,350,930,2,1):'');
  z=lerp(1.06,1.1,sm(u/3));cx=530;cy=1200}
 else if(i===7){// "I was only cleaning!" very fast sweeping, very innocent face
  o+=room(t,{win:false,rug:false,on:0});const lk=Math.sin(u*3)*0,ti=u>1.25?sm((u-1.25)/.25)*14:0;
  o+=`<g transform="translate(0 -30)">`+GU({x:700,y:1360,s:.68,tx:-80,ty:-230,cx:-30,cy:-190,gx:-5,gy:4,tilt:ti},t)+CH({x:385,y:1320,s:.8,hL:[-110,-170],hR:[110,-170],gx:6,gy:4,tilt:ti},t)+P({x:925,y:1780,s:.6,gx:-12,gy:4,tilt:ti,nb:true},t)+K({X:190,Y:1640,S:.52,gx:15,gy:3,tilt:ti,nb:true},t)+sofa(545,1690,1180,1)+PU({x:760,y:1530,s:.5,gx:-7,gy:4,tilt:ti},t)+`</g>`;
  const sw=Math.sin(u*17),bx=545+sw*170,p={x:545,y:1960,s:.74,gx:u<1.4?(sw>0?10:-10)*0:(u<1.85?-17:17),gy:u>1.4?-3:-12,tilt:-6+sw*3,lean:sw*3,closed:u<.3?false:(u>.5&&u<1.3?false:false),nb:true,happyEyes:u>.35&&u<1.3,mood:u>1.3?'worry':''};
  const top=[545+sw*40,1230],bot=[545+sw*235,1890],an=Math.atan2(top[1]-bot[1],top[0]-bot[0])*57.3;const at=q=>[lerp(bot[0],top[0],q),lerp(bot[1],top[1],q)];
  const h1=at(.86),h2=at(.62);Object.assign(p,mamaReach(p,'L',h1[0],h1[1],1),mamaReach(p,'R',h2[0],h2[1],1));
  const m=at(.47);o+=cape18(p,t,.2,sw>0?1:-1)+MA(p,t)+knot18(p)+broom18(m[0],m[1],.86,an)+grip(h1[0]-8,h1[1],.95,-1,0,3)+grip(h2[0]+8,h2[1],.95,1,0,3);
  for(const d of [-1,1])o+=[0,1,2].map(k=>`<circle cx="${545+d*(230+k*62)+sw*30}" cy="${1890-k*22-Math.abs(sw)*30}" r="${(34-k*8)*(.6+.4*Math.abs(sw))}" fill="#FFE3D2" opacity=".85"/>`).join('');
  if(u>1.45)fg+=note18(655,900-(u-1.45)*70,.6,'#fff',-10,cl((u-1.45)*4))+note18(730,930-(u-1.45)*90,.45,'#FFD23F',10,cl((u-1.6)*4));
  z=lerp(1.08,1.12,sm(u/2.3));cx=545;cy=1200}
 else{// Papa has a mop. "Can we clean too?" Then all of them take off: frame one again
  const J=u-1.78,on=sm(J/.12);const hop1=J>0&&J<.46,pre=J>-.22&&J<=0?sm((J+.22)/.2):0;
  // second take-off at the very end, back into the first frame
  const E=u-2.5,h2=E>0?210*Math.sin(cl(E/.42)*PI/2):0,jj=k=>(hop1?190*lift(J/.46):0)+(E>0?h2:0)+(J>.46&&E<=0?Math.abs(Math.sin(bt(u+k)))*20:0);
  o+=room(t,{wx:140,on});o+=sofa(850,1590,620,.86);
  o+=PU({x:905,y:1450,s:.66,ear:J>0?62*lift(J/.5)+Math.sin(u*9)*8:5,gx:-8,gy:3,mouth:J>0?.9:.2,jump:hops(u,[1.85,2.5],60,.45),tail:Math.sin(u*20)*20},t);
  const air=jj(0)>70;
  const pp={x:835,y:1895,s:.68,gx:J>0?0:-16,gy:0,jump:jj(.1),...(air?JUMP:{hL:6,hR:6}),sy:1-pre*.05,tilt:J>0?Math.sin(bt(t))*7:(u>1.0?5:-4),happyEyes:J>0,lean:J>0?6:0};
  const bpA=-155,cxp=pp.x,cyp=pp.y-pp.jump-740*pp.s,atp=(d,n=0)=>[cxp+(Math.cos(rad(bpA))*d-Math.sin(rad(bpA))*n)*pp.s,cyp+(Math.sin(rad(bpA))*d+Math.cos(rad(bpA))*n)*pp.s];
  const n1=atp(190),n2=atp(0,J>0?Math.sin(bt(t)*2)*40:0);const show=sm((u-.02)/.18);pp.lean=0;Object.assign(pp,papaReach(pp,'L',n1[0],n1[1],1),papaReach(pp,'R',n2[0],n2[1],1));
  const pap=P(pp,t)+mop18(cxp,cyp,pp.s*.70,bpA,t*9)+grip(n1[0]-10,n1[1],pp.s*1.35,-1,-65,3)+grip(n2[0]+10,n2[1],pp.s*1.35,1,-60,3);
  const gr=sm((u-1.15)/.25);
  const m={x:lerp(395,430,on),y:1870,s:.74,gx:J>0?6:17,gy:J>0?0:2,jump:jj(0),...(air?{...JUMP,lean:-9,tilt:8}:{hL:5,hR:5,tilt:gr*-6}),mood:gr<.5?'worry':'',oh:u>.75&&u<1.15,happyEyes:u>1.2&&J<0,laugh:J>0,nb:true,sy:1-pre*.06};
  let ma;if(J>-.25)ma=rock(m,t,{cape:J>0?1:.1,a:lerp(-24,-34,air?1:0),st:J>0?44:0});else{Object.assign(m,mamaReach(m,'R',595,1370,1));m.aL=16;m.bL=8;ma=cape18(m,t,.04)+MA(m,t)+knot18(m)+broom18(598,1450,.72,-88-180+180)+grip(606,1372,.95,1,0,3)}
  const k={X:lerp(610,600,on),Y:1965,S:.47,jump:jj(.2)*.95+hops(u,[.9],40,.35),gx:J>0?0:-16,gy:J>0?0:-10,laugh:J>0,lean:0,tilt:J>0?-6:-6,swL:J>0?24:0,swR:J>0?24:0,...(air?{hL:26,kL:-50,hR:26,kR:-50}:{}),aL:40,bL:-40,aR:58,bR:-66};
  const [kx,ky]=bodyPt(k,540,800);
  const kri=K(k,t)+duster18(kx-6,ky,.62,-22)+grip(kx-52,ky+22,.74,-1,-10,3)+grip(kx+66,ky-22,.74,1,-10,3);
  if(J>0)o+=notes18(t,640,1020,5,300);o+=pap+ma+kri;
  if(J>0){if(J>.44)o+=puff(J-.44,430,1880,'#FFD6EA')}
  const q=sm((u-1.6)/.3);z=lerp(lerp(1.1,1.12,u),1.13,q);cx=lerp(600,540,q);cy=lerp(1225,1195,q)}
 return cam(cx,cy,z,0,o+fg)}
const FILM={w:1080,h:1920,fps:30,subtitle:(c,t)=>capSub(c,t),audio:{style:'broomrock',bpm:132,birds:false},shots,draw};
