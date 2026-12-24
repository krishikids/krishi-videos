// KG-007 "Who Took It?" series, Christmas / snow theme. "Who Took My Present?"
// The big present with Krishi's name scoots away on little monkey feet. Puppy? (only a ribbon). Papa? (stuck in his own tape).
// The box keeps tiptoeing past behind them; Krishi spots the tail, pulls the ribbon, and Chiku pops out: he is the surprise present.
// Pigtails Krishi, new 'jumper' outfit (fits10.js). Cast: Krishi, Chiku, puppy, Papa. Music: original 'sleigh' style (bells, glockenspiel).
// Signature tune mixed in at the reveal (kit-additions/krishi-signature).
const G=1720,KS=.5;FIT='jumper';HAIR='pig';BPM=120;
const Q='Who took my present?';
const shots=[
{d:2.4,title:'Scoot',music:'play',vo:[[.7,'Oh no!','k',1.0]],sfx:[[.02,'whoosh'],[.1,'step'],[.25,'step'],[.4,'step'],[.55,'boing'],[.7,'step'],[.85,'step'],[1.0,'step'],[1.15,'step'],[1.6,'whoosh']]},
{d:2.7,title:'Question',music:'sneak',vo:[[.25,Q,'k',1.0]],sfx:[[.15,'twinkle'],[1.7,'whoosh']]},
{d:3.8,title:'Puppy',music:'play',vo:[[.2,'Puppy, was it you?','k',.95]],sfx:[[.1,'rustle'],[1.25,'bark'],[1.9,'swish'],[2.4,'step'],[2.6,'step'],[2.8,'step'],[3.0,'step']]},
{d:4.6,title:'Papa',music:'play',vo:[[.15,'Papa, was it you?','k',.95],[1.55,'Not me! I am stuck!','p',.95]],sfx:[[.6,'paper'],[2.0,'paper'],[3.95,'boing'],[3.0,'step'],[3.2,'step'],[3.4,'step'],[3.6,'step']]},
{d:3.0,title:'Tail',music:'sneak',vo:[[.8,'A monkey tail!','k',.95]],sfx:[[.2,'squeak'],[.5,'step'],[1.0,'step'],[1.5,'step'],[2.2,'boing']]},
{d:3.9,title:'Surprise',music:'full',vo:[[1.15,'It is me! I am your present!','c',.9]],sfx:[[.25,'swish'],[.8,'pop'],[.82,'boing'],[.9,'twinkle']]},
{d:3.4,title:'Again',music:'play',vo:[[.2,'Best present ever!','k',1.0]],sfx:[[.15,'tada'],[1.75,'pop'],[2.0,'thud'],[2.35,'step'],[2.5,'step'],[2.65,'step'],[2.8,'step'],[2.95,'whoosh']]}];
const C={wall:'#2F6F6A',wall2:'#3A817B',floor:'#E9C08F',floor2:'#D9AC78',rug:'#F4E2C4',ink:'#1d1013',red:'#E23B4A',red2:'#B82A38',grn:'#2FA866',gold:'#FFC93C',tree:'#2E9E5B',tree2:'#1F7A44',sofa:'#7C5CC4',sofa2:'#634AA6',fur:'#B5652F',cream:'#FFE3BF'};
// ---------- set: cosy Christmas living room, snowy window, decorated tree, sofa
function room(t,o={}){let s=`<rect x="-600" y="-600" width="2300" height="2100" fill="${C.wall}"/>`;
 for(let k=-6;k<16;k++)s+=`<path d="M${k*120} -600 V1420" stroke="${C.wall2}" stroke-width="40"/>`;
 // paper star bunting
 s+=`<path d="M-200 360 Q270 470 540 380 Q810 290 1300 400" fill="none" stroke="#F4E2C4" stroke-width="6"/>`;for(let k=0;k<9;k++){const x=-100+k*150,y=k<4?360+60*Math.sin(k*.9):380-40*Math.sin(k*.7);s+=star(x,y+30,30,8*Math.sin(t*2+k),['#FFC93C','#fff','#FF8FA8'][k%3])}
 // window with snow falling outside
 s+=`<rect x="560" y="520" width="330" height="470" rx="20" fill="#BFE3FF"/><g>${snowIn(t,570,530,310,450,26)}</g><path d="M560 930 Q640 900 725 930 T890 930 V990 H560 Z" fill="#fff"/><rect x="560" y="520" width="330" height="470" rx="20" fill="none" stroke="#FFF6E0" stroke-width="24"/><path d="M725 520 V990 M560 755 H890" stroke="#FFF6E0" stroke-width="16"/><rect x="540" y="985" width="370" height="34" rx="10" fill="#FFF6E0" stroke="${C.ink}" stroke-width="6"/>`;
 s+=`<rect x="-600" y="1420" width="2300" height="1100" fill="${C.floor}"/>`;for(let k=0;k<8;k++)s+=`<path d="M-600 ${1480+k*90} H1700" stroke="${C.floor2}" stroke-width="5"/>`;
 s+=`<path d="M-600 1420 H1700" stroke="${C.ink}" stroke-width="8"/><ellipse cx="560" cy="1760" rx="520" ry="120" fill="${C.rug}" stroke="${C.ink}" stroke-width="6"/><ellipse cx="560" cy="1760" rx="440" ry="90" fill="none" stroke="#E23B4A" stroke-width="10" stroke-dasharray="30 20"/>`;
 if(o.sofa!==false)s+=sofa(930,1640);
 s+=tree(190,1660,t);
 if(o.small!==false)s+=gift(120,1700,110,90,'#3B7FE0','#fff')+gift(275,1705,90,80,C.grn,C.red);
 return s}
function sofa(x,y){return `<g transform="translate(${x} ${y})"><rect x="-260" y="-330" width="520" height="230" rx="60" fill="${C.sofa}" stroke="${C.ink}" stroke-width="8"/><rect x="-300" y="-150" width="600" height="140" rx="40" fill="${C.sofa2}" stroke="${C.ink}" stroke-width="8"/><rect x="-320" y="-250" width="90" height="250" rx="40" fill="${C.sofa}" stroke="${C.ink}" stroke-width="8"/><rect x="230" y="-250" width="90" height="250" rx="40" fill="${C.sofa}" stroke="${C.ink}" stroke-width="8"/><rect x="-140" y="-300" width="120" height="110" rx="26" fill="#FFC93C" stroke="${C.ink}" stroke-width="6" transform="rotate(-10 -80 -245)"/>${flake(-80,-245,30,7)}<path d="M-250 0 v40 M250 0 v40" stroke="${C.ink}" stroke-width="16" stroke-linecap="round"/></g>`}
function tree(x,y,t){let s=`<rect x="${x-70}" y="${y-90}" width="140" height="100" rx="10" fill="${C.red}" stroke="${C.ink}" stroke-width="7"/><path d="M${x} ${y-90} V${y+10}" stroke="${C.gold}" stroke-width="18"/>`;
 const L=[[y-80,330,230],[y-260,270,210],[y-420,200,190]];
 for(const [b,w,h] of L)s+=`<path d="M${x-w} ${b} Q${x} ${b+30} ${x+w} ${b} L${x} ${b-h-60} Z" fill="${C.tree}" stroke="${C.ink}" stroke-width="8" stroke-linejoin="round"/><path d="M${x-w*.75} ${b-14} Q${x} ${b+12} ${x+w*.75} ${b-14}" fill="none" stroke="${C.tree2}" stroke-width="10"/>`;
 // fairy-light garlands (decoration only) and baubles
 const G2=[[y-140,250],[y-310,200],[y-460,130]];G2.forEach(([b,w],j)=>{s+=`<path d="M${x-w} ${b-40} Q${x} ${b+20} ${x+w} ${b-60}" fill="none" stroke="#183A2A" stroke-width="4"/>`;for(let k=0;k<7;k++){const q=k/6,px=x-w+q*2*w,py=(1-q)*(1-q)*(b-40)+2*(1-q)*q*(b+20)+q*q*(b-60),on=(Math.sin(t*4+k*1.7+j)+1)/2;const c=['#FFE066','#FF6F91','#7CD8FF','#B8F28C'][(k+j)%4];s+=`<circle cx="${px}" cy="${py}" r="${16}" fill="${c}" opacity="${.25+on*.35}"/><circle cx="${px}" cy="${py}" r="8" fill="${c}" stroke="${C.ink}" stroke-width="3"/>`}});
 [[x-180,y-110,'#FFC93C'],[x+150,y-120,'#E23B4A'],[x-40,y-200,'#3B7FE0'],[x+110,y-300,'#FFC93C'],[x-120,y-330,'#E23B4A'],[x+40,y-440,'#fff'],[x-60,y-520,'#3B7FE0']].forEach(([a,b,c])=>s+=`<circle cx="${a}" cy="${b}" r="24" fill="${c}" stroke="${C.ink}" stroke-width="6"/><circle cx="${a-8}" cy="${b-8}" r="6" fill="#fff" opacity=".8"/>`);
 s+=star(x,y-700,56,Math.sin(t*2)*6,'#FFD23F');return s}
const gift=(x,y,w,h,c,r)=>`<rect x="${x-w/2}" y="${y-h}" width="${w}" height="${h}" rx="6" fill="${c}" stroke="${C.ink}" stroke-width="6"/><path d="M${x} ${y-h} V${y}" stroke="${r}" stroke-width="14"/><path d="M${x} ${y-h} q-26 -30 -30 0 Z M${x} ${y-h} q26 -30 30 0 Z" fill="${r}" stroke="${C.ink}" stroke-width="5"/>`;
// ---------- the big present (origin: bottom centre on the floor)
// o: s scale, rot, feet: walk phase (monkey feet show), tail: wiggle amount, lid: 0..1 open, rise: 0..1 Chiku pops up, cu: Chiku pose extras
function bigBox(x,y,o={}){const s=o.s||1,W=300,H=240,ft=o.feet!=null,lift=ft?30:0,ph=o.feet||0;let g='';
 if(o.rise>0){const r=o.rise,cy=-40-r*165;g+=chiku({x:0,y:cy,s:.55,talk:o.talk||0,happy:o.happy,oh:o.oh,hL:r>.6?[-210,-400]:[-120,-250],hR:r>.6?[210,-400]:[120,-250],blink:o.blink,tail:0})+bowOn(0,cy-474*.55+4)}
 if(ft){for(const [d,k] of [[-1,0],[1,PI]]){const up=Math.max(0,Math.sin(ph+k))*18;g+=`<path d="M${d*70} -20 V${lift-14-up}" stroke="${C.ink}" stroke-width="34" stroke-linecap="round"/><path d="M${d*70} -20 V${lift-14-up}" stroke="${C.fur}" stroke-width="22" stroke-linecap="round"/><ellipse cx="${d*70+12}" cy="${lift-10-up}" rx="34" ry="16" fill="${C.cream}" stroke="${C.ink}" stroke-width="6"/>`}}
 if(o.tail!=null)g+=`<g transform="rotate(${Math.sin(o.tail)*14} 150 -110)">${tube('M140 -110 C230 -100 270 -160 250 -230 C236 -280 180 -270 186 -232 C190 -206 224 -210 222 -232',22,C.fur)}</g>`;
 g+=`<rect x="${-W/2}" y="${-H}" width="${W}" height="${H}" rx="8" fill="${C.red}" stroke="${C.ink}" stroke-width="8"/><rect x="-26" y="${-H}" width="52" height="${H}" fill="${C.grn}"/><path d="M-26 ${-H} V0 M26 ${-H} V0" stroke="${C.ink}" stroke-width="5"/>`;
 for(const [a,b] of [[-100,-180],[95,-70],[-95,-60],[100,-190]])g+=flake(a,b,20,6);
 g+=`<g transform="rotate(-8 -80 ${-H+40})"><path d="M-40 ${-H+30} L-90 ${-H+70}" stroke="${C.ink}" stroke-width="4"/><rect x="-170" y="${-H+66}" width="120" height="54" rx="10" fill="#FFF6E0" stroke="${C.ink}" stroke-width="5"/><text x="-110" y="${-H+103}" text-anchor="middle" font-family="Poppins, sans-serif" font-weight="800" font-size="28" fill="${C.red2}">KRISHI</text></g>`;
 const L=o.lid||0;g+=`<g transform="translate(${-L*120} ${-H-L*260}) rotate(${-L*40})"><rect x="${-W/2-16}" y="-56" width="${W+32}" height="60" rx="8" fill="${C.red}" stroke="${C.ink}" stroke-width="8"/><rect x="-26" y="-56" width="52" height="60" fill="${C.grn}"/><path d="M0 -56 C-70 -130 -120 -60 0 -56 Z M0 -56 C70 -130 120 -60 0 -56 Z" fill="${C.grn}" stroke="${C.ink}" stroke-width="7"/><circle cx="0" cy="-58" r="16" fill="${C.gold}" stroke="${C.ink}" stroke-width="6"/></g>`;
 return `<ellipse cx="${x}" cy="${y+4}" rx="${170*s}" ry="${24*s}" fill="#1f3a36" opacity=".25"/><g transform="translate(${x} ${y-lift*s}) rotate(${o.rot||0}) scale(${s})">${g}</g>`}
const bowOn=(x,y)=>`<g transform="translate(${x} ${y})"><path d="M0 0 C-60 -60 -90 10 0 0 Z M0 0 C60 -60 90 10 0 0 Z" fill="${C.gold}" stroke="${C.ink}" stroke-width="6"/><circle r="13" fill="#FFE58A" stroke="${C.ink}" stroke-width="5"/></g>`;
const speed=(x,y,n=3,dir=-1)=>[...Array(n)].map((_,k)=>`<path d="M${x+dir*(40+k*10)} ${y-180+k*70} h${dir*120}" stroke="#fff" stroke-width="10" stroke-linecap="round" opacity=".8"/>`).join('');
// ---------- cast helpers
const K=(p,t)=>krishi2({S:KS,Y:G,talk:talk('k',t),...p,closed:p.closed||(!p.oh&&!p.happyEyes&&!p.laugh&&!p.sad&&((t*.43)%1)<.05)});
const Pp=(p,t)=>papa({y:G,s:.78,talk:talk('p',t),closed:((t*.39+.2)%1)<.05,...p});
// Papa stuck in his own wrapping: tape strips and a paper sheet over his arms (never over his face)
function taped(p,u){const s=p.s||.78,X=p.x,Y=(p.y||G)-(p.jump||0);const T=(dx,dy,w,r)=>`<rect x="${X+dx*s-w*s/2}" y="${Y+dy*s-24*s}" width="${w*s}" height="${48*s}" fill="#F4F1E6" fill-opacity=".85" stroke="#8C8A80" stroke-width="4" transform="rotate(${r} ${X+dx*s} ${Y+dy*s})"/>`;
 return `<path d="M${X-150*s} ${Y-900*s} L${X+40*s} ${Y-960*s} L${X+120*s} ${Y-760*s} L${X-120*s} ${Y-700*s} Z" fill="#3FA35B" stroke="${C.ink}" stroke-width="6"/>`+[[-110,-880],[0,-810],[60,-740]].map(([a,b])=>star(X+a*s,Y+b*s,18,0,'#fff')).join('')+T(0,-860,420,-12)+T(10,-760,400,9)+T(-20,-660,380,-4)+`<g transform="translate(${X+20*s} ${Y-1545*s}) rotate(${Math.sin(u*6)*8})"><circle r="${44*s}" fill="#F4F1E6" stroke="#8C8A80" stroke-width="6"/><circle r="${20*s}" fill="${C.wall}" stroke="#8C8A80" stroke-width="4"/></g>`}
// ---------- shots
function draw(t,s,u){const i=TL.indexOf(s);let o='',z=1,cx=540,cy=1250,sub='';
 if(i===0){// hook: the present scoots away on monkey feet, tail out; Krishi gasps and points
  o+=room(t);const bx=lerp(470,1250,sm(u/2.2)*.85+u/2.2*.15);
  const k={X:520,Y:1640,...keys(u,[[0,{aL:30,bL:40,aR:30,bR:40,hL:4,hR:4,gx:-10,oh:true}],[.3,{aL:140,bL:165,aR:140,bR:165,hL:10,kL:-16,hR:10,kR:-16,oh:true,swL:20,swR:-20},.18],[1.1,{aL:40,bL:30,aR:90,bR:86,hL:6,hR:14,kR:-10,gx:18,oh:true,mood:'worry',lean:6}]]),jump:hops(u,[.3],70,.5)+hops(u,[1.3],40,.4)};
  o+=K(k,t)+bigBox(bx,1810,{feet:u*16,tail:u*9,rot:Math.sin(u*16)*3})+(u<2?speed(bx-160,1700,3):'');
  z=lerp(1.0,1.06,sm(u/2.4));cx=600;cy=1270}
 else if(i===1){// close-up: Krishi looks left and right, shrugs: Who took my present?
  o+=room(t,{small:true});const k={X:470,...keys(u,[[0,{aL:110,bL:140,aR:110,bR:140,hL:6,hR:6,gx:-20,mood:'worry'}],[.9,{aL:115,bL:150,aR:115,bR:150,hL:6,hR:6,gx:20,mood:'worry',tilt:6},.3],[1.7,{aL:100,bL:30,aR:100,bR:30,hL:6,hR:6,gx:0,oh:true,tilt:-4},.25]]),swL:Math.sin(u*6)*14,swR:Math.sin(u*6+1)*14,jump:hops(u,[1.7],30,.4)};
  o+=K(k,t);z=1.75;cx=470;cy=1240}
 else if(i===2){// Puppy? he tugs a ribbon, drops it, shakes his head. Behind, the present tiptoes past with its tail out.
  o+=room(t);const bx=lerp(-150,1000,u/3.8);o+=bigBox(bx,1580,{s:.6,feet:u*14,tail:u*8,rot:Math.sin(u*14)*3});
  const drop=u>1.2,tug=drop?0:Math.sin(u*14)*8;const px=760,py=1790;
  if(!drop)o+=`<path d="M${px+60} ${py-260} Q${px+180} ${py-200+tug} ${px+240} ${py-120}" fill="none" stroke="${C.ink}" stroke-width="30" stroke-linecap="round"/><path d="M${px+60} ${py-260} Q${px+180} ${py-200+tug} ${px+240} ${py-120}" fill="none" stroke="${C.red}" stroke-width="18" stroke-linecap="round"/>`;
  else o+=`<path d="M${px+40} ${py-6} q80 -30 160 -4 q60 14 110 -10" fill="none" stroke="${C.ink}" stroke-width="26" stroke-linecap="round"/><path d="M${px+40} ${py-6} q80 -30 160 -4 q60 14 110 -10" fill="none" stroke="${C.red}" stroke-width="14" stroke-linecap="round"/>`;
  o+=puppy({x:px,y:py,s:.62,tail:Math.sin(u*14)*25,tilt:drop&&u<2.6?Math.sin((u-1.2)*14)*16:tug*.6,mouth:u>1.25&&u<1.6?1:0,ear:Math.sin(u*9)*10,jump:hops(u,[1.2],30,.35),blink:((t*.5)%1)<.05});
  const k={X:300,...keys(u,[[0,{aL:30,bL:30,aR:90,bR:80,hL:4,hR:14,kR:-10,gx:20,lean:4}],[1.3,{aL:30,bL:30,aR:90,bR:80,hL:4,hR:4,gx:20,oh:true},.2],[2.0,{aL:110,bL:140,aR:110,bR:140,hL:6,hR:6,gx:0,mood:'worry',tilt:-6},.3]])};
  o+=K(k,t);z=1.08;cx=560;cy=1300}
 else if(i===3){// Papa? he is taped up in his own wrapping paper. The present tiptoes back the other way behind them.
  o+=room(t,{sofa:false});const bx=lerp(1200,-150,cl((u-1.4)/3.2));o+=bigBox(bx,1500,{s:.55,feet:u*14,tail:u*8,rot:Math.sin(u*14)*3});
  const pp={x:700,lean:Math.sin(u*7)*5*(u>1.4?1:0),aL:38,bL:-62,aR:38,bR:-62,hL:3,hR:3,jump:hops(u,[3.95,4.3],40,.35),laugh:u>3.95,mood:u>1.4&&u<3.95?'worry':'',oh:u<1.3,gx:-10};
  o+=Pp(pp,t)+taped(pp,u);
  const k={X:270,...keys(u,[[0,{aL:30,bL:30,aR:90,bR:84,hL:4,hR:14,kR:-10,gx:20,lean:4}],[1.4,{aL:30,bL:30,aR:30,bR:30,hL:4,hR:4,gx:20,oh:true},.2],[3.95,{...dance(u,0,.5),gx:10}]]),jump:u>3.95?dance(u,0,.5).jump*.5:0};
  o+=K(k,t);z=1.0;cx=520;cy=1250}
 else if(i===4){// the box sits by the tree, a curly tail wiggles out; Krishi tiptoes in, points: A tail!
  o+=room(t,{small:false});const hop=hops(u,[2.2],40,.4);o+=`<g transform="translate(0 ${-hop})">`+bigBox(420,1760,{tail:u*10,rot:Math.sin(u*3)*2})+`</g>`;
  const tx=lerp(980,800,sm(u/1.6));const k={X:tx,...(u<1.6?tiptoe(u,-1,1.4):keys(u-1.6,[[0,{aL:90,bL:96,aR:30,bR:30,hL:4,hR:4,gx:-20,oh:true,lean:-4}],[.6,{aL:92,bL:100,aR:140,bR:165,hL:4,hR:4,gx:-20,happyEyes:true,lean:-4},.2]])),gx:-20};
  o+=K(k,t);z=lerp(1.3,1.4,sm(u/3));cx=600;cy=1420}
 else if(i===5){// she pulls the ribbon, the lid pops, Chiku springs out with a bow: Surprise! I am your present!
  o+=room(t,{small:false});const lid=cl((u-.8)/.25),rise=cl((u-.82)/.3)*(1+Math.sin(cl((u-.82)/.5)*PI)*.12);
  o+=bigBox(420,1760,{lid,rise,talk:talk('c',t),happy:u>2.9,oh:u>.82&&u<1.1,rot:u<.8?Math.sin(u*30)*2:0});
  if(u>.8)o+=burst(u-.8,420,1420,10,260,['#FFD23F','#fff','#E23B4A','#2FA866']);
  const k={X:700,...keys(u,[[0,{aL:92,bL:100,aR:30,bR:30,hL:4,hR:4,gx:-20,lean:-6}],[.25,{aL:60,bL:40,aR:30,bR:30,hL:4,hR:-6,gx:-20,lean:4},.2],[.82,{aL:140,bL:165,aR:140,bR:165,hL:10,kL:-16,hR:10,kR:-16,oh:true,swL:20,swR:-20},.15],[2.6,{aL:150,bL:170,aR:150,bR:170,hL:14,kL:-20,hR:14,kR:-20,laugh:true}]]),jump:hops(u,[.82],80,.5)+hops(u,[2.6,3.2],50,.45)};
  if(u<.8){const [hx,hy]=palm(k,'L');o+=`<path d="M${hx} ${hy} Q${(hx+440)/2} ${hy+40} 440 1560" fill="none" stroke="${C.ink}" stroke-width="26" stroke-linecap="round"/><path d="M${hx} ${hy} Q${(hx+440)/2} ${hy+40} 440 1560" fill="none" stroke="${C.grn}" stroke-width="14" stroke-linecap="round"/>`}
  o+=K(k,t);z=1.32;cx=560;cy=1380}
 else{// Best present ever! hugs and laughs; Papa still taped, hopping; Chiku ducks back in and the box scoots off (loop)
  o+=room(t);const pp={x:900,y:1600,s:.7,aL:38,bL:-62,aR:38,bR:-62,hL:3,hR:3,laugh:true,jump:hops(u,[.3,.9,1.5],35,.35)};o+=Pp(pp,t)+taped(pp,u);
  const duck=cl((u-1.5)/.25),lid=1-cl((u-1.7)/.15),go=u>2.3,bx=go?lerp(420,470,cl((u-2.3)/1.1)):420;
  o+=bigBox(bx,1810,{lid,rise:1-duck,happy:true,feet:go?u*16:null,tail:go?u*9:null,rot:go?Math.sin(u*16)*3:0});
  const k={X:lerp(640,540,cl((u-2.3)/.8)),Y:lerp(1720,1650,cl((u-2.3)/.8)),...keys(u,[[0,{aL:70,bL:20,aR:70,bR:20,hL:4,hR:4,laugh:true,lean:-8,gx:-16}],[1.4,{aL:150,bL:170,aR:30,bR:30,hL:6,hR:6,laugh:true}],[2.6,{aL:30,bL:40,aR:30,bR:40,hL:4,hR:4,gx:-10,oh:true},.3]]),jump:hops(u,[1.4],50,.45)};
  o+=K(k,t);z=lerp(1.04,1.0,cl((u-2.3)/.9));cx=lerp(600,600,0);cy=lerp(1300,1270,cl((u-2.3)/.9))}
 const st=cam(cx,cy,z,0,o);return st+wipe(s,u,i)}
// transition: a quick flurry of snowflakes (under half a second)
function wipe(s,u,i){const e=s.d-u,q=e<.15?1-e/.15:u<.15&&i?1-u/.15:0;if(q<=0)return'';let w=`<rect width="1080" height="1920" fill="#E9F6FF" opacity="${q*q*.9}"/>`;for(let k=0;k<22;k++){w+=flake(rnd(k)*1080,rnd(k+5)*1920,q*(50+rnd(k+9)*60),10)}return `<g>${w.replace(/#FFFFFF/g,'#7FB8E8')}</g>`}
const FILM={w:1080,h:1920,fps:30,capY:t=>380,subtitle:(c,t)=>seriesSub(c,t,380,Q),audio:{style:'sleigh',bpm:120,birds:false},shots,draw};
