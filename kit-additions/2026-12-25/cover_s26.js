// KG-010 WHAT IS IT? "What Is Under the Blanket?"
// A patchwork lump scoots across the living room. Krishi is sure it is a giant turtle and offers it a leaf. A hand pushes the leaf away
// and takes a cookie instead. Under the blanket: Mama, a mug and a plate of crumbs, having five quiet minutes. Everyone squeezes in,
// and when Papa asks what the big lump is... "Just a turtle!" and his cookie goes too.
// Structure: a slow creep with one big surprise. Ending: the viewers know something Papa does not. Never reuse the story.
// Pigtails Krishi, new 'cloudy' outfit (fits12.js). Cast: Krishi, Mama, Papa, the cream puppy. Music: original 'lumpwalk'.
const G=1720,KS=.5;FIT='cloudy';HAIR='pig';BPM=104;
const shots=[
{d:2.5,title:'Lump',music:'play',vo:[[.75,'What is that?','k',1.0]],sfx:[[.02,'whoosh'],[.08,'step'],[.2,'step'],[.32,'step'],[.44,'step'],[.56,'step'],[.68,'step'],[.8,'boing'],[1.75,'bark']]},
{d:2.9,title:'Turtle idea',music:'sneak',vo:[[.55,'I think it is a giant turtle!','k',1.0]],sfx:[[.1,'rustle'],[.5,'twinkle'],[2.3,'rustle']]},
{d:4.3,title:'Leaf',music:'sneak',vo:[[.35,'Hello, turtle! Are you hungry?','k',1.0]],sfx:[[.1,'step'],[.6,'step'],[1.1,'step'],[2.1,'boing'],[2.5,'patpat'],[3.25,'swish'],[3.5,'plop']]},
{d:3.9,title:'Cookie',music:'sneak',vo:[[2.45,'Turtles eat cookies?','k',1.0]],sfx:[[.15,'patpat'],[.75,'patpat'],[1.3,'pop'],[1.45,'whoosh'],[1.75,'crunch'],[2.05,'crunch']]},
{d:5.0,title:'Mama',music:'full',vo:[[2.1,'Mama!','k',.95],[3.05,'This is my quiet time!','m',1.05]],sfx:[[.1,'swish'],[.5,'whoosh'],[.62,'pop']]},
{d:2.3,title:'Squeeze in',music:'play',vo:[[.15,'Quick, come in!','m',1.05]],sfx:[[1.0,'step'],[1.15,'step'],[1.3,'whoosh'],[1.7,'flump'],[1.75,'boing']]},
{d:4.3,title:'Papa',music:'sneak',vo:[[.3,'What is that lump?','p',1.0],[1.95,'Just a turtle!','k',1.0]],sfx:[[.05,'step'],[1.5,'rustle'],[3.05,'swish'],[3.3,'pop'],[3.75,'crunch']]}];
const C={ink:'#1d1013',wall:'#FFB88A',wall2:'#FFC79F',floor:'#C98A5B',floor2:'#B5774A',rug:'#FFF0B8',rug2:'#F2C84B',sofa:'#2F6FD0',sofa2:'#2558AB',teal:'#17A2A2',wood:'#8C5A3C',ck:'#D9964F',ck2:'#6B3D22',dark:'#4A2E5C'};
const PC=['#F2569B','#FFD23F','#4DB7E8','#7FCB5A','#FF8A3C','#B68CFF','#FFF3DC'];
function room(t){let s=`<rect x="-700" y="-600" width="2500" height="2100" fill="${C.wall}"/>`;for(let k=-3;k<9;k++)for(let r=-3;r<9;r++)s+=`<circle cx="${k*210+(r%2?105:0)}" cy="${r*170}" r="15" fill="${C.wall2}"/>`;
 // big arched window with a sunny garden
 s+=`<path d="M560 1090 V620 A210 210 0 0 1 980 620 V1090 Z" fill="#A9E3FF" stroke="#fff" stroke-width="28"/><clipPath id="win"><path d="M560 1090 V620 A210 210 0 0 1 980 620 V1090 Z"/></clipPath><g clip-path="url(#win)">${cloud(690+Math.sin(t*.3)*30,640,.55)}<path d="M500 980 Q700 860 1050 970 V1100 H500 Z" fill="#7FCB5A"/><circle cx="890" cy="900" r="80" fill="#4FA84A"/><rect x="880" y="940" width="20" height="80" fill="#8C5A3C"/></g><path d="M770 420 V1090 M560 800 H980" stroke="#fff" stroke-width="16"/><rect x="528" y="1080" width="484" height="36" rx="10" fill="#fff" stroke="${C.ink}" stroke-width="6"/>`;
 // framed picture and hanging lamp
 s+=`<rect x="110" y="640" width="260" height="210" rx="12" fill="#fff" stroke="${C.ink}" stroke-width="8"/><rect x="136" y="666" width="208" height="158" fill="#BFE8D6"/><path d="M136 824 L210 730 L262 790 L300 750 L344 824 Z" fill="#4DB79A"/><circle cx="300" cy="704" r="20" fill="#FFD23F"/>`;
 s+=`<rect x="-700" y="1330" width="2500" height="1500" fill="${C.floor}"/>`;for(let k=0;k<10;k++)s+=`<path d="M-700 ${1370+k*85} H1800" stroke="${C.floor2}" stroke-width="5"/>`;s+=`<rect x="-700" y="1306" width="2500" height="30" fill="#fff" stroke="${C.ink}" stroke-width="6"/>`;
 // sofa
 s+=`<g transform="translate(250 1480)"><rect x="-290" y="-320" width="580" height="240" rx="66" fill="${C.sofa}" stroke="${C.ink}" stroke-width="8"/><rect x="-310" y="-150" width="620" height="140" rx="40" fill="${C.sofa2}" stroke="${C.ink}" stroke-width="8"/><rect x="-350" y="-240" width="96" height="240" rx="42" fill="${C.sofa}" stroke="${C.ink}" stroke-width="8"/><rect x="254" y="-240" width="96" height="240" rx="42" fill="${C.sofa}" stroke="${C.ink}" stroke-width="8"/><rect x="60" y="-290" width="130" height="120" rx="26" fill="#FF8FA8" stroke="${C.ink}" stroke-width="7" transform="rotate(9 125 -230)"/></g>`;
 s+=`<ellipse cx="540" cy="1745" rx="610" ry="190" fill="${C.rug}" stroke="${C.ink}" stroke-width="7"/><ellipse cx="540" cy="1745" rx="530" ry="155" fill="none" stroke="${C.rug2}" stroke-width="18"/>`;return s}
const cookie=(x,y,r=34,bite=0)=>`<g transform="translate(${x} ${y})"><circle r="${r}" fill="${C.ck}" stroke="${C.ink}" stroke-width="6"/>${[[-.4,-.3],[.3,-.4],[.05,.15],[-.35,.4],[.45,.3]].map(([a,b])=>`<circle cx="${a*r}" cy="${b*r}" r="${r*.15}" fill="${C.ck2}"/>`).join('')}${bite?`<circle cx="${r*.85}" cy="${-r*.6}" r="${r*.55}" fill="${typeof bite==='string'?bite:C.dark}"/>`:''}</g>`;
function table(x,y,n){// low side table with a plate of cookies
 let s=`<ellipse cx="${x}" cy="${y+4}" rx="180" ry="24" fill="#3b2414" opacity=".25"/><path d="M${x-120} ${y} L${x-100} ${y-250} M${x+120} ${y} L${x+100} ${y-250}" stroke="${C.ink}" stroke-width="36" stroke-linecap="round"/><path d="M${x-120} ${y} L${x-100} ${y-250} M${x+120} ${y} L${x+100} ${y-250}" stroke="${C.wood}" stroke-width="23" stroke-linecap="round"/><rect x="${x-180}" y="${y-275}" width="360" height="42" rx="18" fill="${C.wood}" stroke="${C.ink}" stroke-width="8"/>`;
 return s+plate(x,y-288,n)}
const plate=(x,y,n,s=1)=>`<g transform="translate(${x} ${y}) scale(${s})">${[[-52,-22],[2,-24],[54,-22],[-24,-58],[28,-58]].slice(0,n).map(([a,b])=>cookie(a,b,32)).join('')}<path d="M-118 -8 Q0 34 118 -8 Q90 24 0 26 Q-90 24 -118 -8 Z" fill="#fff" stroke="${C.ink}" stroke-width="7" stroke-linejoin="round"/></g>`;
// ---------- the blanket lump. (x,y) = bottom centre on the floor, w,h size; ph = wobble phase; bumps = [[offset -1..1, height px, width]...]; feet = walking phase
let BID=0;
function lump(x,y,w,h,ph=0,o={}){const id='bl'+(++BID),wob=o.wob??1,N=40;const P=[];for(let k=0;k<=N;k++){const q=k/N,a=q*2-1;let e=Math.pow(Math.max(0,1-Math.pow(Math.abs(a),2.6)),.62)*h;for(const [c,bh,bw] of (o.bumps||[]))e+=bh*Math.exp(-Math.pow((a-c)/bw,2))*Math.min(1,(1-Math.abs(a))*5);e+=Math.sin(a*7+ph)*7*wob*(1-Math.abs(a));P.push([a*w/2*(1+(k===0||k===N?.06:0))+(o.lean||0)*e,-e])}
 let d='M'+P.map(([a,b])=>`${a.toFixed(1)} ${b.toFixed(1)}`).join(' L');const M=9;for(let k=0;k<M;k++){const x1=w/2*1.06-(k+1)*w*1.06/M,xm=x1+w*.53/M;d+=` Q${xm.toFixed(1)} ${26+(k%2)*8} ${x1.toFixed(1)} ${k===M-1?0:4}`}d+=' Z';
 let q='';const S=92,ox=(o.ox||0);for(let r=0;r<10;r++)for(let c=-6;c<7;c++){const col=PC[(r*3+(c+60)*2)%7],X=c*S+ox,Y=-r*S;q+=`<rect x="${X}" y="${Y-S+30}" width="${S}" height="${S}" fill="${col}"/>`;const m=(r+c+60)%3,cx=X+S/2,cy=Y-S/2+30;q+=m===0?`<circle cx="${cx}" cy="${cy}" r="15" fill="#fff" opacity=".75"/>`:m===1?`<path d="M${X} ${Y-S*.66+30} h${S} M${X} ${Y-S*.33+30} h${S}" stroke="#fff" stroke-width="9" opacity=".55"/>`:''}
 for(let r=0;r<10;r++)q+=`<path d="M-600 ${-r*S+30} H600" stroke="#fff" stroke-width="5" stroke-dasharray="14 10" opacity=".95"/>`;for(let c=-6;c<8;c++)q+=`<path d="M${c*S+ox} 40 V-900" stroke="#fff" stroke-width="5" stroke-dasharray="14 10" opacity=".95"/>`;
 let f='';if(o.feet!=null)for(const [k,dx] of [[0,-.24],[PI,.12]]){const up=Math.max(0,Math.sin(o.feet+k))*30,fw=Math.cos(o.feet+k)*34;f+=`<path transform="translate(${dx*w+fw} ${8-up}) scale(${o.dir||1} 1)" d="M-40 -40 L30 -40 L32 -8 Q74 0 76 22 Q76 34 60 34 L-34 34 Q-46 34 -45 20 Z" fill="#8A3F7C" stroke="${C.ink}" stroke-width="7"/>`}
 return `<ellipse cx="${x}" cy="${y+10}" rx="${w*.56}" ry="34" fill="#3b2414" opacity=".25"/><g transform="translate(${x} ${y-(o.up||0)}) scale(${o.sx||1} ${o.sy||1})">${f}<clipPath id="${id}"><path d="${d}"/></clipPath><g clip-path="url(#${id})">${q}<path d="M${w*.12} 40 Q${w*.62} ${-h*.35} ${w*.3} ${-h*1.4} H${w} V40 Z" fill="#3a1f4a" opacity=".13"/></g><path d="${d}" fill="none" stroke="${C.ink}" stroke-width="9" stroke-linejoin="round"/></g>`}
// Mama's arm in her teal sleeve reaching out from under the blanket: elbow bends upward; grab closes the fingers
function reach(x0,y0,x1,y1,bend=60,grab=0){const mx=(x0+x1)/2,my=(y0+y1)/2-bend,p=`M${x0} ${y0} Q${mx} ${my} ${x1} ${y1}`,r=Math.atan2(y1-my,x1-mx)*180/PI+90;const fin=grab?'M862 560 L850 530 M882 552 L878 522 M903 554 L908 525 M920 568 L934 544 M852 590 L828 580':'M860 570 L838 500 M882 560 L874 478 M905 562 L912 482 M922 580 L946 512 M850 600 L808 572';const H=(c,w,R)=>`<g transform="translate(${x1} ${y1}) rotate(${r}) scale(.62) translate(-888 -600)"><path d="${fin}" stroke="${c}" stroke-width="${w}" stroke-linecap="round" fill="none"/><circle cx="888" cy="592" r="${R}" fill="${c}"/></g>`;
 return `<path d="${p}" fill="none" stroke="${C.ink}" stroke-width="58" stroke-linecap="round"/>${H(C.ink,42,54)}<path d="${p}" fill="none" stroke="${skin}" stroke-width="48" stroke-linecap="round"/>${H(skin,29,46)}<path d="${p}" pathLength="100" stroke-dasharray="80 200" fill="none" stroke="${C.ink}" stroke-width="68"/><path d="${p}" pathLength="100" stroke-dasharray="77.5 200" fill="none" stroke="${C.teal}" stroke-width="57"/>`}
const leaf=(x,y,r=0,s=1)=>`<g transform="translate(${x} ${y}) rotate(${r}) scale(${s})"><path d="M0 0 C-92 -44 -96 -176 -22 -236 C-6 -262 40 -258 50 -232 C112 -172 92 -46 0 0 Z" fill="#7FCB5A" stroke="${C.ink}" stroke-width="7" stroke-linejoin="round"/><path d="M0 20 V-206 M0 -50 L-46 -92 M0 -50 L48 -88 M0 -110 L-42 -150 M0 -110 L46 -146" stroke="#E9FFD0" stroke-width="8" stroke-linecap="round" fill="none"/></g>`;
function turtle(x,y,s=1){return `<g transform="translate(${x} ${y}) scale(${s})"><path d="M-70 10 v26 M60 10 v26" stroke="${C.ink}" stroke-width="40" stroke-linecap="round"/><path d="M-70 10 v26 M60 10 v26" stroke="#8ED36B" stroke-width="28" stroke-linecap="round"/><circle cx="140" cy="-36" r="40" fill="#8ED36B" stroke="${C.ink}" stroke-width="7"/><circle cx="152" cy="-46" r="8" fill="${C.ink}"/><path d="M140 -22 q16 12 28 0" fill="none" stroke="${C.ink}" stroke-width="6" stroke-linecap="round"/><path d="M-120 16 C-124 -110 110 -110 112 16 Z" fill="#F2569B" stroke="${C.ink}" stroke-width="8" stroke-linejoin="round"/><path d="M-60 -76 L-50 14 M0 -80 V14 M58 -70 L52 14 M-112 -28 H104" stroke="#FFD23F" stroke-width="9"/></g>`}
const crumbs=(u,x,y,n=8,ph=0)=>{if(u<0||u>.7)return'';let o='';for(let k=0;k<n;k++){const a=-PI*(.15+.7*rnd(k+ph)),v=240+rnd(k+5+ph)*260;o+=`<circle cx="${x+Math.cos(a)*v*u}" cy="${y+Math.sin(a)*v*u+900*u*u}" r="${6+rnd(k)*7}" fill="${k%3?C.ck:C.ck2}" stroke="${C.ink}" stroke-width="3"/>`}return o};
const bk=t=>((t*.43+.4)%1)<.05;
const K=(p,t)=>krishi2({S:KS,Y:G,talk:talk('k',t),swL:Math.sin(t*6)*6,swR:Math.sin(t*6+1)*6,...p,closed:p.closed||(!p.oh&&!p.happyEyes&&!p.laugh&&!p.sad&&bk(t))});
const Kd=(p,t)=>krishiS({S:KS,Y:G,talk:talk('k',t),sw:Math.sin(t*7)*6,...p,closed:p.closed||bk(t)});
const PU=(p,t)=>puppy({s:.6,blink:((t*.5)%1)<.05,...p});
function draw(t,s,u){const i=TL.indexOf(s);let o='',z=1,cx=540,cy=1200,fg='';
 if(i===0){// hook: the lump scoots across the floor on two plum boots; Krishi and Puppy leap into the air
  o+=room(t)+table(900,1560,5);const q=u/1.25,go=u<1.3,x=go?lerp(440,800,sm(q)*.5+q*.5):800+Math.sin(u*30)*(u<1.5?5:0);
  const k={X:lerp(300,250,cl(u/.5)),Y:1640,...keys(u,[[0,{aL:140,bL:165,aR:140,bR:165,hL:16,kL:-26,hR:16,kR:-26,oh:true,gx:14,gy:4,swL:24,swR:-24}],[.75,{aL:35,bL:40,aR:92,bR:90,hL:4,hR:10,gx:18,gy:4,oh:true,lean:-5},.2],[1.7,{aL:100,bL:145,aR:100,bR:145,hL:4,hR:4,gx:18,gy:4,mood:'worry',lean:-6},.25]]),jump:Math.max(0,130*(1-Math.pow((u-.1)/.42,2)))+hops(u,[1.0],50,.4)};
  o+=K(k,t);o+=PU({x:130,y:1850,jump:Math.max(0,110*(1-Math.pow((u-.18)/.4,2)))+hops(u,[1.72,1.95],36,.24),ear:Math.sin(u*14)*14+(u<.6?-24:0),tail:u<.6?-20:Math.sin(u*18)*20,mouth:u>1.72&&u<2.2?1:0,gx:5,tilt:u>1?-8:0},t);
  o+=lump(x,1800,470,330,u*14,{feet:go?u*22:null,dir:1,lean:go?.12:0,wob:go?2:1,sy:go?1+Math.sin(u*22)*.04:1-Math.max(0,Math.sin((u-1.3)*16))*Math.exp(-(u-1.3)*6)*.12});
  if(go)fg+=[0,1,2].map(k=>`<path d="M${x-300-k*14} ${1560+k*80} h${-120+k*20}" stroke="#fff" stroke-width="12" stroke-linecap="round"/>`).join('')+puff((u*3%1)*.5,x-230,1810,'#FFF3DC');
  z=lerp(1.08,1.02,sm(u/2.5));cx=530;cy=1230}
 else if(i===1){// close-up: she peeks over the sofa arm with Puppy; a turtle pops up in her thought bubble while the lump wiggles behind
  o+=room(t)+table(980,1500,5)+lump(800,1620,330,230,u*9,{wob:1+(u>2.2?3:0),up:0,sy:1+(u>2.2?Math.sin(u*40)*.03:0)});
  const k={X:390,Y:1800,...keys(u,[[0,{aL:30,bL:30,aR:30,bR:30,hL:4,hR:4,gx:18,mood:'worry',tilt:5}],[.45,{aL:30,bL:30,aR:140,bR:172,hL:4,hR:4,gx:-8,gy:-8,oh:true,tilt:-6},.18],[1.1,{aL:104,bL:150,aR:104,bR:150,hL:4,hR:4,gx:4,happyEyes:true,tilt:7},.25],[2.1,{aL:30,bL:30,aR:92,bR:92,hL:4,hR:4,gx:18,laugh:true},.2]]),jump:hops(u,[.45],40,.35)};
  o+=PU({x:140,y:1830,s:.62,tilt:Math.sin(u*3)*12,ear:Math.sin(u*8)*8,tail:Math.sin(u*16)*20,gx:4},t)+K(k,t);
  const b=backE(cl((u-.5)/.25));if(u>.5)fg+=`<circle cx="575" cy="1205" r="${16*b}" fill="#fff" stroke="${C.ink}" stroke-width="7"/><circle cx="618" cy="1160" r="${25*b}" fill="#fff" stroke="${C.ink}" stroke-width="7"/><g transform="translate(735 1040) scale(${Math.max(.01,b)})"><path d="M-170 40 C-220 -20 -170 -100 -100 -90 C-70 -150 40 -150 70 -100 C150 -120 210 -40 160 20 C190 90 90 130 40 100 C-10 140 -100 130 -110 90 C-150 100 -180 80 -170 40 Z" fill="#fff" stroke="${C.ink}" stroke-width="9"/>${turtle(-12,40+Math.sin(u*9)*5,.72)}</g>`;
  z=lerp(1.42,1.48,sm(u/2.9));cx=530;cy=1290}
 else if(i===2){// she tiptoes up with a big lettuce leaf; a teal-sleeved hand creeps out, pats the leaf... and pushes it away
  o+=room(t)+table(930,1540,5);const walk=u<1.7;const X=lerp(60,300,sm(u/1.7));
  const out=sm((u-2.0)/.35),push=sm((u-3.15)/.25),back=sm((u-3.75)/.3);const LX=770,LY=1800;
  const wig=u>1.9?2.5:1;const hx=lerp(LX-150,lerp(500,430,push),out*(1-back)+0),hy=lerp(1740,1500+(u>2.4&&u<3.1?Math.sin((u-2.4)*18)*22:0),out*(1-back));
  const k=walk?{X,Y:1770,...tipS(u,1.4),aN:78,bN:96,aF:70,bF:90,dir:1}:{X:lerp(300,262,push),Y:1770,...keys(u-1.7,[[0,{ta:12,ha:-4,aN:82,bN:96,aF:74,bF:92,hN:10,kN:6,hF:-10,kF:4}],[.4,{ta:2,ha:-8,aN:82,bN:98,aF:74,bF:94,hN:10,kN:6,hF:-10,kF:4,oh:true},.2],[1.5,{ta:-9,ha:-4,aN:92,bN:104,aF:84,bF:100,hN:14,kN:4,hF:-6,kF:4,oh:true},.18]]),aL:undefined};
  o+=lump(LX,LY,490,350,u*8,{wob:wig,sy:1+(u>1.9&&u<2.2?Math.sin(u*40)*.03:0)});
  const kk={X:k.X,Y:k.Y,S:KS,...k};o+=Kd(k,t);const [px,py]=palmS(kk,'N');fg+=leaf(px+14,py+26,30+push*26+(u>2.4&&u<3.1?Math.sin((u-2.4)*18)*5:0),1);
  if(out>0&&back<1){const oq=Math.min(1,out*2)*(1-back),ax=LX-165;const D=`M${ax-82*oq} ${LY+4} C${ax-80*oq} ${LY-125*oq} ${ax+80*oq} ${LY-125*oq} ${ax+82*oq} ${LY+4} Z`;fg+=`<path d="${D}" fill="${C.dark}" stroke="#FFF3DC" stroke-width="20"/><path d="${D}" fill="none" stroke="${C.ink}" stroke-width="6"/><clipPath id="armc"><path d="M-500 0 H${ax+60} V${LY-2} H${ax-66} V${LY-40} H-500 Z"/></clipPath><g clip-path="url(#armc)">${reach(ax+4,LY+50,hx,hy,46,0)}</g>`}
  fg+=PU({x:120,y:1900,s:.55,ear:Math.sin(u*7)*8,tail:Math.sin(u*14)*18,tilt:u>2.1?-10:0,gx:6},t);
  z=1.1;cx=535;cy=1260}
 else if(i===3){// the hand feels around the table, finds a cookie, whoosh, gone. Crunch! Krishi and Puppy stare
  o+=room(t);const got=u>1.3,TX=760;const LX=520,LY=1800;
  const up=sm(u/.3)*(1-sm((u-1.42)/.22));const pt=u<1.25?Math.sin(u*9)*46:0;const hx=lerp(LX+120,TX-70+pt,up),hy=lerp(1640,1262-Math.abs(Math.sin(u*9))*16*(u<1.25?1:0),up);
  const k={X:215,Y:1790,S:.47,...keys(u,[[0,{aL:30,bL:30,aR:60,bR:100,hL:4,hR:4,gx:18,mood:'worry'}],[1.3,{aL:100,bL:146,aR:100,bR:146,hL:4,hR:4,gx:18,oh:true},.16],[2.4,{aL:100,bL:32,aR:100,bR:32,hL:4,hR:4,gx:6,mood:'worry',tilt:9},.22],[3.3,{aL:100,bL:32,aR:100,bR:32,hL:4,hR:4,gx:0,tilt:-7},.2]]),jump:hops(u,[1.3],55,.4)};
  o+=table(TX,1560,got?4:5)+(u<1.72?reach(LX+100,1660,hx,hy,60,got?1:0):'')+(got&&u<1.72?cookie(hx+4,hy-26,32):'');
  o+=lump(LX+30,LY,470,330,u*8,{wob:u>1.7&&u<2.5?4:1.4,sy:1+(u>1.7&&u<2.5?Math.sin(u*36)*.035:0)});
  o+=PU({x:930,y:1880,s:.6,tilt:u>1.7?Math.sin((u-1.7)*4)*14:-6,ear:Math.sin(u*9)*10,tail:Math.sin(u*14)*20,gx:-6},t)+K(k,t);
  fg+=crumbs(u-1.78,LX+30,1500,9)+crumbs(u-2.08,LX+30,1490,8,4)+word(u-1.75,'CRUNCH!',560,1330,96,'#FF7A2E',-6,.85);
  z=lerp(1.08,1.12,sm(u/3.9));cx=530;cy=1270}
 else if(i===4){// she lifts the blanket: Mama! Cheeks still, cookie in hand, mug of tea. Freeze... then Shh!
  o+=room(t);const op=backE(cl((u-.5)/.28))*(u>.5?1:0);const LX=620,LY=1830;
  if(u<.5){o+=lump(LX,LY,640,520,u*8,{wob:2});const k={X:200,Y:1830,...keys(u,[[0,{aL:30,bL:30,aR:70,bR:80,hL:4,hR:8,gx:18}],[.22,{aL:30,bL:30,aR:82,bR:92,hL:4,hR:8,gx:18,lean:6},.15]])};o+=K(k,t)}
  else{// big open tent of blanket
   const W=760,H=790*Math.min(1.02,op);o+=lump(LX,LY,W,H,u*4,{wob:1});
   const cave=`M${LX-262} ${LY-8} C${LX-290} ${LY-H*.62} ${LX-190} ${LY-H*.9} ${LX} ${LY-H*.9} C${LX+190} ${LY-H*.9} ${LX+290} ${LY-H*.62} ${LX+262} ${LY-8} Z`;
   const fr=u<2.6,sip=0;const eat=0;const mp={x:LX,y:2215,s:.67,aL:18,bL:58,aR:lerp(44,36,sm((u-2.8)/.2)),bR:lerp(150,166,sm((u-2.8)/.2)),oh:u<1.5||(talk('m',t)>.35),gx:u<1.6?-14:(u<2.6?Math.sin(u*5)*12:-10),gy:3,tilt:u>2.6?-5:0,closed:u>1.65&&u<1.75||u>2.1&&u<2.2,jump:hops(u,[.62],26,.3)};
   mp.laugh=u>4.35;
   o+=`<clipPath id="cv"><path d="${cave}"/></clipPath><path d="${cave}" fill="${C.dark}" stroke="${C.ink}" stroke-width="9"/><g clip-path="url(#cv)"><circle cx="${LX}" cy="${LY-300}" r="330" fill="#7A4F8C" opacity=".7"/>${mama(mp)}<ellipse cx="${LX}" cy="${LY+20}" rx="300" ry="92" fill="#FF8FA8" stroke="${C.ink}" stroke-width="8"/></g><path d="${cave}" fill="none" stroke="#FFF3DC" stroke-width="26"/><path d="${cave}" fill="none" stroke="${C.ink}" stroke-width="6"/>`;
   // mug in one hand, cookie in the other, crumbs on her tunic
   const HP=(d,a,b)=>{const j=mp.jump,sx=d*(118+Math.sin(rad(a))*185+Math.sin(rad(b))*195),sy=-1015+Math.cos(rad(a))*185+Math.cos(rad(b))*195;return [mp.x+sx*mp.s,mp.y-j+sy*mp.s]};
   const [mx,my]=HP(-1,mp.aL,mp.bL),[ex,ey]=HP(1,mp.aR,mp.bR);
   fg+=`<g transform="translate(${mx+6} ${my})"><path d="M-44 -46 H40 L34 46 Q-2 58 -38 46 Z" fill="#FFD23F" stroke="${C.ink}" stroke-width="7" stroke-linejoin="round"/><path d="M-44 -26 q-38 0 -34 30 q4 26 38 24" fill="none" stroke="${C.ink}" stroke-width="20"/><path d="M-44 -26 q-38 0 -34 30 q4 26 38 24" fill="none" stroke="#FFD23F" stroke-width="8"/><ellipse cx="-2" cy="-46" rx="42" ry="11" fill="#9A5B34" stroke="${C.ink}" stroke-width="6"/></g>`+cookie(ex+6,ey-10,36);
   fg+=[[-46,-885],[38,-850],[-8,-820],[64,-900]].map(([a,b],k)=>`<circle cx="${mp.x+a*mp.s}" cy="${mp.y+b*mp.s}" r="${6+k%2*2}" fill="${C.ck}" stroke="${C.ink}" stroke-width="3"/>`).join('');
   const k={X:190,Y:1850,S:.48,...keys(u-.5,[[0,{aL:30,bL:30,aR:95,bR:120,hL:4,hR:8,gx:18,oh:true}],[.12,{aL:120,bL:160,aR:108,bR:150,hL:12,kL:-16,hR:8,gx:18,oh:true,swL:20,swR:-20},.14],[1.6,{aL:35,bL:40,aR:104,bR:146,hL:4,hR:4,gx:16,tilt:-7,mood:'worry'},.25],[3.7,{aL:100,bL:150,aR:104,bR:148,hL:6,hR:6,gx:14,happyEyes:true},.2]]),jump:hops(u,[.6],70,.42)+hops(u,[4.2],40,.4)};
   o+=fg;fg='';o+=K(k,t)+burst(u-.6,LX,985,9,300,['#FFD23F','#fff','#F2569B'])}
  z=u<.5?1.04:lerp(1.06,1.12,sm((u-.6)/3.5));cx=520;cy=1290}
 else if(i===5){// Quick, come in! Krishi and Puppy dive under the blanket; it swallows them and grows three bumps
  o+=room(t);const LX=620,LY=1830,a=cl((u-1.0)/.35),b=cl((u-1.2)/.4),inn=u>1.62;
  if(!inn){const arm=u<1.0?reach(LX-120,1740,LX-275+Math.sin(u*13)*26,1500+Math.cos(u*13)*14,40,0):'',L1=lump(LX,LY,560,400,u*8,{wob:2,bumps:[[0,60,.4]]});
   const k=u<.95?{X:230,Y:1790,...keys(u,[[0,{aL:30,bL:30,aR:60,bR:80,hL:4,hR:4,gx:16,laugh:true}],[.35,{aL:150,bL:168,aR:150,bR:168,hL:12,kL:-14,hR:12,kR:-14,gx:16,laugh:true},.18]]),jump:hops(u,[.35],70,.45)}:null;
   const pp=lerp(900,LX+90,b);const pup=PU({x:pp,y:1880,s:.6,tail:Math.sin(u*20)*26,ear:Math.sin(u*10)*12,jump:hops(u,[.4],40,.35)+(b>0&&b<1?Math.sin(b*PI)*70:0),mouth:.8,rot:b>0?-14:0,gx:-6},t);
   const kr=k?K(k,t):Kd({X:lerp(230,LX-120,a),Y:1800,dir:1,...runS(u,2.8),ta:lerp(14,46,a),ha:-20,aN:100,bN:104,aF:92,bF:98,jump:Math.sin(a*PI)*60},t);
   // both slide in behind the front edge of the blanket
   if(u<.95)o=o+kr+arm+L1+pup;else if(u<1.3)o=o+L1+kr+pup;else{o=room(t)+(a<1?kr:'')+(b<1?pup:'')+lump(LX,LY,600,430,u*12,{wob:3,bumps:[[0,70,.4],[-.5,60*a,.2],[.5,50*b,.2]]})}}
  else{const e=u-1.62,sq=1-Math.sin(e*15)*Math.exp(-e*6)*.14;o+=lump(LX-40,LY,740,390,u*10,{wob:2.5,sy:sq,sx:2-sq,bumps:[[-.5,105,.22],[.02,160,.3],[.55,85,.2]]});
   o+=tailOut(LX+345,LY-60,u);fg+=puff(e,LX-40,1840,'#FFF3DC')}
  fg+=puff(u-1.3,LX,1800,'#FFF3DC');z=1.08;cx=540;cy=1280}
 else{// Papa walks in with his cookie. What is that lump? Just a turtle! The teal hand takes his cookie too; Papa looks at us
  o+=room(t);const LX=360,LY=1840,px=lerp(1150,760,sm(u/.7));const hand=sm((u-2.95)/.3),rt=sm((u-3.38)/.22),got=u>3.3;
  const wg=(u>1.4&&u<3)?3.5:1.5;
  const p={x:px,y:1740,s:.68,aL:32,bL:104,aR:14,bR:6,...(u>.85&&u<1.7?{aR:60,bR:150}:{}),...(u>3.35?{aR:58,bR:138}:{}),hL:3+(u<.7?Math.max(0,Math.sin(u*14))*14:0),hR:3+(u<.7?Math.max(0,-Math.sin(u*14))*14:0),jump:u<.7?Math.abs(Math.sin(u*14))*12:hops(u,[3.36],36,.3),gx:u<2.0?-15:(u<2.9?10:u<3.65?-14:0),gy:u>3.35&&u<3.65?14:(u<2?8:0),tilt:u<2?-7:(u<2.9?6:0),oh:u>3.35&&u<4.0,mood:u<2?'worry':'',talk:talk('p',t),closed:((t*.39+.3)%1)<.045};
  if(u>=2.0&&u<3.3)p.happyEyes=u>2.35&&u<3.0;
  o+=papa(p);const [hx,hy]=papaHand(p,'L');const PLX=hx-34,PLY=hy-8;
  o+=plate(PLX,PLY-8,got?0:1,.78);
  if(u>2.95&&u<3.62){const tx=lerp(LX+60,PLX-28,hand*(1-rt)),ty=lerp(1560,PLY-38,hand*(1-rt));o+=reach(LX+40,1600,tx,ty,30,got?1:0)+(got?cookie(tx+2,ty-22,26):'')}
  o+=lump(LX,LY,690,385,u*10,{wob:wg,sy:1+(u>3.7?Math.sin(u*34)*.03:Math.sin(u*5)*.008),bumps:[[-.5,105+Math.sin(u*7)*10,.22],[.04,160+Math.sin(u*6+1)*8,.3],[.55,85+Math.sin(u*8+2)*10,.2]]});
  o+=tailOut(LX+322,LY-50,u)+feetOut(LX-240,LY+22,u);
  if(u>3.75)fg+=crumbs(u-3.78,LX+40,1310,9);
  z=lerp(1.0,1.06,sm(u/4.3));cx=540;cy=1210}
 return cam(cx,cy,z,0,o+fg)+wipe(s,u,i)}
// clues only the viewers see: Puppy's wagging tail and Krishi's little toes poking out of the blanket
const tailOut=(x,y,u)=>`<g transform="translate(${x} ${y}) rotate(${20+Math.sin(u*18)*26})"><path d="M-30 10 C10 6 44 -20 44 -76" fill="none" stroke="${C.ink}" stroke-width="40" stroke-linecap="round"/><path d="M-30 10 C10 6 44 -20 44 -76" fill="none" stroke="#B9774A" stroke-width="27" stroke-linecap="round"/></g>`;
const feetOut=(x,y,u)=>[0,1].map(k=>`<g transform="translate(${x+k*84} ${y}) rotate(${(k?8:-8)+Math.sin(u*7+k*2)*9}) scale(.55)"><path d="M-52 -50 C-62 0 -66 44 -46 62 C-20 82 24 82 46 60 C64 40 58 0 50 -50 Z" fill="${skin}" stroke="${C.ink}" stroke-width="11"/><path d="M-22 74 v-26 M2 78 v-28 M26 74 v-26" stroke="${C.ink}" stroke-width="8" stroke-linecap="round"/></g>`).join('');
// transition: a quick swipe of patchwork (under half a second)
function wipe(s,u,i){const e=s.d-u,last=i===TL.length-1;if(i===3&&u<.13||i===2&&e<.13)return'';const q=e<.13&&!last?e/.13:u<.13&&i?-(u/.13):null;if(q===null)return'';const x=q>=0?-1300+(1-q)*1200:-100+(-q)*1300;let w='';for(let r=0;r<11;r++)for(let c=0;c<7;c++)w+=`<rect x="${x+c*185-(r%2)*40}" y="${r*180}" width="186" height="181" fill="${PC[(r*3+c*2)%7]}" stroke="#fff" stroke-width="6" stroke-dasharray="16 11"/>`;return w}

const big=(txt,y,fs,c)=>`<text x="540" y="${y}" text-anchor="middle" font-family="Poppins, sans-serif" font-weight="800" font-size="${fs}" fill="${c}" stroke="#1d1013" stroke-width="${fs*.2}" paint-order="stroke" stroke-linejoin="round">${txt}</text>`;
function cov(t){const k={X:330,Y:1720,S:.86,aL:128,bL:160,aR:98,bR:120,hL:8,hR:10,oh:true,gx:14,gy:5,swL:16,swR:-16,tilt:-3};
 return cam(540,960,1,0,room(.4)+krishi2({...k})+reach(810,1500,835,1120,30,1)+cookie(840,1060,70)+lump(790,1810,620,470,1,{feet:.8,wob:2}))+big('WHAT IS',330,150,'#fff')+big('THAT?!',485,165,'#FFD23F')}
const FILM={w:1080,h:1920,fps:30,audio:{},shots:[{d:1,vo:[],sfx:[]}],draw:cov};