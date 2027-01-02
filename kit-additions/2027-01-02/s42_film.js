// KG-026 MYSTERY: "Who Ordered All This?"
// Boxes flood the hall. Mama blames Papa, Papa blames Mama, and every box holds a bone. "Who likes bones?" Silence... boop... ding dong. Puppy is lying on a cushion with Mama's phone.
// One small box is different. "That one is mine," says Papa. While everybody stares at him, the paw goes down again: boop. The biggest bone in the world.
// Structure: a whodunit with two wrong suspects and a clue in every box. Ending: the troublemaker wins. Never reuse the story.
const G=1850,KS=.56;FIT='planet';HAIR='bob';BPM=116;
const shots=[
{d:2.8,title:'Who ordered all this',music:'stop',vo:[[.62,'Who *ordered* all this?','p',1.0]],sfx:[[0,'boop'],[.08,'dingdong'],[.1,'boxes'],[2.4,'thud'],[2.42,'bonk']]},
{d:2.6,title:'You did',music:'sneak',vo:[[.15,'You did!','m',.97],[1.2,'No, *you* did!','p',1.0]],sfx:[[.05,'swish'],[1.1,'swish'],[2.25,'plip']]},
{d:3.1,title:'A bone',music:'play',vo:[[1.3,'It is a *bone!*','k',.95]],sfx:[[.1,'paper'],[.72,'pop'],[.76,'bones'],[2.55,'bones']]},
{d:3.0,title:'All bones',music:'full',vo:[[.95,'They are all bones!','m',1.0]],sfx:[[0,'pop'],[.1,'bones'],[.42,'pop'],[.5,'bones'],[.8,'pop'],[2.15,'bones'],[2.4,'bonk'],[2.65,'bones']]},
{d:3.4,title:'Who likes bones',music:'stop',vo:[[.2,'Who likes bones?','p',.95]],sfx:[[1.72,'boop'],[2.02,'dingdong'],[2.75,'swish']]},
{d:3.5,title:'Puppy',music:'stop',vo:[[1.15,'*Puppy* did it!','k',.95]],sfx:[[.05,'whoosh'],[.62,'boop'],[2.55,'whine']]},
{d:3.9,title:'That one is mine',music:'sneak',vo:[[.2,'And this one?','m',.97],[1.5,'That one is mine.','p',.95]],sfx:[[0,'pop'],[1.35,'swish'],[2.7,'tick'],[3.1,'tick'],[3.5,'tick']]},
{d:3.6,title:'Boop',music:'stop',vo:[],sfx:[[.6,'boop'],[.95,'dingdong'],[1.75,'crash'],[1.8,'thud'],[1.95,'bones'],[2.35,'bark'],[2.9,'bones']]}];
const C={wall:'#FFD257',wall2:'#FFDD7D',fl:'#3E57B8',fl2:'#5A74D6',door:'#E8473F',door2:'#F47A6C',out:'#8FDDF5'};
const bk=(t,o=.4)=>((t*.43+o)%1)<.05;
const K=(p,t)=>krishi2({S:KS,Y:G,talk:talk('k',t),...p,closed:p.closed||(!p.oh&&!p.happyEyes&&!p.laugh&&!p.nb&&bk(t))});
const P=(p,t)=>papa({s:.68,talk:talk('p',t),...p,closed:p.closed||(!p.oh&&!p.happyEyes&&!p.nb&&bk(t,.6))});
const MA=(p,t)=>mama({s:.68,talk:talk('m',t),...p,closed:p.closed||(!p.oh&&!p.happyEyes&&!p.nb&&bk(t,.2))});
const PU=(p,t)=>puppyC({s:.6,blink:bk(t,.1),...p});
const lift=q=>Math.sin(cl(q)*PI);
// hall: striped wall, red front door (open 0..1), checked floor
function hall(t,o={}){let s=`<rect x="-900" y="-900" width="3000" height="2500" fill="${C.wall}"/>`;for(let k=0;k<13;k++)s+=`<rect x="${-900+k*240}" y="-900" width="120" height="2500" fill="${C.wall2}"/>`;
 if(o.pic!==false)s+=`<g transform="translate(${o.px||150} 930)"><rect x="-100" y="-120" width="200" height="240" rx="12" fill="#fff" ${Ik(9)}/><rect x="-74" y="-94" width="148" height="188" fill="#9BE0C4" ${Ik(5)}/><path d="M-74 60 Q-20 0 20 50 Q50 20 74 44 V94 H-74 Z" fill="#3CB371"/><circle cx="28" cy="-44" r="26" fill="#FF8A5C"/></g>`;
 s+=`<rect x="-900" y="1500" width="3000" height="1500" fill="${C.fl}"/>`;for(let r=0;r<8;r++)for(let c=0;c<22;c++)if((r+c)&1)s+=`<rect x="${-900+c*140}" y="${1510+r*90}" width="140" height="90" fill="${C.fl2}"/>`;s+=`<rect x="-900" y="1474" width="3000" height="36" fill="#fff" ${Ik(7)}/>`;
 if(o.door!==undefined){const a=o.door,X=o.dx||540,w=o.dw||250;s+=`<rect x="${X-w-40}" y="690" width="${w*2+80}" height="820" fill="#fff" ${Ik(9)}/><rect x="${X-w}" y="730" width="${w*2}" height="780" fill="${C.out}" ${Ik(8)}/><clipPath id="dr42"><rect x="${X-w}" y="730" width="${w*2}" height="780"/></clipPath><g clip-path="url(#dr42)"><path d="M${X-w} 1330 Q${X-60} 1230 ${X+60} 1310 Q${X+160} 1260 ${X+w} 1300 V1510 H${X-w} Z" fill="#7CCB6B"/>${cloud(X-80+Math.sin(t*.5)*20,900,.55)}${o.inDoor||''}</g>`;
  if(a<.99){const e=w*2*(1-a*.88);s+=`<path d="M${X+w} 730 L${X+w-e} ${730+a*40} V${1510+a*50} L${X+w} 1510 Z" fill="${C.door}" ${Ik(9)}/><path d="M${X+w-e*.16} ${800+a*6} L${X+w-e*.84} ${800+a*34} V${1060+a*22} L${X+w-e*.16} 1060 Z M${X+w-e*.16} 1140 L${X+w-e*.84} ${1140+a*16} V${1420+a*40} L${X+w-e*.16} 1430 Z" fill="${C.door2}" ${Ik(6)}/><circle cx="${X+w-e*.9}" cy="${1110+a*20}" r="17" fill="#FFD23F" ${Ik(6)}/>`}
  else s+=`<path d="M${X+w} 730 L${X+w+56} 770 V1560 L${X+w} 1510 Z" fill="${C.door}" ${Ik(9)}/>`}
 return s}
const PILE=[[120,1960,1.05,-4,0],[395,1985,1.1,3,1],[690,1980,1.08,-3,2],[960,1950,1.0,5,3],[230,1760,.98,8,2],[850,1765,1.0,-7,4],[90,1590,.8,-10,5],[985,1590,.82,10,1]];
const ring=(u,a,x,y)=>u>a&&u<a+.9?ringArcs(x,y,u-a,1.1):'';
// Puppy on his cushion: king of the shop
const cush=(x,y,s=1)=>`<g transform="translate(${x} ${y}) scale(${s})"><ellipse cx="0" cy="6" rx="330" ry="34" fill="#1d1013" opacity=".25"/><path d="M-300 -90 C-350 -110 -340 20 -290 0 Q0 40 290 0 C340 20 350 -110 300 -90 Q0 -130 -300 -90 Z" fill="#F2447A" ${Ik(10)}/><path d="M-240 -62 Q0 -96 240 -62" fill="none" stroke="#FF9CBB" stroke-width="14" stroke-linecap="round"/><path d="M-300 -90 l-38 -26 M300 -90 l38 -26 M-290 0 l-38 22 M290 0 l38 22" ${Ik(16)}/></g>`;
// paw that taps: from (x0,y0) to the button. q 1 = pressed
const paw20=(x0,y0,x1,y1,s=1)=>{const mx=(x0+x1)/2+20*s,my=Math.min(y0,y1)-40*s;const d=`M${x0} ${y0} Q${mx} ${my} ${x1} ${y1}`;return `<path d="${d}" fill="none" ${Ik(76*s)}/><path d="${d}" fill="none" stroke="#FFE9C7" stroke-width="${62*s}" stroke-linecap="round"/><path d="M${x1-13*s} ${y1+8*s} v${18*s} M${x1+13*s} ${y1+8*s} v${18*s}" ${Ik(6*s)}/>`};
function shopper(x,y,s,t,q,o={}){const px=x+185*s,py=y-130*s;return cush(x,y,s*1.05)+bone20(x-215*s,y-90*s,.62*s,-22)+bone20(x-250*s,y-130*s,.56*s,30,'#FFE3A6')+PU({x:x-20*s,y:y-52*s,s:1.0*s,noR:true,...o,gx:o.gx??7,gy:o.gy??4},t)+phoneB20(px,py-22*s,.94*s,10,q)+paw20(x+22*s,y-138*s,px-14*s+q*2,py+(-62+q*82)*s,s*.9)}
function draw(t,s,u){const i=TL.indexOf(s);let o='',z=1,cx=540,cy=1200,fg='';
 if(i===0){// frame one: a landslide of boxes carries Papa in, Krishi rides on top
  const sl=1-Math.pow(1-cl((u+.16)/.95),3),off=(1-sl)*-250,wob=Math.exp(-u*2.2)*Math.sin(u*22);
  o+=hall(t,{door:1,dx:540,dw:285,px:110,pic:false,inDoor:u<1?box20(430,1180+off*.2+u*60,.8,-12+u*30,{k:1})+box20(650,1290,.86,8,{k:3}):''});
  const bx=(a,k)=>box20(a[0]+(a[0]-540)*(1-sl)*-.5,a[1]+off*(.5+(k%3)*.28)-Math.abs(wob)*12*(k%3),a[2],a[3]+(1-sl)*((k%2?1:-1)*50)+wob*3,{k:a[4]});
  for(const k of [6,7,4,5])o+=bx(PILE[k],k);
  const hit=u>2.4?Math.exp(-(u-2.4)*6)*Math.sin((u-2.4)*26):0;
  const p={x:560,y:2235+off*.55,s:.86,nb:true,oh:u<.55||u>2.42,mood:'worry',gx:u<.5?0:u<2.1?-9:0,gy:u>2.15?-10:u<1?0:-4,tilt:wob*7+(u>1?Math.sin(u*5)*3:0),lean:wob*4,sy:1-Math.max(0,hit)*.05,aL:20,bL:10,aR:u>.9?146:150,bR:(u>.9?168:150)+Math.sin(u*(u<1?24:9))*16,closed:hit>.3};
  const ky=1455+off*.75-Math.abs(wob)*44,k={X:255,Y:ky+215,S:.58,ground:false,nb:true,oh:u<.6,laugh:u>=.6&&u<1.9,gx:u>1.2?15:5,gy:u>1.2?9:0,lean:wob*9-3,tilt:wob*8+(u>1?4:0),...keys(u,[[0,{aL:84,bL:112,aR:34,bR:-40,hL:22,hR:22}],[1.05,{aL:20,bL:10,aR:58,bR:-46,hL:14,hR:14},.2]])};
  o+=P(p,t)+K(k,t)+box20(470+off*.1,1800+off*.45-Math.abs(wob)*16,1.05,-5+wob*4+(1-sl)*20,{k:2})+box20(748+off*.1,1806+off*.5-Math.abs(wob)*12,1.0,6-wob*3-(1-sl)*24,{k:0})+[0,1,2,3].map(q=>bx(PILE[q],q)).join('')+[[40,2190,1.15,3,4],[330,2200,1.18,-2,5],[640,2195,1.16,2,1],[950,2190,1.16,-3,2]].map((a,q)=>bx(a,q)).join('');
  o+=box20(232+off*.1,1740+off*.5-Math.abs(wob)*14,1.06,wob*4,{k:4});
  if(u>2.17){const q=cl((u-2.17)/.23);fg+=box20(572+Math.max(0,hit)*6,lerp(420,2235-1455*.86+12,q*q)-Math.max(0,hit)*16,.62,-16*(1-q)+4+hit*7,{k:3})}
  if(u>2.4)fg+=burst(u-2.4,572,800,8,230);
  if(u<.5)for(const [a,b] of [[70,1120],[1010,1090]])fg+=`<path d="M${a} ${b} v-110" stroke="#fff" stroke-width="13" stroke-linecap="round" opacity="${1-u*2}"/>`;
  z=lerp(1.09,1.03,sm(u/.7))+(u>1?sm((u-1)/1.6)*.04:0);cx=540+wob*10;cy=1150+wob*14}
 else if(i===1){// nose to nose over Krishi's head
  const b=u>1.1;o+=hall(t,{pic:false});for(const a of [[150,1660,.9,-5,0],[940,1650,.94,6,3],[80,1480,.72,8,1],[1010,1470,.74,-6,5]])o+=box20(...a.slice(0,4),{k:a[4]});
  const j=Math.sin(u*24)*3;
  const m={x:232,y:2180,s:.92,nb:true,gx:15,gy:0,mood:'cross',lean:b?-5:6,tilt:b?-5:5,aL:30,bL:-62,oh:false};Object.assign(m,b?{aR:40,bR:-58}:{aR:92,bR:100});
  const p={x:828,y:2180,s:.92,nb:true,gx:-15,gy:0,mood:b?'cross':'worry',lean:b?-6:5,tilt:b?-5:5,oh:!b&&u>.35&&u<1.0,aR:30,bR:-62};Object.assign(p,b?{aL:92,bL:100}:{aL:40,bL:-58});
  o+=b?MA(m,t)+P(p,t):P(p,t)+MA(m,t);
  const pt=(x,y,d)=>`<g transform="translate(${x+j} ${y}) scale(${d} 1)"><path d="M-10 0 H74" ${Ik(42)}/><path d="M-10 0 H74" stroke="${skin}" stroke-width="28" stroke-linecap="round"/></g>`;
  const k={X:540,Y:2490,S:.80,nb:true,aL:22,bL:150,aR:22,bR:150,...keys(u,[[0,{gx:-15,gy:-9,tilt:-9}],[.62,{gx:15,gy:-9,tilt:9},.16],[1.2,{gx:15,gy:-9,tilt:9}],[1.85,{gx:-15,gy:-9,tilt:-9},.16],[2.22,{gx:0,gy:0,tilt:0,mood:'worry'},.16]])};k.aL=46;k.bL=-50;k.aR=46;k.bR=-50;
  o+=K(k,t);for(const a of [[215,2090,1.05,3,2],[880,2100,1.08,-4,4]])o+=box20(...a.slice(0,4),{k:a[4]});
  z=lerp(1.0,1.06,sm(u/2.6));cx=540;cy=1150}
 else if(i===2){// Krishi opens one. Squeak. A bone
  o+=hall(t,{pic:false});for(const a of [[130,1700,1.0,-4,0],[150,1500,.82,6,2],[960,1700,1.05,4,1]])o+=box20(...a.slice(0,4),{k:a[4]});
  const op=u>.7,v=u-.7,BX=640,BY=1950,pop_=op?backE(cl(v/.3)):0,up=u>2.45;
  const m={x:925,y:1790,s:.62,nb:true,gx:-14,gy:op?0:6,oh:op&&v<1.0,mood:'worry',tilt:-5,aL:30,bL:-50,aR:20,bR:10,jump:hops(u,[.74],30,.3)};o+=MA(m,t);
  let k={X:330,Y:1900,S:.72,nb:true,gx:15,gy:op?-4:9,hL:6,hR:6,...keys(u,[[0,{lean:9,tilt:7}],[.72,{lean:-9,tilt:-7,oh:true},.12],[1.25,{lean:0,tilt:4},.2]]),jump:hops(u,[.72,1.3],50,.34)};
  const bxn=.98,by=op?lerp(BY-200,1330,pop_)+Math.sin(u*7)*8:0,brx=op?lerp(BX,668,pop_):BX;
  if(!op)Object.assign(k,kTo(k,'R',BX-30+Math.sin(u*26)*10,BY-236,1),kTo(k,'L',BX-130,BY-212,1),{armsFront:false});
  else if(v>.35)Object.assign(k,kTo(k,'R',brx-118,by+46,1),{aL:46,bL:-50});else Object.assign(k,{aL:80,bL:112,aR:84,bR:120});
  const sq=up?1-Math.abs(Math.sin((u-2.45)*20))*.16*Math.exp(-(u-2.45)*3):1;
  const sh=op?0:Math.sin(u*44)*4*sm(u/.4);
  const bn=op?`<g transform="translate(${brx} ${by}) rotate(${-24+Math.sin(u*6)*5}) scale(${1.45*pop_*sq} ${1.45*pop_*(2-sq)})">${bone20(0,0,1,0)}</g>`:'';
  o+=K(k,t)+box20(BX+sh,BY,1.28,sh*.4,{k:3,open:op})+bn;if(op&&v>.35)o+=grip(brx-104,by+44,.9,-1,-24,3);
  if(op)fg+=burst(v,BX,1500,10,330,['#fff','#FF8A5C','#F2447A']);
  if(op)for(let q=0;q<4;q++)fg+=`<path transform="translate(${brx} ${by}) rotate(${-60+q*40})" d="M0 -190 V-${232+Math.sin(u*12+q)*10}" stroke="#fff" stroke-width="13" stroke-linecap="round"/>`;
  z=lerp(1.02,1.09,sm((u-.6)/1.8));cx=540;cy=1195}
 else if(i===3){// a fountain of bones
  o+=hall(t,{pic:false});for(const a of [[90,1640,.9,-4,2],[990,1640,.95,4,0]])o+=box20(...a.slice(0,4),{k:a[4]});
  const jm={x:300,y:1830,s:.68,nb:true,gx:u<1.9?8:14,gy:-9,mood:'worry',oh:u<.8,aL:80,bL:130+Math.sin(u*15)*14,aR:42,bR:120,tilt:Math.sin(u*9)*4,jump:hops(u,[.1,.5,.9],36,.34)};
  const jp={x:800,y:1830,s:.68,nb:true,gx:-8,gy:u<2.1?-9:0,mood:'worry',oh:u>1.5,aR:84,bR:126+Math.sin(u*14)*14,aL:44,bL:122,tilt:-Math.sin(u*8)*4,jump:hops(u,[.12,.52,.92],36,.34),closed:u>2.4&&u<2.6};
  o+=MA(jm,t)+P(jp,t);
  const fl=[];for(let k=0;k<15;k++){const t0=(k*.19)%2.7,q=u-t0+(k<4?.35:0);if(q<0||q>1.25)continue;const a=(rnd(k+2)-.5)*900,sx=[300,560,810][k%3],X=sx+a*q*.62,Y=1720-1540*q+1700*q*q;if(Y>1990)continue;fl.push([X,Math.max(Y,640),.62+rnd(k)*.3,q*(300+k*30),['#FFF6DF','#FFE3A6','#FFD0DC'][k%3]])}
  for(const b of fl)o+=bone20(...b);
  for(const [x,y,k] of [[240,1935,1],[820,1940,4],[530,1965,3]])o+=box20(x,y+Math.sin(u*22+x)*3,1.12,Math.sin(u*19+x)*1.6,{k,open:1,inside:bone20(-40,-225,.62,-60)+bone20(44,-232,.58,52,'#FFE3A6')});
  // Krishi pops up inside the middle box, a bone on her head
  const up=backE(cl((u-.75)/.3));if(u>.75){const k={X:530,Y:2110+(1-up)*300,S:.60,nb:true,laugh:u<2.2,oh:u>=2.2,gx:0,gy:-6,tilt:Math.sin(u*6)*5,aL:60,bL:140,aR:60,bR:140,ground:false};o+=`<clipPath id="bx42"><rect x="0" y="0" width="1080" height="1742"/></clipPath><g clip-path="url(#bx42)">${K(k,t)}</g>`+`<path d="M385 1742 H675" ${Ik(9)}/>`;
   o+=onHead(k,bone20(520,38,1.35,-6+Math.sin(u*8)*4,'#FFD0DC'))}
  if(u>2.35){const q=cl((u-2.35)/.5);fg+=bone20(800+q*130,lerp(840,1180,q*q)-lift(q)*130,.8,q*400,'#FFF6DF')}
  z=lerp(1.03,1.09,sm(u/3));cx=540;cy=1200+(u<.3?Math.sin(u*60)*6:0)}
 else if(i===4){// "Who likes bones?" ... boop ... ding dong
  const tn=u>1.78,tn2=u>2.72;o+=hall(t,{door:0,dx:215,dw:175,px:190,pic:false});
  for(const a of [[60,1690,.86,-4,2],[1010,1640,.9,4,1]])o+=box20(...a.slice(0,4),{k:a[4]});
  const ey=tn2?{gx:15,gy:10}:tn?{gx:-15,gy:-5}:{gx:u<1.2?0:Math.sin(u*9)*12,gy:0};
  const m={x:490,y:1840,s:.70,nb:true,...ey,mood:'worry',tilt:tn2?7:tn?-6:0,aL:20,bL:8,aR:u<1.7?34:20,bR:u<1.7?150:8,oh:tn&&!tn2};
  const p={x:830,y:1840,s:.72,nb:true,...ey,mood:'worry',tilt:tn2?7:tn?-6:Math.sin(u*3)*3,aR:22,bR:10,aL:u<1.7?30:24,bL:u<1.7?166:10,oh:tn&&!tn2};
  o+=MA(m,t)+P(p,t);if(u<1.7){const [a,b]=papaHand(p,'L');o+=bone20(a-4,b-20,.6,60)+grip(a-6,b-6,.72,-1,0,3)}
  const k={X:655,Y:1990,S:.55,nb:true,...ey,...keys(u,[[0,{aL:20,bL:10,aR:34,bR:158,tilt:4}],[1.8,{aL:62,bL:120,aR:60,bR:-20,tilt:-8,oh:true,lean:4},.14],[2.72,{aL:20,bL:10,aR:84,bR:96,tilt:8,lean:7},.18]]),hL:5,hR:5,jump:hops(u,[1.8],44,.32)};
  o+=K(k,t);if(u<1.7)o+='';
  for(const b of [[120,1985,.7,20,'#FFE3A6'],[760,1990,.72,-14,'#FFF6DF'],[900,1930,.6,40,'#FFD0DC']])o+=bone20(...b);
  if(u>1.72){fg+=rings20(u-1.72,1000,1800,'#FF6FA0',190)}
  fg+=ring(u,2.02,215,690);if(u>2.02&&u<2.9)fg+=`<g transform="translate(215 630) rotate(${Math.sin(u*40)*16})"><path d="M-52 40 C-44 30 -46 -50 0 -54 C46 -50 44 30 52 40 Z" fill="#FFD23F" ${Ik(8)}/><circle cx="0" cy="50" r="14" fill="#E9A21B" ${Ik(6)}/></g>`;
  z=lerp(1.05,1.12,sm(u/1.7))-sm((u-1.9)/.2)*.05;cx=lerp(500,530,sm((u-1.85)/.25))-sm((u-2.8)/.5)*40;cy=1210}
 else if(i===5){// the culprit
  o+=hall(t,{pic:false,px:200});for(const a of [[905,1690,1.05,4,0],[930,1480,.86,-6,2],[740,1560,.7,5,4]])o+=box20(...a.slice(0,4),{k:a[4]});
  const q=lift((u-.5)/.3),see=u>1.2;
  const pp={tilt:see?0:-6+Math.sin(u*3)*3,gx:see?-7:7,gy:see?-8:5,ear:see?-4:10+Math.sin(u*6)*6,tail:see?(u>2.5?Math.sin(u*22)*24:0):Math.sin(u*10)*18,mouth:see?(u>1.9?.8:0):.45};
  const kx=250,k={X:kx,Y:1815,S:.64,nb:true,gx:14,gy:10,...keys(u,[[0,{aL:20,bL:10,aR:20,bR:10,oh:true,lean:2}],[1.1,{aL:20,bL:10,aR:84,bR:98,lean:4,tilt:6},.16],[2.1,{aL:55,bL:-52,aR:55,bR:-52,tilt:7,mood:''},.22]]),jump:hops(u,[1.1],56,.36)};
  const m={x:465,y:1660,s:.60,nb:true,gx:13,gy:11,oh:u<1.9,mood:u<1.9?'worry':'cross',tilt:6,aL:20,bL:8,aR:u<1.9?36:40,bR:u<1.9?150:-54},p={x:120,y:1680,s:.60,nb:true,gx:14,gy:10,oh:u<2.0,mood:'worry',tilt:6,aL:20,bL:8,aR:20,bR:8};
  if(u>=.95)o+=P(p,t)+MA(m,t)+K(k,t);
  o+=shopper(650,1965,1.12,t,see?0:q,pp);
  if(u>.62)fg+=rings20(u-.62,842,1830,'#FF6FA0',170);
  if(u<.5)fg+=[0,1,2].map(a=>`<path d="M${420+a*16} ${1380+a*120} l-70 -18" stroke="#fff" stroke-width="13" stroke-linecap="round" opacity="${1-u*2}"/>`).join('');
  if(u>2.5)fg+=heart17(700,1420-(u-2.5)*90,.9,1-(u-2.5))+heart17(790,1470-(u-2.5)*70,.6,1-(u-2.5));
  const zz=u>=.95?1:0;z=zz?lerp(1.03,1.08,sm((u-.95)/2)):lerp(1.5,1.6,u);cx=lerp(700,520,zz);cy=lerp(1560,1205,zz)}
 else if(i===6){// one small box is different
  o+=hall(t,{px:940,pic:false});for(const a of [[960,1690,1.0,4,0],[985,1500,.8,-6,2],[70,1660,.86,4,1]])o+=box20(...a.slice(0,4),{k:a[4]});
  const gr=u>1.35,w=u-1.35;
  const m={x:300,y:1900,s:.78,nb:true,gx:u<.9?6:15,gy:u<.9?6:-1,mood:gr?'cross':'',tilt:gr?(u>2.7?-7:3):-4,aL:36,bL:-52,lean:u>2.7?4:0,closed:u>3.1&&u<3.2};const bxp=[lerp(470,540,sm(u/.3)),1345];
  const gr2=sm(w/.2);if(!gr)Object.assign(m,mamaReach(m,'R',bxp[0]-20,bxp[1]+8,1));else Object.assign(m,u>2.0?{aR:36,bR:-52}:mamaReach(m,'R',540,1350,1));
  let p={x:745,y:1900,s:.80,nb:true,gx:gr?(u<2.5?-13:u<3.1?10:-10):-13,gy:gr?(u<2.5?0:-9):5,mood:'worry',tilt:gr?(u>2.5?8:-3):-5,lean:gr?4:0,oh:!gr&&u>.5,happyEyes:false,aL:20,bL:8,aR:26,bR:10,jump:hops(u,[1.35],30,.3)};
  const pretty=(x,y,s,r)=>`<g transform="translate(${x} ${y}) rotate(${r}) scale(${s})"><rect x="-92" y="-130" width="184" height="130" rx="10" fill="#4DB7E8" ${Ik(9)}/><rect x="-16" y="-130" width="32" height="130" fill="#FFD91F" ${Ik(6)}/><path d="M0 -130 C-60 -190 -84 -130 0 -130 C60 -190 84 -130 0 -130 Z" fill="#FFD91F" ${Ik(8)}/></g>`;
  if(gr){const hb=w<.22;const tx=hb?lerp(540,690,gr2):690,ty=hb?1330:1440;
   if(hb)Object.assign(p,papaReach(p,'L',tx,ty,1));else Object.assign(p,{aL:46,bL:-32,aR:46,bR:-32});
   if(!hb)o+=pretty(905,1560+Math.sin(u*5)*5,.92,12);
   o+=MA(m,t)+P(p,t);if(hb)o+=pretty(tx,ty,.95,0)+grip(tx+70,ty-50,.9,1,0,3)}
  else{o+=P(p,t)+MA(m,t)+pretty(bxp[0]+30,bxp[1]+30,.95,Math.sin(u*9)*4)+grip(bxp[0]-58,bxp[1]-10,.9,-1,0,3)}
  if(u>2.4)fg+=sweat17(u,905,870,3,1);
  const k={X:515,Y:2065,S:.47,nb:true,gx:u<1.4?-8:12,gy:-11,tilt:u<1.4?-5:7,...keys(u,[[0,{aL:20,bL:10,aR:20,bR:10}],[2.0,{aL:20,bL:10,aR:58,bR:-48},.2]]),oh:u>1.4&&u<2.0,hL:5,hR:5};
  if(u>2.7){k.gx=Math.sin((u-2.7)*6)>0?-12:12;}
  o+=K(k,t);
  z=lerp(1.03,1.12,sm(u/3.4));cx=lerp(520,555,sm(u/2.5));cy=1195}
 else{// boop. The biggest bone in the world
  const pr=lift((u-.48)/.3),op=sm((u-1.62)/.12),v=u-1.72;
  if(u<1.3){// close on the paw, the family behind him looks the other way
   o+=hall(t,{pic:false});for(const a of [[960,1620,.95,4,0],[80,1600,.9,-4,2]])o+=box20(...a.slice(0,4),{k:a[4]});
   const fz=u>1.0;o+=MA({x:290,y:1690,s:.60,nb:true,gx:fz?0:15,gy:0,mood:fz?'worry':'cross',oh:fz,aL:36,bL:-52,aR:36,bR:-52},t)+P({x:740,y:1690,s:.60,nb:true,gx:fz?0:-12,gy:0,mood:'worry',oh:fz,aL:46,bL:-32,aR:46,bR:-32},t)+K({X:515,Y:1690,S:.44,nb:true,gx:fz?0:12,gy:-8,oh:fz,tilt:5},t);
   o+=shopper(500,2000,1.45,t,pr,{gx:u<.45?-7:7,gy:u<.45?-9:5,tail:Math.sin(u*16)*20,ear:8,mouth:u>.85?.8:0,tilt:u<.45?-5:5});
   if(u>.6)fg+=rings20(u-.6,748,1830,'#FF6FA0',190);fg+=ring(u,.95,540,660);if(u>.95)fg+=`<g transform="translate(540 640) rotate(${Math.sin(u*40)*16})"><path d="M-52 40 C-44 30 -46 -50 0 -54 C46 -50 44 30 52 40 Z" fill="#FFD23F" ${Ik(8)}/><circle cx="0" cy="50" r="14" fill="#E9A21B" ${Ik(6)}/></g>`;
   z=lerp(1.0,1.06,sm(u/1.2));cx=540;cy=1210}
  else{const q=v>0?1-Math.pow(1-cl(v/.5),3):0,sk=v>0?Math.exp(-v*4)*Math.sin(v*46):0;
   o+=hall(t,{door:op,dx:540,dw:310,pic:false});
   for(const a of [[70,1600,.84,-4,2],[1010,1600,.84,4,1]])o+=box20(a[0]+(v>0?Math.sign(a[0]-540)*lift(v/.3)*20:0),...a.slice(1,4),{k:a[4]});
   // the bone fills the door, slides in, and everybody is behind it
   const fl=v>0?sm(v/.3):0,S=lerp(1.5,3.5,q),Y=lerp(1150,1690,q);const BN=`<ellipse cx="540" cy="${Y+170*q}" rx="${470*q}" ry="${34*q}" fill="#1d1013" opacity=".28"/>`+bone20(540,Y-(v>.5?lift((v-.5)/.3)*0:0),S,-4+sk*3,'#FFF6DF');
   if(v>-.05&&v<.16)o+=BN;
   o+=MA({x:lerp(330,165,fl),y:1850,s:.64,nb:true,gx:v<0?10:13,gy:v<0?-2:6,oh:v<1.1,mood:'worry',lean:-fl*4+sk*3,aL:30,bL:-40,aR:30,bR:140,closed:v>1.5&&v<1.6},t);
   o+=P({x:lerp(745,905,fl),y:1850,s:.64,nb:true,gx:v<0?-10:-13,gy:v<0?-2:6,oh:v<1.1,mood:'worry',lean:fl*4-sk*3,aR:46,bR:-32,aL:30,bL:v>0?140:-32},t);
   const k={X:lerp(515,385,fl),Y:lerp(1985,1900,fl),S:.54,nb:true,gx:13,gy:v<.5?8:-6,hL:5,hR:5,...keys(v,[[-.5,{aL:20,bL:10,aR:20,bR:10,oh:true}],[.05,{aL:40,bL:30,aR:20,bR:10,oh:true,lean:-5},.14],[1.05,{aL:46,bL:-48,aR:84,bR:112,laugh:true,lean:0,tilt:6},.2]]),jump:hops(v,[.05,1.1,1.5],40,.36)};
   o+=K(k,t);if(v>=.16)o+=BN;
   const jq=cl((v-.55)/.5),on=v>1.05,px=lerp(760,712,jq),py=lerp(1995,1628,jq)-lift(jq)*260+(on?Math.abs(Math.sin((v-1.05)*12))*-18:0);
   if(v>.2)o+=PU({x:px,y:py,s:.86,tail:Math.sin(u*26)*28,ear:jq>0&&!on?36:Math.sin(u*14)*12,mouth:.95,blink:v>1.35,rot:jq>0&&!on?(jq-.5)*-26:0},t);
   if(v>0)fg+=burst(v,540,1380,14,560,['#fff','#FF8A5C','#F2447A','#FFD91F'])+puff(v,540,1850,'#fff');
   z=1.03+(v>0?.05*Math.exp(-v*4)+sm(v/1.8)*.05:0);cx=540;cy=1200+sk*14}}
 return cam(cx,cy,z,0,o+fg)}
const FILM={w:1080,h:1920,fps:30,subtitle:(c,t)=>capSub(c,t),audio:{style:'gumshoe',bpm:116,birds:false},shots,draw};
