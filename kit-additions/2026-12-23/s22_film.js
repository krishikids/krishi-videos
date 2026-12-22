// KG-004 The Wobbly Wagon Wheel. Narrated moral story: gratitude (saying thank you to the friends who help us).
// Pigtails Krishi, new 'pumpkin' outfit (fits9.js). Gullu, Chiku, the cream puppy (all recurring); narrator.
// Look: autumn park path at golden hour, teal sky, orange and red trees, falling leaves; sunset for the moral. Falling-leaf transitions.
// Camera: side tracking walk, wide for the bump, low push-in for Gullu's lift, close-up for "Wait!", warm wide finale.
// Music: new 'meadow' (strummed ukulele + glockenspiel), 92 bpm.
const G=1720,KS=.5;FIT='pumpkin';HAIR='pig';BPM=92;
const shots=[
{d:5.6,title:'Wagon walk',music:'play',vo:[[.3,'One golden afternoon, Krishi pulled her little red wagon to the park.','n',.92]],sfx:[[.2,'rustle'],[2.6,'rustle']],walk:[0,5.4]},
{d:4.4,title:'Bump',music:'sneak',vo:[[1.5,'Oh no! The wheel fell off!','k',.95]],sfx:[[.25,'clunk'],[.4,'roll'],[.6,'bounce'],[.8,'bounce'],[1.0,'bounce']]},
{d:5.0,title:'Gullu lifts',music:'play',vo:[[.3,'Gullu lifted the heavy wagon with his strong trunk.','n',.92]],sfx:[[.1,'step'],[.5,'step'],[.9,'step'],[2.2,'creak'],[3.8,'boing']]},
{d:4.8,title:'Chiku rolls',music:'play',vo:[[.3,'Chiku raced after the wheel and rolled it back.','n',.92],[3.6,'Got it!','c',.9]],sfx:[[.2,'roll'],[1.6,'roll'],[3.3,'hop']]},
{d:5.2,title:'Fix it',music:'play',vo:[[.3,'Krishi pushed the wheel on, and the puppy found the apples.','n',.92]],sfx:[[1.6,'clickon'],[1.75,'clunk'],[2.4,'bark'],[3.6,'pop'],[4.4,'pop']]},
{d:5.0,title:'Zoom',music:'full',vo:[[.3,'Krishi was so happy, she ran off. But she forgot something!','n',.92]],sfx:[[.2,'whoosh'],[.5,'roll'],[2.8,'boing']]},
{d:4.2,title:'Wait',music:'sneak',vo:[[.5,'Wait! I forgot to say thank you!','k',1.0]],sfx:[[.1,'slidedown'],[.4,'pop'],[3.4,'whoosh']]},
{d:6.4,title:'Thank you',music:'full',vo:[[.9,'Thank you, Gullu! Thank you, Chiku! Thank you, puppy!','k',1.0]],sfx:[[.2,'step'],[.4,'step'],[.6,'step'],[1.4,'chim'],[3.0,'chim'],[4.6,'bark'],[5.4,'twinkle']]},
{d:5.0,title:'Smiles',music:'play',vo:[[.3,'Her friends smiled. A thank you made everyone happy.','n',.92]],sfx:[[1.0,'crunch'],[2.2,'crunch'],[3.4,'bark']]},
{d:6.4,title:'Moral',music:'full',vo:[[.5,'When someone helps us, we always say thank you.','n',.9]],sfx:[[.2,'twinkle'],[3.6,'bark'],[5.6,'tada']],style:'meadow'}];
const C={sky1:'#8FD3D8',sky2:'#FFF1D6',set1:'#FF9E6B',set2:'#FFD8A8',hill:'#B8C977',grass:'#9DBF5A',grass2:'#7FA444',path:'#F3DDB3',path2:'#E2C48F',trunk:'#7A4E33',ink:'#1d1013',red:'#E84A3C',red2:'#B8352B',apple:'#E8443A',leafC:['#F07D2E','#E84A3C','#F2B134','#C8553D']};
// ---------- set: autumn park path; sun (0 day .. 1 sunset)
function park(t,sun=0,pan=0){let o=`<defs><linearGradient id="ps" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${mix(C.sky1,C.set1,sun)}"/><stop offset="1" stop-color="${mix(C.sky2,C.set2,sun)}"/></linearGradient></defs><rect x="-500" y="-500" width="2100" height="2900" fill="url(#ps)"/>`;
 o+=`<circle cx="${820}" cy="${520+sun*360}" r="90" fill="${mix('#FFE680','#FF8A4C',sun)}" opacity=".95"/>`;
 o+=cloud(220-pan*.1+Math.sin(t*.3)*20,460,.8,'#FFFFFF')+cloud(700-pan*.1,330,.6,'#FFFFFF');
 o+=`<g transform="translate(${-pan*.3} 0)"><path d="M-800 1300 Q-300 1140 200 1260 Q600 1150 1000 1250 Q1400 1170 2000 1280 V1500 H-800 Z" fill="${mix(C.hill,'#C9A26B',sun*.5)}" stroke="${C.ink}" stroke-width="6"/></g>`;
 // trees parallax
 o+=`<g transform="translate(${-pan*.6} 0)">`+[[-60,1.0,0],[260,.8,1],[560,.9,2],[880,1.05,3],[1180,.85,0],[1480,1.0,1],[1800,.9,2],[2100,1,3]].map(([x,s,c])=>tree(t,x,1320,s,c)).join('')+`</g>`;
 o+=`<rect x="-500" y="1300" width="2100" height="1200" fill="${C.grass}"/>`;
 o+=`<path d="M-500 1560 Q540 1500 1600 1560 V1880 Q540 1830 -500 1880 Z" fill="${C.path}" stroke="${C.ink}" stroke-width="6"/>`;
 o+=`<g transform="translate(${-pan} 0)">`+[...Array(18)].map((_,k)=>{const x=-400+k*170+rnd(k)*60,y=1600+rnd(k+2)*220;return `<ellipse cx="${x}" cy="${y}" rx="${10+rnd(k+5)*10}" ry="6" fill="${C.path2}"/>`}).join('')+[...Array(10)].map((_,k)=>{const x=-300+k*260+rnd(k+8)*80,y=1360+rnd(k+1)*120;return leaf(x,y,rnd(k)*360,.7,C.leafC[k%4])}).join('')+`</g>`;
 return o+falling(t,9)}
function tree(t,x,y,s,c){const col=C.leafC[c];return `<g transform="translate(${x} ${y}) scale(${s})"><path d="M-30 0 L-20 -300 Q0 -330 20 -300 L30 0 Z" fill="${C.trunk}" stroke="${C.ink}" stroke-width="7"/><g transform="rotate(${Math.sin(t*1.3+x)*1.5} 0 -320)">${[[-100,-380,110],[60,-450,130],[120,-330,100],[-40,-520,110],[-150,-280,80]].map(([a,b,r])=>`<circle cx="${a}" cy="${b}" r="${r}" fill="${col}" stroke="${C.ink}" stroke-width="7"/>`).join('')}${[[-60,-420],[70,-380],[0,-500],[120,-430]].map(([a,b])=>`<circle cx="${a}" cy="${b}" r="16" fill="#FFF3D6" opacity=".35"/>`).join('')}</g></g>`}
const leaf=(x,y,r,s,c)=>`<g transform="translate(${x} ${y}) rotate(${r}) scale(${s})"><path d="M0 -30 C24 -20 26 14 0 30 C-26 14 -24 -20 0 -30 Z" fill="${c}" stroke="${C.ink}" stroke-width="5"/><path d="M0 -26 V26" stroke="${C.ink}" stroke-width="3"/></g>`;
const falling=(t,n=10)=>[...Array(n)].map((_,k)=>{const q=(t*.12+rnd(k))%1;return leaf(rnd(k+3)*1080+Math.sin(t*1.5+k)*60,300+q*1500,t*90+k*40,.9,C.leafC[k%4])}).join('');
const apple=(x,y,s=1,r=0)=>`<g transform="translate(${x} ${y}) rotate(${r}) scale(${s})"><path d="M0 -26 C-30 -44 -46 -10 -36 14 C-28 34 -8 36 0 28 C8 36 28 34 36 14 C46 -10 30 -44 0 -26 Z" fill="${C.apple}" stroke="${C.ink}" stroke-width="6"/><path d="M0 -26 q2 -14 8 -20" stroke="${C.trunk}" stroke-width="6" fill="none" stroke-linecap="round"/><path d="M6 -40 q16 -10 24 0 q-12 8 -24 0" fill="#6CC24A" stroke="${C.ink}" stroke-width="4"/><ellipse cx="-16" cy="-8" rx="7" ry="11" fill="#fff" opacity=".45"/></g>`;
const wheel=(x,y,r=0,s=1)=>`<g transform="translate(${x} ${y}) rotate(${r}) scale(${s})"><circle r="40" fill="#3B3B46" stroke="${C.ink}" stroke-width="7"/><circle r="18" fill="#FFD23F" stroke="${C.ink}" stroke-width="5"/><path d="M0 -34 V34 M-34 0 H34" stroke="#6B6B78" stroke-width="5"/></g>`;
// side-view red wagon; origin = ground under its middle. front = +x. lost: front wheel missing. tilt: degrees (front down +)
function wagon(x,y,{tilt=0,lost=false,apples=4,handle=null,dir=1}={}){const fw=lost?'':wheel(70,-40,x*1.5);let o=`<g transform="translate(${x} ${y}) scale(${dir} 1) rotate(${tilt} ${lost?70:0} -40)">${wheel(-70,-40,x*1.5)}${fw}`;
 o+=[...Array(apples)].map((_,k)=>apple(-60+k*40,-138-(k%2)*16,.8,k*20-30)).join('');
 o+=`<path d="M-110 -130 H110 L96 -60 H-96 Z" fill="${C.red}" stroke="${C.ink}" stroke-width="7"/><path d="M-100 -100 H100" stroke="${C.red2}" stroke-width="8"/></g>`;
 if(handle){const hx=x+dir*100,hy=y-80+(lost?tilt*1.2:0);o+=`<path d="M${hx} ${hy} L${handle[0]} ${handle[1]}" stroke="${C.ink}" stroke-width="16" stroke-linecap="round"/><path d="M${hx} ${hy} L${handle[0]} ${handle[1]}" stroke="#555" stroke-width="7" stroke-linecap="round"/><circle cx="${handle[0]}" cy="${handle[1]}" r="12" fill="${C.ink}"/>`}
 return o}
// ---------- cast
const K=(p,t)=>krishi2({S:KS,Y:G,talk:talk('k',t),swL:Math.sin(t*6)*9-(p.jump||0)*.1,swR:-Math.sin(t*6+1)*9+(p.jump||0)*.1,...p,closed:p.closed||(!p.oh&&!p.happyEyes&&!p.laugh&&!p.sad&&((t*.43)%1)<.05)});
const Ks=(p,t)=>krishiS({S:KS,Y:G,talk:talk('k',t),...p,closed:p.closed||((t*.43)%1)<.05});
const E=(p,t)=>gullu({y:G,s:.62,mouth:talk('e',t),blink:((t*.5+.2)%1)<.05,...p});
const Ch=(p,t)=>chiku({y:G,s:.58,talk:talk('c',t),blink:((t*.5+.3)%1)<.05,...p});
const chHand=(p,side)=>{const h=p[side]||(side==='hL'?[-170,-150]:[170,-150]),s=p.s||.58,f=p.flip||1;return [p.x+h[0]*s*f,(p.y||G)-(p.jump||0)+h[1]*s]};
const D=(p,t)=>puppy({y:G+10,s:.42,blink:((t*.4+.6)%1)<.05,...p});
const hearts=(u,x,y)=>[0,1,2].map(k=>{const q=(u*.6+k/3)%1;return `<path transform="translate(${x+Math.sin(k*2+u)*80} ${y-q*260}) scale(${.6+q*.5})" d="M0 20 C-40 -10 -30 -40 0 -24 C30 -40 40 -10 0 20 Z" fill="#FF7FB5" stroke="${C.ink}" stroke-width="4" opacity="${1-q}"/>`}).join('');
const ask=(u,x,y)=>u<0?'':`<text x="${x}" y="${y-Math.sin(u*4)*8}" text-anchor="middle" font-family="Poppins, sans-serif" font-weight="700" font-size="80" fill="#fff" stroke="${C.ink}" stroke-width="10" paint-order="stroke" opacity="${cl(u/.3)}">?</text>`;
function draw(t,s,u){const i=TL.indexOf(s);let o='',z=1,cx=540,cy=960;
 if(i===0){// Krishi walks right along the path pulling the wagon; leaves fall; camera tracks
  const X=lerp(380,820,u/5.6),pan=u*80;o+=park(t,0,pan);const k={X,...walkS(u,1.5,.8),aN:-35,bN:-60,dir:1};const hp=palmS(k,'N');
  o+=wagon(X-260,G+6,{handle:hp,tilt:Math.sin(u*9)*1.5})+Ks(k,t);
  z=1.15;cx=lerp(470,700,u/5.6);cy=1360}
 else if(i===1){// bump: the wagon hits a stone, the front wheel pops off and rolls away, apples bounce out; Krishi spins round, hands to cheeks
  o+=park(t,0,448);const hit=u>.25;const wx=500,wt=hit?Math.min(14,(u-.25)*80):0;
  o+=`<path d="M630 ${G+6} q14 -30 40 -30 q26 0 34 30 Z" fill="#A9A39A" stroke="${C.ink}" stroke-width="6"/>`;
  o+=wagon(wx,G+6,{lost:hit,tilt:wt,apples:hit?1:4});
  if(hit){const q=u-.25;o+=wheel(640+q*260,G-40-Math.abs(Math.sin(q*5))*60*Math.exp(-q),q*600);
   o+=[[-120,40],[-40,70],[60,90]].map(([vx,vy],k)=>{const qq=Math.min(q,.9),ax=wx+20+vx*qq*2.2,ay=Math.min(G+8,G-150-vy*2.4*qq+900*qq*qq);return apple(ax,ay,.8,q*300+k*50)}).join('')}
  if(u<.6)o+=Ks({X:780,...walkS(u,1.5,.8),aN:-35,bN:-60,dir:1},t);
  else o+=K({X:800,...keys(u,[[.6,{aL:40,bL:60,aR:40,bR:60,hL:4,hR:4,gx:-16,oh:true},.2],[1.3,{aL:150,bL:228,aR:150,bR:228,hL:4,hR:4,gx:-16,oh:true,mood:'worry'}],[3.2,{aL:150,bL:228,aR:150,bR:228,hL:4,hR:4,gx:-16,sad:true,mood:'worry',tilt:-6}]]),jump:hops(u,[.6],40,.35)},t);
  z=lerp(1.05,1.2,sm(u/4.4));cx=lerp(620,700,sm(u/4.4));cy=1330}
 else if(i===2){// Gullu walks in from the right and lifts the wagon's front with his trunk; Krishi gasps and claps
  o+=park(t,0,448);const gx_=u<1.2?lerp(1250,800,sm(u/1.2)):800,lift=cl((u-1.6)/1.0);const wx=480;
  const tip=[lerp(wx+150,wx+110,lift),lerp(G-90,G-150,lift)];const gp={x:gx_,tx:(tip[0]-gx_)/.62,ty:(tip[1]-G)/.62,cx:-120,cy:-120,legs:u<1.2?Math.sin(u*10)*14:0,jump:u<1.2?bob(u,1.6)*10:0,squint:lift>0&&lift<1,ear:Math.sin(u*4)*8};
  o+=wagon(wx,G+6,{lost:true,tilt:lerp(14,-6,lift),apples:1})+apple(380,G+4,.8,40)+apple(620,G+6,.8,-20)+E(gp,t);
  o+=K({X:220,...keys(u,[[0,{aL:150,bL:228,aR:150,bR:228,hL:4,hR:4,gx:16,sad:true,mood:'worry'}],[1.4,{aL:40,bL:60,aR:40,bR:60,hL:4,hR:4,gx:16,oh:true}],[2.8,{...dance(u,0,.6),gx:14,laugh:true}],[3.8,{aL:70,bL:-30+clapAt(u,[4.1,4.5])*40,aR:70,bR:-30+clapAt(u,[4.1,4.5])*40,hL:4,hR:4,happyEyes:true}]]),jump:u>2.8&&u<3.8?dance(u,0,.6).jump*.6:0},t);
  z=lerp(1.1,1.22,sm(u/5));cx=560;cy=1320}
 else if(i===3){// Chiku comes racing from the right, rolling the wheel in front of him, and holds it up
  o+=park(t,0,448);const cxp=u<3.2?lerp(1300,640,sm(u/3.2)):640,wx=u<3.2?cxp-120:null;
  o+=wagon(480,G+6,{lost:true,tilt:-6,apples:1})+apple(380,G+4,.8,40)+apple(620,G+6,.8,-20);
  o+=E({x:840,tx:(590-840)/.62,ty:-150/.62,cx:-140,cy:-120,blink:false,ear:Math.sin(u*4)*8},t);
  const cp={x:cxp,y:G,hL:u<3.2?[-200,-60]:[-110,-560],hR:u<3.2?[-120,-60]:[110,-560],happy:u>3.2,jump:u<3.2?bob(u,3)*30:hops(u,[3.3],50,.4),tail:Math.sin(u*8)*20};
  o+=Ch(cp,t);if(wx)o+=wheel(wx,G-40,-u*500);else{const [a,b]=chHand(cp,'hL'),[c,d]=chHand(cp,'hR');o+=wheel((a+c)/2,(b+d)/2-50,0,1)}
  o+=K({X:220,...keys(u,[[0,{aL:70,bL:-30,aR:70,bR:-30,hL:4,hR:4,gx:16,happyEyes:true}],[1.2,{aL:40,bL:60,aR:110,bR:130,hL:4,hR:4,gx:16,oh:true}],[3.4,{aL:140,bL:165,aR:140,bR:165,hL:16,kL:-20,hR:16,kR:-20,laugh:true}]]),jump:hops(u,[3.4],60,.45)},t);
  z=1.12;cx=lerp(640,560,sm(u/4.8));cy=1320}
 else if(i===4){// Krishi squats and pushes the wheel back on (click!); the puppy trots in with apples and drops them in the wagon
  o+=park(t,0,448);const on=u>1.6;o+=wagon(380,G+6,{lost:!on,tilt:on?0:-6,apples:1+(u>3.6?1:0)+(u>4.4?1:0)});
  o+=E({x:900,tx:on?-120:(600-900)/.62,ty:on?-140:-150/.62,cx:-160,cy:-120,ear:Math.sin(u*4)*8},t);
  const push=sm(cl((u-.4)/1.2));if(!on)o+=wheel(Math.max(450,palmS({S:KS,Y:G,X:lerp(620,570,push),ta:30,hN:60,kN:100,hF:50,kF:96,fN:-20,fF:-20,aN:45,bN:60,aF:38,bF:52,dir:-1},'N')[0]-30),G-40,-push*90);
  const k={X:lerp(620,570,push),...{ta:30,ha:-14,hN:60,kN:100,hF:50,kF:96,fN:-20,fF:-20,aN:45,bN:60,aF:38,bF:52},dir:-1,...(on?{happyEyes:true}:{})};o+=Ks(k,t);
  if(u>1.8&&u<2.4)o+=burst(u-1.8,450,G-40,7,90);
  const dpx=u<3.6?lerp(-120,200,sm((u-1.8)/1.8)):u<4.0?200:u<4.4?lerp(200,180,sm((u-4)/.4)):180;const carry=(u>1.8&&u<3.6)||(u>4.0&&u<4.4);
  o+=D({x:dpx,legs:u<3.6?Math.sin(u*16)*16:0,jump:u<3.6?bob(u,2.6)*20:0,tail:Math.sin(u*14)*24,mouth:carry?.3:0},t);if(carry)o+=apple(dpx,G+10-90*.42,.7,0);
  o+=Ch({x:1040,hL:[-170,-300],hR:[170,-300],happy:true,jump:bob(u,1.5)*20},t);
  z=lerp(1.25,1.15,sm(u/5.2));cx=520;cy=1380}
 else if(i===5){// Krishi cheers, grabs the handle and runs off to the right; her friends stay behind, puzzled
  o+=park(t,0,448);const run=u>1.0,X=run?lerp(520,1250,sm((u-1.0)/3.4)):520;
  if(!run)o+=wagon(330,G+6,{apples:4})+K({X:520,...dance(u,0,.5),gx:-10},t);
  else{const k={X,...runS(u,2.6),aN:-40,bN:-70,dir:1};o+=wagon(X-260,G+6,{apples:4,handle:palmS(k,'N'),tilt:Math.sin(u*14)*2})+Ks(k,t)}
  const gq=u>2.8;o+=E({x:200,tx:-60,ty:-180,ear:Math.sin(u*4)*8,squint:false,gx:gq?16:0},t)+Ch({x:120+260,y:G,hL:gq?[-170,-150]:[-170,-320],hR:gq?[120,-330]:[170,-320],oh:gq,gx:gq?14:0,jump:gq?0:bob(u,1.5)*20},t)+D({x:600,tail:gq?0:Math.sin(u*14)*20,ear:gq?-10:6,tilt:gq?10:0},t);
  if(gq)o+=ask(u-2.8,380,1360)+ask(u-3.0,600,1500);
  z=1.02;cx=560;cy=1080}
 else if(i===6){// further down the path Krishi stops, freezes, eyes wide; then she turns to look back
  o+=park(t,0,1100);const k=keys(u,[[0,{...runPose(u,1),gx:16}],[.3,{aL:40,bL:60,aR:40,bR:60,hL:20,kL:-30,hR:4,oh:true,gx:0},.2],[1.0,{aL:140,bL:165,aR:140,bR:165,hL:4,hR:4,oh:true}],[2.6,{aL:20,bL:30,aR:110,bR:60,hL:4,hR:4,gx:-16,mood:'worry',tilt:-8}]]);
  o+=wagon(340,G+6,{apples:4})+K({X:600,...k,jump:u<.3?runPose(u,1).jump:hops(u,[1.0],40,.35)},t);
  z=lerp(1.35,1.6,sm(u/1.2));cx=600;cy=1340}
 else if(i===7){// she runs back, hugs Gullu's trunk, high-fives Chiku and pats the puppy while saying thank you
  o+=park(t,0,448);const back=u<1.0;const X=back?lerp(1100,470,sm(u)):470;
  o+=wagon(1060,G+6,{apples:4});const hug=u>1.0&&u<2.6;
  o+=E({x:240,tx:hug?(420-240)/.62:-60,ty:hug?-260/.62:-180,cx:hug?40:-10,cy:hug?-150:-190,squint:hug,ear:Math.sin(u*5)*10},t);
  const cp={x:880,y:G,hL:u>2.6&&u<4.2?[-200,-330]:[-170,-150],hR:u>2.6&&u<4.2?[100,-340]:[170,-150],happy:u>2.6,jump:hops(u,[2.8],40,.4)};o+=Ch(cp,t);
  o+=D({x:700,jump:u>4.2?hops(u,[4.5],40,.4):0,tail:Math.sin(u*14)*(u>4?28:10),ear:u>4.2?10:0},t);
  if(back)o+=Ks({X,...runS(u,2.6),dir:-1},t);
  else o+=K({X,...keys(u,[[1.0,{aL:80,bL:120,aR:80,bR:120,hL:4,hR:4,gx:-16,happyEyes:true,tilt:-8},.2],[2.6,{aL:20,bL:30,aR:140,bR:150,hL:4,hR:4,gx:16,laugh:true,tilt:6}],[4.2,{aL:20,bL:30,aR:50,bR:20,hL:4,hR:16,kR:-20,gx:10,gy:12,happyEyes:true,lean:6}],[5.4,{aL:140,bL:165,aR:140,bR:165,hL:16,kL:-20,hR:16,kR:-20,laugh:true}]]),jump:hops(u,[5.4],50,.45)},t);
  if(u>1.0&&u<2.8)o+=hearts(u-1.0,240,1300);if(u>2.6&&u<3.2)o+=burst(u-2.6,800,1300,6,80);if(u>4.4)o+=hearts(u-4.4,720,1500);
  z=1.08;cx=560;cy=1220}
 else if(i===8){// Krishi hands out apples; Chiku and Gullu munch, the puppy gets a tummy-rub; everyone smiles
  o+=park(t,.25,448);o+=wagon(1060,G+6,{apples:1});
  const ga=u>.8;o+=E({x:220,tx:ga?-40:-60,ty:ga?-300:-180,cx:-60,cy:-190,squint:ga,mouth:ga?bob(u,2)*.4:0},t);if(ga)o+=apple(220-40*.62,G-300*.62-20,.75,0);
  const cp={x:870,hL:[-60,-290],hR:[60,-300],happy:true,jump:bob(u,1.2)*14};o+=Ch(cp,t);if(u>.4){const [a,b]=chHand(cp,'hL');o+=apple(a+30,b-20,.75,0)}
  o+=D({x:670,s:.42,tail:Math.sin(u*14)*28,ear:12,mouth:.3,jump:hops(u,[3.4],30,.4)},t);
  o+=K({X:450,...keys(u,[[0,{aL:20,bL:30,aR:95,bR:95,hL:4,hR:4,gx:16,happyEyes:true}],[1.6,{aL:20,bL:30,aR:95,bR:95,hL:4,hR:4,gx:-16,happyEyes:true}],[2.6,{aL:20,bL:30,aR:60,bR:40,hL:4,hR:4,gx:16,laugh:true,lean:4}]])},t);
  if(u<1.6){const [px,py]=palm({X:450,aL:20,bL:30,aR:95,bR:95},'R');o+=apple(px+10,py-10,.75,0)}
  z=1.1;cx=540;cy=1260}
 else{// moral: sunset, everyone waves together; leaves swirl
  const sn=sm(u/3);o+=park(t,.4+sn*.6,448)+wagon(1060,G+6,{apples:0});
  o+=E({x:220,tx:-40+Math.sin(u*6)*40,ty:-330,cx:-40,cy:-260,squint:true,ear:Math.sin(u*5)*12},t);
  o+=Ch({x:870,hL:[-170,-150],hR:[170+Math.sin(u*14)*20,-380],happy:true,jump:bob(u,1)*16},t)+D({x:670,tail:Math.sin(u*14)*28,ear:10,jump:bob(u,1.5)*16},t);
  o+=K({X:450,...keys(u,[[0,{...dance(u,1,.55)}],[2.8,{aL:20,bL:-20,aR:150,bR:170+Math.sin(u*12)*25,hL:4,hR:6,happyEyes:true,tilt:-6}],[5.2,{aL:140,bL:165,aR:140,bR:165,hL:16,hR:16,kL:-20,kR:-20,laugh:true}]]),jump:u<2.8?dance(u,1,.55).jump*.6:hops(u,[5.2],60,.45)},t);
  z=lerp(1.1,1.0,sm(u/6.4));cy=1150}
 const st=z!==1?cam(cx,cy,z,0,o):o;
 // transition: a gust of big autumn leaves sweeps across (under half a second)
 const e=s.d-u,q=e<.2?1-e/.2:u<.2&&i?1-u/.2:0;let w='';if(q>0){for(let k=0;k<22;k++)w+=leaf(-200+q*1500+rnd(k)*400-200,rnd(k+4)*1920,k*40+q*200,3+rnd(k+2)*2.5,C.leafC[k%4])}
 return st+fronds(t,['#C8553D','#F07D2E'],0,.7)+w}
const FILM={w:1080,h:1920,fps:30,capY:t=>380,subStroke:C.ink,subSize:60,subWrap:24,audio:{style:'meadow',bpm:92,birds:true},shots,draw};
