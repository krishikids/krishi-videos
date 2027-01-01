// KG-024 WILL MAMA EVER FINISH THIS COOKIE? Bite 2 of 10: "Mama Hid in the Laundry" (the owner's playbook script)
// Two eyes in a laundry basket, a hand, a cookie. Krishi "helps" and piles a sock, a jumper and Papa's huge trousers on top. Puppy smells the cookie. Krishi hugs the pile,
// and the pile hugs her back. CRUNCH: two bites gone. Then the basket next door sneezes: it is Papa. Mama tiptoes off under the empty basket.
// Structure: the viewers share the secret while the hiding place grows. Ending: viewers know something the characters do not. Never reuse the story.
const G=1830,KS=.54;FIT='bubble';HAIR='bob';BPM=122;
const shots=[
{d:2.2,title:'Eyes',music:'stop',vo:[],sfx:[[0,'rustle'],[.42,'blinky'],[1.05,'plip'],[1.5,'plip']]},
{d:2.6,title:'Just one bite',music:'sneak',vo:[[.95,'Just *one* bite.','m',.86]],sfx:[[.1,'rustle'],[.5,'pop'],[.6,'twinkle']]},
{d:3.0,title:'Mama?',music:'sneak',vo:[[.42,'Mama?','k',.92],[1.4,'Where are you?','k',.95]],sfx:[[.02,'step'],[.1,'whoosh'],[.3,'step']]},
{d:4.0,title:'Helping',music:'play',vo:[[2.75,'I am *helping!*','k',.95]],sfx:[[.25,'swish'],[.62,'plop'],[1.15,'swish'],[1.58,'flump'],[2.05,'swish'],[2.5,'flump'],[2.6,'squish']]},
{d:3.0,title:'Sniff',music:'full',vo:[],sfx:[[.2,'sniff'],[.42,'sniff'],[.9,'sniff'],[1.12,'sniff'],[1.55,'sniff'],[1.75,'sniff'],[2.1,'creak'],[2.6,'boing']]},
{d:3.3,title:'The hug',music:'play',vo:[[1.05,'The laundry *loves* me!','k',.95]],sfx:[[.05,'flump'],[.7,'rustle'],[2.5,'pop'],[2.52,'whoosh']]},
{d:2.8,title:'Bite 2 of 10',music:'stop',vo:[],sfx:[[.45,'crunch'],[.85,'munch'],[1.4,'munch']]},
{d:4.7,title:'Papa',music:'stop',vo:[[1.15,'Is there one for me?','p',.95]],sfx:[[.1,'blinky'],[.5,'sneeze'],[.92,'pop'],[2.75,'tip'],[3.0,'tip'],[3.25,'tip'],[3.5,'tip'],[3.75,'tip'],[4.0,'tip'],[4.25,'tip'],[4.5,'tip']]}];
const C={ink:'#1d1013',wall:'#A9DDF5',wall2:'#BCE7F9',tile:'#EAF8FF',tile2:'#C3E6F5',fl:'#FFE08A',fl2:'#FFCB5C',mach:'#FFFFFF'};
const bk=(t,o=.4)=>((t*.43+o)%1)<.05;
const K=(p,t)=>krishi2({S:KS,Y:G,talk:talk('k',t),...p,closed:p.closed||(!p.oh&&!p.happyEyes&&!p.laugh&&!p.nb&&bk(t))});
const Kd=(p,t)=>krishiS({S:KS,Y:G,talk:talk('k',t),...p,closed:p.closed||(!p.happyEyes&&!p.oh&&bk(t))});
const P=(p,t)=>papa({s:.62,talk:talk('p',t),...p,closed:p.closed||(!p.oh&&!p.happyEyes&&!p.nb&&bk(t,.6))});
const MA=(p,t)=>mama({s:.68,talk:talk('m',t),...p,closed:p.closed||(!p.oh&&!p.happyEyes&&!p.nb&&bk(t,.2))});
const PU=(p,t)=>puppy({s:.6,blink:bk(t,.1),...p});
const YB=['#FFC93C','#D9921A'],CB=['#FF7F6E','#D9503F'];
// laundry room
function room(t,o={}){let s=`<rect x="-900" y="-900" width="3000" height="2100" fill="${C.wall}"/>`;for(let k=-8;k<18;k++)s+=`<rect x="${k*130}" y="-900" width="62" height="2100" fill="${C.wall2}"/>`;
 s+=`<rect x="-900" y="1150" width="3000" height="420" fill="${C.tile}"/>`;for(let k=0;k<4;k++)s+=`<path d="M-900 ${1150+k*105} H2100" stroke="${C.tile2}" stroke-width="7"/>`;for(let k=-8;k<20;k++)s+=`<path d="M${k*105} 1150 V1570" stroke="${C.tile2}" stroke-width="7"/>`;s+=`<rect x="-900" y="1132" width="3000" height="26" fill="#FF8FB3" ${Ik(6)}/>`;
 // window
 const wx=o.wx??820;s+=`<g transform="translate(${wx} 0)"><rect x="-130" y="800" width="260" height="280" rx="130" fill="#FFF3C9" ${Ik(9)}/><rect x="-108" y="822" width="216" height="236" rx="108" fill="#8FD6FF"/><circle cx="30" cy="900" r="34" fill="#FFD91F"/><path d="M0 822 V1058 M-108 960 H108" stroke="#FFF3C9" stroke-width="15"/></g>`;
 // washing machine (door always shut) with the folded patchwork blanket on top
 if(o.mx!==null){const mx=o.mx??215,j=Math.sin(t*26)*1.6;s+=`<g transform="translate(${mx+j} 0)"><rect x="-180" y="1130" width="360" height="430" rx="26" fill="${C.mach}" ${Ik(9)}/><rect x="-180" y="1130" width="360" height="84" rx="26" fill="#FFB3C7" ${Ik(8)}/><circle cx="-126" cy="1172" r="18" fill="#fff" ${Ik(6)}/><circle cx="-76" cy="1172" r="18" fill="#FFD23F" ${Ik(6)}/><rect x="10" y="1152" width="136" height="40" rx="12" fill="#6B4AA0" ${Ik(6)}/><circle cx="0" cy="1384" r="136" fill="#D5DEE8" ${Ik(9)}/><circle cx="0" cy="1384" r="104" fill="#5BC2EE" ${Ik(8)}/><g transform="translate(0 1384) rotate(${(t*230)%360})"><path d="M-84 10 C-60 -70 10 -40 0 0 C-10 40 70 60 84 -8 C80 60 20 96 -20 84 C-60 76 -84 50 -84 10 Z" fill="#FF8A3C"/><path d="M10 -84 C60 -70 70 -20 30 -20 C0 -24 -10 -60 10 -84 Z" fill="#fff"/><circle cx="-30" cy="-50" r="16" fill="#FFD23F"/></g><path d="M-70 1340 A84 84 0 0 1 -20 1302" fill="none" stroke="#fff" stroke-width="13" stroke-linecap="round"/></g>`;
  if(!o.noBl)s+=`<g transform="translate(${mx+j} 1128)">${patch19('M-150 0 V-34 Q-150 -52 -130 -52 H130 Q150 -52 150 -34 V0 Z',0,10,0,60)}<g transform="translate(6 -50)">${patch19('M-140 0 V-30 Q-140 -46 -120 -46 H120 Q140 -46 140 -30 V0 Z',30,20,0,60)}</g></g>`}
 s+=`<rect x="-900" y="1560" width="3000" height="1500" fill="${C.fl}"/>`;for(let r=0;r<7;r++)for(let k=-8;k<18;k++)if((r+k)&1)s+=`<rect x="${k*150}" y="${1570+r*90}" width="150" height="90" fill="${C.fl2}"/>`;return s+`<rect x="-900" y="1548" width="3000" height="28" fill="#fff" ${Ik(6)}/>`}
// CLOTHES MOUNTAIN in a basket. n = things on top (0-3, may be fractional: the newest one is landing). who 'm' or 'p' looks out. eo = how far the eyes are open
function mount(x,y,s,t,o={}){const n=o.n||0,w=o.w||0,eo=o.eo??1,wb=o.wob||0;let q='';
 const L=k=>lump19(LMP[k][0],LMP[k][1]+(k===5?-(o.br||0)*10:0),LMP[k][2],LMP[k][3],LMP[k][4],k,Math.sin(t*3+k)*1.2*(o.live??1));
 q+=L(0)+L(1)+L(4)+sock19(-196,-400,.62,-64,'#FF5A8A','#fff')+L(2)+L(3)+L(5);
 // the gap with the eyes
 if(eo>.02){const id='ey'+(++UID),ry=66*eo,d=`M-186 -446 C-150 ${-446-ry*1.25} 150 ${-446-ry*1.25} 186 -446 C150 ${-446+ry*1.25} -150 ${-446+ry*1.25} -186 -446 Z`,F=o.eyes||{};
  q+=`<path d="${d}" fill="#3a2435" ${Ik(16)}/><clipPath id="${id}"><path d="${d}"/></clipPath><g clip-path="url(#${id})">${o.who==='p'?papa({x:0,y:1.2*1223-446,s:1.2,shadow:false,...F}):mama({x:0,y:1.2*1207-446,s:1.2,...F})}</g><path d="${d}" fill="none" ${Ik(9)}/>`}
 q+=sock19(150,-392,.62,38,'#FFD23F','#FF5A5F')+sock19(-150,-352,.58,-24,'#4CC38A','#fff',-1);
 if(n>0){const e=cl(n),p=sm(e);q+=sock19(lerp(o.fx||-430,-10,p),lerp(o.fy||-500,-634,p)-Math.sin(e*PI)*170,.86,lerp(-200,-84,p),'#F0426B','#FFE9F0')}
 if(n>1){const e=cl(n-1),p=sm(e);q+=jump19(lerp(o.fx||-430,0,p),lerp(o.fy||-500,-630,p)-Math.sin(e*PI)*190,lerp(.7,1,p),lerp(-70,0,p),{d:Math.sin(t*6)*3})}
 if(n>2){const e=cl(n-2),p=sm(e);q+=trou19(lerp(o.fx||-430,0,p),lerp(o.fy||-500,-742,p)-Math.sin(e*PI)*200,lerp(.75,1.04,p),{r:lerp(-60,0,p),w:Math.sin(t*7)*4+w*10})}
 const top=n<=0?-610:n<1?-650:n<2?-700:-835;
 return bask19(x,y,s,'b',...(o.col||YB),o.rock||0)+`<g transform="translate(${x} ${y}) rotate(${o.rock||0}) scale(${s})"><g transform="translate(0 -300) skewX(${wb}) scale(1 ${o.sq||1}) translate(0 300)">${q}${o.over||''}</g></g>`+bask19(x,y,s,'f',...(o.col||YB),o.rock||0)}
// second basket: the patchwork blanket is hiding somebody (from the first second)
const heapP='M-262 -300 C-290 -420 -230 -500 -150 -520 Q-90 -600 10 -584 Q110 -606 160 -520 C240 -500 286 -410 262 -300 Q0 -230 -262 -300 Z';
function bask2(x,y,s,t,o={}){let q=patch19(heapP,10,20,0,96)+`<path d="M-150 -500 Q-110 -400 -170 -310 M150 -500 Q110 -410 176 -310" fill="none" stroke="${C19.dark}" stroke-width="9" opacity=".35" stroke-linecap="round"/>`;const eo=o.eo||0;
 if(eo>.02){const id='pe'+(++UID),ry=62*eo,d=`M-184 -428 C-150 ${-428-ry*1.25} 150 ${-428-ry*1.25} 184 -428 C150 ${-428+ry*1.25} -150 ${-428+ry*1.25} -184 -428 Z`;q+=`<path d="${d}" fill="#3a2435" ${Ik(16)}/><clipPath id="${id}"><path d="${d}"/></clipPath><g clip-path="url(#${id})">${papa({x:0,y:1.15*1223-428,s:1.15,shadow:false,...(o.eyes||{})})}</g><path d="${d}" fill="none" ${Ik(9)}/>`}
 return bask19(x,y,s,'b',...CB,o.rock||0)+`<g transform="translate(${x} ${y-(o.up||0)}) rotate(${o.rock||0}) scale(${s} ${s*(o.sq||1)})">${q}</g>`+bask19(x,y,s,'f',...CB,o.rock||0)}
const onMama=(p,s)=>`<g transform="translate(${p.x} ${p.y-(p.jump||0)}) rotate(${p.lean||0}) scale(${p.s}) rotate(${p.tilt||0} 0 -1100)">${s}</g>`;
const sockHat=(p,t,w=0)=>onMama(p,sock19(20,-1478,1.3,82+w,'#F0426B','#FFE9F0'));
const cookieHand=(x0,y0,x1,y1,r,n,b=20,rot=0)=>marm19(x0,y0,x1,y1,b)+ckie19(x1+4,y1-r*.86,r,n,rot)+grip(x1+4,y1-6,.6,1,84,3);
function draw(t,s,u){const i=TL.indexOf(s);let o='',z=1,cx=540,cy=1200,fg='';
 if(i===0){// frame one: the laundry is looking at us
  const bl=(u>.42&&u<.53)||(u>.66&&u<.77),gz=u<.9?{gx:0,gy:0}:u<1.42?{gx:-17,gy:1}:{gx:17,gy:1};
  const rk=Math.sin(u*13)*4.2*Math.exp(-u*1.1)+Math.sin(u*5)*.7;
  o+=room(t,{mx:930,wx:-400})+mount(455,1830,1.28,t,{rock:rk,eo:u<.12?1:1,eyes:{...gz,closed:bl,nb:true,mood:'worry'},over:sock19(6+Math.sin(u*9)*8,-596+Math.abs(Math.sin(u*13))*-16*Math.exp(-u),.9,-80+Math.sin(u*11)*7,'#7C5CFF','#FFE27A')});
  for(const d of [-1,1])o+=`<path d="M${455+d*402} ${1480} q${d*30} 50 0 100 M${455+d*438} 1455 q${d*40} 75 0 150" fill="none" stroke="#fff" stroke-width="13" stroke-linecap="round" opacity="${Math.max(0,1-u*.8)}"/>`;
  o+=PU({x:915,y:1935,s:.66,rot:u<.6?9:4,jump:Math.sin(cl((u+.12)/.42)*PI)*70+hops(u,[.75],24,.3),ear:24-u*6,tail:Math.sin(u*24)*24,gx:-8,gy:-6,tilt:8,mouth:u<.7?.8:0,blink:false},t);
  z=lerp(1.05,1.12,sm(u/2.2));cx=lerp(545,530,sm(u/2.2));cy=1230}
 else if(i===1){// the hand and the cookie. She whispers
  const e=backE(cl((u-.1)/.42)),near=sm((u-1.95)/.5);const n=u<2.6?1:1;
  const X0=640,Y0=1380,X1=lerp(700,835,e)-near*70,Y1=lerp(1350,1230,e)+near*50+Math.sin(u*7)*5;
  o+=room(t,{mx:1010,wx:-400,noBl:true});
  o+=mount(440,1830,1.28,t,{rock:Math.sin(u*4)*.8,eo:1,eyes:{gx:u<.35?0:15,gy:u<.35?0:-7,happyEyes:u>1.0&&u<1.9,nb:true,closed:false}});
  if(e>.02)o+=cookieHand(X0,Y0,X1,Y1,118,1,-30,Math.sin(u*5)*6);
  if(u>.5)for(let k=0;k<4;k++){const f=(u*.9+k*.25)%1;fg+=star(X1+Math.cos(k*1.7+.6)*165,Y1-100+Math.sin(k*1.7+.6)*150,22*Math.sin(f*PI),f*90,'#FFD91F')}
  z=lerp(1.2,1.42,sm(u/1.6));cx=lerp(560,592,sm(u/1.4));cy=lerp(1235,1262,sm(u/1.4))}
 else if(i===2){// Krishi goes past. In with the cookie!
  const wk=u<.95,BX=690;o+=room(t,{mx:180,wx:470})+bask2(955,1640,.62,t,{sq:1+Math.sin(t*3)*.012});
  const hd=sm(u/.14);const cov=u>.24?0:1-hd;
  const look=u<.2?{closed:false,oh:true,gx:0}:u<1.2?{gx:-17,gy:2}:u<1.9?{gx:-17,gy:-4}:{gx:0,gy:0};
  o+=mount(BX,1830,.98,t,{rock:u<.5?Math.sin(u*30)*1.8*(1-u*2):0,eo:u<.12?1:(u<.75?.18:lerp(.18,.82,sm((u-.75)/.2))),eyes:{...look,nb:true,mood:'worry'}});
  if(cov>.03)o+=cookieHand(BX+150,1490,lerp(BX+190,BX+280,cov),lerp(1470,1370,cov),86,1,-20);
  if(u<.4)fg+=crumbs19(u-.04,BX+200,1440,6);
  if(wk){const q=u/.95;o+=Kd({X:lerp(150,290,q),Y:1870,S:.56,...walkS(u+.2,1.7)},t)}
  else o+=K({X:290,Y:1870,S:.56,...keys(u-.95,[[0,{aL:30,bL:152,aR:14,bR:6,gx:-15,tilt:-6,hL:4,hR:4}],[.03,{aL:36,bL:158,aR:36,bR:158,gx:-16,gy:-4,tilt:-7,lean:-4,hL:4,hR:4},.2],[.85,{aL:36,bL:158,aR:66,bR:52,gx:0,gy:0,tilt:7,lean:4,mood:'worry',hL:4,hR:4},.24],[1.6,{aL:16,bL:8,aR:40,bR:150,gx:16,gy:5,tilt:9,lean:5,hL:4,hR:4,nb:true},.2]])},t);
  z=lerp(1.06,1.14,sm(u/3));cx=lerp(535,548,sm(u/2));cy=1215}
 else if(i===3){// a sock, a jumper, Papa's huge trousers
  const BX=690,T=[.25,1.15,2.05],n=T.reduce((m,a)=>m+cl((u-a)/.42),0);const imp=[.67,1.57,2.47].reduce((m,a)=>u>a?m+Math.exp(-(u-a)*8)*Math.sin((u-a)*24):m,0);
  o+=room(t,{mx:180,wx:470})+bask2(955,1640,.62,t,{sq:1+Math.sin(t*3)*.012});
  o+=mount(BX,1840,.93,t,{n,fx:-430,fy:-420,sq:1-imp*.09,rock:imp*2,eo:u<.67?.8:(imp>.15?.12:.8),eyes:{gx:u<.6?-15:0,gy:-9,closed:imp>.2,mood:'worry',nb:true},w:imp});
  const th=a=>[[a-.22,{aL:16,bL:8,aR:78,bR:112,lean:-6,tilt:-4,gx:14,gy:2,hL:4,hR:4},.16],[a,{aL:78,bL:112,aR:96,bR:122,lean:9,tilt:5,gx:17,gy:-6,hL:4,hR:4},.12]];
  const k={X:232,Y:1880,S:.52,...keys(u,[[0,{aL:16,bL:8,aR:50,bR:138,gx:16,gy:5,tilt:9,lean:5}],...T.flatMap(th),[2.66,{aL:55,bL:-52,aR:55,bR:-52,gx:16,gy:-7,tilt:-3,happyEyes:false,hL:7,hR:7},.2],[3.35,{aL:55,bL:-52,aR:55,bR:-52,gx:0,gy:0,tilt:5,happyEyes:true,hL:7,hR:7},.2]]),jump:hops(u,[.25,1.15,2.05,2.8],40,.34)};
  // the next thing waits in her hands
  const nxt=u<.25?0:u<.68?-1:u<1.15?1:u<1.6?-1:u<2.05?2:-1;const [hx,hy]=palm(k,'R',66);o+=K(k,t);
  if(nxt>=0){const q=nxt===0?1:sm((u-(nxt===1?.75:1.65))/.2);if(q>0)o+=(nxt===0?sock19(hx+4,hy+30,.7,8,'#F0426B','#FFE9F0'):nxt===1?jump19(hx,hy+44,.56*q,-6):trou19(hx+4,hy+10,.42*q,{r:0}))+grip(hx+2,hy,.6,1,84,3)}
  z=lerp(1.05,1.1,sm(u/3.4));cx=540;cy=1215}
 else if(i===4){// the tower wobbles; a nose follows the cookie
  const BX=600,A=u<2.1?Math.sin(u*5.2)*(3+u*2.6):lerp(Math.sin(2.1*5.2)*8.5,17,sm((u-2.1)/.6));const sn=[.2,.42,.9,1.12,1.55,1.75].some(a=>u>a&&u<a+.14);
  o+=room(t,{mx:180,wx:470})+bask2(975,1640,.62,t,{sq:1+Math.sin(t*3)*.012});
  // pile leans to Krishi (left): skewX positive moves the top left
  const y0=1840-300*.93,topL=-880,ox=-Math.tan(rad(-A))*0;
  const hy=-Math.abs(0)-930-Math.sin(u*9)*14,hx=lerp(120,-60,sm((u-.75)/.25))+lerp(0,130,sm((u-1.4)/.25));
  o+=mount(BX,1840,.93,t,{n:3,wob:A,eo:.8,eyes:{gx:u<2.1?16:-14,gy:u<2.1?5:-3,mood:'worry',nb:true,closed:sn&&u<1},w:Math.sin(u*5.2),over:`<g>${cookieHand(20,-720,hx,hy,86,1,0,Math.sin(u*8)*8)}</g><path d="M-120 -800 Q0 -836 120 -800 L124 -700 H-124 Z" fill="#D9B27C"/><path d="M-183 -804 Q0 -846 183 -804 L191 -756 Q0 -798 -191 -756 Z" fill="#8A5A3A" ${Ik(9)}/><rect x="-31" y="-834" width="62" height="48" rx="10" fill="#FFD23F" ${Ik(8)}/>`});
  const step=u<.8?0:u<1.45?1:2,px=[905,880,858][step],pj=hops(u,[.86,1.5,2.0],[70,96,110][step],.42);
  o+=PU({x:px,y:1930,s:.62,rot:-6-step*3,jump:pj,ear:sn?18:6,tail:Math.sin(u*26)*28,gx:-7,gy:-9,tilt:(sn?-15:-9),sy:sn?1.05:1},t);
  if(sn)for(let k=0;k<3;k++)fg+=`<path d="M${px-54-k*22} ${1640-pj-k*30} q-26 -12 -34 -44" fill="none" stroke="#fff" stroke-width="11" stroke-linecap="round"/>`;
  o+=K({X:206,Y:1890,S:.52,...keys(u,[[0,{aL:55,bL:-52,aR:55,bR:-52,gx:16,gy:-7,tilt:4,happyEyes:true}],[.7,{aL:18,bL:8,aR:54,bR:150,gx:16,gy:-9,tilt:-7,nb:true},.2],[1.4,{aL:62,bL:-30,aR:62,bR:122,gx:17,gy:-10,lean:-6,oh:true},.16],[2.2,{aL:70,bL:108,aR:92,bR:118,gx:16,gy:-8,lean:6,mood:'worry',tilt:-4,oh:true},.16]]),jump:hops(u,[1.4,2.2],36,.32)},t);
  z=lerp(1.04,1.1,sm(u/3));cx=lerp(545,520,sm((u-1.8)/.8));cy=1200}
 else if(i===5){// she hugs the laundry, and the laundry hugs her
  const BX=655,pop=2.5,q=u-pop;o+=room(t,{mx:950,wx:-400});
  const sq=u<.4?Math.exp(-u*7)*Math.sin(u*20)*.06:0,hug=backE(cl((u-.68)/.32)),rk=Math.sin(u*4.5)*2.2;
  if(q<0){const kp={X:300,Y:1885,S:.6,ta:lerp(16,12,sm(u/.3))+rk*.8,ha:-9+rk,aN:86,bN:84,aF:74,bF:78,hN:6,kN:4,hF:-12,kF:8,happyEyes:u>.95||u<.6,oh:false,gx:0,rot:rk*.5};
   if(u>=.6&&u<=.95){kp.happyEyes=false;kp.oh=true;kp.gx=4;kp.gy=-3}
   o+=mount(BX,1850,.95,t,{n:3,wob:4+rk,sq:1-sq,eo:.8,eyes:{gx:-15,gy:6,happyEyes:u>1.0,nb:true}})+Kd(kp,t);
   if(u>.68){const X=300;// two teal arms come out of the pile and close round her
    fg+=marm19(BX-150,1420,lerp(BX-190,X-86,hug)+rk*2,lerp(1430,1500,hug),-60)+marm19(BX-150,1610,lerp(BX-190,X-60,hug)+rk*2,lerp(1610,1640,hug),30)}
   if(u>1.0)for(let k=0;k<4;k++){const f=((u-1.0)*.8+k/4)%1;if(u-1.0>k*.15)fg+=heart17(170+k*120+Math.sin(u*5+k)*12,1050-f*150+(k%2)*50,.5+.14*(k%3),(1-f)*1.6)}}
  else{const f=sm(q/.2);const mp={x:BX,y:lerp(2150,1850,backE(f)),s:.7,aL:96,bL:138,aR:60,bR:150,gx:q<.45?0:-15,gy:q<.45?0:6,oh:q<.4,nb:true,mood:'worry',tilt:-4+Math.sin(q*9)*3};
   o+=burst(q,BX,1180,11,420,['#FFD91F','#fff','#F2569B'])+'<!--fly-->'+bask19(BX,1850,.95,'b',...YB)+`<clipPath id="mb"><rect x="-500" y="-500" width="2500" height="2130"/></clipPath><g clip-path="url(#mb)">`+MA(mp,t)+sockHat(mp,t,Math.sin(q*14)*8)+`</g>`;const [hx,hy]=mHand(mp,1,0);o+=ckie19(hx+6,hy-84,74,1,Math.sin(q*8)*6)+grip(hx+6,hy-14,.6,1,84,3);
   o+=`<g transform="translate(${BX} 1850) scale(.95)">${[0,1,4].map(k=>lump19(LMP[k][0],LMP[k][1]+22,LMP[k][2],LMP[k][3]*.8,LMP[k][4],k)).join('')}</g>`+bask19(BX,1850,.95,'f',...YB);
   // clothes fly off
   const a=q/.8;o=o.replace('<!--fly-->',trou19(BX+90+q*640,1160-Math.sin(cl(a)*PI)*60+q*q*900,.6,{r:q*300})+jump19(BX+40+q*430,1000-q*620+q*q*900,.6,q*300));
   o+=K({X:280,Y:1890,S:.57,...keys(q,[[0,{aL:70,bL:108,aR:92,bR:118,gx:15,gy:-6,oh:true,lean:-3}],[.02,{aL:62,bL:-30,aR:62,bR:126,gx:16,gy:-8,oh:true,lean:-7,tilt:-5},.14]]),jump:hops(q,[.02],70,.4)},t)}
  z=lerp(1.12,1.18,sm(u/2.4))-(q>0?.07*sm(q/.15):0);cx=q>0?530:lerp(500,485,sm(u/2));cy=q>0?1205:1245}
 else if(i===6){// everything stops. One loud crunch
  o+=room(t,{mx:null,wx:900});const cr=.45,af=u>cr,mv=sm((u-.62)/.3);const mp={x:345,y:2660,s:1.16,aL:18,bL:8,gx:u<cr?12:(u<1.9?14:0),gy:4,tilt:u<cr?5:-4+Math.sin(u*2.4)*2,oh:u>.2&&u<cr,happyEyes:u>.75&&u<2.0,nb:true,shadow:false};
  const hx0=lerp(535,775,mv),hy0=lerp(1480,1440,mv)+Math.sin(u*3)*7;Object.assign(mp,mamaReach(mp,'R',hx0,hy0,1));if(af&&u<2.1)mp.talk=.25+.3*Math.abs(Math.sin(u*11));
  const [hx,hy]=mHand(mp,1,0),r=lerp(112,166,mv);if(af)o+=`<circle cx="${hx+6}" cy="${hy-r*.92}" r="${236*mv}" fill="#FFF9EA" opacity=".5"/>`;o+=MA(mp,t)+sockHat(mp,t,Math.sin(u*3)*3);
  o+=ckie19(hx+6,hy-r*.92,r*(af&&u<cr+.2?1.07:1),af?2:1,lerp(-34,Math.sin(u*2.2)*4,mv))+grip(hx+8,hy-10,1.0,1,84,3);
  fg+=crumbs19(u-cr,480,1370,12)+crumbs19(u-cr-.04,500,1350,9,5);if(u>cr&&u<cr+.3)for(let k=0;k<7;k++){const a=-PI*.95+k*.32,q=(u-cr)/.3;fg+=`<path d="M${480+Math.cos(a)*(150+q*60)} ${1275+Math.sin(a)*(150+q*60)} l${Math.cos(a)*56} ${Math.sin(a)*56}" stroke="#FFD91F" stroke-width="${15*(1-q)}" stroke-linecap="round"/>`}
  if(mv>.9)for(let k=0;k<4;k++){const f=(u*.8+k*.25)%1;fg+=star(hx+6+Math.cos(k*1.7+1)*232,hy-r*.92+Math.sin(k*1.7+1)*222,24*Math.sin(f*PI),f*90,'#FFD91F')}
  o+=K({X:842,Y:2140,S:.46,aL:26,bL:150,aR:26,bR:150,gx:-15,gy:-10,oh:u<1.6,laugh:u>=1.6,nb:true,tilt:-5,jump:hops(u,[cr],40,.3)},t);
  if(u>.72)fg+=`<g transform="translate(540 1215) scale(${1/1.02}) translate(-540 -960)">${say16([['Bite 2 of 10','#FFD91F']],520,410,118,sm(cl((u-.72)/.14))*(1-sm((u-2.68)/.11)))}</g>`;
  z=1.02;cx=540;cy=1215}
 else{// the basket next door blinks... sneezes... and Mama is off again
  const PX=802,sn=.56,up=u>sn+.3,q=u-sn-.3;o+=room(t,{mx:-300,wx:470,noBl:true});
  // Mama under the empty basket, on tiptoe, passes behind them
  if(u>2.5){const w=u-2.5,a=w*2*PI*2,x=lerp(330,520,cl(w/2.2));o+=`<g transform="translate(${x} 1700) scale(.74)">${toes19(a,96)}</g>`;const by=1700-150*.74-Math.abs(Math.sin(a))*10,rt=2+Math.sin(a)*3;
   o+=`<g transform="translate(${x} ${by}) rotate(${rt})">${marm19(20,-190,46,-290,8)}${ckie19(50,-350,62,2)}${grip(50,-296,.44,1,84,3)}<g transform="translate(0 -246) scale(1 -1) translate(0 0)">${bask19(0,0,.82,'b',...YB,0).replace(/<ellipse[^>]*\/>/,'')+bask19(0,0,.82,'f',...YB)}</g></g>`}
  if(!up){const bl=(u>.1&&u<.2)||(u>.32&&u<.42),pre=u>.42?sm((u-.42)/.16):0;o+=bask2(PX,1850,.88,t,{eo:1,eyes:{gx:-13,gy:0,closed:bl||pre>.4,oh:pre>.3,nb:true},sq:1+pre*.12+(u>sn?-.22*Math.sin((u-sn)*16)*Math.exp(-(u-sn)*4):0),rock:u>sn?Math.sin((u-sn)*40)*3:0});
   if(u>sn)for(let k=0;k<7;k++){const a=-PI*(.95-k*.14),e=(u-sn)/.3;fg+=`<circle cx="${PX-120+Math.cos(a)*(120+e*210)}" cy="${1420+Math.sin(a)*(60+e*120)}" r="${15*(1-e)}" fill="#fff"/>`}}
  else{const mp={x:PX,y:lerp(2260,2020,backE(cl(q/.22))),s:.6,shadow:false,aL:22,bL:150,aR:20,bR:10,gx:u<2.75?-15:(u<3.6?-15:-17),gy:u<2.75?5:2,happyEyes:false,mood:u<2.6?'worry':'',nb:true,tilt:-6+Math.sin(u*4)*2,oh:q<.22};
   if(u>2.75){mp.aL=30;mp.bL=26;mp.tilt=4}
   if(q<.5)o+=burst(q,PX,1270,9,300,['#fff','#FFD91F','#F2569B']);
   o+=bask19(PX,1850,.88,'b',...CB)+`<clipPath id="pb"><rect x="-500" y="-500" width="2500" height="2110"/></clipPath><g clip-path="url(#pb)">`+P(mp,t)+onPapa(mp,sock19(10,-396,1.15,80+Math.sin(q*12)*8*Math.exp(-q),'#4DA3FF','#fff'))+'</g>';
   o+=`<g transform="translate(${PX} 1850) scale(.88)">${patch19('M-262 -300 C-300 -380 -240 -432 -170 -410 Q-120 -390 -60 -350 Q0 -330 60 -350 Q120 -392 176 -410 C250 -430 300 -380 262 -300 Q0 -230 -262 -300 Z',10,20,0,96)}</g>`+bask19(PX,1850,.88,'f',...CB);}
  o+=K({X:206,Y:1895,S:.48,...keys(u,[[0,{aL:18,bL:8,aR:54,bR:152,gx:17,gy:0,tilt:6,lean:3,nb:true}],[sn,{aL:62,bL:-30,aR:62,bR:126,gx:17,gy:-2,oh:true,lean:-7},.12],[1.5,{aL:55,bL:-52,aR:55,bR:-52,gx:17,gy:-4,tilt:6},.22],[2.5,{aL:26,bL:36,aR:24,bR:150,gx:17,gy:-4,tilt:-7,mood:'worry',nb:true},.2],[3.4,{aL:55,bL:-52,aR:55,bR:-52,gx:17,gy:-3,laugh:true,tilt:5},.2]]),jump:hops(u,[sn,3.4],44,.34)},t);
  if(u>2.6)fg+=`<g transform="translate(540 1215) scale(${1/zE}) translate(-540 -960)">${say16([['New bite every','#FFF9EA'],['Tuesday &amp; Friday','#FFD91F']],490,350,64,sm((u-2.6)/.14))}</g>`;
  z=zE;cx=540;cy=1215}
 return cam(cx,cy,z,0,o+fg)}
const zE=1.07;
const FILM={w:1080,h:1920,fps:30,subtitle:(c,t)=>capSub(c,t),audio:{style:'washboard',bpm:122,birds:false},shots,draw};
