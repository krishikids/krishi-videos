// KG-022 KRISHI LOGIC: "Quiet! The Foot Is Asleep!"
// Papa sat on the playroom floor for five minutes and his foot fell asleep. So Krishi put it to bed: a doll's bed, a nightcap, a bedtime story.
// "Can I have it back?" "Not yet!" Mama calls dinner, the toes twitch... and the foot wakes up, pins and needles and all. Then: "Oh no. My bottom is asleep!" "We need a bigger hat!"
// Structure: a figure of speech taken at its word, and everybody plays along. Ending: twist, the joke gets bigger. Never reuse the story.
const G=1850,KS=.56;FIT='carrot';HAIR='bob';BPM=112;
const shots=[
{d:2.6,title:'Quiet',music:'play',vo:[[.2,'Be quiet!','k',1.0],[1.17,'The foot is *asleep!*','k',.97]],sfx:[[0,'boing'],[.05,'whine'],[.5,'hop'],[2.0,'snore']]},
{d:2.7,title:'Five minutes',music:'play',vo:[[.2,'I only sat down','p',1.0],[1.3,'for five minutes!','p',1.0]],sfx:[[0,'pop'],[2.2,'patpat']]},
{d:2.6,title:'A story for a foot',music:'play',vo:[[.15,'This is a story','k',.97],[1.35,'about a sock.','k',.95]],sfx:[[0,'paper'],[2.0,'snore']]},
{d:2.9,title:'Can I have it back',music:'sneak',vo:[[.1,'Can I have it back?','p',1.0],[1.65,'Not yet, Papa!','k',.97]],sfx:[[1.55,'swish'],[1.5,'hop']]},
{d:2.4,title:'Dinner',music:'stop',vo:[[.3,'Dinner is ready!','m',1.05]],sfx:[[0,'doorc'],[.05,'clang'],[1.35,'boing'],[1.4,'whine']]},
{d:2.6,title:'It twitches',music:'stop',vo:[[1.35,'It is waking up!','k',.97]],sfx:[[.3,'flick'],[.7,'flick'],[1.0,'flick'],[1.2,'flick'],[1.35,'fizz']]},
{d:3.0,title:'Awake',music:'full',vo:[[.75,'It tingles! It tingles!','p',1.05]],sfx:[[0,'pop'],[.02,'boing'],[.1,'fizz'],[.35,'thud'],[1.75,'step'],[2.95,'thud']]},
{d:3.1,title:'Oh no',music:'stop',vo:[[.55,'Oh no.','p',.9],[1.4,'My *bottom* is asleep!','p',.97]],sfx:[[0,'flump'],[.05,'squish'],[2.9,'plip']]},
{d:3.2,title:'A bigger hat',music:'play',vo:[[.25,'We need a bigger hat!','k',.95]],sfx:[[.02,'pop'],[1.85,'flump'],[1.95,'snore'],[2.1,'twinkle']]}];
const C={ink:'#1d1013',wall:'#8ADBC0',wall2:'#9FE5CD',fl:'#F4B267',fl2:'#E59C4C',rug:'#4C6FE0',rug2:'#A9BEFF',shelf:'#fff',tr:'#D9B27C',pap:'#6DB7EE'};
const bk=(t,o=.4)=>((t*.43+o)%1)<.05;
const K=(p,t)=>krishi2({S:KS,Y:G,talk:talk('k',t),...p,closed:p.closed||(!p.oh&&!p.happyEyes&&!p.laugh&&!p.nb&&bk(t))});
const PX=f=>(p,t)=>f({s:.72,talk:talk('p',t),...p,closed:p.closed||(!p.oh&&!p.happyEyes&&!p.nb&&bk(t,.6))});
const P=PX(papa),P1=PX(papaL1),P0=PX(papaL0);
const MA=(p,t)=>mama({s:.72,talk:talk('m',t),...p,closed:p.closed||(!p.oh&&!p.happyEyes&&!p.nb&&bk(t,.2))});
const PU=(p,t)=>puppy({s:.6,blink:bk(t,.1),...p});
const lift=q=>Math.sin(cl(q)*PI);
const blk=(x,y,s,c,l,r=0)=>`<g transform="translate(${x} ${y}) rotate(${r}) scale(${s})"><rect x="-50" y="-100" width="100" height="100" rx="14" fill="${c}" ${Ik(8)}/>${l}</g>`;
function play(t,o={}){let s=`<rect x="-900" y="-900" width="3000" height="2500" fill="${C.wall}"/>`;for(let k=0;k<15;k++)s+=`<rect x="${-900+k*200}" y="-900" width="100" height="2500" fill="${C.wall2}"/>`;
 // evening window high on the wall, shelf with toys
 if(o.win!==false)s+=`<g transform="translate(${o.wx||860} 0)"><circle cx="0" cy="900" r="150" fill="#FFB27A" ${Ik(9)}/><path d="M-146 930 Q-70 880 0 924 Q80 890 146 930 A150 150 0 0 1 -146 930 Z" fill="#E77A8F"/><circle cx="46" cy="880" r="44" fill="#FFF0B0"/><path d="M0 750 V1050 M-150 900 H150" stroke="#fff" stroke-width="16"/><circle cx="0" cy="900" r="150" fill="none" stroke="#fff" stroke-width="24"/><circle cx="0" cy="900" r="163" fill="none" ${Ik(8)}/></g>`;
 if(o.shelf!==false)s+=`<g transform="translate(${o.sx||230} 0)"><rect x="-190" y="1030" width="380" height="26" rx="8" fill="#fff" ${Ik(8)}/>${blk(-130,1030,.8,'#FF7A6B','<path d="M0 -76 L10 -56 L32 -54 L16 -38 L20 -16 L0 -28 L-20 -16 L-16 -38 L-32 -54 L-10 -56 Z" fill="#fff"/>')}${blk(-46,1030,.8,'#FFD23F','<circle cx="0" cy="-50" r="26" fill="#fff"/>')}${blk(-88,950,.8,'#7C5CFF','<path d="M0 -76 L28 -26 H-28 Z" fill="#fff"/>')}<g transform="translate(92 1030)"><circle cx="0" cy="-48" r="48" fill="#4DB7E8" ${Ik(8)}/><path d="M-46 -54 Q0 -80 46 -54 M-42 -26 Q0 -52 42 -26" fill="none" stroke="#fff" stroke-width="11"/></g></g>`;
 s+=`<rect x="-900" y="1500" width="3000" height="1500" fill="${C.fl}"/>`;for(let k=0;k<9;k++)s+=`<path d="M-900 ${1560+k*80} H2100" stroke="${C.fl2}" stroke-width="7"/>`;s+=`<rect x="-900" y="1474" width="3000" height="36" fill="#fff" ${Ik(7)}/>`;
 if(o.rug!==false)s+=`<ellipse cx="540" cy="1800" rx="640" ry="190" fill="${C.rug}" ${Ik(8)}/><ellipse cx="540" cy="1800" rx="556" ry="150" fill="none" stroke="${C.rug2}" stroke-width="15" stroke-dasharray="34 24"/>`;
 return s}
// the foot in its bed. (x,y) floor middle of the bed. c = nightcap (0 none), s = scale
function fbed(x,y,s,t,o={}){const br=Math.sin(t*2.6)*.012,F={wig:o.wig||0,twitch:o.twitch||0,T:t};
 return bedB18(x,y,s)+`<g transform="translate(${x} ${y-120*s}) scale(1 ${1+br}) translate(${-x} ${-(y-120*s)})">${foot18(x,y-118*s,s*1.3,o.r||0,F)}</g>`+(o.cap===0?'':cap18(x-14*s+(o.cx||0),y-(612+(o.up||0))*s,s*.9,(o.cr??-7)+Math.sin(t*2.6)*2,t))+(o.noF?'':bedF18(x,y,s))}
// trouser leg from Papa's hip to the bed
const tleg=(x0,y0,x1,y1,w,bend=0)=>{const mx=(x0+x1)/2,my=(y0+y1)/2+bend,d=`M${x0} ${y0} Q${mx} ${my} ${x1} ${y1}`;return `<path d="${d}" fill="none" stroke="${C.ink}" stroke-width="${w+14}" stroke-linecap="round"/><path d="${d}" fill="none" stroke="${C.tr}" stroke-width="${w}" stroke-linecap="round"/>`};
// small stool Papa sits on
const stool=(x,y,s)=>`<g transform="translate(${x} ${y}) scale(${s})"><ellipse cx="0" cy="4" rx="180" ry="20" fill="#1d1013" opacity=".25"/><path d="M-110 -110 L-134 0 M110 -110 L134 0" ${Ik(44)}/><path d="M-110 -110 L-134 0 M110 -110 L134 0" stroke="#FF7A6B" stroke-width="28" stroke-linecap="round"/><rect x="-170" y="-150" width="340" height="56" rx="28" fill="#FF7A6B" ${Ik(10)}/></g>`;
const PSEAT={hR:58,kR:-62};
function draw(t,s,u){const i=TL.indexOf(s);let o='',z=1,cx=540,cy=1200,fg='';
 if(i===0){// frame one: a giant bare foot in a nightcap, in a doll's bed. Krishi leaps in front of Puppy: quiet!
  o+=play(t,{wx:905});
  const px={x:866,y:1905,s:.70,...PSEAT,gx:-15,gy:4,mood:'worry',nb:true,tilt:-5+Math.sin(u*3)*2,oh:u<.25,shadow:false};Object.assign(px,papaReach(px,'L',760,1470,1),papaReach(px,'R',985,1520,1));
  o+=stool(866,1690,.8)+tleg(830,1565,600,1640,92,30)+P1(px,t);
  o+=fbed(546,1750,1.0,t,{});
  fg+=ztext(u+.6,690,960,2);
  const k={X:236,Y:1915,S:.53,...keys(u,[[0,{aL:34,bL:20,aR:86,bR:128,oh:true,lean:4,tilt:4,hL:16,hR:24,gx:16,gy:6}],[1.05,{aL:18,bL:8,aR:92,bR:112,lean:3,tilt:7,gx:14,gy:-4,hL:4,hR:4},.2],[2.1,{aL:18,bL:8,aR:92,bR:112,tilt:9,lean:4,gx:0,gy:0,happyEyes:true},.2]]),jump:u<.4?70*Math.cos(u/.4*PI/2):hops(u,[1.1],26,.35)};
  o+=PU({x:640,y:1945,s:.64,jump:u<.36?96*Math.cos(u/.36*PI/2):0,rot:u<.4?10*(1-u/.4):0,ear:u<.6?50*(1-u/.6):-6,mouth:u<.3?.9:0,gx:-7,gy:-6,tail:u<1?Math.sin(u*24)*20:-10,legs:u<.4?24:0,tilt:u>1?6:0},t)+K(k,t);
  if(u<.6)for(let q=0;q<3;q++)fg+=`<path d="M${505+q*4} ${1690+q*58} l-46 ${(q-1)*18}" stroke="#fff" stroke-width="13" stroke-linecap="round" opacity="${1-u*1.5}"/>`;
  z=lerp(1.05,1.10,sm(u/2.6));cx=527;cy=1225}
 else if(i===1){// Papa close: five minutes on the playroom floor
  o+=play(t,{win:false,sx:215,rug:false});
  const p={x:680,y:2290,s:1.02,...PSEAT,gx:u<1.15?0:-15,gy:u<1.15?0:8,mood:'worry',nb:true,tilt:u<1.15?-5:6,closed:u>2.0&&u<2.12,shadow:false,lean:Math.sin(u*4)*.8};Object.assign(p,{aR:40,bR:u<1.15?-52:-56,...papaReach(p,'L',470,1700,1)});
  o+=tleg(640,1790,400,1920,130,20)+P1(p,t);
  const pt=u>2.1?Math.sin(u*14)*6:0;o+=fbed(270,2120,1.02,t,{});
  fg+=ztext(u+.3,390,1170,3);
  z=lerp(1.0,1.06,sm(u/2.7));cx=lerp(560,535,sm(u/2.7));cy=1110}
 else if(i===2){// a bedtime story for a foot. Teddy and Puppy listen
  o+=play(t,{wx:200,shelf:false});
  o+=tleg(1180,1560,850,1660,100,20);
  o+=fbed(765,1800,1.08,t,{wig:u>1.9?.25:0});
  const k={X:285,Y:1900,S:.66,aL:46,bL:-46,aR:46,bR:-46,...(u<1.25?{gx:4,gy:11,tilt:4}:{gx:17,gy:-3,tilt:-6}),lean:u<1.25?0:3,nb:true,jump:hops(u,[1.3],20,.3)};
  const [bx,by]=bodyPt(k,528,810);o+=K(k,t)+book18(bx,by,.98,Math.sin(u*3)*3)+grip(bx-122,by+20,.95,-1,0,3)+grip(bx+122,by+20,.95,1,0,3);
  o+=PU({x:560,y:1925,s:.66,gx:-6,gy:-7,tail:Math.sin(u*9)*14,tilt:-6+Math.sin(u*2)*4,ear:-4,mouth:.2},t);
  fg+=ztext(u,890,960,3);
  z=lerp(1.08,1.13,sm(u/2.6));cx=545;cy=1210}
 else if(i===3){// "Can I have it back?" "Not yet, Papa!"
  const no=u>1.5,re=sm((u-.1)/.4)*(1-sm((u-1.55)/.16));o+=play(t,{win:false,sx:850});
  const p={x:800,y:1980,s:.82,...PSEAT,gx:-15,gy:no?-2:8,mood:'worry',nb:true,tilt:no?5:-6,lean:-re*7+(no?3:0),oh:no&&u<2.0,shadow:false};Object.assign(p,papaReach(p,'L',lerp(690,480,re),lerp(1560,1370,re),1),{aR:20,bR:-10});
  o+=stool(800,1735,.9)+tleg(755,1590,470,1700,106,20)+P1(p,t);
  o+=fbed(330,1810,1.05,t,{});const [hx,hy]=papaHand(p,'L');if(re>.5)o+=grip(hx,hy,1.1,1,-10,4);
  const pu=cl((u-1.42)/.24),k={X:575,Y:1960+(pu<1?(1-backE(pu))*900:0),S:.60,...keys(u,[[0,{aL:20,bL:-10,aR:20,bR:8,gx:-15,gy:4,tilt:-6}],[1.5,{aL:20,bL:10,aR:96,bR:172,gx:15,gy:-9,tilt:5,lean:3,mood:'cross'},.16]]),jump:hops(u,[1.5],50,.36),nb:true};
  if(u>1.42)o+=K(k,t);
  fg+=ztext(u+.4,470,935,2);
  z=lerp(1.06,1.11,sm(u/2.9));cx=548;cy=1215}
 else if(i===4){// Mama: "Dinner is ready!" Everybody: noooo
  const hush=u>1.35;o+=play(t,{win:false,shelf:false,rug:false});
  o+=`<rect x="560" y="800" width="470" height="700" fill="#fff" ${Ik(9)}/><rect x="596" y="836" width="398" height="664" fill="#FFE08A" ${Ik(8)}/>`+play(t).slice(0,0)+`<ellipse cx="480" cy="1830" rx="640" ry="180" fill="${C.rug}" ${Ik(8)}/>`;
  const m={x:822,y:1650,s:.61,gx:-14,gy:4,happyEyes:!hush&&u>.3,oh:hush,mood:hush?'worry':'',nb:true,tilt:hush?5:Math.sin(u*8)*5,jump:hush?0:hops(u,[.02,.6],24,.35),aL:20,bL:10};
  Object.assign(m,mamaReach(m,'L',670,1175,-1),mamaReach(m,'R',hush?985:968+Math.sin(u*26)*16,1165,1));const [lx,ly]=mHand(m,-1,20),[rx,ry]=mHand(m,1,20);
  o+=MA(m,t)+KTH[1](lx-70,ly-60,.95,-150)+grip(lx-6,ly-6,.95,-1,0,3)+KTH[3](rx+4,ry-46,.92,-24)+grip(rx+6,ry-8,.95,1,0,3);
  if(!hush)fg+=ringArcs(lx-90,ly-60,u,1.0);
  o+=fbed(250,1900,.96,t,{twitch:u>1.1&&u<1.35?5:0,up:u>1.0?26*lift((u-1.0)/.4):0});
  const e=sm((u-1.28)/.16);
  const k={X:560,Y:1960,S:.58,...keys(u,[[0,{aL:16,bL:8,aR:16,bR:8,gx:-14,gy:4,tilt:-4}],[.5,{aL:30,bL:20,aR:30,bR:20,gx:12,gy:-10,oh:true,tilt:4,lean:-5},.14],[1.3,{aL:88,bL:112,aR:88,bR:112,gx:14,gy:-10,mood:'worry',lean:0,tilt:0,hL:10,hR:10},.16]]),nb:true,jump:hops(u,[.5,1.3],44,.34)};
  o+=PU({x:880,y:1930,s:.62,gx:-6,gy:-7,ear:hush?-14:40,tail:hush?-16:12,jump:hops(u,[.5],50,.35),paw:hush?50:0},t)+K(k,t);
  z=lerp(1.07,1.11,sm(u/2.4));cx=545;cy=1190}
 else if(i===5){// very close: one toe... two toes... all of them. Four faces hold their breath
  o+=play(t,{win:false,shelf:false,rug:false});const n=[.3,.7,1.0,1.2].filter(a=>u>a).length,k0=[.3,.7,1.0,1.2].map(a=>lift((u-a)/.22)).reduce((a,b)=>Math.max(a,b),0);
  const go=sm((u-1.2)/.7);
  o+=PU({x:940,y:1395,s:.78,gx:-6,gy:3,ear:14+n*7,tail:-10,tilt:-5},t);
  const KP={X:205,Y:1800,S:.76,aL:18,bL:10,aR:u>1.3?92:30,bR:u>1.3?150:-20,gx:16,gy:4,oh:u<1.3&&n>1,mood:'worry',nb:true,tilt:n*1.5,lean:n*1.2,jump:k0*14};
  o+=K(KP,t);
  o+=fbed(590,2190,1.5,t,{wig:k0*.35+go*.7,twitch:go*6,up:k0*44+go*34,cr:-7+k0*9-go*12,cx:go*20});
  if(go>.2)fg+=spark18(t,590,1530,330,8);
  z=lerp(1.02,1.1,sm(u/2.6));cx=lerp(510,530,sm(u/2.6))+(go>0?Math.sin(u*60)*4*go:0);cy=1190}
 else if(i===6){// the foot is awake! Papa hops round the room with the bed on his foot
  const H=(u*2.5)%1,hop=lift(H)*120,X=lerp(610,470,sm(u/1.3))+(u>1.3?lerp(0,120,sm((u-1.3)/1.5)):0),sw=Math.sin(u*2.5*PI)*6;
  o+=play(t,{wx:880,sx:215});
  const p={x:X,y:1870,s:.74,jump:hop,lean:sw,tilt:-sw*1.3,hR:4+lift(H)*8,kR:-lift(H)*26,laugh:u<.7,oh:false,mood:'worry',nb:true,closed:false,aR:140+Math.sin(u*16)*18,bR:166+Math.sin(u*16+1)*26,gx:-10,gy:8};if(u>.7)p.laugh=false;
  const fx=X-250,fy=1540-hop*.95+Math.sin(u*19)*12;Object.assign(p,papaReach(p,'L',fx+120,fy-190,1));
  o+=burst(u,X-150,1300,12,460,['#FFD23F','#fff','#FF7BA5']);
  o+=tleg(X-50,1490-hop,fx+20,fy-20,96,40)+P1(p,t);
  o+=`<g transform="rotate(${-10+Math.sin(u*19)*7} ${fx} ${fy})">${fbed(fx,fy+90,.64,t,{wig:.9,twitch:7,up:20,cr:-12})}</g>`;
  fg+=spark18(t,fx,fy-190,205,8);
  const k={X:838,Y:1915,S:.55,...keys(u,[[0,{aL:20,bL:10,aR:20,bR:10,oh:true,lean:6}],[.55,{aL:146,bL:168,aR:146,bR:168,laugh:true},.18],[1.5,{aL:55,bL:122,aR:55,bR:122,laugh:true},.2]]),jump:hops(u,[.5,1.0,1.5,2.0,2.45],72,.42),gx:-15,gy:-8};
  o+=K(k,t)+PU({x:690,y:1935,s:.56,jump:hops(u,[.3,.75,1.2,1.65,2.1,2.5],54,.38),tail:Math.sin(u*24)*24,mouth:.9,gx:-7,gy:-6},t);
  if(H<.25)o+=puff(H*.4,X+45,1880,'#fff');
  z=lerp(1.08,1.11,sm(u/3));cx=545;cy=1160+(H<.2?Math.sin(u*70)*5:0)}
 else if(i===7){// flop. "Oh no. My bottom is asleep!"
  const fl=cl(u/.22),sq=u>.22?Math.exp(-(u-.22)*6)*Math.abs(Math.sin((u-.22)*15)):0;o+=play(t,{win:false,sx:850});
  const p={x:625,y:lerp(1930,2065,fl*fl),s:.84,hL:72,kL:-34,hR:72,kR:-34,sy:1-sq*.08,shadow:false,nb:true,aL:34,bL:20,aR:34,bR:20};
  if(u<.5)Object.assign(p,{happyEyes:true});else if(u<1.3)Object.assign(p,{gx:u<.85?0:-10,gy:u<.85?0:12,mood:'worry',closed:u<.6});else Object.assign(p,{mood:'worry',gx:0,gy:0,tilt:-5+Math.sin(u*5)*2,lean:Math.sin((u-1.3)*11)*2.5*(u<2.4?1:.2),aL:38,bL:-26,aR:38,bR:-26});
  o+=P(p,t);if(u>.22&&u<.7)o+=puff(u-.22,625,1880,'#fff');
  fg+=(u>1.3?ztext(u-1.3,800,1530,3):'');
  // nightcap floats down into Krishi's hands
  const k={X:250,Y:1925,S:.55,...keys(u,[[0,{aL:16,bL:8,aR:16,bR:8,laugh:true}],[.7,{aL:44,bL:-44,aR:44,bR:-44,tilt:6},.2],[1.95,{aL:44,bL:-44,aR:44,bR:-44,oh:true,lean:-6,tilt:-4},.14]]),gx:16,gy:-6,nb:true,jump:hops(u,[1.95],46,.36)};
  if(u>2.55){k.gx=8;k.gy=11}
  o+=K(k,t);if(u>.7){const [cxx,cyy]=bodyPt(k,520,820);o+=cap18(cxx-6,cyy+20,.56,-6,t)+grip(cxx-86,cyy+16,.8,-1,0,3)+grip(cxx+86,cyy+16,.8,1,0,3)}
  o+=PU({x:930,y:1935,s:.54,gx:-7,gy:u>1.4?2:-6,tail:Math.sin(u*14)*14,tilt:u>1.9?-9:0},t);
  z=lerp(1.09,1.13,sm(u/3.1));cx=528;cy=1210}
 else{// "We need a bigger hat!" ... and then the bigger hat
  const B=u>1.85,v=u-1.85;
  if(!B){// Krishi close, the tiny nightcap held up
   o+=play(t,{win:false,sx:230,rug:false});
   const k={X:478,Y:2230,S:.98,...keys(u,[[0,{aL:44,bL:-40,aR:44,bR:-40,gx:0,gy:12,tilt:5}],[.24,{aL:16,bL:8,aR:88,bR:150,gx:8,gy:0,tilt:-5,mood:'cross'},.18],[.98,{aL:92,bL:128,aR:88,bR:150,gx:0,gy:0,tilt:4,lean:0},.18]]),nb:true,jump:hops(u,[.98],34,.34)};
   const [hx,hy]=palm(k,'R',60);o+=K(k,t);if(u>.24)o+=cap18(hx-8,hy-22,.66,8+Math.sin(u*8)*5,t)+grip(hx+26,hy+6,1.25,1,0,3);else{const [a,b]=bodyPt(k,520,820);o+=cap18(a,b+20,.9,-6,t)}
   z=lerp(1.0,1.06,sm(u/1.8));cx=555;cy=1130}
  else{// Papa's bottom has a very big nightcap. Quiet!
   o+=play(t,{wx:905,sx:215});const bn=1+.1*Math.exp(-v*5)*Math.cos(v*20);
   const br=Math.sin(t*2.6)*8,RX=625,RY=1345+br;
   // asleep on his tummy, bottom in the air: head on a pillow on the left, shirt, trousers, slippers
   o+=`<ellipse cx="560" cy="1812" rx="440" ry="40" fill="#1d1013" opacity=".25"/>`;
   o+=`<g transform="translate(872 1772) rotate(8)"><path d="M-40 -34 Q30 -44 74 0 Q86 34 60 36 H-60 Z" fill="#8A5A3A" ${Ik(10)}/></g>`;
   o+=`<path d="M560 1800 C470 1700 ${RX-150} ${RY+20} ${RX+10} ${RY} C${RX+170} ${RY} ${RX+240} 1560 ${RX+190} 1690 L880 1716 Q912 1760 876 1800 Z" fill="${C.tr}" ${Ik(11)}/><path d="M${RX+64} ${RY+70} Q${RX+30} ${RY+190} ${RX+70} ${RY+300}" fill="none" ${Ik(8)}/><rect x="${RX+92}" y="${RY+120}" width="96" height="104" rx="16" fill="#E8C795" ${Ik(8)} transform="rotate(14 ${RX+140} ${RY+170})"/>`;
   o+=`<path d="M250 1800 C240 1690 330 1610 430 1560 C500 1520 540 1440 ${RX-62} ${RY+42} C${RX-30} ${RY+150} ${RX-30} 1640 ${RX-6} 1800 Z" fill="${C.pap}" ${Ik(11)}/><path d="M470 1600 Q540 1680 545 1796" fill="none" stroke="#4E97D2" stroke-width="10" stroke-linecap="round"/>`;
   o+=`<rect x="70" y="1690" width="500" height="150" rx="66" fill="#fff" ${Ik(11)}/><path d="M120 1804 H520" stroke="#FFC2D6" stroke-width="14" stroke-dasharray="30 22"/>`;
   const p={x:315,y:2560,s:.80,nb:true,gx:0,gy:0,mood:v<.7?'worry':'',closed:v>.75,tilt:v>.75?-13:-7,aL:0,bL:0,aR:0,bR:0};
   o+=`<clipPath id="pp"><rect x="0" y="900" width="1200" height="795"/></clipPath><g clip-path="url(#pp)">${P0({...p,shadow:false},t)}</g>`;
   o+=`<path d="M150 1766 Q300 1716 470 1762" fill="none" ${Ik(76)}/><path d="M150 1766 Q300 1716 470 1762" fill="none" stroke="${skin}" stroke-width="62" stroke-linecap="round"/><path d="M400 1746 Q440 1748 490 1768" fill="none" ${Ik(90)}/><path d="M400 1746 Q440 1748 490 1768" fill="none" stroke="${C.pap}" stroke-width="76" stroke-linecap="round"/>`;
   o+=cap18(RX+10,RY+6-Math.max(0,(.14-v)/.14)*160,1.05,-4,t,'#7C5CFF','#FFD23F');
   const k={X:912,Y:1960,S:.48,...keys(v,[[0,{aL:96,bL:124,aR:16,bR:8,gx:-14,gy:-4,tilt:-4}],[.6,{aL:92,bL:118,aR:18,bR:8,gx:0,gy:0,happyEyes:true,tilt:7},.2]]),nb:true};k.bL+=Math.sin(v*11)*7;
   o+=PU({x:600,y:1960,s:.52,blink:v>.5,tilt:-8,gx:6,gy:-6,tail:-8},t)+K(k,t);fg+=ztext(v+.4,820,960,3);
   z=lerp(1.08,1.12,v/1.3);cx=553;cy=1215}}
 return cam(cx,cy,z,0,o+fg)}
const FILM={w:1080,h:1920,fps:30,subtitle:(c,t)=>capSub(c,t),audio:{style:'footlull',bpm:112,birds:false},shots,draw};
