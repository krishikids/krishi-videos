// KG-018 WILL MAMA EVER FINISH THIS COOKIE? Bite 1 of 10: "The Walking Armchair"
// An armchair under the patchwork blanket tiptoes across the room on two bare feet. Krishi feeds it a banana; a hand pushes it back out. Tired Papa
// sits down: "New chair?" "Oof!" The chair stands up, and the blanket slides off Mama, the cookie safe in the air: one bite gone, nine to go.
// Then the sofa tiptoes away too. Structure: a chain (stared at, fed, sat on, uncovered). Ending: running joke returns. Never reuse the story.
const G=1800,KS=.5;FIT='melon';HAIR='pig';BPM=138;
const shots=[
{d:2.6,title:'Feet',music:'play',vo:[[.62,'The chair has *feet!*','k',.97]],sfx:[[0,'tip'],[.02,'boing'],[.22,'tip'],[.44,'tip'],[.66,'tip'],[.88,'tip'],[1.1,'tip'],[1.32,'tip'],[1.62,'boing']]},
{d:2.9,title:'Crunch',music:'sneak',vo:[[1.5,'Is the chair hungry?','k',.95]],sfx:[[.1,'rustle'],[.7,'crunch'],[.95,'munch']]},
{d:4.0,title:'Banana',music:'sneak',vo:[[2.75,'No banana?','k',.95]],sfx:[[.35,'swish'],[.75,'plop'],[1.0,'rustle'],[1.75,'patpat'],[2.35,'pop'],[2.55,'boing']]},
{d:4.0,title:'Papa sits',music:'sneak',vo:[[1.0,'Ah, new chair?','p',.95],[2.98,'Oof!','m',1.0]],sfx:[[.55,'flump'],[.62,'creak'],[2.95,'squish'],[3.4,'boing']]},
{d:4.8,title:'Mama',music:'stop',vo:[[2.92,'I asked for five minutes!','m',1.0]],sfx:[[.05,'strain'],[.35,'tip'],[.6,'tip'],[.85,'tip'],[1.1,'tip'],[1.35,'fallw'],[1.62,'whoosh'],[1.8,'thud'],[1.85,'pop']]},
{d:3.4,title:'Bite 1 of 10',music:'full',vo:[[1.5,'One bite.','m',1.0],[2.45,'Worth it.','m',1.0]],sfx:[[.12,'pop'],[.3,'twinkle']]},
{d:4.1,title:'Sofa',music:'play',vo:[[.1,'I will use the sofa.','p',1.0]],sfx:[[1.55,'tip'],[1.75,'tip'],[1.95,'tip'],[2.0,'thud'],[2.05,'boing'],[2.15,'tip'],[2.37,'tip'],[2.59,'tip'],[2.81,'tip'],[3.03,'tip'],[3.25,'tip'],[3.47,'tip'],[3.69,'tip']]}];
const C={ink:'#1d1013',wall:'#A5E3CD',wall2:'#B9ECDA',floor:'#A8644A',floor2:'#935540',rug:'#FFF0B8',rug2:'#F2A83B',sofa:'#FF9455',sofa2:'#E9743A',teal:'#17A2A2',ck:'#D9964F',ck2:'#5E351C',must:'#E9A93A',dark:'#3F2550'};
const PC=['#F2569B','#FFD23F','#4DB7E8','#7FCB5A','#FF8A3C','#B68CFF','#FFF3DC'];
const bk=(t,o=.4)=>((t*.43+o)%1)<.05;
const K=(p,t)=>krishi2({S:KS,Y:G,talk:talk('k',t),swL:Math.sin(t*6)*6,swR:Math.sin(t*6+1)*6,...p,closed:p.closed||(!p.oh&&!p.happyEyes&&!p.laugh&&!p.nb&&bk(t))});
const Kd=(p,t)=>krishiS({S:KS,Y:G,talk:talk('k',t),sw:Math.sin(t*7)*6,...p,closed:p.closed||bk(t)});
const P=(p,t)=>papa({s:.66,talk:talk('p',t),...p,closed:p.closed||(!p.oh&&!p.happyEyes&&!p.nb&&bk(t,.6))});
const MA=(p,t)=>mama({s:.68,talk:talk('m',t),...p,closed:p.closed||(!p.oh&&!p.happyEyes&&!p.nb&&bk(t,.2))});
const PU=(p,t)=>puppy({s:.6,blink:bk(t,.1),...p});
// ---------- patchwork cloth clipped to any shape
let PID=0;
function patch(d,ox=0,oy=0,sh=0,S=92){const id='pt'+(++PID);let q='';for(let r=-9;r<3;r++)for(let c=-6;c<7;c++){const col=PC[((r+20)*3+(c+60)*2)%7],X=c*S+ox,Y=r*S+oy,m=(r+c+60)%3;q+=`<rect x="${X}" y="${Y}" width="${S+1}" height="${S+1}" fill="${col}"/>`+(m===0?`<circle cx="${X+S/2}" cy="${Y+S/2}" r="15" fill="#fff" opacity=".75"/>`:m===1?`<path d="M${X} ${Y+S*.34} h${S} M${X} ${Y+S*.67} h${S}" stroke="#fff" stroke-width="9" opacity=".55"/>`:'')}
 for(let r=-9;r<4;r++)q+=`<path d="M-700 ${r*S+oy} H700" stroke="#fff" stroke-width="5" stroke-dasharray="14 10"/>`;for(let c=-6;c<8;c++)q+=`<path d="M${c*S+ox} -900 V300" stroke="#fff" stroke-width="5" stroke-dasharray="14 10"/>`;
 return `<clipPath id="${id}"><path d="${d}"/></clipPath><g clip-path="url(#${id})">${q}${sh?`<rect x="-900" y="-1000" width="1800" height="1400" fill="${C.dark}" opacity="${sh}"/>`:''}</g><path d="${d}" fill="none" ${Ik(9)}/>`}
const hem=(x0,x1,y,n,h=20)=>{let d='';const w=(x1-x0)/n;for(let k=0;k<n;k++)d+=` Q${x0+(k+.5)*w} ${y+h} ${x0+(k+1)*w} ${y}`;return d};
// two bare feet in mustard trouser legs, tiptoeing. a = walking phase (null = standing)
function toes(a,dx=104,top=-190){let o='';for(const [k,s] of [[0,-1],[1,1]]){const q=a==null?0:a+k*PI,up=a==null?0:Math.max(0,Math.sin(q))*44,fw=a==null?0:Math.cos(q)*34,r=a==null?0:18+Math.max(0,Math.sin(q))*18;const X=s*dx+fw;
 o+=`<path d="M${s*dx+fw*.4} ${top} L${X} ${-82-up}" stroke="${C.ink}" stroke-width="92" stroke-linecap="butt"/><path d="M${s*dx+fw*.4} ${top} L${X} ${-84-up}" stroke="${C.must}" stroke-width="76"/><g transform="translate(${X} ${-60-up}) rotate(${r}) scale(1.32)"><path d="M-26 -24 H26 L30 4 Q72 10 80 30 Q82 46 62 46 H-28 Q-40 44 -36 24 Z" fill="${skin}" ${Ik(8)}/><path d="M50 14 v12 M62 18 v12" ${Ik(5)}/></g>`}return o}
// ARMCHAIR under the blanket. (x,y) floor centre; layer 'b' back+seat, 'f' arms, '' both
function chair(x,y,o={}){const L=o.layer||'',sy=o.sy||1,b=(o.bul||0);let s='';
 if(L!=='f'){s+=`<ellipse cx="${x}" cy="${y+10}" rx="310" ry="34" fill="#3b2414" opacity=".25"/>`}
 s+=`<g transform="translate(${x} ${y-(o.up||0)}) rotate(${o.rot||0}) scale(${o.sx||1} ${sy})">`;
 if(L!=='f'){if(o.feet!==false)s+=toes(o.step??null);s+='<g transform="translate(0 -46)">';
  s+=patch(`M-216 -90 V-470 C-222 -590 -150 -640 0 ${-646-b*24} C150 -640 222 -590 216 -470 V-90 Z`,-46,20);
  s+=`<path d="M-190 -330 Q0 -372 190 -330 L196 -280 H-196 Z" fill="${C.dark}" opacity=".35"/>`;
  s+=patch(`M-196 -86 V${-300} Q0 ${-352-b*46} 196 ${-300} V-86${hem(196,-196,-86,5)} Z`,10,-14)+`<path d="M-190 -262 Q0 -296 190 -262" fill="none" stroke="${C.ink}" stroke-width="5" opacity=".5"/></g>`}
 if(L!=='b')s+='<g transform="translate(0 -46)">';if(L!=='b')for(const d of [-1,1]){const a=d<0?[-292,-176]:[176,292];s+=patch(`M${a[0]} -84 V-370 Q${a[0]} -430 ${(a[0]+a[1])/2} -430 Q${a[1]} -430 ${a[1]} -370 V-84${hem(a[1],a[0],-84,2)} Z`,d*30+(d<0?0:46),32,.06)}
 if(L!=='b')s+='</g>';return s+'</g>'}
// SOFA. on = blanket and feet
function sofa(x,y,on=0,step=null,o={}){let s=`<g transform="translate(${x} ${y-(o.up||0)}) rotate(${o.rot||0}) scale(${o.s||1})">`;
 if(on){s+=`<ellipse cx="0" cy="8" rx="400" ry="32" fill="#3b2414" opacity=".25"/>`+toes(step,140)+'<g transform="translate(0 -46)">'+patch(`M-330 -90 V-430 Q-330 -500 -250 -500 H250 Q330 -500 330 -430 V-90 Z`,-30,10)+patch(`M-310 -86 V-262 Q0 -290 310 -262 V-86${hem(310,-310,-86,7)} Z`,20,-20)+[-1,1].map(d=>patch(`M${d*300-62} -84 V-300 Q${d*300-62} -366 ${d*300} -366 Q${d*300+62} -366 ${d*300+62} -300 V-84${hem(d*300+62,d*300-62,-84,2)} Z`,d*20,30,.06)).join('')+'</g>'}
 else s+=`<rect x="-290" y="-400" width="580" height="330" rx="60" fill="${C.sofa}" ${Ik(8)}/><rect x="-300" y="-220" width="600" height="180" rx="36" fill="${C.sofa2}" ${Ik(8)}/><path d="M0 -216 V-46" ${Ik(6)}/>${[-1,1].map(d=>`<rect x="${d*320-54}" y="-300" width="108" height="280" rx="48" fill="${C.sofa}" ${Ik(8)}/>`).join('')}<rect x="-230" y="-330" width="120" height="112" rx="24" fill="#B68CFF" ${Ik(7)} transform="rotate(-9 -170 -270)"/>`;
 return s+'</g>'}
function room(t,noSofa,cu){let s=`<rect x="-900" y="-900" width="3000" height="2300" fill="${C.wall}"/>`;for(let k=-5;k<13;k++)for(let r=-4;r<10;r++)s+=`<circle cx="${k*170+(r%2?85:0)}" cy="${r*150}" r="13" fill="${C.wall2}"/>`;
 // window, sunny garden, pink curtains
 s+=`<g transform="translate(${cu?110:0} 95)"><rect x="690" y="720" width="290" height="330" rx="14" fill="#A9E3FF" stroke="#fff" stroke-width="26"/><clipPath id="wn"><rect x="690" y="720" width="290" height="330"/></clipPath><g clip-path="url(#wn)">${cloud(790+Math.sin(t*.3)*30,800,.42)}<path d="M660 1000 Q820 900 1010 980 V1060 H660 Z" fill="#7FCB5A"/></g><path d="M835 720 V1050 M690 885 H980" stroke="#fff" stroke-width="13"/><path d="M640 700 H1030" ${Ik(20)}/><path d="M650 704 Q676 880 640 1090 H716 Q742 900 728 704 Z M1020 704 Q994 880 1030 1090 H954 Q928 900 942 704 Z" fill="#FF8FB3" ${Ik(7)}/></g>`;
 if(!cu)s+=`<g transform="translate(0 95)"><rect x="110" y="780" width="200" height="160" rx="12" fill="#fff" ${Ik(8)}/><rect x="130" y="800" width="160" height="120" fill="#FFE58A"/><path d="M210 902 C150 860 168 818 196 828 Q208 832 210 846 Q212 832 224 828 C252 818 270 860 210 902 Z" fill="#F2569B"/></g>`;
 s+=`<rect x="-900" y="1330" width="3000" height="1500" fill="${C.floor}"/>`;for(let k=0;k<10;k++)s+=`<path d="M-900 ${1375+k*82} H2100" stroke="${C.floor2}" stroke-width="6"/>`;s+=`<rect x="-900" y="1300" width="3000" height="36" fill="#fff" ${Ik(6)}/>`;
 if(!noSofa)s+=sofa(180,1480,0,null,{s:.86});
 return s+`<ellipse cx="540" cy="1790" rx="620" ry="185" fill="${C.rug}" ${Ik(7)}/><ellipse cx="540" cy="1790" rx="540" ry="150" fill="none" stroke="${C.rug2}" stroke-width="17"/>`}
// the cookie: n bites missing, always the same places
function ckie(x,y,r,n=0,rot=0){const id='ck'+(++PID);let m='',e='';for(let k=0;k<n;k++){const a=(-52+k*36)*PI/180;for(const [da,dr,q] of [[-.24,1.0,.26],[.06,.93,.27],[.34,1.0,.25]]){const cx=Math.cos(a+da)*r*dr,cy=Math.sin(a+da)*r*dr;m+=`<circle cx="${cx}" cy="${cy}" r="${r*q}" fill="#000"/>`;e+=`<circle cx="${cx}" cy="${cy}" r="${r*q}" fill="none" stroke="${C.ink}" stroke-width="${Math.max(6,r*.075)*2}"/>`}}
 return `<g transform="translate(${x} ${y}) rotate(${rot})"><mask id="${id}"><circle r="${r*1.2}" fill="#fff"/>${m}</mask><clipPath id="${id}c"><circle r="${r}"/></clipPath><g mask="url(#${id})"><circle r="${r}" fill="${C.ck}" stroke="${C.ink}" stroke-width="${Math.max(6,r*.09)}"/><g clip-path="url(#${id}c)"><path d="M${-r*.75} ${-r*.2} A${r*.8} ${r*.8} 0 0 1 ${-r*.1} ${-r*.78}" fill="none" stroke="#F0BE7E" stroke-width="${r*.11}" stroke-linecap="round"/>${[[-.4,-.3],[.18,-.32],[.05,.15],[-.35,.42],[.45,.32],[-.68,.08],[.1,.62]].map(([a,b])=>`<circle cx="${a*r}" cy="${b*r}" r="${r*.13}" fill="${C.ck2}"/>`).join('')}${e}</g></g></g>`}
const crumbs=(u,x,y,n=8,ph=0)=>{if(u<0||u>.7)return'';let o='';for(let k=0;k<n;k++){const a=-PI*(.15+.7*rnd(k+ph)),v=240+rnd(k+5+ph)*260;o+=`<circle cx="${x+Math.cos(a)*v*u}" cy="${y+Math.sin(a)*v*u+900*u*u}" r="${7+rnd(k)*8}" fill="${k%3?C.ck:C.ck2}" ${Ik(3)}/>`}return o};
const banana=(x,y,r=0,s=1)=>`<g transform="translate(${x} ${y}) rotate(${r}) scale(${s})"><path d="M-104 -26 C-84 34 30 58 104 -6 L112 -26 C116 -40 98 -46 90 -34 C40 4 -36 4 -74 -46 C-88 -60 -110 -50 -104 -26 Z" fill="#FFD91F" ${Ik(8)}/><path d="M-74 -14 C-36 24 40 24 88 -16" fill="none" stroke="#E0A800" stroke-width="7" stroke-linecap="round"/><path d="M92 -34 L106 -66 L126 -58 L112 -24 Z" fill="#7A5A1E" ${Ik(6)}/></g>`;
// Mama's teal sleeve and hand (as in KG-010)
function arm18(x0,y0,x1,y1,bend=40){const mx=(x0+x1)/2,my=(y0+y1)/2-bend,p=`M${x0} ${y0} Q${mx} ${my} ${x1} ${y1}`,r=Math.atan2(y1-my,x1-mx)*180/PI+90,fin='M860 570 L838 500 M882 560 L874 478 M905 562 L912 482 M922 580 L946 512 M850 600 L808 572';const H=(c,w,R)=>`<g transform="translate(${x1} ${y1}) rotate(${r}) scale(.66) translate(-888 -600)"><path d="${fin}" stroke="${c}" stroke-width="${w}" stroke-linecap="round" fill="none"/><circle cx="888" cy="592" r="${R}" fill="${c}"/></g>`;
 return `<path d="${p}" fill="none" stroke="${C.ink}" stroke-width="58" stroke-linecap="round"/>${H(C.ink,42,54)}<path d="${p}" fill="none" stroke="${skin}" stroke-width="48" stroke-linecap="round"/>${H(skin,29,46)}<path d="${p}" pathLength="100" stroke-dasharray="74 200" fill="none" stroke="${C.ink}" stroke-width="70"/><path d="${p}" pathLength="100" stroke-dasharray="71.5 200" fill="none" stroke="${C.teal}" stroke-width="58"/>`}
const mHand=(p,d)=>{const a=p[d>0?'aR':'aL'],b=p[d>0?'bR':'bL'],s=p.s||.68;return[p.x+d*(118+Math.sin(rad(a))*185+Math.sin(rad(b))*195)*s,p.y-(p.jump||0)+(-1015+Math.cos(rad(a))*185+Math.cos(rad(b))*195)*s]};
// frozen on tiptoe (never quite still)
const froz=u=>({upL:.55,upR:.55,hL:3,hR:3,aL:58+Math.sin(u*22)*2,bL:-38,aR:58,bR:128+Math.sin(u*22)*3,lean:-4+Math.sin(u*18)*.8,oh:true,gx:18,gy:2,nb:true,jump:16});
function draw(t,s,u){const i=TL.indexOf(s);let o='',z=1,cx=540,cy=1200,fg='';
 if(i===0){// frame one: the chair is already tiptoeing; Krishi frozen in front of it
  const go=u<1.5,a=u*2*PI*2.27,x=go?lerp(590,725,u/1.5):725;
  o+=room(t)+chair(x,1800,{step:go?a+.9:null,rot:go?3+Math.sin(a)*2.6:Math.sin((u-1.5)*22)*2.5*Math.exp(-(u-1.5)*5),up:go?Math.abs(Math.sin(a))*14:0,sy:go?1:1-Math.max(0,Math.sin((u-1.5)*15))*Math.exp(-(u-1.5)*6)*.08});
  if(go)for(let k=0;k<3;k++)o+=`<path d="M${x-330-k*8} ${1400+k*110} h${-92+k*16}" stroke="#fff" stroke-width="13" stroke-linecap="round"/>`;
  const k=u<1.75?{X:235,Y:1850,...froz(u)}:{X:235,Y:1850,...keys(u-1.75,[[0,froz(0)],[.02,{aL:20,bL:10,aR:88,bR:92,hL:4,hR:6,gx:18,oh:false,mood:'worry',lean:5,tilt:5},.2]])};
  o+=K({...k,S:.54},t);
  z=lerp(1.12,1.18,sm(u/2.6));cx=lerp(515,562,sm(u/1.5));cy=1235}
 else if(i===1){// face close: she leans right in. Crunch. Crumbs. Chair is hungry
  const cr=u>.68&&u<1.35,wig=cr?Math.sin(u*44)*2.4:Math.sin(u*5)*.5;
  o+=room(t,0,1)+chair(760,1800,{rot:wig,bul:cr?.6+Math.sin(u*38)*.5:0,sx:cr?1+Math.sin(u*38)*.012:1});
  fg+=crumbs(u-.72,700,1330,9)+crumbs(u-1.0,760,1330,8,4);
  if(u<1.42)o+=Kd({X:lerp(255,300,sm(u/.4)),Y:1830,S:.62,ta:lerp(6,20,sm(u/.4)),ha:-12,aN:30,bN:62,aF:26,bF:56,hN:8,hF:-12,kF:10,...(u>.68?{ta:4,ha:-3,oh:true,jump:hops(u,[.7],40,.35),aN:52,bN:104,aF:44,bF:96}:{})},t);
  else o+=K({X:285,Y:1840,S:.6,...keys(u-1.42,[[0,{aL:16,bL:8,aR:40,bR:150,hL:4,hR:4,gx:16,tilt:4}],[.03,{aL:16,bL:8,aR:66,bR:196,hL:4,hR:4,gx:14,gy:-3,tilt:9,lean:3},.2],[1.05,{aL:16,bL:8,aR:88,bR:112,hL:4,hR:6,happyEyes:true,tilt:-5,lean:-2},.2]])},t);
  z=lerp(1.42,1.36,sm(u/2.9));cx=lerp(430,470,sm((u-1.3)/.4));cy=lerp(1325,1300,sm(u/1.4))}
 else if(i===2){// in goes the banana... and slowly out again
  const CX=705,CY=1800,inn=sm((u-.3)/.45),out=sm((u-1.75)/.75),fall=u>2.42?cl((u-2.42)/.28):0;
  const munch=u>.8&&u<1.6;
  o+=room(t)+chair(CX,CY,{rot:munch?Math.sin(u*30)*1.4:0,bul:munch?1+Math.sin(u*24)*.4:.1});
  // slit between arm and back
  const sx=CX-206,sy=CY-405,op=Math.max(sm((u-.2)/.2)*(1-sm((u-.9)/.2)),sm((u-1.6)/.2)*(1-sm((u-3.1)/.2)));
  if(op>0)o+=`<ellipse cx="${sx}" cy="${sy}" rx="${34*op+4}" ry="74" fill="${C.dark}" ${Ik(8)} opacity="${Math.min(1,op*3)}"/>`;
  if(u<1.05){const push=inn;const k={X:lerp(250,300,push),Y:1840,S:.56,ta:lerp(2,14,push),ha:-6,aN:lerp(78,98,push)+(u>.8?-20:0),bN:lerp(92,104,push),aF:lerp(70,90,push),bF:lerp(88,100,push),hN:12,kN:4,hF:-14,kF:8};
   const [px,py]=palmS(k,'N');const bx=lerp(px+66,sx+92,inn),by=lerp(py-34,sy+4,inn);
   if(u<.82)o+=`<clipPath id="bn"><rect x="-200" y="0" width="${sx+200}" height="2400"/></clipPath><g clip-path="url(#bn)">${banana(bx,by,lerp(-24,-4,inn))}</g>`;o+=Kd(k,t)}
  else{const kp={X:228,Y:1845,S:.56,...keys(u-1.05,[[0,{aL:14,bL:6,aR:80,bR:92,hL:4,hR:6,gx:16}],[.03,{aL:55,bL:-52,aR:55,bR:-52,hL:4,hR:4,gx:16,tilt:4,happyEyes:true},.2],[.85,{aL:55,bL:-52,aR:55,bR:-52,hL:4,hR:4,gx:18,gy:-3,tilt:-5,nb:true},.2],[1.45,{aL:30,bL:36,aR:30,bR:36,hL:4,hR:4,gx:14,gy:8,oh:true,tilt:0,lean:-4},.14],[1.72,{aL:84,bL:122,aR:84,bR:122,hL:4,hR:4,gx:2,tilt:8,mood:'worry'},.2]])};o+=K(kp,t);
   if(u>1.62){const e=1-sm((u-3.05)/.3),ax=lerp(sx+40,sx-112,out*e),ay=lerp(sy,sy+4,out*e)+(u>2.45&&u<3.05?Math.sin(u*22)*10:0);
    fg+=`<clipPath id="ar"><path d="M-200 0 H${sx+14} V2400 H-200 Z"/></clipPath><g clip-path="url(#ar)">`;
    if(u<2.42)fg+=banana(ax-92,ay+6,-4);if(out*e>.02)fg+=arm18(sx+70,sy+16,ax,ay,8);fg+='</g>';
    if(u>=2.42){const X=sx-204,Y=lerp(sy-20,1858,fall*fall);fg+=banana(X,Y-Math.abs(Math.sin(cl((u-2.7)/.3)*PI))*40,-4+fall*14)}}}
  o+=PU({x:900,y:1920,s:.52,ear:Math.sin(u*8)*9,tail:Math.sin(u*15)*20,gx:-6,gy:-3,tilt:u>1.8?9:-4},t);
  z=lerp(1.12,1.2,sm(u/4));cx=lerp(515,500,sm(u/4));cy=1240}
 else if(i===3){// Papa flops down. The chair says Oof
  const CX=600,CY=1810,dn=u<.58?cl(u/.58):1,oof=u>2.95?Math.exp(-(u-2.95)*4)*Math.abs(Math.sin((u-2.95)*17)):0,land=u>.58?Math.exp(-(u-.58)*6)*Math.abs(Math.sin((u-.58)*16)):0,sq=1-land*.12-oof*.1;
  const bl=lerp(0,20,sm((u-.58)/.15));
  o+=room(t)+chair(CX,CY,{layer:'b',sy:sq,step:null});
  const p={x:CX,y:lerp(CY-60,CY+38,dn*dn)+(1-sq)*190,jump:u>2.95&&u<3.4?Math.sin((u-2.95)/.45*PI)*42:0,aL:lerp(70,44,dn),bL:lerp(120,8,dn),aR:lerp(70,44,dn),bR:lerp(120,8,dn),hL:lerp(20,60,dn),kL:lerp(-20,-60,dn),hR:lerp(20,60,dn),kR:lerp(-20,-60,dn),tilt:u<2.85?-5+Math.sin(u*2)*3:(u<3.5?0:-8),shadow:false};
  if(u>.6&&u<1.55)p.happyEyes=true;else if(u>=1.55&&u<2.95){p.gx=10;p.gy=8}else if(u>=2.95){p.oh=u<3.45;p.nb=true;p.gx=u<3.45?0:(u<3.75?-16:16);p.gy=10;p.mood='worry'}else p.closed=true;
  o+=P(p,t)+chair(CX,CY,{layer:'f',sy:sq});
  // Krishi tries to warn him
  const wv=Math.sin(u*15);o+=K({X:170,Y:1880,S:.5,...(u<2.95?{aL:62+wv*22,bL:140+wv*30,aR:62-wv*22,bR:140-wv*30,hL:5,hR:5,oh:u<.8||wv>.3,mood:'worry',gx:16,jump:Math.abs(Math.sin(u*7))*22}:{aL:28,bL:152,aR:28,bR:152,hL:4,hR:4,oh:true,gx:16,nb:true,tilt:-5})},t);
  if(u>2.95)for(let k=0;k<3;k++){const q=(u-2.95)/.5;if(q<1)fg+=`<path d="M${CX+(k-1)*330} ${1640-Math.abs(k-1)*-20} l${(k-1)*60} ${-50-(k===1?0:-20)}" stroke="#fff" stroke-width="${14*(1-q)}" stroke-linecap="round"/>`}
  z=lerp(1.1,1.2,sm(u/4));cx=lerp(520,545,sm(u/3));cy=1245}
 else if(i===4){// the chair stands up with Papa on it, staggers, and the blanket slides off
  const CX=600,CY=1810;o+=room(t);
  if(u<1.6){const a=u*2*PI*2,up=sm(u/.3)*70+Math.abs(Math.sin(a))*12,x=CX+Math.sin(u*4.2)*46,rt=Math.sin(u*8)*5+(u>1.25?(u-1.25)*70:0),slide=u>1.25?(u-1.25)/.35:0;
   const c={rot:rt,step:a,up:up-60};
   o+=chair(x,CY,{...c,layer:'b'});
   const py=CY+38-up+60,pr=rt;o+=g(`rotate(${pr} ${x} ${CY})`,P({x:x+slide*150,y:py+slide*60,aL:96-Math.sin(u*20)*30,bL:120-Math.sin(u*20)*40,aR:96+Math.sin(u*20)*30,bR:120+Math.sin(u*20)*40,hL:60+Math.sin(a)*12,kL:-50,hR:60-Math.sin(a)*12,kR:-50,oh:true,gx:Math.sin(u*9)*14,mood:'worry',shadow:false},t));
   o+=chair(x,CY,{...c,layer:'f'});
   o+=K({X:170,Y:1880,S:.5,aL:28,bL:152,aR:28,bR:152,hL:4,hR:4,oh:true,gx:14,gy:-5,nb:true,tilt:Math.sin(u*8)*5},t)}
  else{const q=u-1.6,MX=560,f=sm(q/.3);const mp={x:MX,y:1850,s:.68,aL:q<.95?70:lerp(70,46,sm((q-.95)/.2)),bL:q<.95?100:lerp(100,-34,sm((q-.95)/.2)),aR:150,bR:172,jump:hops(q,[.02],50,.35),oh:q<.7,nb:q<.8,gx:q<.8?14:(q<2.2?-14:12),gy:q<.8?-6:4,mood:q<.9?'worry':'cross',tilt:q<.9?0:Math.sin(q*6)*3-3};
   o+=burst(q,MX,1180,10,430,['#FFD23F','#fff','#F2569B'])+`<clipPath id="mc"><rect x="-500" y="-500" width="2500" height="2200"/></clipPath><g clip-path="url(#mc)">${MA(mp,t)}</g>`;
   const [hx,hy]=mHand(mp,1);o+=ckie(hx+2,hy-34,50,1);
   // the blanket falls into a heap round her legs
   if(q<.3)o+=g(`translate(${MX} 1850) scale(${1+f*.12} ${1-f*.68})`,chair(0,0,{feet:false}));
   else o+=patch18(MX,1862,640,210,q);
   // Papa lands on his bottom
   const pl=cl(q/.22),px=lerp(790,900,pl);o+=P({x:px,y:lerp(1880,2070,pl*pl)-Math.abs(Math.sin(cl((q-.22)/.3)*PI))*46,s:.62,hL:74,kL:-28,hR:74,kR:-28,aL:q<1?100:30,bL:q<1?150:22,aR:q<1?70:30,bR:q<1?110:22,oh:q<1.0,gx:-16,gy:-8,nb:q<1,tilt:-6,shadow:false,mood:'worry'},t);
   o+=K({X:190,Y:1880,S:.52,...keys(q,[[0,{aL:28,bL:152,aR:28,bR:152,oh:true,gx:14}],[.05,{aL:120,bL:158,aR:120,bR:158,hL:14,kL:-20,hR:14,kR:-20,laugh:true,gx:16,gy:-6,swL:20,swR:-20},.14],[.95,{aL:16,bL:8,aR:92,bR:118,hL:4,hR:4,gx:16,gy:-8,happyEyes:true},.22],[2.1,{aL:30,bL:158,aR:30,bR:158,hL:4,hR:4,gx:14,gy:-6,laugh:true,tilt:-6},.2]]),jump:hops(q,[.06],80,.42)},t)+PU({x:390,y:1935,s:.46,tail:Math.sin(u*20)*24,gx:4,gy:-6,ear:Math.sin(u*10)*10},t)}
  z=lerp(1.06,1.14,sm(u/4.8));cx=535;cy=1235}
 else if(i===5){// the cookie: one bite gone
  o+=room(t);const mp={x:330,y:2620,s:1.2,aL:20,bL:10,gx:15,gy:-2,tilt:-4+Math.sin(u*2.4)*2,happyEyes:u>1.4&&u<2.9,shadow:false};Object.assign(mp,mamaReach(mp,'R',770,1420+Math.sin(u*3)*8,1));
  if(u>2.55){mp.happyEyes=false;mp.gx=0;mp.gy=0;mp.closed=false;mp.nb=true}
  o+=MA(mp,t);const [hx,hy]=mHand(mp,1);const q=backE(cl((u+.1)/.25));
  o+=`<circle cx="${hx}" cy="${hy-168}" r="236" fill="#FFF9EA" opacity=".45"/>`+ckie(hx,hy-168,172*(.7+.3*q),1,Math.sin(u*2.2)*4);
  for(let k=0;k<4;k++){const f=(u*.8+k*.25)%1;fg+=star(hx+Math.cos(k*1.7+1)*235,hy-168+Math.sin(k*1.7+1)*225,24*Math.sin(f*PI),f*90,'#FFD91F')}
  if(u<1.45)fg+=`<g transform="translate(540 1235) scale(${1/1.02}) translate(-540 -960)">${say16([['Bite 1 of 10','#FFD91F']],540,410,118,sm(cl(u/.14))*(1-sm((u-1.33)/.11)))}</g>`;
  z=1.02;cx=540;cy=1235}
 else{// everyone looks the other way: now the sofa has feet
  const go=u>1.5,a=(u-1.5)*2*PI*2.27,x=go?560+Math.pow(cl((u-1.5)/2.6),.75)*330:560;const sit=cl((u-1.35)/.62);
  o+=room(t,true)+sofa(x,1770,1,go?a:null,{rot:go?2.5+Math.sin(a)*2:0,up:go?Math.abs(Math.sin(a))*14:0,s:.86});
  if(go)for(let k=0;k<3&&u<2.9;k++)o+=`<path d="M${x-375} ${1420+k*110} h-70" stroke="#fff" stroke-width="13" stroke-linecap="round"/>`;
  const PX=430;const p=u<1.35?{x:PX,y:1850,aL:u<1.1?14:40,bL:6,aR:u<1.1?70:40,bR:u<1.1?100+Math.sin(u*8)*8:30,gx:0,happyEyes:u>.75,tilt:4,hL:4,hR:4}:{x:PX,y:lerp(1850,2010,sit*sit),aL:lerp(40,52,sit),bL:lerp(20,30,sit),aR:lerp(40,104,sit),bR:lerp(30,146,sit),hL:lerp(4,52,sit),kL:lerp(0,-4,sit),hR:lerp(4,52,sit),kR:lerp(0,-4,sit),oh:u>1.7&&u<2.7,nb:true,shadow:false};
  if(u>1.97)p.jump=Math.abs(Math.sin(cl((u-1.97)/.28)*PI))*44;if(u>2.6)Object.assign(p,{aL:40,bL:24,aR:40,bR:24,gx:u>2.75?17:0,gy:-4,tilt:u>2.75?7:0,mood:'worry',nb:u<3.4});
  const papL=P({...p,s:.62},t);
  o+=K({X:150,Y:1840,S:.5,...(u<1.5?{aL:55,bL:-52,aR:55,bR:-52,hL:4,hR:4,gx:12,gy:-6,tilt:3}:u<2.7?{...froz(u)}:keys(u-2.7,[[0,froz(0)],[.03,{aL:14,bL:6,aR:104,bR:150,hL:4,hR:6,gx:18,laugh:true,tilt:5},.2]]))},t)+papL;
  if(u>2.05)fg+=`<g transform="translate(${cxE} ${cyE}) scale(${1/zE}) translate(-540 -960)">${say16([['New bite every','#FFF9EA'],['Tuesday &amp; Friday','#FFD91F']],490,350,64,sm((u-2.05)/.14))}</g>`;
  z=zE;cx=cxE;cy=cyE}
 return cam(cx,cy,z,0,o+fg)}
const zE=1.1,cxE=520,cyE=1235;
// blanket heap on the floor
const patch18=(x,y,w,h,q)=>{const k=1+Math.exp(-(q-.3)*7)*Math.sin((q-.3)*22)*.12;return `<g transform="translate(${x} ${y}) scale(${1+(1-k)*.5} ${k})">${patch(`M${-w/2} 0 C${-w/2-10} ${-h*.5} ${-w*.4} ${-h*.62} ${-w*.3} ${-h*.7} Q${-w*.2} ${-h*1.05} ${-w*.05} ${-h*.9} Q${w*.12} ${-h*1.1} ${w*.26} ${-h*.78} C${w*.44} ${-h*.7} ${w/2+12} ${-h*.4} ${w/2} 0${hem(w/2,-w/2,0,7,24)} Z`,0,10)}<path d="M${-w*.28} ${-h*.62} Q${-w*.2} ${-h*.3} ${-w*.3} -10 M${w*.1} ${-h*.8} Q${w*.02} ${-h*.4} ${w*.1} -8 M${w*.32} ${-h*.6} Q${w*.26} ${-h*.3} ${w*.34} -8" fill="none" stroke="${C.dark}" stroke-width="9" opacity=".35" stroke-linecap="round"/></g>`};
const FILM={w:1080,h:1920,fps:30,subtitle:(c,t)=>capSub(c,t),audio:{style:'chairwaltz',bpm:138,birds:false},shots,draw};

const covT=(l,y,fs)=>`<g font-family="Fredoka" font-weight="700" font-size="${fs}" text-anchor="middle">${l.map(([s,c],i)=>`<text x="540" y="${y+i*fs*1.02}" fill="${c}" stroke="#1d1013" stroke-width="44" paint-order="stroke" stroke-linejoin="round">${s}</text>`).join("")}</g>`;
FILM.draw=(t)=>cam(560,1190,1.2,0,room(1))+g('translate(800 1840) scale(1.22)',chair(0,0,{step:1.0,rot:4}))+krishi2({X:335,Y:1960,S:.76,upL:.4,upR:.4,aL:58,bL:-38,aR:58,bR:140,lean:-4,oh:true,gx:18,gy:2,swL:-16,swR:16})+covT([['BITE 1','#FFD91F'],['OF 10','#FFF9EA']],290,190);
