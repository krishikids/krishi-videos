// KG-016 KRISHI LOGIC: "Krishi Plants a Sock"
// One sock in a pot will grow many socks. Of course it will! At night Mama has no room left on the washing line, so she hangs the socks on the
// bare little tree. In the morning Krishi has a sock tree. What else can she grow? Papa cannot find the TV remote... we can.
// Structure: a silly guess that comes true overnight. Ending: viewers know something Papa and Mama do not. Never reuse the story.
const G=1690,KS=.5;FIT='sunny';HAIR='pig';BPM=108;
const shots=[
{d:2.5,title:'Plant',music:'full',vo:[[.1,'I am planting a *sock!*','k',1.0]],sfx:[[0,'dig'],[.05,'whoosh'],[.55,'squish'],[1.0,'dig'],[1.5,'squish'],[1.95,'pop']]},
{d:2.9,title:'Logic',music:'play',vo:[[.12,'One sock will grow many socks!','k',.97]],sfx:[[.05,'boing'],[1.5,'twinkle'],[2.3,'squeak']]},
{d:2.4,title:'Water',music:'play',vo:[[.25,'Drink up, little sock!','k',1.0]],sfx:[[.1,'pour'],[1.0,'pour'],[1.9,'plip']]},
{d:3.3,title:'Wait',music:'sneak',vo:[[.35,'Is it ready yet?','k',1.0]],sfx:[[.0,'tick'],[.5,'tick'],[1.0,'tick'],[1.35,'whoosh'],[1.5,'tick'],[2.0,'tick'],[2.55,'snore']]},
{d:4.5,title:'Mama at night',music:'soft',vo:[[.35,'No more room!','m',1.0],[2.95,'Perfect!','m',1.0]],sfx:[[.1,'step'],[1.4,'boing'],[1.55,'twinkle'],[1.95,'pop'],[2.15,'pop'],[2.35,'pop'],[2.55,'pop'],[2.75,'pop'],[2.95,'pop'],[3.7,'step'],[3.95,'step'],[4.2,'step']]},
{d:4.0,title:'Sock tree',music:'stop',vo:[[.95,'It *grew!* It grew!','k',1.0],[2.95,'A sock tree?','p',1.0]],sfx:[[.05,'whoosh'],[.3,'pop'],[2.3,'boing'],[3.2,'bark']]},
{d:2.1,title:'Idea',music:'sneak',vo:[[.15,'What else can I grow?','k',1.0]],sfx:[[1.25,'twinkle'],[1.7,'pop']]},
{d:4.2,title:'Remote',music:'full',vo:[[.15,'Where is the *remote?*','p',1.0],[1.9,'Grow, little remote!','k',.97]],sfx:[[.0,'pour'],[.2,'flump'],[.75,'flump'],[1.3,'flump'],[1.8,'pour'],[3.1,'bark'],[3.4,'pop']]}];
const C={ink:'#1d1013',wall:'#F6A08E',wall2:'#EE8674',rail:'#FFFDF5',pot:'#E2703A',pot2:'#C4552A',soil:'#5E3A24'};
const SC=[['#FF5A8A','#fff'],['#FFD23F','#FF7A2E'],['#3EC1D3','#fff'],['#7A4FD0','#FFD23F'],['#4CB963','#fff'],['#FF6B4A','#FFE9B8'],['#2F6FDE','#FFD23F'],['#FF9EC4','#7A4FD0'],['#fff','#FF5A8A']];
// sock hanging from the middle of its cuff
const sock=(x,y,s=1,rot=0,k=0,peg=0)=>{const [a,b]=SC[k%9],id='sk'+(++UID),d='M-34 0 H34 V92 Q36 104 54 112 L84 128 Q104 142 90 164 Q78 178 48 174 L-6 160 Q-36 150 -36 112 Z';return `<g transform="translate(${x} ${y}) rotate(${rot}) scale(${s})"><clipPath id="${id}"><path d="${d}"/></clipPath><path d="${d}" fill="${a}"/><g clip-path="url(#${id})"><path d="M-60 44 H70 M-60 82 H70" stroke="${b}" stroke-width="18"/><path d="M58 100 L120 124 V190 H50 Z" fill="${b}"/><path d="M-60 118 L-14 118 L10 180 H-60 Z" fill="${b}"/><rect x="-50" y="-8" width="110" height="26" fill="${b}"/></g><path d="${d}" fill="none" stroke="${C.ink}" stroke-width="7" stroke-linejoin="round"/><path d="M-34 19 H34" stroke="${C.ink}" stroke-width="5"/>${peg?`<rect x="-9" y="-26" width="18" height="46" rx="6" fill="#FFC93C" stroke="${C.ink}" stroke-width="5"/>`:''}</g>`};
const potF=(x,y,s=1,c=C.pot,c2=C.pot2)=>`<g transform="translate(${x} ${y}) scale(${s})"><path d="M-150 -196 L-112 -8 Q-108 4 -92 4 H92 Q108 4 112 -8 L150 -196 Z" fill="${c}" stroke="${C.ink}" stroke-width="8" stroke-linejoin="round"/><path d="M-134 -110 L134 -110" stroke="${c2}" stroke-width="14"/><circle cx="-60" cy="-60" r="13" fill="#FFE3BF"/><circle cx="0" cy="-60" r="13" fill="#FFE3BF"/><circle cx="60" cy="-60" r="13" fill="#FFE3BF"/><path d="M-172 -240 H172 L160 -184 H-160 Z" fill="${c}" stroke="${C.ink}" stroke-width="8" stroke-linejoin="round"/><path d="M-152 -224 H-60" stroke="#FFC29A" stroke-width="9" stroke-linecap="round"/></g>`;
const potB=(x,y,s=1)=>`<g transform="translate(${x} ${y}) scale(${s})"><ellipse cx="0" cy="6" rx="150" ry="20" fill="#4a1e14" opacity=".28"/><ellipse cx="0" cy="-240" rx="170" ry="34" fill="${C.pot2}" stroke="${C.ink}" stroke-width="8"/><ellipse cx="0" cy="-238" rx="146" ry="25" fill="${C.soil}"/><path d="M-120 -240 Q-60 -282 0 -270 Q70 -284 120 -240 Z" fill="${C.soil}" stroke="${C.ink}" stroke-width="6"/></g>`;
// the bare little tree. pts = where socks can hang (local, before scale)
const HP=[[-196,-560],[-120,-690],[-222,-440],[6,-770],[128,-700],[206,-560],[226,-440],[-70,-520],[84,-540]];
const LIMBS=[['M22 -240 C10 -380 30 -520 4 -770',26],['M16 -400 C-70 -430 -170 -440 -228 -444',15],['M20 -480 C-60 -540 -130 -560 -200 -566',15],['M14 -590 C-40 -640 -80 -680 -124 -696',13],['M20 -420 C90 -440 170 -440 232 -444',15],['M22 -500 C90 -540 150 -560 210 -566',15],['M16 -610 C60 -660 90 -690 132 -706',13]];
const tree=(x,y,s,t,sock_=0,w=1)=>{const r=Math.sin(t*1.7)*1.4*w;let o=`<g transform="translate(${x} ${y}) scale(${s}) rotate(${r} 20 -240)">`;for(const c of [0,1])for(const [d,q] of LIMBS)o+=`<path d="${d}" fill="none" stroke="${c?'#8A5A3A':C.ink}" stroke-width="${c?q:q+13}" stroke-linecap="round"/>`;
 o+=`<path d="M4 -770 C-30 -830 20 -860 40 -850 C46 -810 30 -780 4 -770 Z" fill="#6CC04A" stroke="${C.ink}" stroke-width="6" stroke-linejoin="round"/>`;
 HP.forEach(([a,b],k)=>{const q=typeof sock_==='function'?sock_(k):sock_;if(q>0)o+=sock(a,b,.92*q,Math.sin(t*2.6+k*1.4)*7*w-r,k)});return o+'</g>'};
const hang=(x,y,s,k)=>[x+HP[k][0]*s,y+HP[k][1]*s];
const skyc={day:['#3FA9F5','#A9E4FF','#FFF6D8'],eve:['#7A4FB8','#FF8C7A','#FFD28A'],night:['#141B52','#2B3A8C','#5C63B8'],dawn:['#FF9EB0','#FFC9A0','#FFF3C4']};
// tod: two sky names and a mix. sunX,sunY in the scene; moon for night
function balc(t,A='day',B='day',q=0,o_={}){const c=[0,1,2].map(i=>mix(skyc[A][i],skyc[B][i],q));const nt=(A==='night'?1-q:0)+(B==='night'?q:0);const {sun=null,moon=null,door=1,inside=null}=o_;
 let s=`<defs><linearGradient id="bk" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${c[0]}"/><stop offset=".6" stop-color="${c[1]}"/><stop offset="1" stop-color="${c[2]}"/></linearGradient></defs><rect x="-700" y="-600" width="2500" height="1950" fill="url(#bk)"/>`;
 if(nt>.02)for(let k=0;k<30;k++)s+=`<circle cx="${280+rnd(k)*1300}" cy="${-60+rnd(k+9)*900}" r="${3+rnd(k+2)*4}" fill="#fff" opacity="${nt*(.5+.4*Math.sin(t*2+k))}"/>`;
 if(sun)s+=`<g transform="translate(${sun[0]} ${sun[1]})">${[...Array(12).keys()].map(a=>`<path transform="rotate(${a*30+t*14})" d="M-13 -96 L0 -138 L13 -96 Z" fill="#FFE27A"/>`).join('')}<circle r="80" fill="#FFD23F" stroke="#FFB52E" stroke-width="8"/></g>`;
 if(moon)s+=`<circle cx="${moon[0]}" cy="${moon[1]}" r="130" fill="#FFF3C9" opacity=".18"/><path d="M${moon[0]+30} ${moon[1]-84} A88 88 0 1 0 ${moon[0]+70} ${moon[1]+58} A72 72 0 1 1 ${moon[0]+30} ${moon[1]-84} Z" fill="#FFF3C9"/>`;
 if(nt<.8)s+=`<g opacity="${1-nt}">${cloud(620+Math.sin(t*.2)*30,560,.72)}${cloud(980-t*3,760,.6)}</g>`;
 const far=nt>.5?['#2A2F6E','#343B82']:['#6FC3A0','#8AD3AE'];for(let k=0;k<7;k++)s+=`<ellipse cx="${200+k*240}" cy="1330" rx="230" ry="${190+rnd(k)*130}" fill="${far[k%2]}"/>`;
 for(let k=0;k<8;k++){const x=300+k*150,h=130+rnd(k+3)*150;s+=`<rect x="${x}" y="${1330-h}" width="112" height="${h+20}" fill="${nt>.5?['#3E3A86','#4B459A'][k%2]:['#FFE0B0','#FFC7B8','#D8E6FF'][k%3]}"/><path d="M${x-10} ${1332-h} L${x+56} ${1282-h} L${x+122} ${1332-h} Z" fill="${nt>.5?'#5A3F86':'#E2705A'}"/>`;for(let r=0;r<Math.floor(h/60);r++)for(let j=0;j<2;j++)s+=`<rect x="${x+20+j*44}" y="${1330-h+22+r*56}" width="26" height="30" rx="4" fill="${nt>.5?(rnd(k*5+r*2+j)>.4?'#FFD76B':'#2A2F6E'):'#9AD0F0'}"/>`}
 // railing
 s+=`<rect x="-700" y="1180" width="2500" height="36" rx="10" fill="${C.rail}" stroke="${C.ink}" stroke-width="7"/>`;for(let k=0;k<20;k++)s+=`<path d="M${-640+k*118} 1218 V1392" stroke="${C.ink}" stroke-width="27"/><path d="M${-640+k*118} 1214 V1396" stroke="${C.rail}" stroke-width="14"/>`;s+=`<rect x="-700" y="1376" width="2500" height="30" fill="${C.rail}" stroke="${C.ink}" stroke-width="7"/>`;
 // house wall with a round-topped door on the left
 s+=`<rect x="-700" y="-700" width="${700+262}" height="2110" fill="${C.wall}" stroke="${C.ink}" stroke-width="8"/>`;for(let k=0;k<16;k++)s+=`<path d="M${-60+((k*97)%300)} ${200+k*76} h46" stroke="${C.wall2}" stroke-width="11" stroke-linecap="round"/>`;
 if(door)s+=`<path d="M-260 1408 V760 Q-260 620 -60 620 Q140 620 140 760 V1408 Z" fill="#fff" stroke="${C.ink}" stroke-width="8"/><path d="M-226 1408 V770 Q-226 656 -60 656 Q106 656 106 770 V1408 Z" fill="${nt>.5?'#FFC861':'#FFE9A8'}" stroke="${C.ink}" stroke-width="7"/>`;
 // tiles
 s+=`<rect x="-700" y="1404" width="2500" height="1300" fill="#EAF7F3"/><path d="M-700 1404 H1800" stroke="${C.ink}" stroke-width="7"/>`;for(let r=0;r<6;r++){const y0=1408+r*r*17+r*52,y1=1408+(r+1)*(r+1)*17+(r+1)*52;for(let k=-7;k<14;k++)if((k+r)%2){const p=(y)=>540+(k-3.2)*(170+(y-1408)*.34),p2=(y)=>540+(k-2.2)*(170+(y-1408)*.34);s+=`<path d="M${p(y0)} ${y0} H${p2(y0)} L${p2(y1)} ${y1} H${p(y1)} Z" fill="#6CCFC4"/>`}}
 return s+(nt>.02?`<!--n-->`:'')}
const nightTint=(q)=>q>.01?`<rect x="-900" y="-900" width="3200" height="4200" fill="#1B2266" opacity="${q*.30}"/>`:'';
const can=(x,y,rot,s=1)=>`<g transform="translate(${x} ${y}) rotate(${rot}) scale(${s})"><path d="M-62 -40 C-150 -60 -150 60 -58 40" fill="none" stroke="${C.ink}" stroke-width="28"/><path d="M-62 -40 C-150 -60 -150 60 -58 40" fill="none" stroke="#FFD23F" stroke-width="15"/><path d="M50 34 L150 -52" stroke="${C.ink}" stroke-width="42" stroke-linecap="round"/><path d="M50 34 L150 -52" stroke="#2FB7A8" stroke-width="27" stroke-linecap="round"/><path d="M128 -86 L184 -30" stroke="${C.ink}" stroke-width="38" stroke-linecap="round"/><path d="M128 -86 L184 -30" stroke="#FFD23F" stroke-width="24" stroke-linecap="round"/><path d="M-66 -62 H66 L78 70 H-78 Z" fill="#2FB7A8" stroke="${C.ink}" stroke-width="8" stroke-linejoin="round"/><path d="M-70 10 H72" stroke="#fff" stroke-width="13"/></g>`;
const stream=(t,x0,y0,x1,y1)=>{let o='';for(let k=0;k<5;k++){const dx=(k-2)*9,d=`M${x0+dx} ${y0+dx*.6} Q${lerp(x0,x1,.75)+dx*1.6} ${y0+8} ${x1+dx*2.2} ${y1}`;o+=`<path d="${d}" fill="none" stroke="#5CC6F2" stroke-width="10" stroke-linecap="round" stroke-dasharray="30 16" stroke-dashoffset="${-t*620-k*17}"/>`}return o};
const remote=(x,y,s,r)=>`<g transform="translate(${x} ${y}) rotate(${r}) scale(${s})"><rect x="-40" y="-120" width="80" height="240" rx="24" fill="#3A3552" stroke="${C.ink}" stroke-width="8"/><circle cx="0" cy="-82" r="16" fill="#FF5A5F"/>${[[-17,-36,'#FFD23F'],[17,-36,'#4CB963'],[-17,2,'#3EC1D3'],[17,2,'#FF9EC4'],[-17,40,'#fff'],[17,40,'#fff'],[-17,78,'#fff'],[17,78,'#fff']].map(([a,b,c])=>`<circle cx="${a}" cy="${b}" r="11" fill="${c}"/>`).join('')}</g>`;
const dirt=(u,x,y,n=8,v=760)=>drops(u,x,y,n,v,C.soil,1);
const K=(p,t)=>krishi2({S:KS,Y:G+70,X:300,talk:talk('k',t),closed:bkk(t)&&!p.oh&&!p.laugh&&!p.happyEyes,swL:Math.sin(t*6)*5,swR:Math.sin(t*6+1)*5,...p});
const KS_=(p,t)=>krishiS({S:.54,X:330,Y:G+90,talk:talk('k',t),closed:bkk(t),sw:Math.sin(t*7)*5,...p});
const PUP=(p,t)=>puppy({x:150,y:1860,s:.6,ear:Math.sin(t*6)*8,tail:Math.sin(t*16)*18,blink:bkk(t,.7),...p});
const TX=735,TY=1770,TS=.98,TOP=TY-262*TS;
const pots=(t,ins='',sk=0,w=1)=>potB(TX,TY,TS)+tree(TX,TY,TS,t,sk,w)+ins+potF(TX,TY,TS);
function draw(t,s,u){const i=TL.indexOf(s);let o='',z=1,cx=540,cy=1150;
 if(i===0){// she pushes a sock into the soil with both hands
  const ps=[0.05,.55,1.05,1.5],pu=Math.max(...ps.map(a=>u>=a-.0?Math.exp(-(u-a)*6):0)),n=ps.filter(a=>u>=a).length;const dn=lerp((n-1)*42,n*42,1-pu)+20;
  o=balc(t,'day','day',0,{sun:[900,520]});
  const kp={ta:16+pu*13,ha:4,aN:56-pu*14,bN:84-pu*18,aF:66-pu*14,bF:88-pu*16,hN:-6,hF:14,kF:14,jump:pu<.9&&pu>.45?(pu-.45)*40:0};
  const sx=TX-88;o+=potB(TX,TY,TS)+tree(TX,TY,TS,t+pu*2,0,1+pu*2);
  o+=sock(sx,TOP-262+dn*1.25,1.35,-6+Math.sin(u*22)*5*pu,0)+`<path d="M${sx-86} ${TOP+30} Q${sx-60} ${TOP-34} ${sx} ${TOP-24} Q${sx+70} ${TOP-34} ${sx+110} ${TOP+30} Z" fill="${C.soil}" stroke="${C.ink}" stroke-width="6"/>`+potF(TX,TY,TS);
  for(const a of ps)o+=dirt(u-a+.03,sx-10,TOP,8,820);if(u<.2)for(let k=0;k<6;k++)o+=`<circle cx="${[640,800,700,760,850,820][k]+u*200*(k%2?1:-1)}" cy="${[1330,1420,1300,1390,1260,1440][k]-u*200}" r="${15+rnd(k)*13}" fill="${C.soil}" stroke="${C.ink}" stroke-width="5"/>`;
  o+=PUP({x:925,y:1895,s:.6,tilt:-10+Math.sin(u*4)*8,jump:hops(u,ps,44,.3),gx:-7,gy:-6,mouth:.6,ear:pu*22},t);
  o+=KS_({X:372,...kp},t);
  z=lerp(1.14,1.08,sm(u/1.2));cx=560;cy=1265+pu*6}
 else if(i===1){// her very serious plan. Papa and Puppy listen
  o=balc(t+5,'day','day',0,{sun:[900,520]});
  o+=papa({x:845,y:1770,s:.72,...keys(u,[[0,{aL:14,bL:6,aR:92,bR:172,gx:-8,gy:7}],[1.45,{aL:14,bL:6,aR:96,bR:166,gx:-8,gy:7,tilt:9,mood:'worry'},.25],[2.2,{aL:62,bL:112,aR:62,bR:112,mood:'worry',tilt:-6},.22]]),bR:undefined,...(u<2.2?{aR:98,bR:168+Math.sin(u*14)*7}:{aL:62,bL:112,aR:62,bR:112}),closed:bkk(t,.3)});
  o+=K({X:390,Y:2010,S:.86,...keys(u,[[0,{aL:20,bL:-40,aR:112,bR:166,tilt:-4,gy:0}],[.55,{aL:22,bL:-40,aR:100,bR:172,tilt:4,lean:2},.18],[1.0,{aL:96,bL:112,aR:96,bR:112,tilt:0,gy:-6},.2],[1.55,{aL:104,bL:138,aR:104,bR:138,happyEyes:true,tilt:-5},.2],[2.25,{aL:60,bL:-58,aR:60,bR:-58,tilt:4},.2]]),jump:hops(u,[1.0],40,.32)},t);
  z=lerp(1.0,1.05,sm(u/2.6));cx=530;cy=1130}
 else if(i===2){// water
  o=balc(t+9,'day','day',0,{sun:[900,520]});const sx=TX-60;const kk={X:300,ta:6+Math.sin(u*5)*3,aN:72+Math.sin(u*5)*3,bN:86,aF:78,bF:92,ha:4,hN:3,hF:-3,jump:Math.abs(Math.sin(u*7))*10,happyEyes:u>1.5};
  const [px,py]=palmS({S:.54,Y:G+90,...kk},'N');const r=24+Math.sin(u*5)*5;
  o+=potB(TX,TY,TS)+tree(TX,TY,TS,t,0,1);const cxn=px+82,cyn=py-6;const a=rad(r),tx=cxn+(158*Math.cos(a)+58*Math.sin(a))*.86,ty=cyn+(158*Math.sin(a)-58*Math.cos(a))*.86;
  o+=stream(t,tx+8,ty+8,TX-20,TOP+8)+`<g transform="translate(${TX-40} ${TOP+8})">${[0,1].map(k=>{const q=(u*2+k*.5)%1;return `<ellipse rx="${20+q*60}" ry="${6+q*10}" fill="none" stroke="#9BE0FA" stroke-width="6" opacity="${1-q}"/>`}).join('')}</g>`+sock(TX-108,TOP-86,1.0,-8,0).replace('<g','<g')+`<path d="M${TX-200} ${TOP+30} Q${TX-160} ${TOP-20} ${TX-110} ${TOP-8} Q${TX-40} ${TOP-20} ${TX} ${TOP+30} Z" fill="${C.soil}" stroke="${C.ink}" stroke-width="6"/>`+potF(TX,TY,TS);
  o+=PUP({x:560,y:1905,s:.62,tilt:Math.sin(u*5)*8,mouth:1,gx:5,gy:-8,jump:hops(u,[.3,1.1,1.8],40,.32)},t);
  o+=can(cxn,cyn,r,.86)+KS_(kk,t);
  z=lerp(1.12,1.16,sm(u/2.4));cx=560;cy=1275}
 else if(i===3){// waiting is hard: the whole day flies by
  const d=cl((u-.9)/1.7),e=sm(d);const q1=sm(cl(d/.55)),q2=sm(cl((d-.5)/.5));const nt=q2;
  o=balc(t*1+d*30,d<.5?'day':'eve',d<.5?'eve':'night',d<.5?q1:q2,{sun:[lerp(640,1240,e),420+e*e*900],moon:q2>0?[840,lerp(1200,500,backE(cl(q2)))]:null});
  o+=pots(t,sock(TX-108,TOP-86,1.0,-8,0)+`<path d="M${TX-200} ${TOP+30} Q${TX-160} ${TOP-20} ${TX-110} ${TOP-8} Q${TX-40} ${TOP-20} ${TX} ${TOP+30} Z" fill="${C.soil}" stroke="${C.ink}" stroke-width="6"/>`);
  o+=nightTint(nt*.8);const ph=u<1.35?0:u<2.15?1:2;
  if(ph===0)o+=PUP({x:210,y:1880,gx:8,tilt:u*4},t)+KS_({X:430,Y:G+110,ta:18,ha:-2+Math.sin(u*3)*3,aN:40,bN:76,aF:48,bF:82,hN:-8,hF:16,kF:16},t);
  else if(ph===1)o+=PUP({x:190,y:1880,gx:8,tilt:14,ear:-8,blink:u>1.9},t)+K({X:415,Y:G+210,S:.54,seat:'cross',aL:26,bL:120,aR:26,bR:120,mood:'worry',gx:14,gy:-4,tilt:lerp(-4,8,(u-1.35)/.8),closed:false},t);
  else o+=puppy({x:170,y:1885,s:.6,blink:true,rot:0,tilt:18,ear:-10,tail:0,sy:.9+Math.sin(u*3)*.02})+K({X:430,Y:G+210,S:.54,seat:'cross',aL:18,bL:-20,aR:18,bR:-20,closed:true,tilt:14+Math.sin(u*3)*2,lean:5,swL:0,swR:0},t)+ztext(u,560,1290);
  z=1.08;cx=540;cy=1255}
 else if(i===4){// Mama's washing line is full. That bare tree will do nicely
  const arr=sm(cl(u/.5)),gone=cl((u-3.7)/.8);o=balc(t,'night','night',0,{moon:[880,560]});
  // full line: papa's things and towels
  o+=`<path d="M230 690 Q640 780 1180 700" fill="none" stroke="${C.ink}" stroke-width="9"/>`;[[330,'#FF8FB3'],[470,'#FFF3DC'],[610,'#7FCB5A'],[1010,'#FFD23F']].forEach(([x,c],k)=>{const y=[712,732,742,728][k],w=Math.sin(t*1.8+k)*3;o+=`<g transform="translate(${x} ${y}) rotate(${w})"><path d="M-60 0 H60 V${200+k*8} H-60 Z" fill="${c}" stroke="${C.ink}" stroke-width="7" stroke-linejoin="round"/><path d="M-60 ${160+k*8} H60" stroke="${C.ink}" stroke-width="4" opacity=".4"/><rect x="-50" y="-22" width="16" height="44" rx="6" fill="#FFC93C" stroke="${C.ink}" stroke-width="5"/><rect x="34" y="-22" width="16" height="44" rx="6" fill="#FFC93C" stroke="${C.ink}" stroke-width="5"/></g>`});
  const T0=1.92,ord=[2,0,7,1,3,8,4,5,6],when=k=>T0+ord.indexOf(k)*.125;
  o+=pots(t,sock(TX-108,TOP-86,1.0,-8,0)+`<path d="M${TX-200} ${TOP+30} Q${TX-160} ${TOP-20} ${TX-110} ${TOP-8} Q${TX-40} ${TOP-20} ${TX} ${TOP+30} Z" fill="${C.soil}" stroke="${C.ink}" stroke-width="6"/>`,k=>{const q=cl((u-when(k))/.14);return q<=0?0:backE(q)},.8);
  o+=nightTint(.7)+burst(u-3.05,TX+10,1230,12,420,['#FFD23F','#fff','#FF6FA3','#5ED6F2']);
  const mp={x:lerp(-260,330,arr)-gone*gone*700,y:1740,s:.7,talk:talk('m',t)};const w=Math.sin((u<.5?u:u-3.7)*11),wk=u<.5||u>3.75;
  let m={...mp,hL:wk?w*18:3,kL:wk?-Math.max(0,w)*24:0,hR:wk?-w*18:3,kR:wk?-Math.max(0,-w)*24:0,jump:wk?Math.abs(w)*10:0};
  const bask=u<1.85||u>3.75;
  if(u<1.4)Object.assign(m,{aL:28,bL:-50,aR:28,bR:-50,gx:u>.5?13:6,gy:u>.5&&u<1.2?-13:0,tilt:u>.5?5:0});
  else if(u<1.85)Object.assign(m,{aL:28,bL:-50,aR:28,bR:-50,gx:15,gy:4,tilt:-6,oh:true});
  else if(u<T0+1.15){const f=(u-T0)/.125,k=Math.max(0,Math.min(8,Math.floor(f))),[hx,hy]=hang(TX,TY,TS,ord[k]);const [px,py]=k?hang(TX,TY,TS,ord[k-1]):[520,1300];const q=sm(cl(f-k));m.x=370;const X=lerp(px,hx,q),Y=lerp(py,hy,q);Object.assign(m,mamaReach(m,'R',X,Y,1),{aL:16,bL:6,gx:14,gy:-6,lean:3})}
  else if(u<3.75)Object.assign(m,{x:350,...keys(u-T0-1.15,[[0,{aL:16,bL:6,aR:60,bR:120}],[.02,{aL:62,bL:-58,aR:62,bR:-58,tilt:6},.2]]),gx:12,laugh:false,tilt:6});
  else Object.assign(m,{aL:28,bL:-50,aR:28,bR:-50,gx:-10});
  const bx=bask?m.x:200,by=bask?m.y-m.jump-742*.7:1820;const B=(full)=>`<g transform="translate(${bx} ${by})">${full?[[-90,-34,20,0],[-30,-50,-14,1],[36,-46,30,2],[84,-30,-30,3]].map(([a,b,r,k])=>sock(a,b,.62,r+90,k)).join(''):''}<path d="M-140 -20 H140 L112 92 H-112 Z" fill="#F4C27A" stroke="${C.ink}" stroke-width="8" stroke-linejoin="round"/><path d="M-128 14 H128 M-120 50 H120 M-70 -16 L-56 90 M0 -16 V90 M70 -16 L56 90" stroke="#C98B42" stroke-width="7"/></g>`;
  o+=bask?mama(m)+B(u<2):B(u<2.8)+mama(m);
  // two hands on the basket
  z=lerp(1.02,1.08,sm((u-1.5)/1));cx=lerp(520,570,sm((u-1.6)/.8));cy=lerp(1150,1165,sm(u/2))}
 else if(i===5){// morning: a sock tree!
  o=balc(t,'dawn','day',0,{sun:[880,500]});const L=.34;const bo=u>L?Math.exp(-(u-L)*3)*Math.sin((u-L)*20)*.06:0;
  o+=burst(u-L,TX,1230,14,560,['#FFD23F','#fff','#FF6FA3','#5ED6F2'])+burst(u-L-.35,TX,1130,10,460);
  o+=g(`translate(${TX} ${TY}) scale(${1-bo} ${1+bo}) translate(${-TX} ${-TY})`,pots(t,`<path d="M${TX-200} ${TOP+30} Q${TX-160} ${TOP-20} ${TX-110} ${TOP-8} Q${TX-40} ${TOP-20} ${TX} ${TOP+30} Z" fill="${C.soil}" stroke="${C.ink}" stroke-width="6"/>`,1,1.6));
  if(u>2.1){const q=cl((u-2.1)/.35);o+=papa({x:lerp(-240,165,sm(q)),y:1735,s:.64,talk:talk('p',t),aL:q<1?40:20,bL:q<1?90:10,aR:q<1?40:98,bR:q<1?90:u<3.6?168:172,gx:14,gy:-5,mood:'worry',oh:q>=1&&talk('p',t)<.12&&u<3.9,hL:q<1?Math.sin(u*20)*18:3,hR:q<1?-Math.sin(u*20)*18:3,tilt:q>=1?6:0});if(u>=2.45)o+='' }
  const kx=lerp(-120,330,sm(u/.32));
  if(u<.34)o+=KS_({X:kx,...runS(u,2.6)},t);else o+=K({X:u<2.1?330:lerp(330,430,sm((u-2.1)/.3)),Y:G+110,S:.53,...keys(u-.34,[[0,{aL:120,bL:160,aR:120,bR:160,oh:true,gx:12,gy:-12}],[.55,{aL:146,bL:170,aR:146,bR:170,laugh:true},.18],[1.65,{aL:58,bL:-52,aR:58,bR:-52,happyEyes:true,tilt:-6},.2],[2.55,{aL:30,bL:10,aR:112,bR:128,gx:-10,gy:-6,tilt:5},.2]]),laugh:u>.9&&u<1.95&&talk('k',t)<.1,jump:u<.6?hops(u,[.34],50,.28):u<2.0?Math.abs(Math.sin((u-.9)*8.6))*84:0,lean:u>.9&&u<2?Math.sin((u-.9)*8.6)*5:0,swL:Math.sin(u*13)*16,swR:Math.sin(u*13+1)*16},t);
  o+=PUP({x:930,y:1890,s:.6,jump:u>.5?Math.abs(Math.sin(u*8))*44:0,mouth:1,gx:-5,gy:-9},t);
  z=lerp(1.0,1.08,sm((u-.3)/2));cx=lerp(560,535,sm((u-2)/.6));cy=lerp(1170,1185,sm(u/2))}
 else if(i===6){// she looks at the sock... then at Papa's hand
  o=balc(t+30,'dawn','day',0,{sun:[1020,470]});const lk=u>1.2;
  const p={x:860,y:1850,s:.78,gx:14,gy:-9,tilt:5,mood:'worry'};Object.assign(p,papaReach(p,'L',700,1375,1),{aR:96,bR:168+Math.sin(u*10)*6});
  o+=papa(p);const [hx,hy]=papaHand(p,'L');
  if(lk)o+=[0,60,120,180,240,300].map(a=>{const q=cl((u-1.25)/.3);return `<path transform="translate(${hx-10} ${hy-50}) rotate(${a+15})" d="M0 ${-140-q*26} V${-168-q*46}" stroke="#FFD23F" stroke-width="15" stroke-linecap="round" opacity="${q*(1-cl((u-1.8)/.3))}"/>`}).join('');
  o+=K({X:320,Y:2030,S:.86,...keys(u,[[0,{aL:58,bL:148,aR:16,bR:4,gx:-8,gy:-13,tilt:-6}],[1.2,{aL:52,bL:150,aR:16,bR:4,gx:18,gy:2,tilt:6},.16],[1.65,{aL:54,bL:132,aR:14,bR:2,gx:18,gy:2,tilt:4,happyEyes:false},.2]]),jump:hops(u,[1.2],30,.26)},t);
  o+=remote(hx-10,hy-55,1.0,-10+Math.sin(u*4)*3)+[0,1,2].map(k=>`<path d="M${hx-34} ${hy-24+k*24} H${hx+16}" stroke="${C.ink}" stroke-width="27" stroke-linecap="round"/><path d="M${hx-34} ${hy-24+k*24} H${hx+16}" stroke="${skin}" stroke-width="17" stroke-linecap="round"/>`).join('');
  z=lerp(1.0,1.06,sm(u/2));cx=530;cy=1140}
 else{// Papa turns the sofa upside down. Krishi waters the remote
  const S0=t+40;o=balc(S0,'day','day',0,{sun:[1010,470],door:0});
  // big open door: the living room inside
  o+=`<path d="M-60 1404 V640 Q-60 520 60 520 H620 Q740 520 740 640 V1404 Z" fill="#fff" stroke="${C.ink}" stroke-width="9"/><clipPath id="dr"><path d="M-22 1404 V650 Q-22 558 70 558 H610 Q702 558 702 650 V1404 Z"/></clipPath><g clip-path="url(#dr)"><rect x="-60" y="500" width="820" height="920" fill="#FFE6A3"/>${[0,1,2,3,4,5,6].map(k=>`<path d="M${k*120} 540 V1240" stroke="#FFD983" stroke-width="26"/>`).join('')}<rect x="-60" y="1230" width="820" height="200" fill="#C98B5A"/><rect x="430" y="640" width="210" height="150" rx="10" fill="#BDEBFA" stroke="${C.ink}" stroke-width="8"/><path d="M440 780 L510 700 L560 750 L600 715 L632 780 Z" fill="#6CC04A"/>`;
  const w=u*2.1,th=[.2,.75,1.3,2.3,2.9];const act=Math.max(...th.map(a=>u>a-.12&&u<a+.3?1:0)),lft=Math.floor(u/.55)%2;
  const pp={x:300,y:1640,s:.6,talk:talk('p',t),mood:'worry',oh:u>1.4&&u<1.9,gx:lft?12:-12,gy:8,tilt:lft?6:-6,lean:Math.sin(u*6)*5,...(u<3.3?{aL:lft?130:52,bL:lft?165:60,aR:lft?52:130,bR:lft?60:165}:{aL:104,bL:160,aR:104,bR:160,gy:-8})};
  o+=`<rect x="20" y="1010" width="560" height="260" rx="60" fill="#3E8E9E" stroke="${C.ink}" stroke-width="8"/>`+papa({...pp,shadow:false});
  o+=`<rect x="10" y="1220" width="590" height="150" rx="40" fill="#4FA9BA" stroke="${C.ink}" stroke-width="8"/><rect x="-22" y="1130" width="92" height="240" rx="42" fill="#3E8E9E" stroke="${C.ink}" stroke-width="8"/><rect x="540" y="1130" width="92" height="240" rx="42" fill="#3E8E9E" stroke="${C.ink}" stroke-width="8"/>`;
  th.forEach((a,k)=>{const e=(u-a)/.75;if(e>0&&e<1){const d=k%2?1:-1,[x,y]=arc(e,300+d*60,1150,300+d*330,1290,120);o+=`<g transform="translate(${x} ${y}) rotate(${d*e*260})"><rect x="-68" y="-56" width="136" height="112" rx="30" fill="${['#FF7A9C','#FFD23F','#7FCB5A','#FF8A3C','#B68CFF'][k]}" stroke="${C.ink}" stroke-width="7"/></g>`}});
  o+=`</g>`;
  // foreground: the sock tree at the right edge, the new pot in the middle, and one very happy gardener
  o+=g('translate(960 1500) scale(.62) translate(-735 -1770)',pots(t,'',1,1.2));
  const NX=690,NY=1890,NS=.82,NT=NY-262*NS;o+=potB(NX,NY,NS)+remote(NX+6,NT-84+Math.sin(u*9)*3,1.05,8+Math.sin(u*9)*4)+`<path d="M${NX-88} ${NT+24} Q${NX-40} ${NT-22} ${NX+6} ${NT-10} Q${NX+60} ${NT-22} ${NX+96} ${NT+24} Z" fill="${C.soil}" stroke="${C.ink}" stroke-width="6"/>`+potF(NX,NY,NS,'#FF6FA3','#D9487F');
  const po=u<3.2;const kk={X:265,Y:1880,S:.52,ta:6+Math.sin(u*5)*3,aN:72+Math.sin(u*5)*3,bN:86,aF:78,bF:92,ha:4,jump:Math.abs(Math.sin(u*6))*10};
  if(po){const [px,py]=palmS(kk,'N'),r=22+Math.sin(u*5)*5,cxn=px+80,cyn=py-6,a=rad(r),tx=cxn+(158*Math.cos(a)+58*Math.sin(a))*.84,ty=cyn+(158*Math.sin(a)-58*Math.cos(a))*.84;o+=stream(t,tx+8,ty+8,NX-40,NT+4)+can(cxn,cyn,r,.84)+KS_(kk,t)}
  else o+=can(470,1850,0,.84)+K({X:270,Y:1895,S:.52,...keys(u-3.2,[[0,{aL:20,bL:10,aR:84,bR:80}],[.03,{aL:22,bL:12,aR:52,bR:-150,gx:0,gy:0,tilt:7,happyEyes:true},.18]]),aL:58,bL:-52,aR:58,bR:-52,jump:hops(u,[3.25],40,.3)},t);
  // Puppy brings Papa's slipper: he wants a slipper tree
  {const q=sm((u-2.7)/.55);if(q>0){const x=lerp(1220,905,q),j=q<1?Math.abs(Math.sin(u*14))*26:0;o+=PUP({x,y:1912,s:.62,jump:j,gx:-6,gy:-3,tilt:-6,mouth:0,tail:Math.sin(u*24)*24},t)+`<g transform="translate(${x-6} ${1912-j-120}) rotate(${-8+Math.sin(u*10)*3})"><path d="M-74 12 Q-82 -26 -30 -28 Q40 -30 78 2 Q88 26 66 28 H-58 Q-74 26 -74 12 Z" fill="#8A5A3A" stroke="${C.ink}" stroke-width="7" stroke-linejoin="round"/><path d="M-26 -26 Q6 4 74 6" fill="none" stroke="#5E3A24" stroke-width="7"/></g>`}}
  z=lerp(1.0,1.06,sm((u-2.6)/1));cx=lerp(500,530,sm((u-2.6)/1));cy=lerp(1190,1215,sm((u-2.6)/1))}
 return cam(cx,cy,z,0,o)}
const FILM={w:1080,h:1920,fps:30,subtitle:(c,t)=>capSub(c,t),audio:{style:'sockrag',bpm:108,birds:false},shots,draw};
const covT=(l,y,fs)=>`<g font-family="Fredoka" font-weight="700" font-size="${fs}" text-anchor="middle">${l.map(([s,c],i)=>`<text x="540" y="${y+i*fs*1.02}" fill="${c}" stroke="#1d1013" stroke-width="44" paint-order="stroke" stroke-linejoin="round">${s}</text>`).join("")}</g>`;
FILM.draw=(t)=>cam(640,1130,1.25,0,balc(12,'dawn','day',0,{sun:[960,900]}))+g('translate(790 1960) scale(1.12) translate(-735 -1770)',pots(12,'',1,1))+krishi2({X:385,Y:2150,S:.98,aL:140,bL:166,aR:58,bR:60,laugh:true,gx:10,tilt:-5,swL:10,swR:-10})+covT([['SOCK','#FFF9EA'],['TREE!','#FFD91F']],330,210);
