// KG-009 KRISHI LOGIC, cheerful Christmas theme. "The Tree Is Cold!"
// The little tree in the snowy yard shivers in the wind, so Krishi dresses it: scarf, hat, mittens... and Papa's big jumper.
// Papa comes out shivering: where is my jumper? Krishi's logic: Papa is cold too! So Papa gets the tree's decorations and becomes the tree.
// Structure: a growing chain of dressing-up, then a swap. Ending: twist and a family hug. Never reuse the story.
// Bob Krishi, new 'clementine' coat (fits12.js). Cast: Krishi, Papa, a little bird. Music: original 'snowhop'.
const G=1720,KS=.5;FIT='clementine';HAIR='bob';BPM=118;
const shots=[
{d:2.7,title:'Brr',music:'play',vo:[[.75,'The tree is cold!','k',1.0]],sfx:[[.02,'chatter'],[.05,'whoosh'],[.3,'step'],[.5,'step'],[.7,'step'],[.95,'step'],[1.2,'step'],[1.45,'step'],[1.7,'step'],[1.9,'chatter']]},
{d:3.5,title:'Hat and mittens',music:'play',vo:[[.25,'You need a hat!','k',.9],[1.6,'And mittens!','k',.95]],sfx:[[.2,'whoosh'],[.72,'pop'],[1.5,'whoosh'],[2.0,'pop'],[2.35,'pop'],[2.75,'chatter']]},
{d:2.0,title:'Think',music:'sneak',vo:[[.2,'Still cold!','k',.95]],sfx:[[.05,'chatter'],[1.35,'twinkle']]},
{d:3.4,title:'Jumper',music:'full',vo:[[2.2,'Now it is warm!','k',.95]],sfx:[[.1,'step'],[.3,'step'],[.5,'step'],[.7,'step'],[.9,'step'],[1.15,'whoosh'],[1.65,'flump'],[1.7,'boing']]},
{d:4.5,title:'Papa',music:'sneak',vo:[[.7,'Krishi, where is my jumper?','p',1.0],[3.05,'The tree is wearing it!','k',1.0]],sfx:[[.05,'chatter'],[.4,'step'],[2.4,'boing']]},
{d:2.7,title:'Oh no',music:'soft',vo:[[.2,'Oh no! Papa is cold too!','k',1.0]],sfx:[[.05,'chatter'],[1.75,'twinkle']]},
{d:4.0,title:'Swap',music:'full',vo:[[2.45,'Now I am the tree!','p',.98]],sfx:[[.05,'whirl'],[.2,'chim'],[.6,'whirl'],[.6,'chim'],[1.1,'pop'],[1.12,'chim']]},
{d:2.2,title:'Hug',music:'full',vo:[[.35,'Best tree ever!','k',.95]],sfx:[[.1,'tweet'],[1.3,'flump'],[1.5,'tada']]}];
const C={ink:'#1d1013',sky1:'#FFC9B8',sky2:'#C7B5F2',hill:'#E9E1FB',hill2:'#F7F3FF',snow:'#FFFFFF',sh:'#D5CBF0',fir:'#2C9A6A',fir2:'#1E7650',gold:'#FFC93C',red:'#E23B4A',blue:'#3F7FE0',jump:'#3B62C9',jump2:'#FFF0D0'};
function yard(t,wind=60){let s=`<defs><linearGradient id="sk" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${C.sky2}"/><stop offset="1" stop-color="${C.sky1}"/></linearGradient></defs><rect x="-700" y="-500" width="2500" height="1900" fill="url(#sk)"/><circle cx="860" cy="620" r="90" fill="#FFF1C9"/><circle cx="860" cy="620" r="130" fill="#FFF1C9" opacity=".35"/>`;
 s+=`<path d="M-700 1150 Q-200 880 260 1090 Q640 900 1080 1070 Q1500 930 1800 1100 V2600 H-700 Z" fill="${C.hill}"/>`;
 for(const [x,y,k] of [[-60,1110,.8],[1000,1085,.7],[1120,1110,1],[700,1040,.5]])s+=`<g transform="translate(${x} ${y}) scale(${k})"><path d="M0 -300 L110 0 H-110 Z" fill="#8FA9D8"/><path d="M0 -300 L45 -180 Q0 -160 -45 -180 Z" fill="#fff"/></g>`;
 // cosy house with warm windows
 s+=`<g transform="translate(230 1230)"><rect x="-190" y="-270" width="380" height="270" fill="#E98A6B" stroke="${C.ink}" stroke-width="7"/><path d="M-240 -250 L0 -440 L240 -250 Z" fill="#7A4A8C" stroke="${C.ink}" stroke-width="7" stroke-linejoin="round"/><path d="M-250 -238 Q-240 -285 -200 -290 L0 -450 L200 -290 Q240 -285 250 -238 Q215 -215 190 -240 Q150 -215 120 -245 Q60 -215 0 -245 Q-60 -215 -120 -245 Q-150 -215 -190 -240 Q-215 -215 -250 -238 Z" fill="#fff" stroke="${C.ink}" stroke-width="6"/><rect x="100" y="-470" width="56" height="110" fill="#C96C52" stroke="${C.ink}" stroke-width="6"/>${[-110,110].map(x=>`<rect x="${x-48}" y="-180" width="96" height="96" rx="8" fill="#FFE27A" stroke="${C.ink}" stroke-width="7"/><path d="M${x} -180 v96 M${x-48} -132 h96" stroke="${C.ink}" stroke-width="5"/>`).join('')}<path d="M-42 0 V-120 Q0 -165 42 -120 V0 Z" fill="#3FA7A0" stroke="${C.ink}" stroke-width="7"/></g>`;
 for(let k=0;k<3;k++){const q=((t*.35+k/3)%1);s+=`<circle cx="${358+Math.sin(q*5)*20}" cy="${750-q*190}" r="${18+q*34}" fill="#fff" opacity="${.7*(1-q)}"/>`}
 s+=`<path d="M-700 1330 Q-100 1230 400 1270 Q900 1200 1800 1290 V2700 H-700 Z" fill="${C.hill2}"/>`;
 for(let k=-5;k<16;k++)s+=`<path d="M${k*120} 1360 V1235 L${k*120+30} 1205 L${k*120+60} 1235 V1360 Z" fill="#fff" stroke="#B9A8DE" stroke-width="6"/>`;s+=`<path d="M-700 1290 H1900" stroke="#B9A8DE" stroke-width="24"/><path d="M-700 1290 H1900" stroke="#fff" stroke-width="13"/>`;
 s+=`<path d="M-700 1400 Q200 1330 700 1380 Q1200 1340 1900 1390 V2800 H-700 Z" fill="${C.snow}"/>`;
 for(const [x,y,w] of [[120,1520,150],[820,1480,190],[460,1840,240],[960,1880,170],[60,1800,120]])s+=`<path d="M${x-w} ${y} Q${x} ${y+26} ${x+w} ${y}" fill="none" stroke="${C.sh}" stroke-width="12" stroke-linecap="round"/>`;
 return s+snowfall(t,wind)}
const snowfall=(t,wind=60)=>{let o='';for(let k=0;k<30;k++){const v=90+rnd(k+2)*120,x=((rnd(k)*1480-t*wind*(.6+rnd(k+4)))%1480+1480)%1480-200,y=(rnd(k+7)*2100+t*v)%2100;o+=`<circle cx="${x}" cy="${y}" r="${5+rnd(k+1)*9}" fill="#fff" opacity=".92"/>`}return o};
const gust=(u,a,d=.9)=>{const q=(u-a)/d;if(q<0||q>1)return'';return [0,1,2].map(k=>`<path d="M${1150-q*1500-k*90} ${760+k*230} q110 -50 200 0 t200 0" fill="none" stroke="#fff" stroke-width="13" stroke-linecap="round" opacity="${Math.sin(PI*q)*.9}"/>`).join('')};
// ---------- the little tree. Origin: bottom centre, about 880 tall. shiver 0..1. scarf 0..2 turns, hat, mitL, mitR, jump (0..1 jumper on)
const FIR_E=[[-55,-572],[55,-572]];
function fir(x,y,t,o={}){const s=o.s||1,sh=o.shiver||0,j=Math.sin(t*62)*9*sh,r=Math.sin(t*47)*2.2*sh+(o.rot||0),sq=o.sq||1;const J=o.jumper,dec=o.dec!==false;let g='';
 const arm=(d,wave=0)=>{const hx=d*300,hy=-420-wave*90;const p=`M${d*120} -330 Q${d*220} -330 ${hx} ${hy}`;return J?tube(p,96,C.jump)+`<path d="${p}" pathLength="100" stroke-dasharray="7 9" stroke-dashoffset="0" stroke="${C.jump2}" stroke-width="96" fill="none" opacity=".0"/>`:tube(p,52,C.fir)+[.45,.7].map(q=>`<path d="M${d*(120+180*q)} ${-335-60*q} l${d*14} -44 M${d*(120+180*q)} ${-335-60*q} l${d*30} 34" stroke="${C.fir2}" stroke-width="12" stroke-linecap="round"/>`).join('')};
 const wv=o.wave||0;
 g+=`<rect x="-44" y="-110" width="88" height="112" rx="8" fill="#9A6240" stroke="${C.ink}" stroke-width="7"/>`;
 g+=arm(-1,o.waveL||0)+arm(1,wv);
 const tier=(b,w,h)=>`<path d="M0 ${b-h} C${w*.35} ${b-h*.55} ${w*.6} ${b-h*.3} ${w} ${b} Q${w*.75} ${b+34} ${w*.5} ${b+6} Q${w*.25} ${b+40} 0 ${b+8} Q${-w*.25} ${b+40} ${-w*.5} ${b+6} Q${-w*.75} ${b+34} ${-w} ${b} C${-w*.6} ${b-h*.3} ${-w*.35} ${b-h*.55} 0 ${b-h} Z" fill="${C.fir}" stroke="${C.ink}" stroke-width="8" stroke-linejoin="round"/><path d="M${-w*.55} ${b-24} q${w*.2} 20 ${w*.36} -2 M${w*.2} ${b-24} q${w*.2} 20 ${w*.36} -2" fill="none" stroke="${C.fir2}" stroke-width="10" stroke-linecap="round"/>`;
 g+=tier(-90,250,330)+tier(-270,212,320);
 const ball=(a,b,c,R=24)=>`<circle cx="${a}" cy="${b}" r="${R}" fill="${c}" stroke="${C.ink}" stroke-width="6"/><circle cx="${a-R*.33}" cy="${b-R*.33}" r="${R*.26}" fill="#fff" opacity=".85"/>`;
 if(dec&&!J)g+=ball(-150,-120,C.gold)+ball(130,-125,C.blue)+ball(-10,-170,C.red)+ball(-95,-290,'#FF8FB8')+ball(105,-300,C.gold)+`<path d="M-170 -210 Q0 -130 175 -215" fill="none" stroke="${C.gold}" stroke-width="13" stroke-dasharray="4 15" stroke-linecap="round"/>`;
 if(J){// Papa's big blue jumper with cream stripes and a tree-shaped fit
  g+=`<path d="M-150 -440 C-190 -380 -215 -250 -236 -96 Q0 -40 236 -96 C215 -250 190 -380 150 -440 Q0 -400 -150 -440 Z" fill="${C.jump}" stroke="${C.ink}" stroke-width="8" stroke-linejoin="round"/>`;
  g+=`<path d="M-187 -330 Q0 -290 187 -330 L197 -285 Q0 -245 -197 -285 Z" fill="${C.jump2}"/><path d="M-207 -235 Q0 -195 207 -235 L215 -190 Q0 -150 -215 -190 Z" fill="${C.jump2}"/>`;
  g+=[-120,-40,40,120].map((a,k)=>`<path d="M${a-22} ${-258-Math.abs(a)*.1} l22 -22 l22 22 l-22 22 Z" fill="${C.red}" transform="translate(0 0)"/>`).join('');
  g+=`<path d="M-233 -118 Q0 -62 233 -118" fill="none" stroke="#2A4799" stroke-width="12"/>`;
  for(const d of [-1,1]){const w=d<0?(o.waveL||0):wv,hx=d*300,hy=-420-w*90;g+=`<path d="M${d*150} -400 Q${d*180} -350 ${d*165} -290" fill="none" stroke="#2A4799" stroke-width="8"/><path d="M${hx-d*34} ${hy+18+w*26} l${d*-4} 0" stroke="${C.jump2}" stroke-width="84" stroke-linecap="butt" transform="rotate(${-d*(28+w*20)} ${hx-d*34} ${hy+18})" opacity="0"/>`}}
 g+=tier(-450,166,370);
 // two baubles and a garland happen to make a happy face
 const bl=((t*.4+.5)%1)<.05;
 g+=FIR_E.map(([a,b])=>bl?`<path d="M${a-24} ${b} q24 18 48 0" ${oo(8)} fill="none"/>`:`<circle cx="${a}" cy="${b}" r="29" fill="#fff" stroke="${C.ink}" stroke-width="7"/><circle cx="${a+(o.gx||0)}" cy="${b+3}" r="14" fill="${C.ink}"/><circle cx="${a-5+(o.gx||0)}" cy="${b-3}" r="5" fill="#fff"/>`).join('')+ball(0,-535,C.red,17);
 g+=sh>.3?`<path d="M-52 -492 q13 -20 26 0 t26 0 t26 0 t26 0" fill="none" stroke="${C.ink}" stroke-width="20" stroke-linecap="round"/><path d="M-52 -492 q13 -20 26 0 t26 0 t26 0 t26 0" fill="none" stroke="${C.gold}" stroke-width="10" stroke-linecap="round"/>`:`<path d="M-56 -506 Q0 -446 56 -506" fill="none" stroke="${C.ink}" stroke-width="20" stroke-linecap="round"/><path d="M-56 -506 Q0 -446 56 -506" fill="none" stroke="${C.gold}" stroke-width="10" stroke-linecap="round"/>`;
 if(!o.hat)g+=star(0,-835,44,Math.sin(t*3)*6,'#FFD23F');
 // scarf turns (each 0..1 reveals from left to right)
 const sc=o.scarf||0;[[-418,150],[-372,172]].forEach(([b,w],k)=>{const q=cl(sc-k);if(q<=0)return;g+=`<path d="M${-w} ${b-16} Q0 ${b+44} ${w} ${b-16}" pathLength="100" stroke-dasharray="${q*100} 300" fill="none" stroke="${C.ink}" stroke-width="60" ${q>=1?'stroke-linecap="round"':''}/><path d="M${-w} ${b-16} Q0 ${b+44} ${w} ${b-16}" pathLength="100" stroke-dasharray="${q*100} 300" fill="none" stroke="${C.red}" stroke-width="47" ${q>=1?'stroke-linecap="round"':''}/><path d="M${-w} ${b-16} Q0 ${b+44} ${w} ${b-16}" pathLength="100" stroke-dasharray="${q*100} 300" fill="none" stroke="#fff" stroke-width="8"/>`});
 if(sc>=2)g+=`<g transform="rotate(${Math.sin(t*5)*7-(sh*8)} 90 -370)"><path d="M62 -385 h58 l14 170 h-66 Z" fill="${C.red}" stroke="${C.ink}" stroke-width="7" stroke-linejoin="round"/><path d="M66 -262 h64" stroke="#fff" stroke-width="10"/><path d="M76 -214 v26 M96 -214 v26 M118 -214 v26" stroke="${C.red}" stroke-width="9" stroke-linecap="round"/></g>`;
 if(o.hat)g+=hatS(0,-742,1,Math.sin(t*4)*3);
 for(const [d,m,w] of [[-1,o.mitL,o.waveL||0],[1,o.mitR,wv]])if(m)g+=mitten(d*308,-432-w*90,d*(34),d);
 return (o.shadow===false?'':`<ellipse cx="${x}" cy="${y+4}" rx="${230*s}" ry="${28*s}" fill="#6B55A8" opacity=".25"/>`)+`<g transform="translate(${x+j*s} ${y-(o.up||0)}) rotate(${r}) scale(${s*(2-sq)} ${s*sq})">${g}</g>`+(sh>.3&&o.marks!==false?[-1,1].map(d=>[0,1].map(k=>`<path d="M${x+d*(235+k*36)*s} ${y-(660-k*20)*s} q${d*20} 28 0 56 t0 56" fill="none" stroke="#7B62C4" stroke-width="${9*s+2}" stroke-linecap="round"/>`).join('')).join(''):'')}
const hatS=(x,y,s=1,r=0)=>`<g transform="translate(${x} ${y}) rotate(${r}) scale(${s})"><path d="M-104 0 C-104 -150 -50 -190 0 -190 C50 -190 104 -150 104 0 Z" fill="#F2569B" stroke="${C.ink}" stroke-width="8"/><path d="M-98 -58 l28 -26 l28 26 l28 -26 l28 26 l28 -26 l28 26 l28 -26" fill="none" stroke="#fff" stroke-width="11" stroke-linejoin="round" transform="translate(0 -14)"/><rect x="-118" y="-34" width="236" height="56" rx="26" fill="#FFE1EE" stroke="${C.ink}" stroke-width="8"/><circle cx="0" cy="-204" r="38" fill="#FFE1EE" stroke="${C.ink}" stroke-width="8"/></g>`;
const mitten=(x,y,r=0,d=1,s=1)=>`<g transform="translate(${x} ${y}) rotate(${r}) scale(${d*s} ${s})"><path d="M-34 24 L-38 -40 C-38 -96 38 -96 38 -40 L36 24 Z" fill="#F2569B" stroke="${C.ink}" stroke-width="7"/><path d="M-34 -8 C-70 -14 -74 -54 -48 -54 C-34 -54 -34 -36 -30 -26" fill="#F2569B" stroke="${C.ink}" stroke-width="7"/><rect x="-44" y="14" width="88" height="32" rx="14" fill="#FFE1EE" stroke="${C.ink}" stroke-width="7"/></g>`;
// Papa's jumper as a loose garment, origin at the middle
const jumperS=(x,y,s,r=0,flap=0)=>`<g transform="translate(${x} ${y}) rotate(${r}) scale(${s})">${[-1,1].map(d=>tube(`M${d*110} -110 Q${d*200} ${-110+flap*d*20} ${d*250} ${10+flap*60}`,88,C.jump)).join('')}<path d="M-130 -160 Q0 -110 130 -160 L170 170 Q0 210 -170 170 Z" fill="${C.jump}" stroke="${C.ink}" stroke-width="9" stroke-linejoin="round"/><path d="M-143 -50 Q0 -15 143 -50 L149 0 Q0 35 -149 0 Z M-157 62 Q0 97 157 62 L162 108 Q0 145 -162 108 Z" fill="${C.jump2}"/><path d="M-62 -146 Q0 -86 62 -146" fill="none" stroke="#2A4799" stroke-width="16" stroke-linecap="round"/></g>`;
// ---------- cast
const bk=t=>((t*.43+.5)%1)<.05;
const K=(p,t)=>krishi2({S:KS,Y:G,talk:talk('k',t),...p,closed:p.closed||(!p.oh&&!p.happyEyes&&!p.laugh&&!p.sad&&bk(t))});
const Kd=(p,t)=>krishiS({S:KS,Y:G,talk:talk('k',t),...p,closed:p.closed||bk(t)});
const Pp=(p,t)=>papa({s:.7,talk:talk('p',t),closed:((t*.39+.2)%1)<.05,...p});
const breath=(u,x,y,d=1)=>{const q=(u*1.1)%1;return `<g opacity="${.75*(1-q)}"><circle cx="${x+d*q*70}" cy="${y-q*20}" r="${10+q*24}" fill="#fff"/><circle cx="${x+d*(q*70+24)}" cy="${y-q*20-12}" r="${6+q*15}" fill="#fff"/></g>`};
const brr=(x,y,sc=1)=>[-1,1].map(d=>[0,1].map(k=>`<path d="M${x+d*(205+k*34)*sc} ${y+k*18} q${d*18} 26 0 52 t0 52" fill="none" stroke="#7B62C4" stroke-width="10" stroke-linecap="round"/>`).join('')).join('');
// Papa dressed as the tree: gold tinsel over his shirt, baubles from ears and hands, star on top. Nothing covers his face.
function papaTree(p,t,q=1){const s=p.s||.7,X=p.x,Y=(p.y||G)-(p.jump||0),L=(a,b)=>[X+a*s,Y+b*s];const tin=(a,b,c,d,e,f)=>{const P=`M${X+a*s} ${Y+b*s} Q${X+c*s} ${Y+d*s} ${X+e*s} ${Y+f*s}`;let o=`<path d="${P}" fill="none" stroke="${C.ink}" stroke-width="${54*s}" stroke-dasharray="${2*s} ${22*s}" stroke-linecap="round"/><path d="${P}" fill="none" stroke="${C.ink}" stroke-width="${44*s}"/><path d="${P}" fill="none" stroke="${C.gold}" stroke-width="${44*s}" stroke-dasharray="${2*s} ${22*s}" stroke-linecap="round"/><path d="${P}" fill="none" stroke="${C.gold}" stroke-width="${30*s}"/><path d="${P}" fill="none" stroke="#FFF3B0" stroke-width="${9*s}" stroke-dasharray="${9*s} ${20*s}"/>`;return o};
 let o=tin(-172,-925,0,-800,174,-930)+tin(-176,-770,0,-640,176,-775)+tin(-178,-620,0,-500,178,-625);
 const B=(x,y,c,R=30)=>`<path d="M${x} ${y-R*2} V${y-R}" stroke="${C.ink}" stroke-width="5"/><circle cx="${x}" cy="${y}" r="${R}" fill="${c}" stroke="${C.ink}" stroke-width="6"/><circle cx="${x-R*.33}" cy="${y-R*.33}" r="${R*.27}" fill="#fff" opacity=".85"/>`;
 const sw=Math.sin(t*6)*5;
 const [e1x,e1y]=L(-172,-1130),[e2x,e2y]=L(166,-1158);o+=B(e1x+sw,e1y,C.red,24)+B(e2x+sw,e2y,C.blue,24);
 [[-60,-845,C.red],[70,-700,'#FF8FB8'],[-80,-560,C.blue]].forEach(([a,b,c])=>{const [x,y]=L(a,b);o+=`<circle cx="${x}" cy="${y+26}" r="22" fill="${c}" stroke="${C.ink}" stroke-width="6"/><circle cx="${x-7}" cy="${y+19}" r="6" fill="#fff" opacity=".85"/>`});
 for(const [d,c] of [['L',C.gold],['R',C.red]]){const [x,y]=papaHand({y:G,s,...p},d);o+=B(x+sw,y+78,c,30)}
 const [sx,sy]=L(0,-1548);o+=star(sx,sy,58,Math.sin(t*5)*8,'#FFD23F');return o}
function draw(t,s,u){const i=TL.indexOf(s);let o='',z=1,cx=540,cy=1250,fg='',wind=60;
 if(i===0){// hook: the little tree shivers and chatters; Krishi races round and round it with a long red scarf
  o+=yard(t,260)+gust(u,.0,1.0)+gust(u,1.5,1.1);const TX=540,ph=u*4.3-.95,X=TX+Math.sin(ph)*285,front=Math.cos(ph)>0,dir=Math.cos(ph)>0?1:-1,Yk=1690+Math.cos(ph)*95;
  const sc=Math.min(2,.35+u*.8);const k={X,Y:Yk,S:front?.5:.44,dir,...runS(u,2.7),aN:80,bN:112,talk:talk('k',t),gx:0};
  const [hx,hy]=palmS({...k},'N');const ax=TX+(front?-1:1)*-Math.sin(ph)*0+(X>TX?150:-150),ay=1700-395;
  const line=`<path d="M${ax} ${ay} Q${(ax+hx)/2} ${Math.max(ay,hy)+50+Math.sin(u*20)*14} ${hx} ${hy}" fill="none" stroke="${C.ink}" stroke-width="58" stroke-linecap="round"/><path d="M${ax} ${ay} Q${(ax+hx)/2} ${Math.max(ay,hy)+50+Math.sin(u*20)*14} ${hx} ${hy}" fill="none" stroke="${C.red}" stroke-width="45" stroke-linecap="round"/><path d="M${ax} ${ay} Q${(ax+hx)/2} ${Math.max(ay,hy)+50+Math.sin(u*20)*14} ${hx} ${hy}" fill="none" stroke="#fff" stroke-width="8"/>`;
  o+=[-1,1].map(d=>[0,1].map(k=>`<path d="M${TX+d*(250+k*36)} ${1010+k*20} q${d*20} 28 0 56 t0 56" fill="none" stroke="#7B62C4" stroke-width="11" stroke-linecap="round"/>`).join('')).join('');const T=fir(TX,1700,t,{shiver:1,marks:false,scarf:sc,gx:Math.sin(ph)*9});const KK=Kd(k,t);
  o+=front?T+line+KK:line+KK+T;
  z=lerp(1.04,1.0,sm(u/2.6));cx=540;cy=1195}
 else if(i===1){// the chain grows: hat flies up on to the top, then two mittens pop on to the branches; still shivering
  o+=yard(t,140)+gust(u,2.6,.9);const TX=690,TS=1,on=u>.75,m1=u>2.02,m2=u>2.38;
  const k={X:270,Y:1760,...keys(u,[[0,{aL:30,bL:40,aR:60,bR:110,hL:4,hR:4,gx:16}],[.22,{aL:40,bL:60,aR:150,bR:165,hL:10,kL:-14,hR:10,kR:-14,gx:16,laugh:true},.16],[1.15,{aL:40,bL:100,aR:45,bR:105,hL:4,hR:4,gx:14,happyEyes:true},.25],[1.65,{aL:150,bL:165,aR:150,bR:165,hL:12,kL:-16,hR:12,kR:-16,gx:18,laugh:true},.16],[2.75,{aL:60,bL:110,aR:60,bR:110,hL:4,hR:4,gx:18,mood:'worry',oh:true},.25]]),jump:hops(u,[.2],110,.55)+hops(u,[1.6],120,.6)};
  const sq=1-(u>.72&&u<1.0?Math.sin((u-.72)/.28*PI)*.09:0);
  o+=fir(TX,1700,t,{s:TS,shiver:u<.7?.7:u>2.7?.9:.25,scarf:2,hat:on,mitL:m1,mitR:m2,gx:-10,sq,waveL:u>2.0&&u<2.3?.3:0,wave:u>2.36&&u<2.66?.3:0});
  o+=K(k,t);const [hx,hy]=palm({S:KS,...k},'R');
  if(u<.24)fg+=hatS(hx,hy+10,.8,-10);else if(!on){const q=(u-.24)/.51,[a,b]=arc(q,hx,hy,TX,958,150);fg+=hatS(a,b,lerp(.8,1,q),q*360-0)}
  if(u>1.15&&u<1.68){const [lx,ly]=palm({S:KS,...k},'L');fg+=mitten(lx,ly-20,-10,1,.9)+mitten(hx,hy-20,10,-1,.9)}
  if(u>=1.68&&!m1){const q=(u-1.68)/.34,[a,b]=arc(q,hx,hy,TX-308,1262,190);fg+=mitten(a,b,q*330,-1)}
  if(u>=1.85&&!m2){const q=(u-1.85)/.53,[a,b]=arc(q,hx,hy,TX+308,1262,330);fg+=mitten(a,b,q*390,1)}
  fg+=burst(u-.74,TX,930,7,180,['#fff','#FFD23F','#F2569B'])+burst(u-2.02,TX-308,1240,6,130,['#fff','#F2569B'])+burst(u-2.38,TX+308,1240,6,130,['#fff','#F2569B']);
  z=1.04;cx=560;cy=1195}
 else if(i===2){// close-up: her very serious thinking face, the tree still chattering behind her; then an idea
  o+=yard(t)+fir(810,1660,t,{s:.86,shiver:u<2?1:.6,scarf:2,hat:1,mitL:1,mitR:1,gx:-10});wind=160;
  const k={X:420,Y:1760,...keys(u,[[0,{aL:20,bL:20,aR:100,bR:150,hL:4,hR:4,gx:18,mood:'worry',tilt:4}],[.75,{aL:20,bL:20,aR:60,bR:150,hL:4,hR:4,gx:-14,gy:-9,mood:'cross',tilt:-9},.22],[1.35,{aL:30,bL:30,aR:152,bR:172,hL:4,hR:4,gx:0,laugh:true,tilt:4},.16]]),jump:hops(u,[1.35],50,.45)};
  o+=K(k,t);if(u>1.35)fg+=star(690,1010,34*backE(cl((u-1.35)/.2))+1,u*60,'#FFD23F')+burst(u-1.35,690,1010,6,110,['#FFD23F','#fff']);
  z=lerp(1.62,1.7,sm(u/2.2));cx=500;cy=1180}
 else if(i===3){// she races back with Papa's enormous jumper, throws it, and it lands on the tree with a flump. The shivering stops.
  o+=yard(t);wind=60;const TX=700,on=u>=1.65;const run=u<1.1;const X=run?lerp(-260,270,sm(u/1.1)*.4+u/1.1*.6):270;
  const sq=on?1-Math.max(0,Math.sin((u-1.65)*13))*Math.exp(-(u-1.65)*5)*.16:1;
  o+=fir(TX,1700,t,{shiver:on?0:.9,scarf:2,hat:1,mitL:1,mitR:1,jumper:on,gx:on?-6:-11,sq,wave:u>2.3?.5+Math.sin(u*12)*.4:0});
  if(run){const k={X,Y:1760,dir:1,...runS(u,2.7),ta:4,aN:128,bN:150,aF:132,bF:154};o+=jumperS(X+30,1760-760-Math.abs(Math.sin(u*15))*18,.95,Math.sin(u*15)*5,Math.sin(u*15));o+=Kd(k,t)}
  else{const k={X,Y:1760,...keys(u-1.1,[[0,{aL:146,bL:172,aR:146,bR:172,hL:8,hR:8,gx:14}],[.12,{aL:60,bL:70,aR:100,bR:95,hL:4,hR:14,kR:-10,gx:18,lean:8,oh:true},.14],[.95,{aL:92,bL:150,aR:92,bR:150,hL:6,hR:6,gx:14,happyEyes:true,tilt:8},.25]]),jump:hops(u,[1.1],70,.4)+hops(u,[2.1],50,.45)};o+=K(k,t);
   if(!on){const q=(u-1.1)/.55,[a,b]=arc(q,X+20,985,TX,1400,300);fg+=jumperS(a,b,lerp(.95,1.35,q),Math.sin(q*PI)*18,Math.sin(q*9))}}
  if(on)fg+=puff(u-1.65,TX,1690)+drops(u-1.66,TX,1000,10,420,'#fff',1.3);
  if(u>2.1)for(let k=0;k<3;k++){const q=((u-2.1)*.7+k*.33)%1;fg+=`<path transform="translate(${TX+150+k*40+Math.sin(q*6)*14} ${1010-q*120}) scale(${.5+q*.5})" d="M0 30 C-44 0 -30 -34 0 -12 C30 -34 44 0 0 30 Z" fill="#FF6F91" stroke="${C.ink}" stroke-width="7" opacity="${1-q}"/>`}
  z=1.04;cx=560;cy=1195}
 else if(i===4){// Papa tiptoes out in only his shirt, shivering; leans next to the tree... which waves with his own sleeve
  o+=yard(t);const sh=Math.sin(u*46)*3.2;const px=lerp(1120,770,sm(u/.9));const see=u>2.35;
  o+=fir(300,1640,t,{s:.98,scarf:2,hat:1,mitL:1,mitR:1,jumper:1,gx:see&&u<3.2?12:Math.sin(u*2)*8,wave:(u>1.9&&u<3.0)?.5+Math.sin(u*14)*.45:0});
  const p={x:px+sh,y:1700,s:.64,...keys(u,[[0,{aL:44,bL:-108,aR:44,bR:-108}],[1.0,{aL:100,bL:120,aR:100,bR:120},.25],[1.9,{aL:44,bL:-108,aR:44,bR:-108},.25],[2.4,{aL:120,bL:150,aR:120,bR:150},.15],[3.3,{aL:44,bL:-108,aR:44,bR:-108},.3]]),X:undefined,Y:undefined,S:undefined,hL:3+Math.max(0,Math.sin(u*14))*(u<.9?14:0),hR:3+Math.max(0,-Math.sin(u*14))*(u<.9?14:0),gx:see?-16:u>1.0?14:-6,tilt:see?-6:0,oh:see&&u<3.0,mood:see?'':'worry',jump:u<.9?Math.abs(Math.sin(u*14))*12:hops(u,[2.4],46,.35)};
  o+=Pp(p,t)+(u<1||u>1.95&&u<2.3||u>3.4?brr(px,1010):'')+breath(u,px+50,1010);
  const k={X:560,Y:1850,S:.44,...keys(u,[[0,{aL:30,bL:30,aR:30,bR:30,hL:4,hR:4,gx:14,gy:-8}],[2.4,{aL:30,bL:30,aR:30,bR:30,hL:4,hR:4,gx:14,gy:-8,oh:true},.2],[3.05,{aL:112,bL:112,aR:40,bR:100,hL:4,hR:4,gx:8,happyEyes:true,tilt:6},.2],[4.0,{aL:100,bL:150,aR:100,bR:150,hL:6,hR:6,laugh:true},.2]]),jump:hops(u,[3.05,3.6],36,.4)};
  o+=K(k,t);z=lerp(1.0,1.05,sm(u/4.8));cx=lerp(545,535,sm(u/4));cy=1195}
 else if(i===5){// close-up: Krishi notices Papa's chattering, hands to cheeks: Papa is cold too! Then a wonderful idea
  const sh=Math.sin(u*46)*4;o+=yard(t)+Pp({x:850+sh,y:1700,s:.64,aL:44,bL:-108,aR:44,bR:-108,mood:'worry',closed:Math.sin(u*5)>.5,gx:-12},t)+brr(850,1010,.95)+breath(u,900,1010);
  const k={X:410,Y:1790,...keys(u,[[0,{aL:30,bL:30,aR:30,bR:30,hL:4,hR:4,gx:18,gy:-8}],[.18,{aL:112,bL:152,aR:112,bR:152,hL:4,hR:4,gx:18,gy:-6,mood:'worry',tilt:5},.16],[1.75,{aL:30,bL:30,aR:152,bR:172,hL:4,hR:4,laugh:true,tilt:-4},.15]]),jump:hops(u,[1.75],60,.45)};
  o+=K(k,t);if(u>1.75)fg+=burst(u-1.75,680,1060,8,150,['#FFD23F','#fff']);z=lerp(1.45,1.52,sm(u/2.3));cx=520;cy=1195}
 else if(i===6){// tinsel tornado round Papa, then pop: Papa is the Christmas tree. Signature tune.
  o+=yard(t);const PX=560,done=u>1.12;
  const p={x:PX+(done?0:Math.sin(u*40)*3),y:1700,s:.66,...(done?{aL:62,bL:84+Math.sin(u*5)*4,aR:62,bR:84+Math.sin(u*5+1)*4,oh:u<1.75,laugh:u>3.2,happyEyes:false,gy:u<1.75?-8:0,jump:hops(u,[1.12,3.2],40,.4)}:{aL:120,bL:150,aR:120,bR:150,oh:true,gx:Math.sin(u*12)*12})};
  const th=u*11,X=PX+Math.sin(th)*300,fr=Math.cos(th)>0;
  if(!done){const k={X,Y:1720+Math.cos(th)*90,S:fr?.48:.42,dir:fr?1:-1,...runS(u,3),aN:88,bN:110};const swirl=(front)=>{let w='';for(let r=0;r<5;r++){const y=1700-230-r*150,rx=230+18*r,q=cl(u/1.0*5-r+.6);if(q<=0)continue;w+=`<path d="M${PX-rx} ${y} A${rx} 52 0 0 ${front?0:1} ${PX+rx} ${y}" fill="none" stroke="${C.ink}" stroke-width="36" pathLength="100" stroke-dasharray="${q*100} 200"/><path d="M${PX-rx} ${y} A${rx} 52 0 0 ${front?0:1} ${PX+rx} ${y}" fill="none" stroke="${C.gold}" stroke-width="25" pathLength="100" stroke-dasharray="${q*100} 200"/>`}return w};
   // the front of the swirl stays below his face
   o+=(fr?'':Kd(k,t))+swirl(false)+Pp(p,t)+`<clipPath id="lowS"><rect x="0" y="1060" width="1200" height="900"/></clipPath><g clip-path="url(#lowS)">${swirl(true)}</g>`+(fr?Kd(k,t):'')}
  else{o+=Pp(p,t)+papaTree(p,t);const k={X:230,Y:1790,S:.45,...keys(u-1.12,[[0,{aL:150,bL:168,aR:150,bR:168,hL:14,kL:-18,hR:14,kR:-18,laugh:true}],[1.0,{aL:60,bL:115,aR:112,bR:112,hL:5,hR:5,gx:14,happyEyes:true,tilt:6},.25],[2.0,{aL:92,bL:150,aR:92,bR:150,hL:6,hR:6,laugh:true},.2]]),jump:hops(u,[1.15,1.75,3.1],60,.45)};o+=K(k,t);
   fg+=burst(u-1.12,PX,1150,12,430,['#FFD23F','#fff','#E23B4A','#3F7FE0'])}
  z=done?lerp(1.12,1.04,sm((u-1.12)/2.2)):1.0;cx=lerp(540,520,cl(u-1.12));cy=1150}
 else{// two trees side by side: the warm tree and Papa. A little bird lands on Papa's hand; Krishi hugs his leg; snow flumps off the hat
  o+=yard(t);const wv=.5+Math.sin(u*9)*.4;
  o+=fir(250,1640,t,{s:.9,scarf:2,hat:1,mitL:1,mitR:1,jumper:1,gx:10,wave:wv});
  const p={x:705,y:1700,s:.64,aL:34,bL:44,aR:62,bR:88+Math.sin(u*9)*3,laugh:u>.3,oh:u<=.3,gx:u<1.2?14:-8,tilt:Math.sin(u*3)*3,jump:0};
  o+=Pp(p,t)+papaTree(p,t);const [bx,by]=papaHand(p,'R');const q=cl(u/.45);const [ax,ay]=arc(q,1180,820,bx-6,by-36,60);
  fg+=birdie({x:ax,y:ay,s:.72,dir:-1,c:'#FF7F6E',w:'#D94F5C',wing:q<1?Math.sin(u*50)*40:Math.max(0,Math.sin(u*12))*18,beak:u>.5&&Math.sin(u*14)>0?1:0,legs:q>=1?1:0});
  const k={X:530,Y:1810,S:.46,...keys(u,[[0,{aL:60,bL:30,aR:96,bR:80,hL:4,hR:4,laugh:true,lean:6,gx:12}],[.35,{aL:35,bL:20,aR:84,bR:66,hL:4,hR:4,happyEyes:true,lean:9,tilt:9},.25]]),jump:hops(u,[.05,1.45],34,.4)};
  o+=K(k,t);z=lerp(1.0,1.05,sm(u/2.4));cx=lerp(540,560,sm(u/2.4));cy=1195}
 return cam(cx,cy,z,0,o+fg)+wipe(s,u,i)}
// transition: a soft swirl of lilac snow (under half a second)
function wipe(s,u,i){if(i===4&&0)return'';const e=s.d-u,last=TL.indexOf(s)===TL.length-1;const q=e<.13&&!last?1-e/.13:u<.13&&i?1-u/.13:0;if(q<=0)return'';let w='';for(let k=0;k<16;k++){const a=k*.9;w+=`<circle cx="${540+Math.cos(a)*(900-q*560)*(.5+rnd(k)*.6)}" cy="${960+Math.sin(a)*(1300-q*700)*(.5+rnd(k+3)*.6)}" r="${q*(190+rnd(k+9)*170)}" fill="${k%3?'#fff':'#E4DAFA'}"/>`}return w}

const big=(txt,y,fs,c)=>`<text x="540" y="${y}" text-anchor="middle" font-family="Poppins, sans-serif" font-weight="800" font-size="${fs}" fill="${c}" stroke="#1d1013" stroke-width="${fs*.2}" paint-order="stroke" stroke-linejoin="round">${txt}</text>`;
function cov(t){const p={x:735,y:1790,s:.8,aL:36,bL:50,aR:44,bR:60,oh:true,gx:-14,gy:4,mood:'worry'};
 const k={X:330,Y:1850,S:.72,aL:100,bL:150,aR:112,bR:128,hL:6,hR:6,laugh:true,gx:14,gy:-6,tilt:-4};
 return cam(540,960,1,0,yard(.4,0)+Pp(p,.6)+papaTree(p,.3)+krishi2({...k}))+big('PAPA IS',330,150,'#fff')+big('THE TREE!',480,150,'#FFD23F')}
const FILM={w:1080,h:1920,fps:30,audio:{},shots:[{d:1,vo:[],sfx:[]}],draw:cov};