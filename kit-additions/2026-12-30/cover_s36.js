// KG-020 PAPA COMEDY: "One Trip!"
// Papa carries ALL the shopping from the car in one go. Krishi offers to help (she is hugging the milk from the very first frame). No free hand for the bell: his nose.
// Too wide for the door. Pop! "One trip!" Then Mama: "Where is the milk?" Krishi has it. A hug with arms that have grown very long. "And the eggs?" He is sitting on them. "One more trip."
// Structure: a heavy load that gets harder at every step. Ending: sweet family moment, then one last joke. Never reuse the story.
const G=1850,KS=.56;FIT='zigzag';HAIR='pig';BPM=100;
const shots=[
{d:2.7,title:'All the bags',music:'play',vo:[[.3,'One trip!','p',1.0],[1.35,'Only *one* trip!','p',1.0]],sfx:[[0,'strain'],[.05,'boing'],[.55,'step'],[1.1,'step'],[1.65,'step'],[2.2,'step']]},
{d:2.9,title:'Can I help?',music:'sneak',vo:[[.12,'Can I help, Papa?','k',.97],[1.5,'No, I am strong!','p',1.0]],sfx:[[.02,'pop'],[1.2,'plip'],[2.2,'stretch']]},
{d:2.9,title:'The bell',music:'sneak',vo:[[.12,'My hands are full!','p',1.02]],sfx:[[1.25,'squeak'],[1.7,'squeak'],[2.12,'dingdong']]},
{d:2.6,title:'Stuck',music:'play',vo:[[.75,'Push hard, Puppy!','k',1.0]],sfx:[[.05,'thud'],[.35,'strain'],[1.0,'bark'],[1.6,'strain'],[2.15,'stretch']]},
{d:2.7,title:'One trip',music:'stop',vo:[[.8,'One trip!','p',1.0]],sfx:[[0,'pop'],[.02,'whoosh'],[.34,'thud'],[.42,'eggs'],[.5,'rustle']]},
{d:2.6,title:'Where is the milk',music:'stop',vo:[[.2,'Where is the *milk?*','m',1.0]],sfx:[[1.42,'scratch'],[1.85,'fallw'],[2.25,'bonk']]},
{d:3.4,title:'Krishi has it',music:'full',vo:[[.25,'I have the milk!','k',.97]],sfx:[[0,'pop'],[1.75,'stretch'],[2.3,'twinkle']]},
{d:5.0,title:'The eggs',music:'sneak',vo:[[.2,'And the eggs?','m',1.0],[3.05,'One more trip.','p',.92]],sfx:[[1.55,'creak'],[1.95,'squish'],[2.15,'boing'],[4.0,'step'],[4.4,'step'],[4.8,'step']]}];
const C={ink:'#1d1013',sky:'#FFC97F',sky2:'#FFDCA3',grass:'#6DBB55',path:'#D9C3E6',path2:'#C6ABD8',car:'#E5403C',car2:'#B92A30',house:'#FFF1D6',house2:'#F3D9AC',door:'#20867C',wall:'#C6B2F3',wall2:'#D3C3F8',fl:'#E9824A',fl2:'#D66F39',rug:'#2FA8A0',rug2:'#8FE3DA',pap:'#6DB7EE',pap2:'#4E97D2'};
const bk=(t,o=.4)=>((t*.43+o)%1)<.05;
const K=(p,t)=>krishi2({S:KS,Y:G,talk:talk('k',t),swL:Math.sin(t*6)*6,swR:Math.sin(t*6+1)*6,...p,closed:p.closed||(!p.oh&&!p.happyEyes&&!p.laugh&&!p.nb&&bk(t))});
const P=(p,t)=>papaX({s:.62,talk:talk('p',t),...p,closed:p.closed||(!p.oh&&!p.happyEyes&&!p.nb&&bk(t,.6))});
const MA=(p,t)=>mama({s:.66,talk:talk('m',t),...p,closed:p.closed||(!p.oh&&!p.happyEyes&&!p.nb&&bk(t,.2))});
const PU=(p,t)=>puppy({s:.6,blink:bk(t,.1),...p});
// Krishi with the milk in her arms
const HUG={aL:24,bL:-74,aR:24,bR:-74};
function KM(p,t,r=0){const k={S:KS,Y:G,...HUG,...p},[x,y]=bodyPt(k,527,815);const m=(k.S)*1.62;return K(k,t)+milk17(x,y,m,r+(k.lean||0))+grip(x-80*m,y+38*m,k.S*1.45,-1,r,3)+grip(x+80*m,y+38*m,k.S*1.45,1,r,3)}
// outside: golden evening, hedge, path. o.car, o.door
function car20(x,y,s){return `<g transform="translate(${x} ${y}) scale(${s})"><ellipse cx="0" cy="8" rx="330" ry="28" fill="#4b3560" opacity=".35"/>${[-1,1].map(d=>`<rect x="${d*210-46}" y="-90" width="92" height="98" rx="24" fill="#2b2430" ${Ik(8)}/>`).join('')}<path d="M-230 -330 L-190 -620 Q0 -668 190 -620 L230 -330 Z" fill="${C.car2}" ${Ik(9)}/><path d="M-176 -560 Q0 -604 176 -560 L196 -400 H-196 Z" fill="#CDEBFA" ${Ik(8)}/><rect x="-290" y="-350" width="580" height="290" rx="56" fill="${C.car}" ${Ik(9)}/><rect x="-206" y="-330" width="412" height="190" rx="22" fill="#3a2435" ${Ik(8)}/><path d="M-190 -160 H190" stroke="#5e3f57" stroke-width="14"/>${[-1,1].map(d=>`<rect x="${d*246-26}" y="-300" width="52" height="92" rx="16" fill="#FFD23F" ${Ik(7)}/>`).join('')}<rect x="-84" y="-122" width="168" height="46" rx="8" fill="#fff" ${Ik(6)}/></g>`}
function out(t,o={}){let s=`<rect x="-900" y="-900" width="3000" height="2400" fill="${C.sky}"/><circle cx="820" cy="980" r="300" fill="${C.sky2}" opacity=".8"/>`+cloud(190+Math.sin(t*.3)*24,830,.62,'#FFF4DF')+cloud(930-Math.sin(t*.25)*20,900,.45,'#FFF4DF');
 for(let k=-4;k<12;k++)s+=`<circle cx="${k*150}" cy="1400" r="118" fill="#3F9A52" ${Ik(7)}/>`;s+=`<rect x="-900" y="1390" width="3000" height="130" fill="#3F9A52"/>`;for(let k=0;k<16;k++)s+=`<circle cx="${-500+k*137}" cy="${1390+rnd(k)*70}" r="13" fill="${['#FF8FB3','#fff','#FFD23F'][k%3]}"/>`;
 s+=`<rect x="-900" y="1500" width="3000" height="1500" fill="${C.path}"/><path d="M-900 1500 H2100" ${Ik(8)}/>`;for(let r=0;r<6;r++){const y=1500+[60,140,240,360,500,660][r];s+=`<path d="M-900 ${y} H2100" stroke="${C.path2}" stroke-width="8"/>`}for(let k=-6;k<8;k++)s+=`<path d="M${540+k*150} 1500 L${540+k*330} 2300" stroke="${C.path2}" stroke-width="8"/>`;
 if(o.car)s+=car20(o.car,1640,o.cs||.82);
 if(o.door){s+=`<rect x="-900" y="-900" width="3000" height="2430" fill="${C.house}"/>`;for(let k=0;k<20;k++)s+=`<path d="M-900 ${560+k*52} H2100" stroke="${C.house2}" stroke-width="7"/>`;s+=`<rect x="-900" y="1500" width="3000" height="34" fill="#A98BC0" ${Ik(7)}/>`;
  s+=`<rect x="606" y="846" width="428" height="680" rx="16" fill="#fff" ${Ik(9)}/><rect x="640" y="880" width="360" height="646" rx="10" fill="${C.door}" ${Ik(8)}/>${[[672,920],[838,920],[672,1220],[838,1220]].map(([a,b])=>`<rect x="${a}" y="${b}" width="130" height="250" rx="10" fill="#2FA598" ${Ik(6)}/>`).join('')}<circle cx="672" cy="1200" r="19" fill="#FFD23F" ${Ik(6)}/><path d="M560 1534 H1080 V1580 H560 Z" fill="#fff" ${Ik(8)}/><g transform="translate(150 1530)"><path d="M-60 0 L-74 -120 H74 L60 0 Z" fill="#FF8A3C" ${Ik(8)}/><path d="M0 -118 C-90 -170 -110 -290 -50 -270 C-40 -350 40 -350 50 -270 C110 -290 90 -170 0 -118 Z" fill="#3FAE5A" ${Ik(8)}/></g>`}
 return s}
// bags on Papa. p as given to P(); n per arm; sw = swing
function load(p,t,o={}){const n=o.n||3,s=p.s,sw=Math.sin(t*(o.f||7.2))*(o.sw??7);let o1='';for(const d of [-1,1]){const a=rad(p[d>0?'aR':'aL']),b=rad(p[d>0?'bR':'bL']);
  const ex=138+Math.sin(a)*190*PLEN,ey=-1010+Math.cos(a)*190*PLEN;const pts=[[ex*.98,ey-6],[ex+Math.sin(b)*85*PLEN,ey+Math.cos(b)*85*PLEN],[ex+Math.sin(b)*176*PLEN,ey+Math.cos(b)*176*PLEN]].slice(3-n);
  pts.forEach(([X,Y],k)=>{const l=rad(p.lean||0),lx=d*X*s*(p.sx||1),ly=Y*s;o1+=bag17(p.x+lx*Math.cos(l)-ly*Math.sin(l)+d*[-6,30,-14][k]*s,p.y-(p.jump||0)+lx*Math.sin(l)+ly*Math.cos(l)-10,s*(o.bs||1.62)*[.92,.96,1.06][k],(d>0?3:0)+k,sw*(k%2?-1:1)+d*[4,-8,2][k])})}
 return o1}
// things sticking up behind him
const pack20=(p,t)=>`<g transform="translate(${p.x} ${p.y-(p.jump||0)}) rotate(${p.lean||0}) scale(${p.s*(p.sx||1)} ${p.s})">${[[-215,-26,'#E9A35A'],[-150,-10,'#E9A35A'],[215,24,'g'],[150,10,'g']].map(([x,r,c],k)=>`<g transform="translate(${x} -980) rotate(${r+Math.sin(t*7+k)*2})">${c==='g'?`<path d="M-22 0 V-250 H22 V0 Z" fill="#F4FFE0" ${Ik(9)}/><path d="M-26 -240 C-90 -330 -70 -430 -40 -450 C-20 -400 -10 -380 0 -330 C10 -400 40 -440 66 -450 C80 -390 60 -310 26 -240 Z" fill="#3FAE5A" ${Ik(9)}/>`:`<path d="M-40 0 V-370 Q-40 -420 0 -424 Q40 -420 40 -370 V0 Z" fill="${c}" ${Ik(9)}/><path d="M-26 -330 L26 -300 M-26 -250 L26 -220 M-26 -170 L26 -140" stroke="#B87534" stroke-width="13" stroke-linecap="round"/>`}</g>`).join('')}<path d="M-206 -1060 Q0 -1120 206 -1060 L226 -640 H-226 Z" fill="#E0559A" ${Ik(9)}/></g>`;
const pineOn=(p,t,r=0)=>onPapa(p,pine17(8,-396,.86,Math.sin(t*7.2)*7+r));
const FULL=(p,t,o={})=>pack20(p,t)+P(p,t)+(o.noNeck?'':`<g transform="translate(${p.x} ${p.y-(p.jump||0)}) rotate(${p.lean||0}) scale(${p.s})"><path d="M-96 -1052 Q-70 -940 0 -905 Q70 -940 96 -1052" fill="none" ${Ik(26)}/><path d="M-96 -1052 Q-70 -940 0 -905 Q70 -940 96 -1052" fill="none" stroke="#8FE3BF" stroke-width="12"/>${bag17(0,-960,1.45,3,Math.sin(t*7.2)*3)}</g>`)+load(p,t,o)+(o.noPine?'':pineOn(p,t));
const wad=(u,f=1.8)=>{const a=u*f*PI,s=Math.sin(a);return{lean:s*4.5,tilt:-s*4,hL:8+Math.max(0,s)*14,kL:-Math.max(0,s)*30,hR:8+Math.max(0,-s)*14,kR:-Math.max(0,-s)*30,jump:Math.abs(s)*10}};
// hall
function hall20(t,o={}){let s=`<rect x="-900" y="-900" width="3000" height="2500" fill="${C.wall}"/>`;for(let k=0;k<26;k++)s+=`<rect x="${-900+k*120}" y="-900" width="56" height="2500" fill="${C.wall2}"/>`;
 s+=`<rect x="-900" y="1250" width="3000" height="270" fill="#fff"/><path d="M-900 1250 H2100" ${Ik(8)}/>`;for(let k=0;k<20;k++)s+=`<rect x="${-880+k*150}" y="1284" width="118" height="190" rx="8" fill="none" stroke="#DDD0F0" stroke-width="9"/>`;
 if(o.hook!==false)s+=`<g transform="translate(${o.hx||150} 0)"><path d="M-110 930 H110" ${Ik(30)}/><path d="M-110 930 H110" stroke="#F2A65A" stroke-width="18" stroke-linecap="round"/><path d="M-60 936 Q-100 1010 -92 1180 H-22 Q-20 1010 -60 936 Z" fill="#F2569B" ${Ik(8)}/><path d="M56 936 C30 960 40 1000 32 1130 H84 C76 1000 84 960 56 936 Z" fill="#FFD23F" ${Ik(8)}/></g>`;
 s+=`<rect x="-900" y="1510" width="3000" height="1500" fill="${C.fl}"/><rect x="-900" y="1496" width="3000" height="26" fill="#fff" ${Ik(6)}/>`;for(let k=0;k<9;k++)s+=`<path d="M-900 ${1570+k*76} H2100" stroke="${C.fl2}" stroke-width="7"/>`;
 return s+(o.rug===false?'':`<ellipse cx="540" cy="1800" rx="600" ry="170" fill="${C.rug}" ${Ik(8)}/><ellipse cx="540" cy="1800" rx="520" ry="134" fill="none" stroke="${C.rug2}" stroke-width="15" stroke-dasharray="34 24"/>`)}
const egg20=(x,y,s,sq=1)=>`<g transform="translate(${x} ${y}) scale(${s} ${s})"><path d="M-190 6 C-240 40 -110 58 -60 40 C-20 66 60 60 90 40 C150 60 250 40 190 4 Z" fill="#FFF9E8" ${Ik(7)}/><ellipse cx="-70" cy="22" rx="54" ry="20" fill="#FFC21F" ${Ik(6)}/><ellipse cx="86" cy="20" rx="48" ry="17" fill="#FFC21F" ${Ik(6)}/><path d="M-130 8 L-146 ${-54*sq} Q-100 ${-84*sq} -72 ${-50*sq} Q-40 ${-88*sq} -8 ${-50*sq} Q30 ${-90*sq} 62 ${-48*sq} Q100 ${-80*sq} 146 ${-44*sq} L132 10 Z" fill="#9AA7B8" ${Ik(8)}/>${[[-96,-60,-14],[10,-62,10],[100,-52,20]].map(([a,b,r])=>`<path transform="translate(${a} ${b*sq}) rotate(${r})" d="M-28 6 L-20 -20 L-8 -4 L2 -26 L12 -6 L24 -18 L28 8 Q0 22 -28 6 Z" fill="#FFE9CF" ${Ik(6)}/>`).join('')}</g>`;
// heap of bags on the floor. (x,y) floor centre
const heap=(x,y,s,w=0)=>[[-300,-30,3,-6],[-150,-62,1,5],[150,-60,4,-5],[300,-28,0,7],[-225,20,2,3],[232,24,5,-4]].map(([a,b,k,r],i)=>bag17(x+a*s,y+b*s-282*s*1.2,s*1.2,k,r+Math.sin(w*20+i)*w*8)).join('');
const noodle=(pts,s)=>{let d=`M${pts[0][0]} ${pts[0][1]} C${pts.slice(1,4).map(q=>q.join(' ')).join(' ')}`;if(pts[4])d+=` S${pts[4].join(' ')} ${pts[5].join(' ')}`;return `<path d="${d}" fill="none" stroke="${C.ink}" stroke-width="${84*s}" stroke-linecap="round"/><path d="${d}" fill="none" stroke="${skin}" stroke-width="${72*s}" stroke-linecap="round"/><path d="${d}" pathLength="100" fill="none" stroke="${C.ink}" stroke-width="${101*s}" stroke-dasharray="40 200"/><path d="${d}" pathLength="100" fill="none" stroke="${C.pap}" stroke-width="${90*s}" stroke-dasharray="38 200"/>`};
const SEAT={hL:74,kL:-28,hR:74,kR:-28,shadow:false};
function draw(t,s,u){const i=TL.indexOf(s);let o='',z=1,cx=540,cy=1200,fg='';PLEN=1;
 if(i===0){// frame one: a mountain of bags with Papa inside it; Krishi hugs the milk
  const p={x:690,y:1830,s:.64,aL:40,bL:20,aR:40,bR:20,...wad(u+.28),gx:-8,gy:3,mood:'worry',nb:u<.5};if(u>1.7){p.happyEyes=true}
  o+=out(t,{car:985,cs:.72})+FULL(p,t);
  const k={X:262,Y:1880,S:.55,gx:18,gy:-8,...keys(u,[[0,{...HUG,oh:true,lean:-4,tilt:-3,hL:5,hR:5}],[1.45,{...HUG,lean:3,tilt:6,mood:'worry',hL:4,hR:4},.2]]),jump:u<.36?Math.sin((u+.12)/.48*PI)*34:0};k.gx=18;k.gy=-8;
  o+=KM(k,t,-6);
  // an orange drops and rolls to her feet
  const f=cl((u-.25)/.5),ro=cl((u-.75)/1.0);if(u>.25){const [ox,oy]=[lerp(780,770,f)-ro*330,lerp(1500,1905,f*f)-Math.abs(Math.sin(ro*PI*2.4))*50*(1-ro)];o+=`<g transform="translate(${ox} ${oy}) rotate(${-ro*400})"><circle r="32" fill="#FF9A2E" ${Ik(7)}/><path d="M-6 -30 q12 -20 26 -14" stroke="#3FAE5A" stroke-width="10" stroke-linecap="round" fill="none"/></g>`}
  fg+=sweat17(t,755,960,3,1);for(const d of [-1,1])if(u<.5)fg+=`<path d="M${660+d*330} ${1180} q${d*40} 60 0 120" stroke="#fff" stroke-width="13" fill="none" stroke-linecap="round" opacity="${1-u*2}"/>`;
  z=lerp(1.07,1.11,sm(u/2.6));cx=534;cy=1190}
 else if(i===1){// close: "Can I help?" "No, I am strong!" and his arms get longer
  const st=sm((u-2.2)/.5);PLEN=1+st*.34+(u>2.2?Math.sin((u-2.2)*26)*.05*Math.exp(-(u-2.2)*4):0);
  const pr=u>1.45,p={x:705,y:2290,s:.98,aL:30,bL:12,aR:30,bR:12,gx:pr&&u<2.2?0:(u<2.2?-16:-6),gy:pr?(u>2.35?14:0):10,mood:pr&&u<2.2?'cross':'worry',tilt:pr?Math.sin(u*9)*3+3:-7,lean:Math.sin(u*16)*1.2,hL:6,hR:6,nb:true,oh:u>2.4,sy:u>1.45&&u<2.2?1.015:1};
  o+=out(t)+FULL(p,t,{sw:u>2.2?14:5});
  const up=sm(u/.2);const k={X:285,Y:2075,S:.66,gx:16,gy:-9,...keys(u,[[0,{...HUG,happyEyes:false,tilt:5,lean:3}],[1.5,{...HUG,tilt:-6,lean:-3},.2],[2.4,{...HUG,oh:true,tilt:0,lean:-5},.14]]),jump:hops(u,[.1,.55],44,.4)};k.gx=16;k.gy=u>2.3?6:-9;
  o+=KM(k,t,-6+Math.sin(u*10)*3*(1-sm(u-1)));
  fg+=sweat17(t,850,960,3,1)+sweat17(t+.3,560,960,2,-1);
  z=lerp(1.0,1.05,sm(u/2.9));cx=540;cy=1105}
 else if(i===2){// no free hand: he rings with his nose
  const po=(a,d=.34)=>{const q=(u-a)/d;return q>0&&q<1?Math.sin(q*PI):0};const push=Math.max(po(1.1),po(1.55),u>1.98?Math.min(1,(u-1.98)/.16)*(1-sm((u-2.55)/.2)):0);
  PLEN=1.24;const p={x:596,y:1850,s:.62,aL:34,bL:8,aR:34,bR:8,lean:-push*13.5+(1-push)*Math.sin(u*7)*1.5,tilt:-push*5+(u<1?Math.sin(u*8)*5:0),gx:push>.2?-14:(u<.95?0:-14),gy:0,mood:'worry',hL:6,hR:6+push*20,kR:-push*24,nb:true,closed:push>.75,happyEyes:u>2.6};
  const on=u>2.12;o+=out(t,{door:1});
  const bz=on?Math.sin(u*60)*3:0;o+=`<g transform="translate(${218+bz} 1040)"><rect x="-52" y="-74" width="104" height="148" rx="26" fill="#7C5CFF" ${Ik(8)}/><circle r="${on||push>.8?25:31}" fill="${on?'#FF5A5F':'#FFD23F'}" ${Ik(7)}/><path d="M-12 40 h24" ${Ik(6)}/></g>`;
  o+=FULL(p,t,{sw:9+push*8});
  if(on)for(let k=0;k<3;k++){const q=((u-2.12)*1.9+k/3)%1;fg+=`<path d="M${150-q*50} ${970} Q${115-q*60} 1040 ${150-q*50} 1110" fill="none" stroke="#fff" stroke-width="${13*(1-q)+3}" stroke-linecap="round" opacity="${1-q*.8}"/>`}
  if(on){const q=cl((u-2.12)/.12);fg+=say16([['DING','#FFD91F'],['DONG!','#FFD91F']],285,742,96,q)}
  const k={X:872,Y:1905,S:.52,...keys(u,[[0,{...HUG,tilt:4}],[1.15,{...HUG,oh:true,tilt:-6},.18],[2.2,{...HUG,happyEyes:true,tilt:6},.18]])};k.gx=-17;k.gy=-8;k.jump=hops(u,[2.2],46,.4);o+=KM(k,t,5);
  z=lerp(1.08,1.13,sm(u/2.9));cx=515;cy=1165}
 else if(i===3){// too wide for the door. Krishi hops at the window
  const a=Math.sin(u*13),pop=sm((u-2.3)/.3);PLEN=1.0;o+=hall20(t,{rug:false,hook:false});
  const HX=415,HW=248;
  // window beside the door
  o+=`<rect x="742" y="900" width="306" height="350" rx="12" fill="${C.sky}" stroke="#fff" stroke-width="30"/><clipPath id="w20"><rect x="742" y="900" width="306" height="350"/></clipPath><g clip-path="url(#w20)"><circle cx="800" cy="1240" r="80" fill="#3F9A52"/><circle cx="990" cy="1250" r="90" fill="#3F9A52"/>`;
  const hp=Math.abs(Math.sin(u*6.6)),k={X:895,Y:1625-hp*100,S:.43,...HUG,ground:false,tilt:a*4,gx:-14,gy:2,mood:'worry',nb:true};o+=KM(k,t,4)+`</g><rect x="727" y="885" width="336" height="380" rx="16" fill="none" ${Ik(8)}/><rect x="757" y="915" width="276" height="320" rx="6" fill="none" ${Ik(6)}/>`;
  // doorway
  o+=`<rect x="${HX-HW}" y="830" width="${HW*2}" height="780" fill="${C.sky}"/><rect x="${HX-HW}" y="1390" width="${HW*2}" height="220" fill="#3F9A52"/>`;
  const p={x:HX+a*8,y:1795+pop*16,s:.66*(1+pop*.06),aL:46,bL:16,aR:46,bR:16,lean:a*3.4,tilt:-a*6,jump:Math.abs(a)*8,hL:10+Math.max(0,a)*8,hR:10+Math.max(0,-a)*8,mood:'worry',nb:true,closed:u<.5||(u>1.6&&u<2.3),oh:u>2.3,gx:u<1.6?14:0};
  o+=`<clipPath id="d20"><path d="M${HX-HW} 200 H${HX+HW} V1610 H${HX+HW+30} V2400 H${HX-HW-30} V1610 H${HX-HW} Z"/></clipPath><g clip-path="url(#d20)">${FULL(p,t,{sw:4,bs:1.4})}</g>`;
  const bu=6+Math.abs(a)*9;o+=[-1,1].map(d=>{const x=HX+d*(HW+18);return `<path d="M${x} 1610 Q${x+d*bu} 1180 ${x} 806" fill="none" stroke="${C.ink}" stroke-width="54"/><path d="M${x} 1610 Q${x+d*bu} 1180 ${x} 806" fill="none" stroke="#fff" stroke-width="38"/>`}).join('')+`<path d="M${HX-HW-44} 812 H${HX+HW+44}" stroke="${C.ink}" stroke-width="54"/><path d="M${HX-HW-36} 812 H${HX+HW+36}" stroke="#fff" stroke-width="38"/>`;
  // the pineapple and leeks stay in front of the top beam
  for(const d of [-1,1])for(let k=0;k<3;k++)if(Math.abs(a)>.6)fg+=`<path d="M${HX+d*(HW+60)} ${1050+k*110} l${d*46} ${(k-1)*16}" stroke="#F2569B" stroke-width="13" stroke-linecap="round"/>`;
  z=lerp(1.07,1.13,sm(u/2.6));cx=548;cy=1135}
 else if(i===4||i===5){// Pop! He lands on the heap. "One trip!" Then Mama looks into a bag
  const L2=i===5,PX=L2?660:570,q=L2?9:u,land=cl(u/.34);
  const sq=!L2&&u>.34?Math.exp(-(u-.34)*6)*Math.abs(Math.sin((u-.34)*16)):0;
  o+=hall20(t,{hx:L2?860:180});
  const zoom=L2?sm((u-1.45)/.25):0;
  if(!L2&&u<.34){const p={x:lerp(400,PX,land),y:lerp(1800,1960,land*land)-Math.sin(land*PI)*110,s:.62,aL:120,bL:150,aR:120,bR:150,hL:50,hR:50,kL:-40,kR:-40,lean:lerp(-30,0,land),oh:true,nb:true,shadow:false};o+=heap(lerp(440,PX,land),lerp(1760,1870,land)-Math.sin(land*PI)*150,.72,.6)+P(p,t)+pineOn(p,t,20)}
  else{const w=L2?0:Math.max(0,.6-(u-.34));o+=heap(PX,1865,.76,w).split('</g></g>').join('</g></g>');
   const v=u-.34;let p={x:PX,y:2010,s:.66,...SEAT,sy:1-sq*.12,tilt:0,nb:true};
   if(!L2){const up=sm((u-.95)/.16)*(1-sm((u-2.25)/.25));PLEN=1.75;const wv=Math.sin(u*13);Object.assign(p,{aL:lerp(30,142+wv*12,up),bL:lerp(74,150-wv*34,up),aR:lerp(30,142-wv*12,up),bR:lerp(74,150+wv*34,up),oh:u<.7,happyEyes:u>.95,tilt:up*wv*5,mood:'worry',jump:up*Math.abs(wv)*10})}
   else{PLEN=1.75;Object.assign(p,{aL:30,bL:74,aR:30,bR:74,happyEyes:u<.35,gx:u<1.45?-16:0,gy:u<1.45?-6:0,mood:u>1.2?'worry':'',tilt:u<1.45?-6:0,oh:u>2.3&&u<2.6,closed:u>1.95&&u<2.03});
    if(u>1.45&&u<2.2)p.turn=Math.sin(u*46)*1.5}
   o+=P(p,t);const f=L2?cl((u-1.85)/.45):0;if(f<1)o+=onPapa(p,pine17(8+f*190,-396+f*f*560-Math.sin(f*PI)*40,.86,L2?f*150+(u>1.45?Math.sin(u*9)*6:0):Math.sin(u*13)*8));else o+=pine17(865,1890-Math.abs(Math.sin(cl((u-2.3)/.3)*PI))*30,.58,82);
   if(L2&&u>1.6)fg+=sweat17(t,PX+100,1010,2,1)}
  if(!L2&&u>.34&&u<.75)o+=puff(u-.34,PX,1880,'#fff');
  if(!L2){const e=sm((u-.6)/.3);if(u>.55)o+=PU({x:lerp(1130,935,e),y:1900,s:.56,jump:u<.95?Math.abs(Math.sin(u*14))*20:hops(u,[1.5,2.0],40,.35),tail:Math.sin(u*22)*22,gx:-7,gy:-5,mouth:u>1.4?.7:0,ear:Math.sin(u*10)*9},t)}
  if(L2){const m={x:235,y:1880,s:.66,gx:lerp(6,15,sm((u-.6)/.2)),gy:u<.5?14:-2,tilt:u<.5?8:-3,mood:u>.5?'':'',hL:4,hR:4,nb:u>1.2};Object.assign(m,mamaReach(m,'L',150,1330,-1));Object.assign(m,u<.62?mamaReach(m,'R',335,1370,1):{aR:58,bR:-46});
   o+=MA(m,t)}
  z=L2?lerp(lerp(1.08,1.1,u/1.4),1.8,zoom):lerp(1.1,1.12,u/2.7);cx=L2?lerp(545,668,zoom):lerp(540,560,sm(u/.5));cy=L2?lerp(1200,1120,zoom):1200}
 else if(i===6){// the milk was with Krishi all the time. A hug with very long arms
  const PX=770,h=sm((u-1.75)/.4);o+=hall20(t,{hx:860})+heap(PX,1865,.76);
  const ph=Math.sin(u*5)*3*h;PLEN=h>0?.24:1.75;
  const p={x:PX-h*62,y:2010-h*20,s:.66,...SEAT,aL:30,bL:74,aR:30,bR:74,gx:-17,gy:6,oh:u<.8,nb:true,happyEyes:u>.95,tilt:h?-7+ph:(u>.95?6:0),lean:-h*4,jump:u>.95&&u<1.4?hops(u,[.95],30,.35):0};
  o+=MA({x:122,y:1745,s:.6,aL:14,bL:6,aR:u>.3?40:14,bR:u>.3?150:6,gx:15,gy:4,oh:u<.6,happyEyes:u>1.0,tilt:4+ph},t)+burst(u,600,1040,12,400,['#FFD23F','#fff','#4DA3FF'])+(h>0?papaNA({...p}):P(p,t));
  const KX=lerp(385,405,h);
  if(u<1.55){const k={X:KX,Y:1890,S:.6,...keys(u,[[0,{aL:55,bL:-55,aR:112,bR:166,hL:6,hR:6,laugh:true,lean:-4}],[1.1,{aL:55,bL:-55,aR:112,bR:166,hL:4,hR:4,tilt:6,gx:14,gy:-6,lean:0},.2]]),jump:Math.sin(cl((u+.06)/.5)*PI)*70};const [mx,my]=palm(k,'R',70);
   o+=K(k,t)+milk17(mx+4,my-128,.98,6+Math.sin(u*9)*4)+grip(mx+66,my-52,.92,1,8,3)+grip(mx-60,my-52,.92,-1,8,2)}
  else{const k={X:KX,Y:1890,S:.6,tilt:8+ph,lean:h*3,happyEyes:h>.4,gx:12,gy:-6};
   const sx=p.x-100,sy=1375,ax=KX,ay=1650;
   const Y=1648,wv=Math.sin(u*5)*4;
   const skn=(d,w)=>`<path d="${d}" fill="none" stroke="${C.ink}" stroke-width="${w+12}" stroke-linecap="round"/><path d="${d}" fill="none" stroke="${skin}" stroke-width="${w}" stroke-linecap="round"/>`;
   if(h>0)o+=noodle([[p.x-96,1400],[lerp(p.x-170,KX-210,h),1420],[lerp(p.x-190,KX-240,h),1560],[lerp(p.x-150,KX-150,h),Y+wv]],.66)+noodle([[p.x+96,1400],[p.x+190,1440],[p.x+170,1600],[lerp(p.x+120,KX+150,h),Y-14+wv]],.66);
   o+=KM(k,t,4);
   if(h>.55){const e=sm((h-.55)/.45);const xa=lerp(KX-150,KX+70,e),xb=lerp(KX+150,KX-66,e);o+=skn(`M${KX-150} ${Y+wv} Q${KX-60} ${Y+66} ${xa} ${Y+40}`,47)+grip(xa+6,Y+38,1.0,-1,-8,4)+skn(`M${KX+150} ${Y-14+wv} Q${KX+60} ${Y+40} ${xb} ${Y+4}`,47)+grip(xb-6,Y+2,1.0,1,8,4)}}
  if(u>2.2)for(let k=0;k<5;k++){const q=((u-2.2)*.8+k/5)%1;if(u-2.2>k*.12)fg+=heart17(330+k*105+Math.sin(u*5+k)*12,1010-q*170+(k%2)*60,.55+.16*(k%3),(1-q)*1.6)}
  z=lerp(1.1,1.17,sm((u-1.5)/1.2));cx=lerp(535,500,h);cy=1205}
 else{// "And the eggs?" Everybody looks at Papa's seat
  const lift=sm((u-1.55)/.3),st=sm((u-2.7)/.35),go=u>3.9?(u-3.9):0;o+=hall20(t,{hx:860});
  const bx=[[-300,-30,3,-6],[300,-28,0,7],[-225,20,2,3],[232,24,5,-4]].map(([a,b,k,r])=>bag17(690+a*.76,1865+b*.76-257,.91,k,r)).join('');o+=bx;
  const EX=690;const eggs=u<=1.55?'':egg20(EX,1885,1.25,.62)+[-1,0,1].map(d=>`<path d="M${EX+d*46} 1836 Q${EX+d*46+Math.sin(u*6+d)*6} ${lerp(1836,1700,lift)*.5+918} ${EX+d*40} ${lerp(1836,1772-st*70,lift)}" stroke="${C.ink}" stroke-width="${26*(1-st)+.01}" stroke-linecap="round" opacity="${1-st}"/><path d="M${EX+d*46} 1836 Q${EX+d*46+Math.sin(u*6+d)*6} ${lerp(1836,1700,lift)*.5+918} ${EX+d*40} ${lerp(1836,1772-st*70,lift)}" stroke="#FFC21F" stroke-width="${15*(1-st)+.01}" stroke-linecap="round" opacity="${1-st}"/>`).join('');
  const w=go?wad(go,2.6):{};PLEN=lerp(1.75,2.2,st);
  const p={x:EX+go*165,y:lerp(2010,1852,st)-lift*(1-st)*70,s:.66,hL:lerp(74-lift*14,5,st),kL:lerp(-28-lift*24,0,st),hR:lerp(74-lift*14,5,st),kR:lerp(-28-lift*24,0,st),shadow:st>.5,aL:lerp(30,12,st),bL:lerp(74,6,st),aR:lerp(30,12,st),bR:lerp(74,6,st),nb:true,gx:u<1.2?-14:(u<2.5?-6:(go?14:0)),gy:u<1.2?-2:(u<2.6?16:0),mood:'worry',oh:u>1.95&&u<2.6,tilt:u<1.2?-5:(u<2.6?-8:(go?0:4)),closed:u>2.72&&u<2.95,...w};
  if(st>.5){p.aL=14;p.bL=2+Math.sin(u*9)*6;p.aR=14;p.bR=2+Math.sin(u*9+1)*6}
  o+=P(p,t)+eggs;
  o+=MA({x:150,y:1830,s:.62,...keys(u,[[0,{aL:14,bL:6,aR:52,bR:118,gx:15,gy:0}],[1.3,{aL:14,bL:6,aR:52,bR:118,gx:15,gy:10,tilt:5},.2],[2.0,{aL:14,bL:6,aR:70,bR:192,oh:true,gx:15,gy:10,hL:4,hR:4},.16],[3.0,{aL:14,bL:6,aR:66,bR:196,happyEyes:true,tilt:7},.2]])},t);
  const k={X:360,Y:1920,S:.54,...keys(u,[[0,{...HUG,tilt:4}],[1.35,{...HUG,tilt:9,lean:6},.2],[1.98,{...HUG,oh:true,tilt:-5,lean:-5},.14],[2.9,{...HUG,laugh:true,tilt:6},.2]])};k.gx=17;k.gy=u<1.3?-6:(u<2.8?7:-7);k.jump=hops(u,[2.0,3.1,3.6],40,.36);o+=KM(k,t,-4);
  z=lerp(1.08,1.16,sm((u-1.2)/.6))-sm((u-2.8)/.5)*.06;cx=lerp(545,560,sm((u-1.2)/.6));cy=lerp(1200,1230,sm((u-1.2)/.5)*(1-sm((u-2.7)/.4)))}
 PLEN=1;return cam(cx,cy,z,0,o+fg)}
const FILM={w:1080,h:1920,fps:30,subtitle:(c,t)=>capSub(c,t),audio:{style:'heavyho',bpm:100,birds:false},shots,draw};
const covT=(l,y,fs)=>`<g font-family="Fredoka" font-weight="700" font-size="${fs}" text-anchor="middle">${l.map(([s,c],i)=>`<text x="540" y="${y+i*fs*1.02}" fill="${c}" stroke="#1d1013" stroke-width="44" paint-order="stroke" stroke-linejoin="round">${s}</text>`).join("")}</g>`;
FILM.draw=(t)=>{const p={x:690,y:2120,s:.92,aL:40,bL:20,aR:40,bR:20,lean:3,tilt:-6,gx:-14,gy:4,mood:'worry',oh:true};return cam(540,1080,1,0,out(1)+pack20(p,1)+papaX(p)+FULL(p,1).slice(0,0)+load(p,1)+pineOn(p,1)+sweat17(1.2,840,880,3,1)+krishi2({X:260,Y:2010,S:.68,aL:28,bL:152,aR:28,bR:152,oh:true,gx:17,gy:-9,tilt:-4}))+covT([['ONE TRIP!','#FFD91F']],300,190)}
