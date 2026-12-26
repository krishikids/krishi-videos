// KG-011 FRIENDS IN A MUDDLE: "Something Is Pulling Back!"
// One rope, one tall hedge, two teams. Krishi and Gullu pull one end and are sure a dinosaur has the other. On the far side Chiku and Bip
// are pulling too and are sure it is a monster. Papa joins in, everybody flies through the hedge, and Krishi lands nose to nose with her "dinosaur".
// Structure: mix-up between two sides. Ending: Krishi is wrong and laughs. Never reuse the story.
const G=1690,KS=.5;FIT='poppy';HAIR='bob';BPM=138;
const shots=[
{d:2.3,title:'Pull',music:'play',vo:[[.08,'*Pull* hard, Gullu!','k',1.0]],sfx:[[.02,'strain'],[.12,'rustle'],[.7,'strain'],[1.35,'boing'],[1.4,'swish'],[1.5,'patpat'],[1.9,'patpat']]},
{d:3.25,title:'Dinosaur',music:'sneak',vo:[[.12,'Something is pulling back!','k',1.0],[1.9,'Is it a *dinosaur?*','k',1.0]],sfx:[[.05,'strain'],[1.7,'pop'],[2.8,'strain'],[3.1,'low']]},
{d:4.35,title:'Other side',music:'sneak',vo:[[.6,'Oh no! It is so strong!','c',1.0],[3.05,'It is a monster!','r',.95]],sfx:[[0,'whoosh'],[.1,'rustle'],[.7,'strain'],[2.1,'strain'],[2.95,'pop']]},
{d:3.4,title:'Both',music:'full',vo:[[.08,'We can do it!','k',1.0],[1.12,'We can do it!','c',1.0]],sfx:[[.1,'strain'],[.2,'patpat'],[1.1,'strain'],[1.2,'patpat'],[2.15,'strain'],[2.2,'rustle'],[2.6,'strain'],[2.7,'rustle'],[3.0,'strain']]},
{d:3.5,title:'Papa helps',music:'play',vo:[[.1,'Papa, help us!','k',1.0],[1.45,'Papa is very strong!','p',1.05]],sfx:[[.5,'step'],[.65,'step'],[.8,'step'],[.95,'step'],[2.7,'strain'],[3.1,'strain'],[3.0,'rustle'],[3.3,'rustle'],[3.5,'rustle']]},
{d:1.5,title:'Pop',music:'stop',vo:[],sfx:[[.02,'pop'],[.04,'whoosh'],[.1,'rustle'],[.3,'whoosh'],[.95,'flump'],[1.15,'flump'],[1.3,'boing']]},
{d:4.1,title:'Nose to nose',music:'soft',vo:[[.35,'You are the dinosaur?','k',1.0],[1.85,'You are the monster?','c',1.0]],sfx:[[.02,'squeak'],[3.1,'boing']]},
{d:2.6,title:'Papa pops up',music:'full',vo:[[.6,'I am okay!','p',1.0]],sfx:[[.1,'rustle'],[.3,'pop'],[1.05,'bark'],[1.4,'step'],[1.6,'step'],[1.8,'step'],[2.0,'step'],[2.2,'step']]}];
const C={ink:'#1d1013',h1:'#2C8C4C',h2:'#3BA85C',h3:'#1F6E3B',rope:'#E9B65C',rope2:'#B87F2C'};
const HX0=885,HX1=1215,HC=1050,RY=1262;
function yard(t){let s=`<defs><linearGradient id="sk" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#5CC9EE"/><stop offset=".75" stop-color="#C9F3EA"/><stop offset="1" stop-color="#FFF3C4"/></linearGradient></defs><rect x="-1500" y="-900" width="5200" height="2400" fill="url(#sk)"/>`;
 s+=`<circle cx="180" cy="330" r="95" fill="#FFE36B"/><circle cx="180" cy="330" r="135" fill="#FFE36B" opacity=".3"/>`;
 for(const [x,y,z] of [[-420,480,.9],[620,330,.95],[1420,420,1.1],[2150,300,.9]])s+=cloud(x+Math.sin(t*.25+x)*25,y,z);
 s+=`<path d="M-1500 1330 Q-900 1080 -300 1260 T900 1230 T2100 1250 T3700 1230 V1600 H-1500 Z" fill="#8FD9A6"/>`;
 // round pink blossom trees far away
 for(const [x,y,r,c] of [[-560,1240,120,'#FF9CC2'],[60,1215,110,'#FFB3D1'],[1560,1210,125,'#FF9CC2'],[2050,1235,115,'#FFB3D1'],[1840,1260,90,'#FFC9DE']])s+=`<path d="M${x} ${y+170} V${y}" stroke="${C.ink}" stroke-width="30"/><path d="M${x} ${y+170} V${y}" stroke="#A9714B" stroke-width="19"/><g stroke="${C.ink}" stroke-width="12" fill="${c}"><circle cx="${x-r*.55}" cy="${y-10}" r="${r*.62}"/><circle cx="${x+r*.55}" cy="${y-10}" r="${r*.62}"/><circle cx="${x}" cy="${y-r*.6}" r="${r*.75}"/></g><g fill="${c}"><circle cx="${x-r*.55}" cy="${y-10}" r="${r*.62-4}"/><circle cx="${x+r*.55}" cy="${y-10}" r="${r*.62-4}"/><circle cx="${x}" cy="${y-r*.6}" r="${r*.75-4}"/></g>`;
 s+=`<rect x="-1500" y="1385" width="5200" height="1500" fill="#A5DE5C"/><path d="M-1500 1385 H3700" stroke="#6FB23C" stroke-width="9"/>`;
 s+=`<path d="M-1500 1620 H3700 V1790 H-1500 Z" fill="#F3D79B"/><path d="M-1500 1620 H3700 M-1500 1790 H3700" stroke="#D8AE66" stroke-width="9"/>`;
 for(let k=0;k<44;k++){const x=-1450+k*118+rnd(k)*50,y=k%2?1470+rnd(k+4)*90:1850+rnd(k+4)*240;s+=k%3?`<path d="M${x} ${y} l-12 -32 M${x} ${y} l0 -40 M${x} ${y} l12 -32" stroke="#5FA431" stroke-width="8" stroke-linecap="round"/>`:`<g><path d="M${x} ${y} v-38" stroke="#4E9A2D" stroke-width="7"/>${[0,72,144,216,288].map(a=>`<circle cx="${x+Math.cos(rad(a))*13}" cy="${y-44+Math.sin(rad(a))*13}" r="10" fill="${['#FF6FA3','#fff','#B98CFF'][k%9/3|0]}"/>`).join('')}<circle cx="${x}" cy="${y-44}" r="8" fill="#FFC23D"/></g>`}
 for(let k=0;k<26;k++){const x=-1450+k*200+rnd(k+9)*90;s+=`<ellipse cx="${x}" cy="${1660+rnd(k+3)*100}" rx="${12+rnd(k)*12}" ry="7" fill="#DDB670"/>`}return s}
// the tall hedge in cross-section. bulge -1..1 leans it, sh shakes, hole 0..1 opens a ragged hole
function hedge(t,bulge=0,sh=0,hole=0){const N=9,H0=760,H1=1720;let pts=[];const jig=k=>Math.sin(t*46+k*2.1)*sh*9;
 const side=(d)=>{let o='';for(let k=0;k<N;k++){const y=H0+60+(H1-H0-60)*k/(N-1),b=Math.exp(-Math.pow((y-RY)/210,2))*bulge*78;o+=`<circle cx="${(d<0?HX0+42:HX1-42)+b+jig(k)}" cy="${y}" r="74"/>`}return o};
 let body='';for(let k=0;k<4;k++)body+=`<circle cx="${HX0+60+k*70+jig(k)}" cy="${H0+30+(k%2)*-18}" r="82"/>`;body+=side(-1)+side(1)+`<rect x="${HX0+40}" y="${H0+20}" width="${HX1-HX0-80}" height="${H1-H0-10}"/>`;
 let lf='';for(let k=0;k<95;k++){const x=HX0+10+rnd(k)*(HX1-HX0-20),y=H0-20+rnd(k+40)*(H1-H0+30),b=Math.exp(-Math.pow((y-RY)/210,2))*bulge*60;lf+=`<path transform="translate(${x+b+jig(k)*.7} ${y}) rotate(${rnd(k+7)*360})" d="M0 -22 Q17 0 0 22 Q-17 0 0 -22 Z" fill="${k%3?C.h2:C.h3}"/>`}
 for(let k=0;k<11;k++){const x=HX0+30+rnd(k+61)*(HX1-HX0-60),y=H0+40+rnd(k+80)*(H1-H0-100);lf+=[0,72,144,216,288].map(a=>`<circle cx="${x+Math.cos(rad(a))*12}" cy="${y+Math.sin(rad(a))*12}" r="9" fill="#fff"/>`).join('')+`<circle cx="${x}" cy="${y}" r="8" fill="#FFC23D"/>`}
 let o=`<ellipse cx="${HC}" cy="1728" rx="240" ry="26" fill="#1f3a36" opacity=".28"/><g fill="${C.h1}" stroke="${C.ink}" stroke-width="16" stroke-linejoin="round">${body}</g><g fill="${C.h1}">${body}</g>${lf}`;
 if(hole>0){const r=q=>q*hole;let d='';const M=22;for(let k=0;k<M;k++){const a=k/M*2*PI,R=(k%2?1:.84);d+=(k?'L':'M')+(HC+Math.cos(a)*r(190)*R)+' '+(1290+Math.sin(a)*r(300)*R)}o+=`<path d="${d} Z" fill="#C9F3EA" stroke="${C.ink}" stroke-width="10" stroke-linejoin="round"/><clipPath id="hh"><path d="${d} Z"/></clipPath><g clip-path="url(#hh)"><rect x="800" y="1385" width="500" height="400" fill="#A5DE5C"/><rect x="800" y="1370" width="500" height="18" fill="#6FB23C"/></g>`}
 else o+=`<ellipse cx="${HX0-18+bulge*66}" cy="${RY}" rx="17" ry="42" fill="#123D22" stroke="${C.ink}" stroke-width="6"/><ellipse cx="${HX1+18+bulge*66}" cy="${RY+14}" rx="17" ry="42" fill="#123D22" stroke="${C.ink}" stroke-width="6"/>`;return o}
const ropeP=(pts,sag=0)=>{let d=`M${pts[0][0]} ${pts[0][1]}`;for(let i=1;i<pts.length;i++){const a=pts[i-1],b=pts[i];d+=` Q${(a[0]+b[0])/2} ${(a[1]+b[1])/2+sag} ${b[0]} ${b[1]}`}return `<path d="${d}" fill="none" stroke="${C.ink}" stroke-width="31" stroke-linecap="round" stroke-linejoin="round"/><path d="${d}" fill="none" stroke="${C.rope}" stroke-width="20" stroke-linecap="round" stroke-linejoin="round"/><path d="${d}" fill="none" stroke="${C.rope2}" stroke-width="20" stroke-dasharray="5 15"/>`};
const leavesFly=(u,x,y,n,v,ph=0,g0=900)=>{if(u<0||u>2.2)return'';let o='';for(let k=0;k<n;k++){const a=-PI*(.02+.96*rnd(k+ph)),q=v*(.3+rnd(k+11+ph)),X=x+Math.cos(a)*q*u,Y=y+Math.sin(a)*q*u+g0*u*u*.55;if(Y>1880)continue;o+=`<path transform="translate(${X} ${Y}) rotate(${u*400*(k%2?1:-1)+k*50}) scale(${1+rnd(k+2)*.7})" d="M0 -24 Q18 0 0 24 Q-18 0 0 -24 Z" fill="${[C.h2,C.h1,'#7CCB5A'][k%3]}" stroke="${C.ink}" stroke-width="4"/>`}return o};
const dust=(u,x,y,d=1)=>{let o='';for(let k=0;k<5;k++){const q=((u*2.2+k*.2)%1);o+=`<circle cx="${x-d*q*110-k*6}" cy="${y-q*46-(k%2)*12}" r="${(24-k*2)*(1-q)+3}" fill="#FFF3D6" stroke="#C99B55" stroke-width="4" opacity="${1-q}"/>`}return o};
const bk=(t,o=.4)=>((t*.43+o)%1)<.05;
// ---------- the teams. e = effort (lean back), off = shift along the path, dr = being dragged 0..1
function left(t,off,e,dr,o={}){const kp={X:560+off,Y:G,S:KS,talk:talk('k',t),ta:lerp(-15-9*e,13,dr),ha:lerp(4,-6,dr),aN:lerp(80,92,dr)+Math.sin(t*22)*2*e,bN:lerp(100,92,dr),aF:lerp(86,98,dr),bF:lerp(104,96,dr),hN:lerp(46,40,dr),kN:lerp(12,4,dr),hF:lerp(2,24,dr),kF:lerp(34,2,dr),fN:lerp(8,18,dr),fF:lerp(-20,18,dr),hands:'fist',oh:dr>.4,closed:(e>.75&&dr<.3)||bk(t),...o.k};
 const [ax,ay]=palmS(kp,'N'),[bx,by]=palmS(kp,'F');
 const gp={x:205+off*.92+(o.gx||0),y:1706,s:.7,rot:lerp(-7-6*e,8,dr),ear:Math.sin(t*9)*8+dr*22,tx:205,ty:-440,cx:70,cy:-250,squint:e>.75&&dr<.3,blink:bk(t,.1),legs:dr>.3?-14:8+Math.sin(t*14)*4*e,tilt:lerp(-4,5,dr),tail:Math.sin(t*7)*16,gx:6,mouth:o.gm||0};
 const [tx,ty]=trunkTip(gp);const end=o.papa?[o.papa.hx,o.papa.hy]:[tx-150,ty+150];
 const hx=HX0-10;return {svg:(o.papaSvg||'')+ropeP([[hx,RY],[ax,ay],[bx-10,by+2],[tx,ty],[(tx+end[0])/2,(ty+end[1])/2+(o.papa?18:70)],end],0)+gullu(gp)+krishiS(kp)+(dr>.3?dust(t,480+off,G+8,1)+dust(t+.3,250+off,G+18,1):''),tip:[tx,ty]}}
function right(t,off,e,dr,o={}){const cp={x:1500+off,y:G+6,s:1.12,rot:lerp(13+8*e,-9,dr),hL:[-172,-262],hR:[-86,-240],fL:[lerp(-96,-60,dr),0],fR:[lerp(66,40,dr),0],tail:Math.sin(t*8)*14,tilt:lerp(-6,4,dr),gx:-9,gy:0,oh:dr>.4,talk:talk('c',t),blink:bk(t,.2),...o.c};
 const loc=(p,[a,b])=>{const r=rad(p.rot);return [p.x+(a*Math.cos(r)-b*Math.sin(r))*p.s,p.y-(p.jump||0)+(a*Math.sin(r)+b*Math.cos(r))*p.s]};const [ax,ay]=loc(cp,cp.hL),[bx,by]=loc(cp,cp.hR);
 const bp={x:1845+off*.95,y:G+14,rot:lerp(8+5*e,-7,dr),aL:84,aR:lerp(60,118,dr)+Math.sin(t*15)*12*e,hL:-10,hR:14,hat:dr*16+Math.abs(Math.sin(t*9))*5*e,head:lerp(3,-5,dr),face:{on:1,gx:-7,oh:dr>.5,shut:bk(t,.6),mouth:Math.max(talk('r',t),0)},t};
 const r=rad(bp.rot),bxL=-(125+Math.sin(rad(84))*125),byL=-330+Math.cos(rad(84))*125,px=bp.x+bxL*Math.cos(r)-byL*Math.sin(r),py=bp.y+bxL*Math.sin(r)+byL*Math.cos(r);
 return ropeP([[HX1+10,RY+14],[ax,ay],[bx,by],[px,py],[px+90,py+170]],0)+bip(bp)+chiku(cp)+(dr>.3?dust(t,1570+off,G+12,-1)+dust(t+.3,1930+off,G+22,-1):'')}
// thought bubbles
const bubbleS=(x,y,k,flip,inn)=>k<=0?'':`<circle cx="${x-flip*118}" cy="${y+104}" r="${10*k}" fill="#fff" stroke="${C.ink}" stroke-width="5"/><circle cx="${x-flip*94}" cy="${y+80}" r="${17*k}" fill="#fff" stroke="${C.ink}" stroke-width="5"/><g transform="translate(${x} ${y}) scale(${k})"><path d="M-112 34 C-146 -10 -112 -66 -66 -60 C-46 -100 26 -100 46 -66 C100 -80 138 -26 106 14 C126 60 60 86 26 66 C-6 94 -66 86 -72 60 C-98 66 -118 54 -112 34 Z" fill="#fff" stroke="${C.ink}" stroke-width="7"/>${inn}</g>`;
const dino=(w)=>`<g transform="translate(-6 4) rotate(${w}) scale(.8)"><path d="M-92 40 C-60 40 -50 10 -40 -6 C-30 -26 -4 -34 14 -28 C10 -64 34 -80 62 -78 C92 -76 104 -56 98 -40 C94 -28 70 -26 58 -26 C60 0 56 26 40 44 L42 62 H20 L16 48 H-14 L-16 62 H-38 L-38 46 C-60 54 -84 52 -92 40 Z" fill="#7CCB5A" stroke="${C.ink}" stroke-width="7" stroke-linejoin="round"/><path d="M-52 0 L-56 -24 L-34 -16 L-28 -40 L-8 -26 L4 -50 L16 -32" fill="#FF8A3C" stroke="${C.ink}" stroke-width="6" stroke-linejoin="round"/><circle cx="66" cy="-56" r="7" fill="${C.ink}"/><path d="M66 -36 H94" stroke="${C.ink}" stroke-width="5"/><path d="M42 -2 L62 6" stroke="${C.ink}" stroke-width="9" stroke-linecap="round"/></g>`;
const monst=(w)=>`<g transform="translate(0 2) rotate(${w})"><path d="M-54 52 C-66 0 -58 -52 0 -54 C58 -52 66 0 54 52 L36 40 L20 54 L0 40 L-20 54 L-36 40 Z" fill="#B06BF0" stroke="${C.ink}" stroke-width="7" stroke-linejoin="round"/><path d="M-34 -46 L-46 -72 L-18 -54 M34 -46 L46 -72 L18 -54" fill="#FFD23F" stroke="${C.ink}" stroke-width="6" stroke-linejoin="round"/><circle cy="-14" r="19" fill="#fff" stroke="${C.ink}" stroke-width="5"/><circle cx="-4" cy="-12" r="8" fill="${C.ink}"/><path d="M-24 14 Q0 32 24 14" fill="none" stroke="${C.ink}" stroke-width="6" stroke-linecap="round"/><path d="M-10 21 l5 11 l6 -10" fill="#fff" stroke="${C.ink}" stroke-width="3"/></g>`;
const heap=(x,y,w,h,ph=0)=>{let o='';for(let k=0;k<64;k++){const a=rnd(k+ph)*2-1,top=h*(1-a*a),yy=rnd(k+30+ph)*top;o+=`<path transform="translate(${x+a*w/2} ${y-yy}) rotate(${rnd(k+5+ph)*360}) scale(1.45)" d="M0 -24 Q18 0 0 24 Q-18 0 0 -24 Z" fill="${[C.h2,C.h1,'#7CCB5A','#58B94F'][k%4]}" stroke="${C.ink}" stroke-width="3.5"/>`}return `<path d="M${x-w/2-20} ${y+14} Q${x-w*.36} ${y-h*.9} ${x} ${y-h} Q${x+w*.36} ${y-h*.9} ${x+w/2+20} ${y+14} Z" fill="${C.h1}" stroke="${C.ink}" stroke-width="9"/>`+o};
const leafOn=(x,y,r,s=1.3)=>`<path transform="translate(${x} ${y}) rotate(${r}) scale(${s})" d="M0 -24 Q18 0 0 24 Q-18 0 0 -24 Z" fill="#58B94F" stroke="${C.ink}" stroke-width="4"/>`;
// step(u,list): rope offset that snaps to a value at each time
const step=(u,l)=>{let v=l[0][1];for(let i=1;i<l.length;i++){const [t0,x,d=.18]=l[i];if(u>=t0)v=lerp(v,x,backE(cl((u-t0)/d)))}return v};
function draw(t,s,u){const i=TL.indexOf(s);let o='',z=1,cx=540,cy=1180;
 if(i===0){const tug=step(u,[[0,20],[.02,-34,.3],[.72,-86,.32],[1.36,95,.22],[1.9,60,.25]]);const dr=sm((u-1.34)/.1)*(1-sm((u-1.95)/.25));const e=u<1.35?.7+.3*Math.sin(u*9):u>1.98?.6:.2;
  o=yard(t)+leavesFly(u-1.36,870,1150,16,720)+leavesFly(u-.05,870,1150,8,480,20)+left(t,tug,e,dr).svg+hedge(t,tug/95*.8,u<1.4?.5:.9);z=lerp(1.06,1.0,sm(u/2.4));cx=520;cy=1230}
 else if(i===1){// close-up: she looks at us, rope in one fist, then at the hedge; the dinosaur appears in her thoughts
  const jr=step(u,[[0,0],[1.05,16,.12],[1.3,0,.3],[2.95,34,.14],[3.2,18,.3]]);
  const k={X:540+jr,Y:G,...keys(u,[[0,{aL:26,bL:20,aR:84,bR:96,handR:'fist',hL:10,hR:10,gx:20,gy:3,oh:true,lean:-6,tilt:4}],[.55,{aL:52,bL:140,aR:84,bR:96,handR:'fist',hL:10,hR:10,gx:0,mood:'worry',lean:-6,tilt:-5},.2],[1.62,{aL:60,bL:158,aR:84,bR:96,handR:'fist',hL:10,hR:10,gx:12,gy:-10,mood:'worry',lean:-7,tilt:7},.22],[2.95,{aL:112,bL:158,aR:88,bR:92,handR:'fist',hL:14,hR:4,gx:18,oh:true,lean:4,tilt:-4},.15]]),jump:hops(u,[2.95],40,.35)};
  const [px,py]=palm(k,'R',30);o=yard(t)+hedge(t,jr/60,.7)+gullu({x:215+jr,y:1712,s:.7,tx:150,ty:-300,cx:60,cy:-210,ear:Math.sin(t*8)*10,gx:7,gy:-2,blink:bk(t,.1),tilt:3+Math.sin(u*3)*3,mouth:0})+ropeP([[HX0-8,RY],[px,py],[px-250,py+80],[px-330,py+230]],10)+krishi2({S:KS,talk:talk('k',t),...k,closed:!k.oh&&bk(t)});
  const b=u>1.7?backE(cl((u-1.7)/.25)):0;o+=bubbleS(805,880,b,1,dino(Math.sin(u*8)*6));z=lerp(1.46,1.54,sm(u/3.7));cx=590;cy=1120}
 else if(i===2){// whip through the hedge: Chiku and Bip have the other end
  const pan=sm(u/.55);const tug=step(u,[[0,0],[.7,60,.3],[1.5,-70,.16],[1.9,-20,.3],[2.5,46,.3]]);const dr=sm((u-1.48)/.1)*(1-sm((u-1.9)/.25));
  o=yard(t)+leavesFly(u-1.5,1230,1150,12,600,9)+(pan<.95?left(t,-30,.7,0).svg:'')+right(t,tug,.6+.4*Math.sin(u*8),dr,{c:u>3.0?{gx:9,gy:-6}:{}})+hedge(t,tug/95*.8,.6)+leavesFly(u-.12,1100,1150,14,700,3); o=o.replace(/^/,'');
  const b=u>2.95?backE(cl((u-2.95)/.25)):0;o+=bubbleS(1590,905,b,-1,monst(Math.sin(u*8)*6));z=lerp(1.0,1.05,sm((u-.6)/3));cx=lerp(540,1640,pan);cy=1215}
 else if(i===3){// split screen: both ends of one rope
  const tug=step(u,[[0,20],[.12,-85,.24],[1.12,85,.24],[2.15,-85,.2],[2.6,85,.2],[3.0,-85,.2]]);const L=(u<1.1||(u>2.13&&u<2.58)||u>2.98),q=.12;const drL=L?0:1,drR=L?1:0;
  const FL=()=>[.12,1.12,2.15,2.6,3.0].map((k,n)=>leavesFly(u-k,n%2?1230:870,1240,9,560,n*7)).join('');
  const wL=u<.12?.3:sm((L?1:0));const A=yard(t)+FL()+left(t,tug,L?1:.2,drL*.9).svg+hedge(t,tug/95,1);const B=yard(t)+FL()+right(t,tug,L?.2:1,drR*.9)+hedge(t,tug/95,1);
  return `<svg x="0" y="0" width="1080" height="1080" viewBox="-130 430 1290 1290" preserveAspectRatio="xMidYMid slice">${A}</svg><svg x="0" y="1080" width="1080" height="840" viewBox="1010 790 1240 964" preserveAspectRatio="xMidYMid slice">${B}</svg><rect x="0" y="1068" width="1080" height="24" fill="#FFF9EA" stroke="${C.ink}" stroke-width="7"/>`}
 else if(i===4){// Papa runs in, flexes, grabs the rope. The hedge starts to bulge
  const run=u<1.0,px=lerp(-620,-150,sm(u/1.0)),grab=sm((u-2.45)/.25);const pull=u>2.7;const tug=step(u,[[0,10],[1.2,-20,.4],[2.7,-70,.3],[3.1,-120,.3],[3.5,-165,.3]]);
  let p={x:px+(pull?tug*.7:0),y:1722,s:.68,shadow:true,talk:talk('p',t),closed:bk(t,.7)};
  if(run)p={...p,hL:Math.sin(u*17)*24,kL:Math.max(0,Math.sin(u*17+1))*-30,hR:-Math.sin(u*17)*24,kR:Math.max(0,-Math.sin(u*17+1))*-30,aL:50+Math.sin(u*17)*30,bL:110,aR:50-Math.sin(u*17)*30,bR:110,jump:Math.abs(Math.cos(u*17))*22,lean:6,gx:10};
  else if(!pull)p={...p,...(grab<.3?{aL:98,bL:lerp(120,176,sm((u-1.3)/.2)),aR:98,bR:lerp(120,176,sm((u-1.3)/.2)),happyEyes:u>1.5&&u<2.3,lean:Math.sin(u*9)*2.5,jump:hops(u,[1.35],30,.3)}:{gx:10}),hL:6,hR:6};
  else p={...p,lean:-13-3*Math.sin(t*20),hL:14,hR:20,kR:-14,gx:10,oh:false,closed:u>3.0,mood:'worry'};
  const tipx=300+tug,tipy=1420;if(grab>=.3){Object.assign(p,papaReach({...p},'R',p.x+205,1330,-1));p.aL=-8;p.bL=62}
  let hx=0,hy=0;if(grab>=.3){[hx,hy]=papaHand(p,'R');const r=rad(p.lean||0),dx=hx-p.x,dy=hy-p.y;hx=p.x+dx*Math.cos(r)-dy*Math.sin(r);hy=p.y+dx*Math.sin(r)+dy*Math.cos(r)}
  const L=left(t,tug,pull?1:.45,0,{papa:grab>=.3?{hx,hy}:null,k:u<1.2?{ha:-8}:{}});
  o=yard(t)+L.svg+papa(p)+hedge(t,-.2+(pull?-1.3*cl((u-2.7)/1.1):0),pull?1.4+(u-2.7)*1.4:.4)+(pull?leavesFly((u-2.7)%.6,870,1220,12,640,(u-2.7)/.6|0):'')+(run?dust(u,px-60,1730,1):'');z=lerp(.76,.79,sm((u-2.5)/1.2));cx=lerp(185,205,sm((u-2.5)/1.2))+shake(u,2.7,1.2,5);cy=1160}
 else if(i===5){// POP! the hedge bursts and everyone flies
  const a=cl((u-.06)/.95),b=cl((u-.2)/1.0);const [x1,y1]=arc(a,1180,1420,700,1698,190),[x2,y2]=arc(b,1380,1500,965,948,150);const fk=cl(u/.75);const [kx,ky]=arc(fk,440,1690,290,1690,110);const fg=cl(u/.8);const [gx,gy]=arc(fg,60,1706,60,1706,60);
  o=yard(t)+hedge(t,0,1-cl(u/.7),backE(cl(u/.16)))+leavesFly(u,1050,1250,60,1050,30,760)+leavesFly(u-.05,1000,1350,30,700,60,700);
  o+=gullu({x:gx,y:gy,s:.7,rot:-14*Math.sin(PI*fg),ear:34*Math.sin(PI*fg)+Math.sin(t*9)*8,tx:60,ty:-560,cx:210,cy:-420,squint:fg<1,mouth:.7,legs:20*Math.sin(PI*fg)});
  // wiggly rope in the air
  if(u<1.2){const h=[];for(let k=0;k<7;k++)h.push([560+k*90,1150-Math.sin(PI*cl(u/1.1))*160+Math.sin(k*1.7+u*16)*50+u*u*330]);o+=ropeP(h)}
  o+=krishi2({X:kx,Y:ky,S:KS,...(fk<1?{aL:138,bL:164,aR:138,bR:164,hL:26,kL:-20,hR:26,kR:-20,lean:-22*Math.sin(PI*fk),oh:true}:{aL:80,bL:120,aR:80,bR:120,hL:12,hR:12,oh:true,gx:18}),ground:fk>.9});
  o+=bip({x:x2,y:y2-(b<1?0:0),rot:-b*540,aL:140,aR:140,hL:-20,hR:20,hat:Math.sin(PI*b)*70,face:{on:1,oh:1},t,sh:false}).replace(/^/,'');
  o+=chiku({x:x1,y:y1,s:1.05,rot:a<1?-a*360:0,hL:[-170,-330],hR:[170,-330],fL:[-110,-10],fR:[110,-10],oh:true,tail:Math.sin(t*20)*20});
  o+=puff(u-.95,560,1690,'#FFF3D6');z=lerp(.92,1.0,sm(u/1.5));cx=lerp(620,520,sm(u/1.2))+shake(u,.02,.5,14);cy=1190}
 else if(i===6){// nose to nose. "You are the dinosaur?" "You are the monster?" Everybody laughs
  const lau=u>3.08,bz=Math.sin(u*22)*(lau?1:0);
  o=yard(t)+hedge(t,0,0,1);
  o+=gullu({x:15,y:1650,s:.6,ear:Math.sin(t*(lau?16:6))*12,tx:-60,ty:-200,cx:-30,cy:-210,gx:7,mouth:lau?.9:0,squint:lau,blink:bk(t,.1),jump:lau?Math.abs(Math.sin(u*11))*22:0,tilt:lau?bz*3:4});
  o+=bip({x:965,y:G-742,rot:180,aL:120+Math.sin(u*9)*14,aR:120-Math.sin(u*9)*14,hL:-8+Math.sin(u*10)*16,hR:-8-Math.sin(u*10)*16,hat:-6,head:0,face:{on:1,gx:Math.sin(u*2)*5,shut:lau||bk(t,.6),mouth:lau?.8:0},t,sh:false})+heap(965,1700,330,80,8);
  const k=lau?{X:285,Y:1655,S:.56,seat:'cross',...keys(u-3.08,[[0,{aL:60,bL:60,aR:60,bR:60,gx:12}],[.03,{aL:40,bL:-50,aR:40,bR:-50,laugh:true,tilt:-7},.2]]),lean:bz*1.6,jump:Math.abs(Math.sin(u*11))*16}:null;
  const near=sm((u-.02)/.3)*(1-sm((u-1.75)/.25))*1+0,cn=sm((u-1.95)/.25);
  o+=chiku({x:lerp(712,700,cn),y:G+8,s:1.12,rot:lerp(4,-9,cn)+(lau?bz*2:0),hL:u>1.9&&!lau?[-205,-235]:lau?[-60,-110]:[-120,-60],hR:lau?[60,-110]:[130,-60],fL:[-110,0],fR:[110,0],gx:lau?0:-11,gy:-2,talk:talk('c',t),mouth:lau?.95:0,happy:lau,oh:u<.25||(u>1.2&&u<1.7),blink:bk(t,.25),tail:Math.sin(t*8)*14,jump:lau?Math.abs(Math.sin(u*11+1))*18:0});
  if(!lau)o+=`<ellipse cx="345" cy="${G+4}" rx="170" ry="20" fill="#1f3a36" opacity=".26"/>`+krishiS({X:290,Y:G+50,S:.56,ground:false,...SIT,ta:lerp(-2,13,near),ha:lerp(-3,2,near)+Math.sin(talk('k',t)*3)*3,aN:near>.5?70:30,bN:near>.5?100:60,aF:20,bF:40,talk:talk('k',t),gx:4,closed:bk(t),oh:u>1.8&&u<2.2});
  // leaves on heads
  if(k)o+=krishi2(k);z=lerp(1.08,1.16,sm(u/4));cx=505;cy=1290}
 else{// Papa pops out of the leaf pile; Puppy trots off with the rope
  const pop=backE(cl((u-.28)/.3))*(u>.28?1:0);const pp={x:330,y:lerp(2340,2120,pop),s:.74,aL:u>.55?120+Math.sin(u*10)*10:100,bL:u>.55?165:140,aR:60,bR:40,talk:talk('p',t),happyEyes:u>1.35,laugh:false,gx:u<.6?0:4,tilt:Math.sin(u*5)*4,shadow:false};
  o=yard(t)+hedge(t,0,0,1)+gullu({x:-20,y:1660,s:.6,ear:Math.sin(t*12)*12,tx:-60,ty:-200,cx:-30,cy:-210,gx:7,mouth:.8,blink:bk(t,.1)});
  o+=leavesFly(u-.28,330,1350,34,820,5);
  o+=krishi2({X:745,Y:G-20,S:.5,...keys(u,[[0,{aL:92,bL:150,aR:60,bR:80,hL:4,hR:4,gx:-18,oh:true}],[.75,{aL:120,bL:160,aR:120,bR:160,hL:10,hR:10,gx:-10,laugh:true},.2],[1.5,{aL:40,bL:30,aR:110,bR:150,hL:4,hR:4,gx:12,gy:12,laugh:true},.2]]),jump:hops(u,[.75,1.15],55,.36)});
  o+=`<clipPath id="pc"><rect x="-500" y="0" width="2000" height="1740"/></clipPath><g clip-path="url(#pc)">${papa(pp)}</g>`+heap(330,1740,680,300,3)+heap(330,1790,760,170,17);
  o+=leafOn(332,pp.y-.74*1535,60,1.8)+leafOn(420,pp.y-.74*1490,-30,1.4);
  const q=(u-.95)/1.4,x=lerp(1190,560,q);if(q>0){const pj=Math.abs(Math.sin(u*15))*26;o+=ropeP([[x-88,1665-pj],[x+30,1770-pj*.4],[x+190,1800+Math.sin(u*14)*8],[x+400,1795],[x+700,1800]],10)+g(`translate(${2*x} 0) scale(-1 1)`,puppy({x,y:1800,s:.72,jump:pj,ear:Math.sin(u*15)*22,tail:Math.sin(u*24)*24,legs:Math.sin(u*15)*22,tilt:-3,blink:false}))+ropeP([[x-120,1652-pj],[x-55,1656-pj]],0)}
  z=lerp(1.0,1.04,sm(u/2.2));cx=520;cy=1240}
 return cam(cx,cy,z,0,o)}
const FILM={w:1080,h:1920,fps:30,subtitle:(c,t)=>capSub(c,t),audio:{style:'hoedown',bpm:138,birds:false},shots,draw};

const covT=(l,y,fs)=>`<g font-family="Fredoka" font-weight="700" font-size="${fs}" text-anchor="middle">${l.map(([s,c],i)=>`<text x="540" y="${y+i*fs*1.02}" fill="${c}" stroke="#1d1013" stroke-width="44" paint-order="stroke" stroke-linejoin="round">${s}</text>`).join('')}</g>`;

FILM.draw=(t)=>{const jr=20,k={X:470,Y:1960,S:.86,aL:112,bL:160,aR:86,bR:94,handR:'fist',gx:20,gy:2,oh:true,lean:-4,tilt:5};const [px,py]=palm(k,'R',30);
return g('translate(0 40)',yard(3))+g('translate(-10 180) scale(1.06)',hedge(3,.4,.6))+ropeP([[905,py-10],[px,py],[px-330,py+150],[px-520,py+420]],10)+krishi2(k)+g('translate(800 760) scale(1.75)',bubbleS(0,0,1,1,dino(4)))+covT([['WHO IS','#FFF9EA'],['PULLING?','#FFD91F']],420,190)};FILM.shots=FILM.shots;
