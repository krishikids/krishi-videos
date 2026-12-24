// KG-008 "Papa Tries..." series, everyday episode (no Christmas). "Papa Tries Rolling a Round Roti"
// Papa rolls so hard the flour puffs up, and his "perfectly round" roti is shaped like a sock. Try 1: rolls faster, it comes out
// long and floppy like a jump rope. Try 2: spins it like a pizza chef and it lands on his head as a hat. Krishi presses a round bowl
// on the dough: a perfect circle. Papa is amazed, then grabs the rolling pin to go again (loop). Dough and rolling only: no stove, flame or knife.
// Bob Krishi, new 'peach' outfit (fits10.js). Cast: Krishi, Papa. Music: original 'polka' style (pizzicato oom-pah, clarinet, glockenspiel).
const G=1720,KS=.5;FIT='peach';HAIR='bob';BPM=126;
const Q='Papa, is that round?';
const shots=[
{d:2.5,title:'Poof',music:'play',vo:[[1.25,'Perfectly round!','p',.95]],sfx:[[.02,'roll'],[.2,'whoosh'],[.25,'pop'],[.45,'roll'],[1.05,'tada']]},
{d:2.8,title:'Question',music:'sneak',vo:[[.3,Q,'k',.95]],sfx:[[.1,'boing'],[2.1,'whoosh']]},
{d:4.4,title:'Long',music:'play',vo:[[.2,'So easy! Watch this!','p',.95]],sfx:[[1.7,'roll'],[2.0,'roll'],[2.3,'roll'],[2.6,'roll'],[3.0,'boing'],[3.6,'clap']]},
{d:4.6,title:'Hat',music:'play',vo:[[2.3,'Oops! A roti hat!','p',.95]],sfx:[[.2,'whirl'],[1.2,'whoosh'],[1.85,'squish'],[1.9,'pop'],[3.9,'clap']]},
{d:4.7,title:'Bowl',music:'full',vo:[[.25,'Like this!','k',.95],[2.0,'Wow! Perfectly round!','p',.95]],sfx:[[1.0,'thud'],[1.55,'pop'],[1.6,'twinkle']]},
{d:3.0,title:'Again',music:'play',vo:[[.35,'One more time!','p',.95]],sfx:[[.1,'tada'],[1.9,'whoosh'],[2.4,'roll']],style:'polka'}];
const C={wall:'#FFE7A8',wall2:'#FFDA85',tile:'#FFFFFF',tile2:'#BDE8E0',ink:'#1d1013',top:'#E9E2D6',cab:'#3FA7A0',cab2:'#2F8C86',wood:'#D9A066',wood2:'#B87D45',dough:'#F6E3B8',dough2:'#E6C98E',flour:'#FFFFFF',steel:'#CBD5DC',steel2:'#8C9AA5'};
const PX=420,PY=1880,PS=.8,KX=840,KY=1600,TOP=1290,BX=560;
// ---------- set: sunny kitchen, tiled splash-back, shelf of jars, plant; the counter is drawn in front of both
function kitchen(t){let s=`<rect x="-600" y="-600" width="2300" height="2200" fill="${C.wall}"/>`;
 for(let k=-6;k<16;k++)s+=`<circle cx="${k*120+60}" cy="${300+(k%2)*60}" r="10" fill="${C.wall2}"/><circle cx="${k*120}" cy="${500+(k%2)*60}" r="10" fill="${C.wall2}"/>`;
 s+=`<rect x="900" y="420" width="300" height="400" rx="20" fill="#BFEAFF" stroke="#fff" stroke-width="22"/><circle cx="1010" cy="540" r="50" fill="#FFE066"/><path d="M1050 420 V820 M900 620 H1200" stroke="#fff" stroke-width="14"/>`;
 s+=`<rect x="-80" y="640" width="560" height="26" rx="8" fill="${C.wood}" stroke="${C.ink}" stroke-width="6"/>`;
 [[40,'#FF8FA8','RICE'],[160,'#7CC8F2','DAL'],[290,'#FFC93C','ATTA'],[400,'#9ADB7C','']].forEach(([x,c,l],j)=>s+=`<rect x="${x-40}" y="${640-110-(j%2)*20}" width="80" height="${110+(j%2)*20}" rx="14" fill="#fff" fill-opacity=".85" stroke="${C.ink}" stroke-width="6"/><rect x="${x-40}" y="${640-60}" width="80" height="60" rx="8" fill="${c}"/><rect x="${x-46}" y="${640-128-(j%2)*20}" width="92" height="24" rx="8" fill="${c}" stroke="${C.ink}" stroke-width="5"/>${l?`<text x="${x}" y="${640-20}" text-anchor="middle" font-family="Poppins, sans-serif" font-weight="800" font-size="20" fill="${C.ink}">${l}</text>`:''}`);
 for(let r=0;r<5;r++)for(let c=-5;c<14;c++)s+=`<rect x="${c*100}" y="${880+r*100}" width="100" height="100" fill="${(r+c)%2?C.tile:C.tile2}" stroke="#E5D9C3" stroke-width="4"/>`;
 s+=`<g transform="translate(1000 ${TOP})"><path d="M-50 0 L-40 -90 H40 L50 0 Z" fill="#E07B4A" stroke="${C.ink}" stroke-width="6"/>${[-40,0,40].map((a,k)=>`<ellipse cx="${a*1.2}" cy="-140" rx="26" ry="60" transform="rotate(${a} 0 -90)" fill="#4CB963" stroke="${C.ink}" stroke-width="6"/>`).join('')}</g>`;
 return s}
function counter(){return `<rect x="-600" y="${TOP}" width="2300" height="1000" fill="${C.cab}"/><path d="M-600 ${TOP+40} H1700" stroke="${C.ink}" stroke-width="8"/>${[-80,290,660,1030].map(x=>`<rect x="${x}" y="${TOP+90}" width="330" height="480" rx="18" fill="${C.cab2}" stroke="${C.ink}" stroke-width="6"/><rect x="${x+140}" y="${TOP+130}" width="50" height="16" rx="8" fill="#FFE066" stroke="${C.ink}" stroke-width="4"/>`).join('')}<rect x="-600" y="${TOP-14}" width="2300" height="56" rx="10" fill="${C.top}" stroke="${C.ink}" stroke-width="8"/>`}
const board=(x,y=TOP-10)=>`<ellipse cx="${x}" cy="${y+12}" rx="190" ry="40" fill="${C.wood2}" stroke="${C.ink}" stroke-width="7"/><ellipse cx="${x}" cy="${y}" rx="190" ry="40" fill="${C.wood}" stroke="${C.ink}" stroke-width="7"/>`;
const doughBall=(x,y,r=46)=>`<ellipse cx="${x}" cy="${y-r*.55}" rx="${r}" ry="${r*.7}" fill="${C.dough}" stroke="${C.ink}" stroke-width="6"/><ellipse cx="${x-r*.3}" cy="${y-r*.8}" rx="${r*.25}" ry="${r*.12}" fill="#fff" opacity=".6"/>`;
const flatR=(x,y,rx,ry)=>`<ellipse cx="${x}" cy="${y}" rx="${rx}" ry="${ry}" fill="${C.dough}" stroke="${C.ink}" stroke-width="6"/>${[[-.4,.1],[.3,-.2],[.1,.3]].map(([a,b])=>`<circle cx="${x+a*rx}" cy="${y+b*ry}" r="${Math.max(3,rx*.04)}" fill="${C.dough2}"/>`).join('')}`;
// the sock-shaped roti (held up, upright), origin at the top centre
const sock=(x,y,r=0,s=1)=>`<g transform="translate(${x} ${y}) rotate(${r}) scale(${s})"><path d="M-70 0 H40 Q50 0 50 14 V120 Q50 150 80 156 L150 168 Q190 178 186 214 Q182 252 140 254 L-30 250 Q-80 248 -80 200 V14 Q-80 0 -70 0 Z" fill="${C.dough}" stroke="${C.ink}" stroke-width="7"/><circle cx="-20" cy="80" r="7" fill="${C.dough2}"/><circle cx="60" cy="210" r="7" fill="${C.dough2}"/><circle cx="-40" cy="190" r="6" fill="${C.dough2}"/></g>`;
// rolling pin between two points
function pin(a,b){const [x1,y1]=a,[x2,y2]=b,ang=Math.atan2(y2-y1,x2-x1)*180/PI,L=Math.hypot(x2-x1,y2-y1),mx=(x1+x2)/2,my=(y1+y2)/2;
 return `<g transform="translate(${mx} ${my}) rotate(${ang})"><rect x="${-L/2-40}" y="-11" width="${L+80}" height="22" rx="11" fill="${C.wood2}" stroke="${C.ink}" stroke-width="6"/><rect x="${-L*.36}" y="-24" width="${L*.72}" height="48" rx="22" fill="${C.wood}" stroke="${C.ink}" stroke-width="7"/><path d="M${-L*.3} -10 H${L*.3}" stroke="#E8B985" stroke-width="7" stroke-linecap="round"/></g>`}
function flourCloud(u,x,y,big=1){if(u<0||u>.8)return'';const q=sm(u/.25),f=1-cl((u-.4)/.4);let o='';for(let k=0;k<11;k++){const a=k*.57+.3,d=(40+rnd(k)*90)*q*big;o+=`<circle cx="${x+Math.cos(a)*d*1.5}" cy="${y-Math.abs(Math.sin(a))*d*.9-u*40}" r="${(30+rnd(k+4)*36)*q*big}" fill="#fff" opacity="${.92*f}"/>`}return o}
const dust=(x,y,n=5)=>[...Array(n)].map((_,k)=>`<circle cx="${x+(rnd(k+20)-.5)*60}" cy="${y+(rnd(k+30)-.5)*30}" r="${5+rnd(k)*5}" fill="#fff" opacity=".9"/>`).join('');
// ---------- cast
const K=(p,t)=>krishi2({X:KX,Y:KY,S:KS,talk:talk('k',t),...p,closed:p.closed||(!p.oh&&!p.happyEyes&&!p.laugh&&!p.sad&&((t*.43)%1)<.05)});
const Pa=(p,t)=>papa({x:PX,y:PY,s:PS,talk:talk('p',t),closed:p.closed||((t*.39+.2)%1)<.05,shadow:false,...p});
// Papa holding the rolling pin on the board, rolling it back and forth (r: -1..1)
function rolling(p,r,len=250){const cx=BX+r*50,cy=TOP-24-Math.abs(r)*4;const a=[cx-len/2,cy],b=[cx+len/2,cy];const q={...p,...PR(p,'L',a[0],a[1]-8,-1),...PR(p,'R',b[0],b[1]-8,-1)};return {q,pin:pin(a,b)}}
const PR=(p,side,x,y,b)=>papaReach({x:PX,y:PY,s:PS,...p},side,x,y,b),PH=(p,side)=>papaHand({x:PX,y:PY,s:PS,...p},side);
const headTop=(p)=>[p.x||PX,(p.y||PY)-(p.jump||0)-1500*PS];
function draw(t,s,u){const i=TL.indexOf(s);let o=kitchen(t),z=1.15,cx=560,cy=1120,fg='';
 if(i===0){// hook: Papa rolls hard, flour puffs up over the counter, then he lifts a sock-shaped "perfectly round" roti
  const lift=u>1.0;const r=Math.sin(u*14)*(lift?0:1);const bp={lean:lift?0:Math.sin(u*14)*4,gx:12,laugh:lift,happyEyes:lift&&u>1.6,mood:lift?'':'cross'};
  const kk={...keys(u,[[0,{aL:20,bL:30,aR:20,bR:30,hL:4,hR:4,gx:-18,oh:true}],[.3,{aL:120,bL:150,aR:120,bR:150,hL:4,hR:4,gx:-18,oh:true,closed:true},.15],[.8,{aL:30,bL:40,aR:30,bR:40,hL:4,hR:4,gx:-20,oh:true},.25],[1.4,{aL:40,bL:60,aR:30,bR:40,hL:4,hR:4,gx:-20,mood:'worry',tilt:-8},.25]]),jump:hops(u,[.3],30,.35)};
  o+=K(kk,t);
  if(!lift){const R=rolling(bp,r);o+=Pa(R.q,t)+counter()+board(BX)+flatR(BX,TOP-14,90+u*30,24+u*6)+R.pin;fg+=flourCloud(u-.22,BX-30,TOP-60,.9)}
  else{const q={...bp,...PR(bp,'R',BX+70,TOP-190+Math.sin(u*8)*6,1),...PR(bp,'L',BX-50,TOP-200,1)};o+=Pa(q,t)+counter()+board(BX)+sock(BX,TOP-250-sm((u-1)/.3)*16,6,.8)+pin([BX-150,TOP-20],[BX+120,TOP-26])}
  z=lerp(1.26,1.3,sm(u/2.5));cx=600;cy=960}
 else if(i===1){// close-up: floury Krishi tilts her head at the sock: Papa, is that round?
  const bp={gx:14,laugh:true};const q={...bp,...PR(bp,'R',BX+70,TOP-190,1),...PR(bp,'L',BX-50,TOP-200,1)};
  const kk={...keys(u,[[0,{aL:40,bL:60,aR:30,bR:40,hL:4,hR:4,gx:-20,mood:'worry',tilt:-8}],[.5,{aL:92,bL:-10,aR:30,bR:40,hL:4,hR:4,gx:-22,tilt:-12,mood:'worry'},.3],[1.6,{aL:100,bL:140,aR:100,bR:140,hL:4,hR:4,gx:-10,tilt:10,oh:true},.3]])};
  o+=Pa(q,t)+K(kk,t)+counter()+board(BX)+sock(BX,TOP-266+Math.sin(u*6)*6,6,.8);z=1.6;cx=720;cy=1060}
 else if(i===2){// try 1: rolls super fast; the roti comes out long and floppy, he holds both ends like a jump rope
  const fast=u>1.5&&u<2.9;const r=fast?Math.sin(u*26):u<1.5?Math.sin(u*4)*.3:0;const bp={gx:10,laugh:u<1.5||u>3.6,mood:fast?'cross':'',oh:u>2.9&&u<3.6,lean:fast?Math.sin(u*26)*4:0};
  const kk={...keys(u,[[0,{aL:20,bL:30,aR:20,bR:30,hL:4,hR:4,gx:-16}],[1.5,{aL:40,bL:60,aR:40,bR:60,hL:4,hR:4,gx:-20,oh:true},.25],[3.2,{aL:150,bL:170,aR:150,bR:170,hL:14,kL:-20,hR:14,kR:-20,laugh:true},.2]]),jump:hops(u,[3.3,3.8],40,.4)};
  o+=K(kk,t);
  if(u<2.9){const g=cl((u-1.5)/1.4);const R=rolling(bp,r,250+g*40);o+=Pa(R.q,t)+counter()+board(BX)+flatR(BX,TOP-14,lerp(110,330,g),lerp(28,18,g))+R.pin;if(fast)fg+=[0,1,2].map(k=>`<path d="M${BX-200} ${TOP-100-k*30} q-30 -10 -60 0 M${BX+200} ${TOP-100-k*30} q30 -10 60 0" stroke="${C.ink}" stroke-width="6" fill="none"/>`).join('')}
  else{const hy=TOP-200,sag=110+Math.sin(u*9)*15;const q={...bp,...PR(bp,'L',BX-320,hy,1),...PR(bp,'R',BX+110,hy,1)};o+=Pa(q,t)+counter()+board(BX)+`<path d="M${BX-320} ${hy} Q${BX-105} ${hy+sag*2} ${BX+110} ${hy}" fill="none" stroke="${C.ink}" stroke-width="44" stroke-linecap="round"/><path d="M${BX-320} ${hy} Q${BX-105} ${hy+sag*2} ${BX+110} ${hy}" fill="none" stroke="${C.dough}" stroke-width="32" stroke-linecap="round"/>`+pin([BX-150,TOP-20],[BX+120,TOP-26])}
  z=1.28;cx=600;cy=950}
 else if(i===3){// try 2: spins it on one finger like a pizza chef, it flies up and lands on his head as a hat
  const fly=u>1.1&&u<1.85,on=u>=1.85;const bp={gx:6,laugh:u<1.1||u>2.2,oh:fly,happyEyes:u<1.1,lean:u<1.1?Math.sin(u*5)*3:0,jump:on?hops(u,[1.85],20,.3):0};
  let q={...bp,...PR(bp,'R',PX+120,TOP-470+(u<1.1?Math.sin(u*10)*8:-60),-1),aL:30,bL:-30};
  if(on)q={...bp,...PR(bp,'R',PX+170,PY-1380*PS,-1),...PR(bp,'L',PX-170,PY-1380*PS,-1)};
  const kk={...keys(u,[[0,{aL:30,bL:40,aR:30,bR:40,hL:4,hR:4,gx:-20}],[1.1,{aL:120,bL:150,aR:120,bR:150,hL:4,hR:4,gx:-20,oh:true},.2],[2.3,{...dance(u,1,.5),gx:-10}]]),jump:u>2.3?dance(u,1,.5).jump*.6:0};
  o+=K(kk,t)+Pa(q,t)+counter()+board(BX)+pin([BX-150,TOP-20],[BX+120,TOP-26]);
  const [hx,hy]=PH(q,'R'),[tx,ty]=headTop(q);
  if(u<=1.1)fg+=`<g transform="translate(${hx} ${hy-20})"><ellipse rx="130" ry="30" fill="${C.dough}" stroke="${C.ink}" stroke-width="6" transform="rotate(${Math.sin(u*20)*4})"/><path d="M${-60*Math.cos(u*18)} -6 l${20*Math.cos(u*18)} 0" stroke="${C.dough2}" stroke-width="8" stroke-linecap="round"/></g>`;
  else if(fly){const k=(u-1.1)/.75,[ax,ay]=arc(k,hx,hy-20,tx,ty+10,320);fg+=`<g transform="translate(${ax} ${ay}) rotate(${k*540})"><ellipse rx="130" ry="${30+Math.abs(Math.sin(k*9))*40}" fill="${C.dough}" stroke="${C.ink}" stroke-width="6"/></g>`}
  else{o=o;fg+=`<path d="M${tx-175} ${ty+150} Q${tx-190} ${ty-40} ${tx} ${ty-30} Q${tx+190} ${ty-40} ${tx+175} ${ty+150} Q${tx+150} ${ty+70} ${tx+110} ${ty+40} Q${tx} ${ty+20} ${tx-110} ${ty+40} Q${tx-150} ${ty+70} ${tx-175} ${ty+150} Z" fill="${C.dough}" stroke="${C.ink}" stroke-width="7"/><circle cx="${tx-40}" cy="${ty}" r="8" fill="${C.dough2}"/><circle cx="${tx+60}" cy="${ty+10}" r="8" fill="${C.dough2}"/>`+flourCloud(u-1.85,tx,ty-20,.8)}
  z=1.22;cx=600;cy=920}
 else if(i===4){// Krishi's fix: she presses an upside-down round bowl on the dough and lifts it: a perfect circle. Papa: Wow!
  const press=u>.7&&u<1.55,lifted=u>=1.55;const dx=650,dy=TOP-16;
  const kk={...keys(u,[[0,{aL:60,bL:70,aR:30,bR:40,hL:4,hR:4,gx:-16,happyEyes:true}],[.7,{aL:40,bL:20,aR:30,bR:40,hL:4,hR:4,gx:-20,lean:-6},.2],[1.55,{aL:110,bL:150,aR:150,bR:170,hL:6,hR:12,kR:-16,laugh:true},.2]]),jump:hops(u,[1.6],50,.45)};
  const bp={gx:16,oh:u>1.55&&u<2.0,laugh:u>3.3,mood:u<1.5?'worry':'',jump:hops(u,[3.3],30,.4)};const q={...bp,aL:40,bL:30,...(u>2.0?PR(bp,'R',PX+260,TOP-420,1):{aR:40,bR:30})};
  o+=K(kk,t)+Pa(q,t)+counter()+board(BX+40)+flatR(BX+40,TOP-14,170,32);
  if(lifted)o+=`<path d="M${BX+40-170} ${TOP-14} m0 0" />`+`<ellipse cx="${dx}" cy="${dy}" rx="96" ry="30" fill="${C.dough}" stroke="${C.ink}" stroke-width="8"/>`+star(dx-60,dy-10,10,0,'#fff');
  else if(press)o+=`<ellipse cx="${dx}" cy="${dy}" rx="96" ry="30" fill="none" stroke="${C.dough2}" stroke-width="6"/>`;
  const [hx,hy]=palm({X:KX,Y:KY,S:KS,...kk},'L'),by=press?dy-6:lifted?hy+10:hy+20,bx=press?dx:hx;
  fg+=`<g transform="translate(${bx} ${by})"><path d="M-100 0 Q-100 -110 0 -110 Q100 -110 100 0 Z" fill="${C.steel}" stroke="${C.ink}" stroke-width="7"/><path d="M-60 -70 Q-30 -96 10 -98" stroke="#fff" stroke-width="12" fill="none" stroke-linecap="round"/><rect x="-108" y="-6" width="216" height="16" rx="8" fill="${C.steel2}" stroke="${C.ink}" stroke-width="5"/></g>`;
  if(lifted)fg+=burst(u-1.55,dx,dy-40,9,220,['#FFD23F','#fff','#FF8FA8']);
  z=lerp(1.4,1.3,sm((u-1.5)/1));cx=640;cy=1030}
 else{// One more time! Papa holds the round roti up like a full moon, then grabs the pin and rolls hard again (loops to the start)
  const go=u>1.8;const bp={gx:12,happyEyes:!go,laugh:!go,mood:go?'cross':'',lean:go?Math.sin(u*14)*4:0};
  const kk={...keys(u,[[0,{aL:150,bL:170,aR:150,bR:170,hL:14,kL:-20,hR:14,kR:-20,laugh:true}],[1.8,{aL:20,bL:30,aR:20,bR:30,hL:4,hR:4,gx:-18,oh:true},.3]]),jump:hops(u,[.2,.8],40,.4)};
  o+=K(kk,t);
  if(!go){const q={...bp,...PR(bp,'R',PX+260,TOP-480,1),aL:150,bL:170};o+=Pa(q,t)+counter()+board(BX)+doughBall(BX,TOP-14)+pin([BX-150,TOP-20],[BX+120,TOP-26]);fg+=flatR(PX+250,TOP-560,90,90)+burst(u,PX+250,TOP-560,8,170,['#FFD23F','#fff'])}
  else{const r=Math.sin((u-1.8)*14);const R=rolling(bp,r);o+=Pa(R.q,t)+counter()+board(BX)+flatR(BX,TOP-14,90,24)+R.pin}
  z=lerp(1.26,1.3,sm((u-1.8)/1.2));cx=600;cy=960}
 return cam(cx,cy,z,0,o+fg)+wipe(s,u,i)}
// transition: a quick puff of flour (under half a second)
function wipe(s,u,i){const e=s.d-u,q=e<.15?1-e/.15:u<.15&&i?1-u/.15:0;if(q<=0)return'';let w=`<rect width="1080" height="1920" fill="#FFF8EC" opacity="${q*q*.9}"/>`;for(let k=0;k<20;k++)w+=`<circle cx="${rnd(k)*1080}" cy="${rnd(k+5)*1920}" r="${q*(90+rnd(k+9)*120)}" fill="#fff" stroke="#F0DDBB" stroke-width="8"/>`;return w}
const FILM={w:1080,h:1920,fps:30,capY:t=>380,subtitle:(c,t)=>seriesSub(c,t,380,Q),audio:{style:'polka',bpm:126,birds:false},shots,draw};
