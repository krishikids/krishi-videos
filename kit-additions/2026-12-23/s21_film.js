// KG-003 Wash Your Hands with Krishi. Wednesday "Life skills and everyday world". Educational.
// Learning objective: how to wash hands in five steps (CDC): wet, soap and lather, scrub for at least 20 seconds (backs, between fingers, under nails), rinse, dry.
// Bob Krishi, new 'sprout' outfit (fits9.js). Chiku (recurring).
// Look: sunny back garden with a mud-pie corner, then a bright aqua-tiled bathroom with a wide kid-height basin. Bubble-wipe transitions.
// Camera: wide hook, medium at the basin, a close-up for the scrub, low wide recap. Music: new 'splash' (toy piano + walking bass + bubble pops), 116 bpm.
const G=1700,KS=.5;FIT='sprout';HAIR='bob';BPM=116;
const shots=[
{d:3.3,title:'Muddy',music:'play',vo:[[.45,'Stop, Chiku! Muddy hands!','k',1.05]],sfx:[[.05,'squish'],[.25,'whoosh'],[.5,'hop'],[2.4,'boing']]},
{d:3.5,title:'Oh no',music:'sneak',vo:[[.15,'Oh no!','c',.9],[1.2,'Let us wash our hands!','k',1.05]],sfx:[[.1,'squish'],[2.2,'whoosh'],[2.5,'step'],[2.75,'step'],[3.0,'step']]},
{d:3.7,title:'Wet',music:'play',vo:[[.55,'One: wet your hands.','k',1.0]],sfx:[[.25,'clickon'],[.35,'tap'],[1.9,'tap'],[2.0,'n1']]},
{d:3.8,title:'Soap',music:'play',vo:[[.3,'Two: add soap and rub!','k',1.0]],sfx:[[.25,'clickon'],[.35,'squeak'],[1.2,'bubbles'],[2.0,'bubbles'],[2.4,'n2'],[2.9,'boing']]},
{d:6.0,title:'Scrub',music:'full',vo:[[.4,'Three: scrub for twenty seconds!','k',1.0],[3.3,'Backs, fingers and nails too!','k',1.0]],sfx:[[.1,'clickon'],[.6,'scrub'],[1.5,'scrub'],[2.4,'scrub'],[2.6,'n3'],[3.3,'scrub'],[4.2,'scrub'],[5.0,'tada']]},
{d:3.7,title:'Rinse',music:'play',vo:[[.4,'Number four: rinse the bubbles away.','k',1.0],[2.6,'Bye bye!','c',1.0]],sfx:[[.2,'clickon'],[.3,'tap'],[1.8,'tap'],[2.2,'n4'],[2.6,'pop'],[2.8,'pop'],[3.0,'pop']]},
{d:3.4,title:'Dry',music:'play',vo:[[.35,'Five: dry with a towel!','k',1.0]],sfx:[[.3,'towel'],[1.0,'towel'],[1.8,'n5'],[2.3,'towel']]},
{d:4.7,title:'Clean',music:'full',vo:[[.5,'Wet, soap, scrub, rinse and dry!','k',.95]],sfx:[[.1,'twinkle'],[.55,'pop'],[1.05,'pop'],[1.55,'pop'],[2.05,'pop'],[2.55,'pop'],[3.4,'munch'],[4.1,'munch']]},
{d:4.0,title:'Again',music:'play',vo:[[1.0,'Oh, Chiku! Wash again!','k',1.0]],sfx:[[.3,'squish'],[.6,'boing'],[3.3,'tada']],style:'splash'}];
const C={sky:'#BDEBFF',sky2:'#E9F9FF',grass:'#7ED36A',grass2:'#5DBB52',fence:'#FFF6E0',mud:'#8A5A35',mud2:'#6E4426',tile:'#7FD8D0',tile2:'#E9FBF8',grout:'#FFFFFF',floor:'#F6E7C8',vanity:'#FFFFFF',top:'#F2C79A',ink:'#1d1013',water:'#8FD8FF',soap:'#FF8FB8',towel:'#FFD23F',banana:'#FFE066'};
// ---------- sets
function garden(t){let o=`<defs><linearGradient id="gs" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${C.sky}"/><stop offset="1" stop-color="${C.sky2}"/></linearGradient></defs><rect x="-500" y="-500" width="2100" height="2900" fill="url(#gs)"/>`;
 o+=cloud(250+Math.sin(t*.3)*30,520,.9)+cloud(860+Math.sin(t*.25)*30,420,.7);
 o+=`<g transform="translate(900 300)"><circle r="86" fill="#FFE066" stroke="${C.ink}" stroke-width="6"/></g>`;
 for(let k=-3;k<9;k++)o+=`<path d="M${k*150} 1300 V1060 l40 -50 l40 50 V1300 Z" fill="${C.fence}" stroke="${C.ink}" stroke-width="6"/>`;
 o+=`<rect x="-500" y="1120" width="2100" height="30" fill="${C.fence}" stroke="${C.ink}" stroke-width="6"/><rect x="-500" y="1220" width="2100" height="30" fill="${C.fence}" stroke="${C.ink}" stroke-width="6"/>`;
 o+=`<rect x="-500" y="1290" width="2100" height="1200" fill="${C.grass}"/>`;for(let k=0;k<16;k++){const x=-200+k*100+rnd(k)*40,y=1360+rnd(k+4)*560;o+=`<path d="M${x} ${y} l-10 -28 M${x+10} ${y} l2 -34 M${x+20} ${y} l12 -26" stroke="${C.grass2}" stroke-width="7" stroke-linecap="round"/>`}
 // flower pots and a mud-pie patch
 o+=[[90,1330,'#FF6FA3'],[1000,1330,'#B06BF0']].map(([x,y,c])=>`<path d="M${x-50} ${y-80} L${x-38} ${y} H${x+38} L${x+50} ${y-80} Z" fill="#E07B4A" stroke="${C.ink}" stroke-width="6"/><path d="M${x} ${y-80} V${y-160}" stroke="#3C9A4B" stroke-width="10"/><circle cx="${x}" cy="${y-180}" r="30" fill="${c}" stroke="${C.ink}" stroke-width="6"/><circle cx="${x}" cy="${y-180}" r="10" fill="#FFE066"/>`).join('');
 o+=`<ellipse cx="560" cy="1790" rx="300" ry="70" fill="${C.mud}" stroke="${C.ink}" stroke-width="6"/><ellipse cx="520" cy="1780" rx="200" ry="38" fill="${C.mud2}" opacity=".5"/>`;
 return o}
const pie=(x,y,s=1)=>`<g transform="translate(${x} ${y}) scale(${s})"><ellipse cx="0" cy="0" rx="64" ry="20" fill="#C9C9C9" stroke="${C.ink}" stroke-width="6"/><path d="M-50 -2 Q-48 -46 0 -48 Q48 -46 50 -2 Z" fill="${C.mud}" stroke="${C.ink}" stroke-width="6"/><circle cx="-14" cy="-38" r="7" fill="#FF6FA3"/><circle cx="14" cy="-40" r="7" fill="#FFE066"/></g>`;
const banana=(x,y,r=0,s=1,peel=0)=>`<g transform="translate(${x} ${y}) rotate(${r}) scale(${s})"><path d="M-14 -70 C-40 -20 -30 40 10 70 C20 60 10 20 18 -20 C20 -50 8 -66 -2 -76 Z" fill="${C.banana}" stroke="${C.ink}" stroke-width="6"/>${peel?`<path d="M-10 -40 L-46 -10 L-22 -20 M4 -40 L36 -6 L14 -20" fill="${C.banana}" stroke="${C.ink}" stroke-width="6"/><path d="M-8 -40 C-12 -70 4 -90 8 -60 Z" fill="#FFF8D6" stroke="${C.ink}" stroke-width="5"/>`:`<path d="M-2 -76 l-4 -12" stroke="${C.ink}" stroke-width="8" stroke-linecap="round"/>`}</g>`;
const bowlB=(x,y,n=3)=>`<g transform="translate(${x} ${y})">${[...Array(n)].map((_,k)=>banana(-30+k*30,-40,-20+k*20,.8)).join('')}<path d="M-90 -40 Q-80 30 0 30 Q80 30 90 -40 Z" fill="#5BA8FF" stroke="${C.ink}" stroke-width="7"/></g>`;
const crate=(x,y)=>`<rect x="${x-110}" y="${y-120}" width="220" height="120" rx="8" fill="#C98A5A" stroke="${C.ink}" stroke-width="7"/><path d="M${x-110} ${y-60} H${x+110}" stroke="${C.ink}" stroke-width="5"/>`;
function bath(t,tap=0){let o=`<rect x="-500" y="-500" width="2100" height="2900" fill="${C.tile2}"/>`;
 for(let r=0;r<16;r++)for(let c=0;c<14;c++){const x=-500+c*150,y=-300+r*150;if((r+c)%2)o+=`<rect x="${x}" y="${y}" width="150" height="150" fill="${C.tile}"/>`}
 for(let k=0;k<16;k++)o+=`<path d="M${-500+k*150} -500 V2400 M-500 ${-300+k*150} H1600" stroke="${C.grout}" stroke-width="6"/>`;
 // window with sun, round mirror, towel ring, a plant
 o+=`<rect x="90" y="560" width="250" height="250" rx="20" fill="#BDEBFF" stroke="#fff" stroke-width="20"/><rect x="90" y="560" width="250" height="250" rx="20" fill="none" stroke="${C.ink}" stroke-width="7"/><circle cx="270" cy="630" r="40" fill="#FFE066"/><path d="M215 560 V810 M90 685 H340" stroke="#fff" stroke-width="12"/>`;
 o+=`<circle cx="860" cy="760" r="34" fill="none" stroke="#C9A227" stroke-width="12"/><path d="M800 790 h120 v170 q-60 22 -120 0 Z" fill="${C.towel}" stroke="${C.ink}" stroke-width="6"/><path d="M800 900 h120" stroke="#FF8A3D" stroke-width="12"/>`;
 o+=`<rect x="-500" y="1640" width="2100" height="900" fill="${C.floor}"/>`;
 return o}
// vanity drawn in front of Krishi: counter top at y 1405, one bowl, cupboard below
function vanity(t,tap,pump=0){let o=`<rect x="140" y="1405" width="800" height="300" rx="14" fill="${C.vanity}" stroke="${C.ink}" stroke-width="8"/><path d="M540 1440 V1680" stroke="${C.ink}" stroke-width="6"/><circle cx="500" cy="1560" r="12" fill="${C.ink}"/><circle cx="580" cy="1560" r="12" fill="${C.ink}"/>`;
 o+=`<path d="M120 1395 H960 Q975 1395 975 1410 V1425 H105 V1410 Q105 1395 120 1395 Z" fill="${C.top}" stroke="${C.ink}" stroke-width="7"/>`;
 // soap pump on the left
 const pd=pump*16;o+=`<g transform="translate(230 1395)"><rect x="-40" y="-110" width="80" height="110" rx="18" fill="${C.soap}" stroke="${C.ink}" stroke-width="6"/><rect x="-26" y="-80" width="52" height="40" rx="8" fill="#fff" opacity=".7"/><path d="M-6 ${-110+pd} V${-150+pd} H40 V${-138+pd}" fill="none" stroke="${C.ink}" stroke-width="16" stroke-linejoin="round"/><path d="M-6 ${-110+pd} V${-150+pd} H40 V${-138+pd}" fill="none" stroke="#fff" stroke-width="7" stroke-linejoin="round"/></g>`;
 return o}
// wall tap on the right of the basin, with a little lever; water stream when on (0..1)
function tapFx(t,on,x0=470){let o='';if(on>0){const w=24*on;for(let k=0;k<3;k++)o+=`<path d="M${x0+70} 1300 Q${x0+60+Math.sin(t*30+k)*3} 1350 ${x0+56} 1400" stroke="${C.water}" stroke-width="${w-k*6}" fill="none" stroke-linecap="round" opacity="${.85-k*.2}"/>`;o+=[0,1,2,3].map(k=>{const q=(t*3+k/4)%1;return `<circle cx="${x0+56+(k-1.5)*34*q}" cy="${1395-q*30}" r="${8*(1-q)+3}" fill="${C.water}" opacity="${on*(1-q)}"/>`}).join('')}
 o+=`<path d="M${x0+230} 1250 H${x0+100} Q${x0+70} 1250 ${x0+70} 1280 V1296" fill="none" stroke="${C.ink}" stroke-width="38" stroke-linecap="round"/><path d="M${x0+230} 1250 H${x0+100} Q${x0+70} 1250 ${x0+70} 1280 V1296" fill="none" stroke="#D7E3EA" stroke-width="26" stroke-linecap="round"/><circle cx="${x0+150}" cy="1250" r="26" fill="#D7E3EA" stroke="${C.ink}" stroke-width="6"/><path d="M${x0+150} 1250 l${Math.sin(on*1.4)*40} -46" stroke="${C.ink}" stroke-width="18" stroke-linecap="round"/><path d="M${x0+150} 1250 l${Math.sin(on*1.4)*40} -46" stroke="#5BA8FF" stroke-width="10" stroke-linecap="round"/>`;return o}
// foam between the two palms
function foam(a,b,amt,t){if(amt<=0)return'';const cx=(a[0]+b[0])/2,cy=(a[1]+b[1])/2;let o='';for(let k=0;k<12;k++){const ang=k*2.4+t*2,r=(14+rnd(k)*28)*amt,d=(30+rnd(k+3)*40)*amt;o+=`<circle cx="${cx+Math.cos(ang)*d*1.4}" cy="${cy+Math.sin(ang)*d*.7}" r="${r}" fill="#FFFFFF" stroke="#9ED8F0" stroke-width="3" opacity=".95"/>`}return o}
const floaty=(u,x,y,n=6)=>[...Array(n)].map((_,k)=>{const q=(u*.5+k/n)%1;return `<circle cx="${x+Math.sin(k*3+u*2)*50}" cy="${y-q*520}" r="${14+rnd(k)*16}" fill="#FFFFFF" fill-opacity=".35" stroke="#7FC8E8" stroke-width="4" opacity="${1-q}"/><circle cx="${x+Math.sin(k*3+u*2)*50-5}" cy="${y-q*520-5}" r="4" fill="#fff"/>`}).join('');
const mudOn=(pts,amt=1)=>pts.map(([x,y],k)=>`<g opacity="${amt}"><ellipse cx="${x}" cy="${y}" rx="30" ry="24" fill="${C.mud}" opacity=".9"/><circle cx="${x+14}" cy="${y-12}" r="10" fill="${C.mud2}"/><circle cx="${x-16}" cy="${y+10}" r="8" fill="${C.mud2}"/></g>`).join('');
const sparkle=(u,x,y)=>[0,1,2].map(k=>{const q=(u*1.4+k/3)%1;return star(x+Math.cos(k*2.1)*60,y+Math.sin(k*2.1)*40-q*40,18*(1-q)+4,u*200,'#FFF6A0')}).join('');
// number badge (screen space, left side under the subtitles)
function badge(u,n,txt,col,x=170,y=600){if(u<0)return'';const k=backE(cl(u/.3));return `<g transform="translate(${x} ${y}) scale(${k}) rotate(${Math.sin(u*3)*3})"><circle r="88" fill="${col}" stroke="${C.ink}" stroke-width="8"/><text y="12" text-anchor="middle" font-family="Poppins, sans-serif" font-weight="700" font-size="88" fill="#fff" stroke="${C.ink}" stroke-width="8" paint-order="stroke">${n}</text><text y="150" text-anchor="middle" font-family="Poppins, sans-serif" font-weight="700" font-size="54" fill="#fff" stroke="${C.ink}" stroke-width="12" paint-order="stroke">${txt}</text></g>`}
function timer(u,x=900,y=600){if(u<0)return'';const n=Math.min(20,1+Math.floor(cl(u/2.6)*20)),k=backE(cl(u/.3));return `<g transform="translate(${x} ${y}) scale(${k})"><circle r="92" fill="#fff" stroke="${C.ink}" stroke-width="8"/><path d="M0 0 L0 -84 A84 84 0 ${n>10?1:0} 1 ${Math.sin(n/20*2*PI)*84} ${-Math.cos(n/20*2*PI)*84} Z" fill="#7FD8D0"/><circle r="56" fill="#fff"/><text y="22" text-anchor="middle" font-family="Poppins, sans-serif" font-weight="700" font-size="66" fill="${C.ink}">${n}</text><g transform="translate(0 132)"><path d="M-40 -22 L-6 0 L-40 22 Z M0 -22 L34 0 L0 22 Z" fill="#FF8A3D" stroke="${C.ink}" stroke-width="5"/></g><text y="210" text-anchor="middle" font-family="Poppins, sans-serif" font-weight="700" font-size="44" fill="#fff" stroke="${C.ink}" stroke-width="10" paint-order="stroke">seconds</text></g>`}
// ---------- cast
const K=(p,t)=>krishi2({S:KS,Y:G,talk:talk('k',t),...p,closed:p.closed||(!p.oh&&!p.happyEyes&&!p.laugh&&!p.sad&&((t*.43)%1)<.05)});
const Ch=(p,t)=>chiku({y:G,s:.6,talk:talk('c',t),blink:((t*.5+.3)%1)<.05,...p});
const chHand=(p,side)=>{const h=p[side]||(side==='hL'?[-170,-150]:[170,-150]),s=p.s||.6,f=p.flip||1;return [p.x+h[0]*s*f,(p.y||G)-(p.jump||0)+h[1]*s]};
const CX=880;
const scrubPose=(u,sp=6)=>{const s=Math.sin(u*sp*PI);return {aL:22,bL:-72+s*10,aR:22,bR:-72-s*10,hL:4,hR:4}};
function draw(t,s,u){const i=TL.indexOf(s);let o='',ov='',z=1,cx=540,cy=960;
 if(i===0){// hook: Chiku leaps at the banana bowl with muddy hands; Krishi jumps in, arms out wide
  o+=garden(t)+pie(330,1830,.9)+pie(760,1835,.8)+crate(920,1700)+bowlB(920,1585);
  const jx=lerp(300,720,sm(u/.8)),cj=u<.8?Math.sin(PI*u/.8)*160:u>2.4?hops(u,[2.4],50,.4):0;
  const cp={x:u<.8?jx:lerp(720,700,sm((u-.8)/.4)),y:G,jump:cj,hL:u<1.0?[-150,-330]:[-170,-150],hR:u<1.0?[190,-300]:[170,-150],oh:u>1.0&&u<2.4,rot:u<.8?12:0,tail:Math.sin(u*6)*14};
  o+=Ch(cp,t)+mudOn([chHand(cp,'hL'),chHand(cp,'hR')].map(([a,b])=>[a,b]),1);
  const k={X:lerp(200,420,sm((u-.3)/.5)),...keys(u,[[0,{...runPose(u,1),gx:16}],[.8,{aL:110,bL:100,aR:110,bR:100,hL:18,kL:-10,hR:18,kR:-10,oh:true,gx:16},.2],[2.2,{aL:100,bL:150,aR:20,bR:20,hL:6,hR:6,gx:16,mood:'cross',tilt:6}]]),jump:u<.8?runPose(u,1).jump:hops(u,[.8],70,.45)};
  o+=K(k,t)+mudOn([palm(k,'L'),palm(k,'R')]);
  z=lerp(1.12,1.05,sm(u/3.3));cy=1300;cx=560}
 else if(i===1){// close: Chiku looks at his muddy palms; Krishi takes his hand and they run off to the right
  o+=garden(t)+pie(330,1830,.9)+crate(980,1700)+bowlB(980,1585);const go=u>2.0,gx=go?lerp(0,300,sm((u-2.0)/1.3)):0;
  const cp={x:690+gx,y:G,hL:u<2?[-120,-280+Math.sin(u*5)*10]:[-200,-200],hR:u<2?[110,-290]:[180,-150],oh:u<1,sad:u>=1&&u<2,happy:go,jump:go?bob(u,2.6)*26:0,gy:u<2?14:0,tilt:u<2?-8:0};
  o+=Ch(cp,t)+mudOn([chHand(cp,'hL'),chHand(cp,'hR')]);
  const k={X:420+gx,...(go?{...runPose(u,1),aR:80,bR:80,gx:16}:keys(u,[[0,{aL:20,bL:20,aR:20,bR:20,hL:4,hR:4,gx:16,oh:true}],[1.0,{aL:100,bL:120,aR:100,bR:120,hL:12,kL:-14,hR:4,gx:12,happyEyes:true}],[1.8,{aL:20,bL:30,aR:80,bR:80,hL:4,hR:4,gx:16}]])),jump:go?runPose(u,1).jump:0};
  o+=K(k,t)+mudOn([palm(k,'L'),palm(k,'R')]);
  z=1.38;cx=560+gx*.75;cy=1300}
 else if(i===2){// bathroom: Krishi turns the tap on and holds her hands under the water; Chiku on the counter watches
  const on=cl((u-.3)/.3);o+=bath(t);const cp={x:CX,y:1395,s:.5,hL:[-140,-200],hR:[150,-190],gx:-14,tilt:-6,tail:Math.sin(u*3)*10};
  const k={X:470,...keys(u,[[0,{aL:30,bL:40,aR:60,bR:150,hL:4,hR:4,gx:16,gy:-6}],[.6,{...scrubPose(0),gx:0,gy:10,happyEyes:false}],[1.6,{aL:22,bL:-60,aR:22,bR:-60,hL:4,hR:4,gy:10,oh:true}],[2.4,{aL:22,bL:-64,aR:22,bR:-56,hL:4,hR:4,happyEyes:true}]])};
  o+=K(k,t)+vanity(t,on)+Ch(cp,t)+tapFx(t,on)+mudOn([palm(k,'L'),palm(k,'R')],1-cl((u-.8)/1.6))+mudOn([chHand(cp,'hL'),chHand(cp,'hR')]);
  ov+=badge(u-1.9,1,'Wet','#3EC1D3');z=1.3;cx=600;cy=1270}
 else if(i===3){// soap: she presses the pump and rubs; Chiku pumps too much and foam piles on his head
  o+=bath(t);const pumpK={X:470,aL:58,bL:40,aR:30,bR:20,hL:4,hR:4,gx:-16,gy:10,tilt:-6,lean:-4};const press=u<.9?bob(u,1.1):0;
  const k=u<.9?{...pumpK,bL:40+press*14}:{X:470,...scrubPose(u-.9,4),gy:10,laugh:u>2.6};const f=cl((u-1.0)/1.6);
  const cp={x:CX,y:1395,s:.5,hL:u<1.5?[-90,-260]:[-60,-170+Math.sin(u*14)*12],hR:u<1.5?[70,-270]:[60,-170-Math.sin(u*14)*12],happy:u>2.6,oh:u>2.0&&u<2.6,jump:hops(u,[2.9],30,.4)};
  o+=K(k,t)+vanity(t,0,press)+Ch(cp,t)+tapFx(t,0)+foam(palm(k,'L'),palm(k,'R'),f,t)+foam(chHand(cp,'hL'),chHand(cp,'hR'),f*.7,t+1);
  if(u>1.8){const hq=cl((u-1.8)/.8);o+=[...Array(7)].map((_,j)=>`<circle cx="${CX+(j-3)*22}" cy="${1395-474*.5-10-hq*(20+Math.abs(Math.sin(j*1.3))*60)}" r="${24*hq}" fill="#fff" stroke="#9ED8F0" stroke-width="3"/>`).join('')}
  o+=floaty(u,700,1330,u>1.4?5:0);ov+=badge(u-2.3,2,'Soap','#FF8FB8');z=1.3;cx=600;cy=1270}
 else if(i===4){// close-up scrub: tap off, scrubbing backs, between fingers and nails; timer counts to 20 (fast-forward)
  o+=bath(t);const ph=u<3.2?0:u<4.2?1:2;const k={...scrubPose(u,ph===1?3:6),X:470,gy:12,happyEyes:u>4.8,laugh:u>4.8,tilt:Math.sin(u*3)*4};
  if(ph===1){k.bL=-80+Math.sin(u*6*PI)*6;k.bR=-60;k.aR=26}
  if(ph===2){k.bL=-66;k.bR=-82+Math.sin(u*8*PI)*6}
  o+=K(k,t)+vanity(t,0)+tapFx(t,0)+foam(palm(k,'L'),palm(k,'R'),1,t);
  const cp={x:CX,y:1395,s:.5,hL:[-60,-170+Math.sin(u*14)*12],hR:[60,-170-Math.sin(u*14)*12],happy:true};o+=Ch(cp,t)+foam(chHand(cp,'hL'),chHand(cp,'hR'),.7,t+2);
  z=lerp(1.5,1.6,sm(u/6));cx=470;cy=1290;
  const st=cam(cx,cy,z,0,o);return st+badge(u-2.6,3,'Scrub','#FF8A3D')+timer(u-.4)+wipe(s,u,i)}
 else if(i===5){// rinse: tap on, foam slides off; Chiku's head foam pops and he waves bye
  const on=cl((u-.2)/.3);o+=bath(t);const k={X:470,...scrubPose(u,2),gy:10,happyEyes:u>2};const fo=1-cl((u-.6)/1.6);
  const cp={x:CX,y:1395,s:.5,hL:u<2.6?[-60,-170]:[-170,-330],hR:u<2.6?[60,-170]:[170+Math.sin(u*16)*20,-380],happy:u>2.6,talk:talk('c',t)};
  o+=K(k,t)+vanity(t,on)+Ch(cp,t)+tapFx(t,on)+foam(palm(k,'L'),palm(k,'R'),fo,t)+foam(chHand(cp,'hL'),chHand(cp,'hR'),fo*.7,t+1);
  if(u<2.9){const hq=1-cl((u-2.6)/.3);o+=[...Array(7)].map((_,j)=>`<circle cx="${CX+(j-3)*22}" cy="${1395-474*.5-10-(20+Math.abs(Math.sin(j*1.3))*60)}" r="${24*hq}" fill="#fff" stroke="#9ED8F0" stroke-width="3"/>`).join('')}
  if(u>2.6)o+=burst(u-2.6,CX,1100,7,150,['#fff','#BDEBFF','#7FD8D0']);
  ov+=badge(u-2.2,4,'Rinse','#5BA8FF');z=1.3;cx=600;cy=1270}
 else if(i===6){// dry: Krishi rubs her hands in the yellow towel; Chiku dries his hands on the other end and wiggles
  o+=bath(t);const k={X:470,...scrubPose(u,3),gy:8,happyEyes:true,tilt:Math.sin(u*4)*5};const pa=palm(k,'L'),pb=palm(k,'R');
  o+=K(k,t)+vanity(t,0)+tapFx(t,0);const cp={x:CX+10,y:1395,s:.5,hL:[-120,-190+Math.sin(u*12)*14],hR:[-40,-190-Math.sin(u*12)*14],happy:true,rot:Math.sin(u*6)*5};
  o+=Ch(cp,t);const [ax,ay]=chHand(cp,'hL');
  o+=`<path d="M${pa[0]-70} ${pa[1]-50} Q${(pa[0]+pb[0])/2} ${pa[1]-80+Math.sin(u*9)*8} ${pb[0]+70} ${pb[1]-50} Q${(pb[0]+ax)/2} ${pb[1]-30} ${ax+30} ${ay-30} L${ax+20} ${ay+40} Q${(pb[0]+ax)/2} ${pb[1]+60} ${pb[0]+60} ${pb[1]+50} Q${(pa[0]+pb[0])/2} ${pa[1]+70+Math.sin(u*9)*8} ${pa[0]-60} ${pa[1]+50} Z" fill="${C.towel}" stroke="${C.ink}" stroke-width="7"/><path d="M${pa[0]-40} ${pa[1]+20} Q${(pa[0]+pb[0])/2} ${pa[1]+40} ${pb[0]+40} ${pb[1]+20}" stroke="#FF8A3D" stroke-width="12" fill="none"/>`;
  ov+=badge(u-1.8,5,'Dry','#B68CFF');z=1.3;cx=600;cy=1270}
 else if(i===7){// back in the garden: clean hands sparkle, recap badges pop in a row, both eat bananas
  o+=garden(t)+pie(330,1830,.9)+crate(980,1700)+bowlB(980,1585,1);const eat=u>3.2;
  const k={X:400,...keys(u,[[0,{aL:150,bL:170,aR:150,bR:170,hL:14,kL:-20,hR:14,kR:-20,laugh:true}],[.6,{...dance(u,1,.5)}],[3.2,{aL:20,bL:30,aR:30,bR:170,hL:4,hR:4,happyEyes:true,gx:10}]]),jump:u<.6?hops(u,[0],60,.5):u<3.2?dance(u,1,.5).jump:0};
  o+=K(k,t);if(!eat){o+=sparkle(u,...palm(k,'L'))+sparkle(u+.3,...palm(k,'R'))}else{const [px,py]=palm(k,'R');o+=banana(px,py-30,-10,.9,1)}
  const cp={x:720,y:G,hL:eat?[-60,-260]:[-200,-330],hR:eat?[60,-270]:[200,-340],happy:true,jump:eat?0:bob(u,2)*30,tail:Math.sin(u*5)*16};o+=Ch(cp,t);if(eat){const [hx,hy]=chHand(cp,'hL');o+=banana(hx+20,hy-30,10,.8,1)}else o+=sparkle(u,...chHand(cp,'hR'));
  const B=[['1','Wet','#3EC1D3'],['2','Soap','#FF8FB8'],['3','Scrub','#FF8A3D'],['4','Rinse','#5BA8FF'],['5','Dry','#B68CFF']];
  const row=B.map((b,j)=>`<g transform="translate(${120+j*210} 610) scale(.82)">${badge(u-.5-j*.5,b[0],b[1],b[2],0,0)}</g>`).join('');
  z=1.02;cy=1000;const st=cam(cx,cy,z,0,o);return st+row+wipe(s,u,i)}
 else{// loop: Chiku's banana slips into the mud pie, he picks it up, muddy again; Krishi giggles and points to the basin
  o+=garden(t)+pie(600,1830,1.0)+crate(980,1700)+bowlB(980,1585,1);const dropped=u>.3;
  const cp={x:690,y:G,hL:u<.3?[-60,-260]:u<1.1?[-150,-40]:[-150,-300],hR:u<1.1?[60,-270]:[170,-300],oh:u>.3&&u<1.6,sad:u>1.6,tilt:u>1.1?-10:0,gy:14};
  o+=Ch(cp,t);const by=u<.3?null:Math.min(1795,1440+(u-.3)*900);if(!dropped){const [hx,hy]=chHand(cp,'hL');o+=banana(hx+20,hy-30,10,.8,1)}else if(u<1.1)o+=banana(610,by,80,.8,1);else{const [hx,hy]=chHand(cp,'hL');o+=banana(hx,hy-40,30,.8,1)+mudOn([[hx,hy-60]])}
  if(u>.7)o+=mudOn([chHand(cp,'hL'),chHand(cp,'hR')],cl((u-.7)/.3));if(u>.65&&u<1.1)o+=drops(u-.65,610,1780,8,600,C.mud);
  const k={X:340,...keys(u,[[0,{aL:20,bL:30,aR:30,bR:170,hL:4,hR:4,gx:10}],[.5,{aL:20,bL:30,aR:20,bR:30,hL:4,hR:4,oh:true,gx:16}],[1.2,{aL:110,bL:60,aR:20,bR:30,hL:4,hR:4,laugh:true,gx:14,tilt:8}],[2.4,{aL:150,bL:200,aR:150,bR:200,hL:16,kL:-20,hR:16,kR:-20,laugh:true}]]),jump:hops(u,[2.4],60,.45)};
  o+=K(k,t);z=lerp(1.15,1.25,sm(u/3.2));cx=560;cy=1340}
 const st=z!==1?cam(cx,cy,z,0,o):o;return st+ov+wipe(s,u,i)}
// transition: a wave of soap bubbles sweeps across (under half a second)
function wipe(s,u,i){const e=s.d-u,q=e<.2?1-e/.2:u<.2&&i?1-u/.2:0;if(q<=0)return'';let w='';for(let k=0;k<26;k++){const x=rnd(k)*1080,y=rnd(k+5)*1920,r=q*(150+rnd(k+9)*170);w+=`<circle cx="${x}" cy="${y}" r="${r}" fill="#FFFFFF" stroke="#7FC8E8" stroke-width="10"/>`}return `<rect width="1080" height="1920" fill="#BDEBFF" opacity="${q*q}"/>`+w}
const FILM={w:1080,h:1920,fps:30,capY:t=>380,subStroke:C.ink,subSize:64,subWrap:22,audio:{style:'splash',bpm:116,birds:true},shots,draw};
