// KG-019 WHO TOOK IT? "Who Took Mama's Phone?"
// Pots fly out of a kitchen cupboard: Mama is inside, looking for her phone with a very bright light. She questions Krishi and Puppy with it. At 5 s we see
// what the light is: the phone. Krishi tries to tell her ("Mama, your hand!" "Yes, I washed it!"). Papa calls it, it rings in her hand...
// and she answers it: "I cannot talk. I lost my phone!" "Oh no! Good luck!" Structure: the answer is in plain sight, everyone else must wait. Ending: smooth loop. Never reuse the story.
const G=1850,KS=.56;FIT='kiwi';HAIR='bob';BPM=126;
const shots=[
{d:2.6,title:'Pots fly',music:'play',vo:[[.5,'Who took my *phone?*','m',1.0]],sfx:[[0,'clang'],[.02,'boing'],[.34,'clang'],[.95,'clang'],[1.62,'clang'],[2.05,'clang'],[2.3,'whoosh']]},
{d:2.7,title:'Was it you?',music:'sneak',vo:[[.2,'Was it you?','m',1.0],[1.3,'Not me, Mama!','k',.97]],sfx:[[0,'clickon'],[.62,'swish'],[2.25,'whine']]},
{d:2.9,title:'The light is the phone',music:'sneak',vo:[[1.15,'Then who has it?','m',1.0]],sfx:[[.02,'whoosh'],[.42,'pop'],[.5,'twinkle'],[1.0,'boing']]},
{d:3.5,title:'Your hand',music:'sneak',vo:[[.05,'Mama, look!','k',.97],[1.2,'Your *hand!*','k',.97],[2.15,'Yes, I washed it!','m',1.02]],sfx:[[0,'creak'],[.3,'hop'],[.85,'hop'],[1.75,'swish']]},
{d:2.6,title:'I will call it',music:'sneak',vo:[[.25,'I will call it.','p',.95]],sfx:[[.02,'pop'],[1.35,'dial'],[1.75,'patpat']]},
{d:3.6,title:'Ring',music:'stop',vo:[[2.5,'There it is!','k',.97]],sfx:[[.75,'ringt'],[.8,'boing'],[1.5,'ringt']]},
{d:4.0,title:'Hello?',music:'stop',vo:[[.2,'Hello?','m',.95],[1.16,'I cannot talk.','m',1.0],[2.42,'I lost my phone!','m',1.0]],sfx:[[.05,'clickon'],[3.6,'boing']]},
{d:3.2,title:'Good luck',music:'full',vo:[[.2,'Oh no! Good luck!','p',.97]],sfx:[[.05,'clang'],[.7,'clang'],[1.3,'clang'],[1.72,'bonk'],[1.8,'clang'],[2.3,'clang'],[2.75,'boing']]}];
const C={ink:'#1d1013',wall:'#F58BAA',wall2:'#F9A5BE',cup:'#FFF3DC',cup2:'#EBD6AE',top:'#5A3A8E',fl:'#6B4BA8',fl2:'#7C5CBC',dark:'#33203F',must:'#E9A93A',teal:'#17A2A2',boot:'#8A3F7C',fr:'#FFD23F',fr2:'#EDB21E'};
const bk=(t,o=.4)=>((t*.43+o)%1)<.05;
const K=(p,t)=>krishi2({S:KS,Y:G,talk:talk('k',t),...p,closed:p.closed||(!p.oh&&!p.happyEyes&&!p.laugh&&!p.nb&&bk(t))});
const Kd=(p,t)=>krishiS({S:KS,Y:G,talk:talk('k',t),...p,closed:p.closed||bk(t)});
const P=(p,t)=>papa({s:.7,talk:talk('p',t),...p,closed:p.closed||(!p.oh&&!p.happyEyes&&!p.nb&&bk(t,.6))});
const MA=(p,t)=>mama({s:.7,talk:talk('m',t),...p,closed:p.closed||(!p.oh&&!p.happyEyes&&!p.nb&&bk(t,.2))});
const PU=(p,t)=>puppy({s:.6,blink:bk(t,.1),...p});
const cb=(x,w)=>`<rect x="${x}" y="1222" width="${w}" height="276" rx="12" fill="${C.cup}" ${Ik(8)}/><rect x="${x+26}" y="1250" width="${w-52}" height="220" rx="10" fill="none" stroke="${C.cup2}" stroke-width="9"/><circle cx="${x+w-34}" cy="1290" r="13" fill="#F0503C" ${Ik(5)}/>`;
// kitchen. o.open: the cupboard Mama is in; o.fridge
function kit(t,o={}){let s=`<rect x="-900" y="-900" width="3000" height="2500" fill="${C.wall}"/>`;for(let c=-5;c<14;c++)for(let r=0;r<4;r++)s+=`<rect x="${c*120+6}" y="${740+r*112}" width="108" height="100" rx="12" fill="${(c+r)&1?C.wall2:'#F793B1'}"/>`;
 // shelf with jars
 if(!o.noShelf)s+=`<rect x="70" y="1010" width="300" height="24" rx="8" fill="${C.top}" ${Ik(7)}/>${[['#FFD23F',110],['#7FCB5A',206],['#FF8A3C',302]].map(([c,x])=>`<rect x="${x-34}" y="920" width="68" height="90" rx="14" fill="#fff" ${Ik(7)}/><rect x="${x-26}" y="950" width="52" height="52" rx="8" fill="${c}"/><rect x="${x-30}" y="902" width="60" height="24" rx="8" fill="#F0503C" ${Ik(6)}/>`).join('')}`;
 s+=`<rect x="-900" y="1180" width="3000" height="40" fill="${C.top}" ${Ik(8)}/><rect x="-900" y="1216" width="3000" height="290" fill="${C.cup2}"/>`;
 for(let k=-4;k<8;k++){const x=20+k*270;if(o.open&&k===2)continue;s+=cb(x+8,254)}
 s+=`<rect x="-900" y="1500" width="3000" height="26" fill="${C.top}"/><rect x="-900" y="1524" width="3000" height="1400" fill="${C.fl}"/>`;
 for(let r=0;r<6;r++){const y0=1524+[0,56,130,224,340,480][r],y1=1524+[56,130,224,340,480,660][r],f0=1+(y0-1524)/700,f1=1+(y1-1524)/700;for(let c=-9;c<10;c++)if((r+c)&1)s+=`<path d="M${540+c*130*f0} ${y0} H${540+(c+1)*130*f0} L${540+(c+1)*130*f1} ${y1} H${540+c*130*f1} Z" fill="${C.fl2}"/>`}
 if(o.open){s+=`<rect x="560" y="1218" width="270" height="286" fill="${C.dark}" ${Ik(9)}/><path d="M584 1330 H806" stroke="#5b3f6d" stroke-width="13"/><path d="M560 1222 L452 1256 V1548 L560 1500 Z" fill="${C.cup}" ${Ik(8)}/><circle cx="476" cy="1330" r="11" fill="#F0503C" ${Ik(5)}/><path d="M830 1222 L938 1256 V1548 L830 1500 Z" fill="${C.cup}" ${Ik(8)}/><circle cx="914" cy="1330" r="11" fill="#F0503C" ${Ik(5)}/>`}
 return s}
// Mama's legs sticking out of the cupboard: hem of the tunic, mustard trousers, plum boots kicking
function legs19(u,t){let s=`<ellipse cx="700" cy="1770" rx="270" ry="30" fill="#2a1848" opacity=".3"/><clipPath id="cbl"><path d="M500 1190 H890 V1900 H500 Z"/></clipPath><g clip-path="url(#cbl)"><path d="M598 1400 Q695 1352 792 1400 L826 1512 Q695 1560 564 1512 Z" fill="${C.teal}" ${Ik(8)}/><path d="M570 1484 Q695 1530 820 1484" fill="none" stroke="#FFD766" stroke-width="13"/></g>`;
 for(const d of [-1,1]){const k=Math.max(0,Math.sin(u*15+(d>0?PI:0))),x0=695+d*58,x1=695+d*(92+k*10),y1=1690-k*110;s+=tube(`M${x0} 1520 Q${x0+d*24} ${1610-k*20} ${x1} ${y1}`,74,C.must)+`<g transform="translate(${x1} ${y1+8}) rotate(${d*(10-k*16)})"><path d="M-54 -36 H54 L62 30 Q64 78 0 80 Q-64 78 -62 30 Z" fill="${C.boot}" ${Ik(8)}/><path d="M-50 -18 H50" stroke="#F3C4E6" stroke-width="12" stroke-linecap="round"/><path d="M-36 24 H36 M-32 46 H32" stroke="#5f2756" stroke-width="9" stroke-linecap="round"/></g>`}return s}
// things flying out of the cupboard, over and over
function fly19(u,n=6){let o='';const X1=[1010,850,560,960,640,1080],H=[430,560,520,330,600,480];for(let k=0;k<n;k++){const q0=u*.92+k/6+.12,q=q0%1,c=Math.floor(q0);const j=(k+c*2)%6,[x,y]=arc(q,695,1360,X1[(k+c)%6]+rnd(k+c)*40,1880,H[(k+c*3)%6]);o+=KTH[j](x,y,.45+q*.72,(k%2?1:-1)*q*430+k*40)}return o}
const inBeam=u=>beam17(690,1400,-14+Math.sin(u*6)*30,560,170,.42)+beam17(700,1400,24+Math.sin(u*5+1)*22,430,120,.28);
const mPhone=(p,d,s,r,o)=>{const [x,y]=mHand(p,d,26);return phone17(x,y-56*s,s,r,o)+grip(x+d*52*s,y-30*s,.98*s*1.05,d,0,3)};
function draw(t,s,u){const i=TL.indexOf(s);let o='',z=1,cx=540,cy=1235,fg='';
 if(i===0){// frame one: pots in the air, two kicking legs, a mad light, Krishi under a colander
  const k={X:300,Y:1860,S:.58,...keys(u,[[0,{aL:34,bL:150,aR:52,bR:158,hL:12,hR:10,oh:true,gx:17,gy:-4,lean:-5,tilt:-4}],[.62,{aL:18,bL:10,aR:84,bR:112,hL:4,hR:6,gx:17,gy:2,tilt:5,mood:'worry'},.2],[1.7,{aL:30,bL:154,aR:30,bR:154,hL:5,hR:5,gx:15,gy:-6,oh:true,tilt:-4,lean:-3},.16]]),jump:u<.42?Math.sin(Math.min(1,(u+.14)/.56)*PI)*54:0};
  o+=kit(t,{open:1})+inBeam(u)+legs19(u,t)+fly19(u);
  o+=K({...k,nb:u<.6},t)+onHead(k,colander(520,112,1.6,-3+Math.sin(u*16)*4*Math.exp(-u*1.5)));
  z=lerp(1.12,1.16,sm(u/2.6));cx=508;cy=1240;if(u<.4)cx+=Math.sin(u*70)*7*(1-u*2.5)}
 else if(i===1){// the light turns on them, like a police lamp
  const onP=1-sm((u-.6)/.22),sx=lerp(415,800,onP),sy=lerp(1360,1540,onP);
  o+=kit(t,{noShelf:1})+`<rect x="-900" y="-900" width="3000" height="3600" fill="#2a1848" opacity=".5"/><ellipse cx="${sx}" cy="${sy}" rx="${lerp(330,270,onP)}" ry="${lerp(420,330,onP)}" fill="#FFF6B8" opacity=".85"/><path d="M1300 980 L${sx+40} ${sy-lerp(410,320,onP)} L${sx+110} ${sy+lerp(390,300,onP)} Z" fill="#FFF6B8" opacity=".4"/>`;
  const lit=u>.72,sh=u>1.25&&u<2.2?Math.sin(u*17)*11:0;
  const k={X:400,Y:1960,S:.69,...keys(u,[[0,{aL:16,bL:8,aR:16,bR:8,gx:18,gy:8}],[.72,{aL:18,bL:10,aR:74,bR:166,closed:true,gx:0,tilt:-9,lean:-5},.14],[1.25,{aL:52,bL:118,aR:52,bR:118,gx:14,gy:-4,mood:'worry',nb:true,tilt:0},.2]])};k.tilt+=sh;k.turn=sh*1.2;
  o+=PU({x:800,y:1905,s:.9,gx:u<.65?0:7,gy:-6,blink:u>.05&&u<.4,ear:u<.7?22:Math.sin(u*7)*6,tail:u>1.9?Math.sin(u*22)*22:-14,tilt:u>.75?-10:0,mouth:u>2.2?.5:0,legs:u<.6?Math.sin(u*40)*4:0},t)+K(k,t)+onHead(k,colander(520,112,1.6,-3+sh*.4));
  z=lerp(1.2,1.27,sm(u/2.7));cx=lerp(570,520,sm((u-.6)/.3));cy=1265}
 else if(i===2){// the other side of the light: it is the phone
  const dn=sm((u-.12)/.42),nx=u>1.0&&u<2.3?Math.sin((u-1.0)*5)*14:0;
  const m={x:590,y:2380,s:1.12,aL:40,bL:-34,tilt:lerp(4,-4,dn)+nx*.35,gx:nx,gy:2,mood:'cross',shadow:false,...{}};Object.assign(m,mamaReach(m,'R',lerp(815,868,dn),lerp(1290,1400,dn),1));
  o+=kit(t,{noShelf:1});const [hx,hy]=mHand(m,1,26);const pr=lerp(0,14,dn)+Math.sin(u*3)*3;
  o+=beam17(hx+16,hy-230,lerp(0,28,dn),900,300,.5)+MA(m,t);
  const pop=1+.16*Math.exp(-Math.max(0,u-.42)*4)*Math.sin(Math.max(0,u-.42)*16);
  o+=phone17(hx,hy-84,1.62*pop,pr,{torch:1,t})+grip(hx+82,hy-40,1.7,1,0,3);
  if(u<.5)fg+=`<circle cx="${hx+10}" cy="${hy-280}" r="${lerp(620,60,sm(u/.36))}" fill="#FFFBDC" opacity="${.95-.95*sm((u-.08)/.32)}"/>`;
  if(u>.42)for(let k=0;k<8;k++){const q=((u-.42)*1.1+k/8)%1,a=k*PI/4+.3;fg+=star(hx+Math.cos(a)*(190+q*50),hy-84+Math.sin(a)*(250+q*40),26*Math.sin(q*PI),q*120,'#FFD91F')}
  const kk={X:232,Y:2130,S:.62,...keys(u,[[0,{aL:16,bL:8,aR:16,bR:8,gx:18,gy:-8}],[.75,{aL:30,bL:150,aR:16,bR:8,oh:true,gx:18,gy:-6,tilt:4,lean:-4},.16],[1.7,{aL:18,bL:8,aR:112,bR:128,gx:18,gy:-6,tilt:6,nb:true,oh:true},.2]]),jump:hops(u,[.75],36,.32)};
  o+=K(kk,t);z=lerp(1.0,1.05,sm(u/2.9));cx=545;cy=1140}
 else if(i===3){// she looks in the fridge, with the phone. "Your hand!" She shows the other hand
  const sh=sm((u-1.62)/.25);o+=kit(t,{noShelf:1});
  // fridge, open
  o+=`<rect x="36" y="800" width="330" height="830" rx="30" fill="#EAF8FF" ${Ik(9)}/><rect x="62" y="830" width="278" height="770" rx="16" fill="#CDEBFA"/>${[1010,1190,1370].map(y=>`<path d="M62 ${y} H340" ${Ik(10)}/>`).join('')}`+milk19(110,955)+`<circle cx="210" cy="966" r="40" fill="#7FCB5A" ${Ik(7)}/><circle cx="290" cy="966" r="38" fill="#F0503C" ${Ik(7)}/><path d="M90 1184 V1120 Q150 1088 200 1120 V1184 Z" fill="#FFD23F" ${Ik(7)}/><rect x="222" y="1124" width="92" height="60" rx="10" fill="#FF8FB3" ${Ik(7)}/><path d="M84 1364 Q90 1290 150 1290 Q210 1290 214 1364 Z" fill="#B68CFF" ${Ik(7)}/><ellipse cx="270" cy="1340" rx="42" ry="26" fill="#FF9A2E" ${Ik(7)}/><path d="M80 1590 V1450 H322 V1590 Z" fill="#fff" ${Ik(7)}/><path d="M150 1490 H250" ${Ik(12)}/>`;
  o+=`<path d="M36 830 Q36 800 10 806 L-120 850 V1690 L36 1630 Z" fill="${C.fr}" ${Ik(9)}/>`;
  const m={x:610,y:1880,s:.72,gx:lerp(-17,17,sh),gy:lerp(3,-3,sh),tilt:lerp(-7,8,sh),lean:lerp(-4,2,sh),hL:4,hR:4,mood:sh>.5?'':'cross',happyEyes:u>2.15&&u<3.1};
  Object.assign(m,mamaReach(m,'L',428,1290+Math.sin(u*4)*14*(1-sh),-1));if(sh>0)Object.assign(m,{aR:lerp(14,96,sh),bR:lerp(6,166+Math.sin(u*9)*8,sh)});
  const [hx,hy]=mHand(m,-1,26);o+=beam17(hx,hy-160,-62+Math.sin(u*4)*12*(1-sh),330,130,.55);
  o+=MA(m,t)+phone17(hx,hy-60,.98,-18,{torch:1,t})+grip(hx-46,hy-34,1.02,-1,0,3);
  if(u>2.1)for(let k=0;k<4;k++){const [a,b]=mHand(m,1,60),q=((u-2.1)*1.3+k/4)%1;fg+=star(a+Math.cos(k*1.6)*92,b-20+Math.sin(k*1.6)*92,20*Math.sin(q*PI),q*90,'#FFFBDC')}
  const kx={X:862,Y:1905,S:.54,...(u<1.72?{aL:110+Math.sin(u*14)*10,bL:112+Math.sin(u*14)*14,aR:20,bR:30,gx:-19,gy:-4,mood:'worry',nb:true,tilt:-5,lean:-5,hL:5,hR:5}:keys(u-1.72,[[0,{aL:110,bL:112,aR:20,bR:30,gx:-19}],[.35,{aL:60,bL:140,aR:18,bR:8,gx:-17,gy:-6,nb:true,tilt:6},.2],[1.0,{aL:14,bL:6,aR:78,bR:192,gx:0,closed:true,mood:'worry',tilt:9,lean:3},.2]])),jump:hops(u,[.3,.85],70,.42)};
  o+=K(kx,t);z=lerp(1.07,1.12,sm(u/3.5));cx=lerp(535,562,sm(u/2));cy=1208}
 else if(i===4||i===5){// Papa will call it. It rings... in her hand
  const R=i===5,on=R&&u>.75,zoom=R?sm((u-.7)/.22)*(1-sm((u-2.25)/.28)):0;
  o+=kit(t);
  const see=R&&u>1.15;
  const m={x:480,y:1860,s:.72,aL:18,bL:8,tilt:R?(u<.75?6:-4):6+Math.sin(u*3)*3,gx:R?(u<1.15?-10:16):(u<1.1?14:-14),gy:R&&u>1.15?6:-6,mood:on?'worry':'',oh:R&&u>1.15&&u<2.9,nb:on,hL:4,hR:4};
  const shk=on&&((u-.75)%.75)<.5?Math.sin(u*85)*7:0;
  Object.assign(m,mamaReach(m,'R',684+shk,1118,1));
  const [hx,hy]=mHand(m,1,26);
  if(!on)o+=beam17(hx,hy-170,8+Math.sin(t*2.6)*16,520,170,.5);
  const p={x:915,y:1900,s:.7,aR:14,bR:6,hL:4,hR:4,gx:R?(u>.95?-17:-4):(u>1.2?-14:-8),gy:R?(u>.95?-4:6):(u>1.2?12:0),tilt:R?(u>.95?-7:4):(u<1.2?-4:6),happyEyes:!R&&u>.3&&u<1.1,oh:R&&u>1.0&&u<2.2,nb:R,jump:!R?hops(u,[.02],34,.3):0};
  Object.assign(p,papaReach(p,'L',R?800:795,1400,-1));
  o+=P(p,t)+MA(m,t)+phone17(hx,hy-58,1.02,shk*.9+6,{torch:!on,ring:on&&u<3.6,t})+grip(hx+48,hy-30,1.02,1,0,3);
  const [px,py]=papaHand(p,'L');o+=phone17(px-8,py-46,.76,-8,{c:'#2F7DE1',dial:(!R&&u>1.35)||R})+grip(px-44,py-34,.82,-1,0,3);
  if(!R&&u>1.3&&u<1.8){const q=papaReach;fg+=`<circle cx="${px-8}" cy="${py-46}" r="${40+(u-1.3)*90}" fill="none" stroke="#fff" stroke-width="${10*(1.8-u)*2}"/>`}
  if(on&&u<2.3)fg+=`<g transform="translate(${hx} ${hy-60}) rotate(90)">${ringArcs(0,0,u,1.45)}</g>`;
  const kp=!R?{X:212,Y:1885,S:.54,...keys(u,[[0,{aL:16,bL:8,aR:40,bR:150,gx:18,gy:-7}],[.3,{aL:55,bL:-55,aR:55,bR:-55,gx:18,gy:-7,nb:true,tilt:5},.2],[1.25,{aL:55,bL:-55,aR:55,bR:-55,gx:0,gy:2,tilt:-7,nb:true},.2]])}
   :{X:212,Y:1885,S:.54,...keys(u,[[0,{aL:55,bL:-55,aR:55,bR:-55,gx:0,gy:2,tilt:-7,nb:true}],[.95,{aL:20,bL:10,aR:30,bR:20,gx:18,gy:-9,oh:true,tilt:4},.14],[2.4,{aL:142,bL:166,aR:142,bR:166,hL:10,hR:10,laugh:true,gx:16,gy:-6},.16]]),jump:hops(u,[2.4,2.92],78,.45)};
  o+=K(kp,t);
  z=R?lerp(lerp(1.05,1.08,u/3.6),1.95,zoom):lerp(1.04,1.06,sm(u/2.6));cx=lerp(538,612,zoom);cy=lerp(1180,1085,zoom)}
 else if(i===6){// she answers it
  const w=u>2.4;o+=kit(t);
  const m={x:325,y:2260,s:1.0,aL:22,bL:8,gx:w?-12:8,gy:w?-6:0,tilt:u<.25?0:-6+Math.sin(u*4)*3,happyEyes:u>.3&&u<1.1,mood:w?'worry':'',nb:true};
  const up=sm((u+.05)/.22);Object.assign(m,mamaReach(m,'R',lerp(600,538,up),lerp(1300,1100,up),1));if(w)Object.assign(m,{aL:62,bL:120+Math.sin(u*8)*14});
  const p={x:800,y:2310,s:.96,aR:14,bR:6,gx:-15,gy:0,tilt:u>1.2&&u<2.3?-7:3,happyEyes:false,mood:u>1.0?'worry':'',nb:u>1.0&&u<3.0,closed:u>1.75&&u<1.88,oh:u>3.2&&u<3.8};Object.assign(p,papaReach(p,'R',984,1250,1));
  const [px,py]=papaHand(p,'R');o+=P(p,t)+phone17(px-6,py-72,.95,12,{c:'#2F7DE1',dial:1})+grip(px+34,py-40,1.0,1,0,3);
  const [hx,hy]=mHand(m,1,20);o+=MA(m,t)+phone17(hx-2,hy-62,1.0,12,{ring:u<.15,t,dial:u>=.15})+grip(hx+46,hy-26,1.05,1,0,3);
  const gz=Math.sin(u*2.6);const k={X:590,Y:2230,S:.62,...keys(u,[[0,{aL:16,bL:8,aR:16,bR:8,oh:true}],[.5,{aL:16,bL:8,aR:16,bR:8,oh:true},.2],[1.35,{aL:52,bL:118,aR:52,bR:118,mood:'worry',nb:true},.2],[3.3,{aL:20,bL:12,aR:92,bR:196,closed:true,mood:'worry',tilt:10,lean:3},.18]])};if(u<3.3){k.gx=u<1.35?-17:gz*17;k.gy=-9;k.tilt=u<1.35?-6:gz*5}
  o+=K(k,t);z=lerp(1.03,1.08,sm(u/3.7));cx=550;cy=1085}
 else{// back into the cupboard. Papa wishes her luck. A pot for Papa, the colander for Krishi: frame one again
  o+=kit(t,{open:1})+inBeam(u)+legs19(u,t);
  const hit=u>1.72,q=u-1.72,land=u>2.72;
  const p={x:470,y:1720,s:.6,aL:16,bL:8,gx:12,gy:4,mood:hit?'worry':'',tilt:hit?Math.sin(q*24)*8*Math.exp(-q*3):5,oh:hit&&q<.6,happyEyes:u>.75&&!hit&&u<1.5,sy:hit?1-.07*Math.exp(-q*5)*Math.abs(Math.sin(q*18)):1,nb:hit};Object.assign(p,papaReach(p,'R',588,1165,1));const [px,py]=papaHand(p,'R');
  o+=phone17(px-8,py-40,.66,8,{c:'#2F7DE1',dial:1})+P(p,t)+grip(px+18,py-20,.68,1,0,3);
  
  o+=fly19(u+.36);if(u>1.3){const f=cl((u-1.3)/.42);if(f<1){const [a,b]=arc(f,700,1330,472,826,95);o+=KTH[0](a,b,1.03,lerp(-60,184,f))}else o+=onPapa(p,KTH[0](4,-392,1.72,184))}
  const k={X:300,Y:1860,S:.58,...keys(u,[[0,{aL:20,bL:12,aR:20,bR:12,gx:17,gy:-4,nb:true}],[.7,{aL:55,bL:-55,aR:55,bR:-55,gx:0,gy:3,tilt:-8,nb:true},.2],[1.75,{aL:55,bL:-55,aR:55,bR:-55,gx:14,gy:-8,oh:true,tilt:4},.15],[2.72,{aL:34,bL:150,aR:52,bR:158,hL:12,hR:10,oh:true,gx:17,gy:-4,lean:-5,tilt:-4},.12]])};
  if(land)k.jump=Math.sin(cl((u-2.72)/.62)*PI)*54;
  o+=K(k,t);if(u>2.3){const f=cl((u-2.3)/.42);if(f<1){const [a,b]=arc(f,700,1330,300,1072,150);o+=colander(a,b,.93,lerp(-300,-3,f))}else o+=onHead(k,colander(520,112,1.6,-3))}
  z=lerp(1.08,1.12,sm(u/3.2));cx=508;cy=1240}
 return cam(cx,cy,z,0,o+fg)}
const milk19=(x,y)=>`<g transform="translate(${x} ${y}) scale(.42)"><path d="M-34 -128 H34 V-84 C36 -58 66 -52 66 -14 V130 H-66 V-14 C-66 -52 -36 -58 -34 -84 Z" fill="#fff" ${Ik(16)}/><rect x="-42" y="-156" width="84" height="42" rx="12" fill="#2F7DE1" ${Ik(14)}/></g>`;
const FILM={w:1080,h:1920,fps:30,subtitle:(c,t)=>capSub(c,t),audio:{style:'panrumba',bpm:126,birds:false},shots,draw};
const covT=(l,y,fs)=>`<g font-family="Fredoka" font-weight="700" font-size="${fs}" text-anchor="middle">${l.map(([s,c],i)=>`<text x="540" y="${y+i*fs*1.02}" fill="${c}" stroke="#1d1013" stroke-width="44" paint-order="stroke" stroke-linejoin="round">${s}</text>`).join("")}</g>`;
FILM.draw=(t)=>{const k={X:350,Y:2010,S:.8,aL:34,bL:150,aR:60,bR:158,oh:true,gx:17,gy:-4,lean:-4,tilt:-4};return cam(640,1250,1.25,0,kit(1,{open:1,noShelf:1})+inBeam(.6)+legs19(.18,1))+KTH[0](890,760,1.25,24)+KTH[1](700,800,1.0,-50)+KTH[2](960,1060,1.0,-18)+krishi2(k)+onHead(k,colander(520,112,1.6,-6))+covT([['WHO TOOK','#FFF9EA'],['MY PHONE?','#FFD91F']],270,168)}
