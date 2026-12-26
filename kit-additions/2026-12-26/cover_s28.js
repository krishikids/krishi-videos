// KG-012 MAMA SURPRISES: "Freeze! Who Moves First?"
// A freeze-dance contest on the roof at sunset. Papa wobbles out, Puppy chases a ball, a butterfly beats Krishi. Mama, hidden behind a tower of
// folded towels, does not move at all... because she has fallen asleep standing up. The winner gets her medal, and everyone freezes again so as not to wake her.
// Structure: a contest, one out at a time. Ending: the sleepy winner wins, and the freeze joke comes back. Never reuse the story.
const G=1705,KS=.5;FIT='glow';HAIR='pig';BPM=118;
const shots=[
{d:1.5,title:'Dance',music:'full',vo:[[.05,'Everybody, dance!','k',1.0]],sfx:[]},
{d:1.25,title:'Freeze',music:'stop',vo:[[.04,'Now *freeze!*','k',1.0]],sfx:[[0,'scratch'],[.06,'boing'],[1.0,'tick']]},
{d:1.75,title:'Rule',style:'hush',music:'sneak',vo:[[.12,'If you move, you are *out!*','k',1.0]],sfx:[[.0,'tick'],[.5,'tick'],[1.0,'tick'],[1.5,'tick']]},
{d:3.25,title:'Papa',style:'hush',music:'sneak',vo:[[2.1,'Papa is out!','k',1.0]],sfx:[[.0,'tick'],[.5,'tick'],[.75,'twinkle'],[1.0,'squeak'],[1.25,'squeak'],[1.55,'boing'],[1.75,'whoosh'],[1.98,'thud']]},
{d:2.65,title:'Puppy',style:'hush',music:'sneak',vo:[[1.55,'Puppy is out!','k',1.0]],sfx:[[.0,'tick'],[.1,'roll'],[.5,'tick'],[1.0,'bark'],[1.25,'whoosh'],[1.4,'step'],[1.55,'step'],[1.7,'step']]},
{d:5.1,title:'Krishi and Mama',style:'hush',music:'sneak',vo:[[.12,'Mama is so good at this!','k',1.0],[3.05,'Oh no! I moved!','k',1.0]],sfx:[[.0,'tick'],[.5,'tick'],[1.0,'tick'],[1.5,'tick'],[1.75,'twinkle'],[2.3,'squeak'],[2.55,'sneeze'],[2.95,'boing']]},
{d:3.1,title:'Mama wins',music:'full',vo:[[.08,'Mama wins!','p',1.0],[1.3,'Mama? You won!','k',1.0]],sfx:[[0,'tada'],[.1,'clap'],[.3,'clap'],[.5,'clap'],[.7,'clap'],[.9,'clap']]},
{d:3.0,title:'Asleep',style:'lullaby',music:'soft',vo:[[1.55,'She is *asleep!*','k',1.0]],sfx:[[.1,'swish'],[.35,'whoosh'],[.7,'flump'],[.85,'flump'],[2.45,'snore']]},
{d:3.7,title:'Winner sleeps',style:'lullaby',music:'soft',vo:[[.15,'Let the winner sleep.','p',1.0],[1.85,'Five more minutes.','m',1.0]],sfx:[[1.4,'step'],[1.65,'step'],[1.9,'boing'],[3.1,'snore']]}];
const C={ink:'#1d1013',tile:'#E08A5E',tile2:'#C97048',wall:'#F4CFA3',wall2:'#DFAE7C'};
const TW=['#FF8FB3','#FFF3DC','#4DB7E8','#FFD23F','#7FCB5A','#FFF3DC','#B68CFF','#FF8A3C','#5ED6C2'];
function roof(t,live=1){let s=`<defs><linearGradient id="dk" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#33246E"/><stop offset=".45" stop-color="#8C3F95"/><stop offset=".8" stop-color="#F4728A"/><stop offset="1" stop-color="#FFB877"/></linearGradient></defs><rect x="-700" y="-500" width="2500" height="1900" fill="url(#dk)"/>`;
 for(let k=0;k<26;k++){const x=-300+rnd(k)*1700,y=60+rnd(k+9)*560;s+=`<circle cx="${x}" cy="${y}" r="${3+rnd(k+2)*4}" fill="#fff" opacity="${.45+.45*Math.sin(t*2+k)}"/>`}
 s+=`<circle cx="880" cy="640" r="82" fill="#FFF0C2"/><circle cx="850" cy="622" r="14" fill="#F4DC9C"/><circle cx="905" cy="668" r="20" fill="#F4DC9C"/>`;
 // town far away
 for(let k=0;k<15;k++){const x=-420+k*130,h=150+rnd(k+3)*210,w=112;s+=`<rect x="${x}" y="${1290-h}" width="${w}" height="${h+60}" fill="${k%2?'#5B2F7E':'#6B3A8C'}"/>`;for(let r=0;r<Math.floor(h/52);r++)for(let c=0;c<2;c++)if(rnd(k*7+r*3+c)>.35)s+=`<rect x="${x+20+c*44}" y="${1290-h+22+r*50}" width="26" height="28" rx="4" fill="#FFD76B"/>`}
 // string lights: they bounce with the music and hold still on every freeze
 const col=['#FFD23F','#FF6FA3','#5ED6F2','#8BE06A','#FF9A3C'];let w='';for(const [x0,y0,x1,y1,sg,o] of [[-300,560,560,520,150,0],[520,520,1400,590,150,3]]){w+=`<path d="M${x0} ${y0} Q${(x0+x1)/2} ${(y0+y1)/2+sg*2} ${x1} ${y1}" fill="none" stroke="${C.ink}" stroke-width="7"/>`;for(let k=1;k<9;k++){const q=k/9,x=(1-q)*(1-q)*x0+2*q*(1-q)*(x0+x1)/2+q*q*x1,y=(1-q)*(1-q)*y0+2*q*(1-q)*((y0+y1)/2+sg*2)+q*q*y1,on=live?(Math.floor(t*BPM/60)+k)%2:1;w+=`<circle cx="${x}" cy="${y+26}" r="${on?40:28}" fill="${col[(k+o)%5]}" opacity=".25"/><circle cx="${x}" cy="${y+26}" r="19" fill="${col[(k+o)%5]}" stroke="${C.ink}" stroke-width="6"/>`}}s+=w;
 // parapet and plant pots
 s+=`<rect x="-700" y="1215" width="2500" height="210" fill="${C.wall}" stroke="${C.ink}" stroke-width="8"/>`;for(let k=0;k<17;k++)s+=`<rect x="${-660+k*150}" y="1262" width="74" height="122" rx="37" fill="${C.wall2}" stroke="${C.ink}" stroke-width="6"/>`;s+=`<rect x="-700" y="1190" width="2500" height="44" fill="#FFE3BF" stroke="${C.ink}" stroke-width="8"/>`;
 for(const [x,c] of [[40,'#FF6FA3'],[1010,'#FFD23F']]){s+=`<g transform="translate(${x} 1192)">${[-44,-18,10,38].map((a,k)=>`<path d="M0 -60 Q${a} -110 ${a*1.7} ${-140-(k%2)*34}" stroke="${C.ink}" stroke-width="16" fill="none"/><path d="M0 -60 Q${a} -110 ${a*1.7} ${-140-(k%2)*34}" stroke="#3FA85A" stroke-width="8" fill="none"/><circle cx="${a*1.7}" cy="${-146-(k%2)*34}" r="22" fill="${c}" stroke="${C.ink}" stroke-width="6"/><circle cx="${a*1.7}" cy="${-146-(k%2)*34}" r="8" fill="#fff"/>`).join('')}<path d="M-56 -70 H56 L42 0 H-42 Z" fill="#2F9FA8" stroke="${C.ink}" stroke-width="8" stroke-linejoin="round"/></g>`}
 s+=`<rect x="-700" y="1421" width="2500" height="1300" fill="${C.tile}"/><path d="M-700 1421 H1800" stroke="${C.ink}" stroke-width="7"/>`;for(let r=0;r<8;r++)s+=`<path d="M-700 ${1500+r*r*9+r*66} H1800" stroke="${C.tile2}" stroke-width="7"/>`;for(let k=-10;k<14;k++)s+=`<path d="M${540+k*110} 1424 L${540+k*250} 2500" stroke="${C.tile2}" stroke-width="7"/>`;
 s+=`<ellipse cx="540" cy="1745" rx="560" ry="150" fill="#6E4BC4" stroke="${C.ink}" stroke-width="8"/><ellipse cx="540" cy="1745" rx="480" ry="118" fill="none" stroke="#FFD23F" stroke-width="13" stroke-dasharray="34 22"/>`;return s}
const radio=(x,y,on,t)=>{const j=on?Math.abs(Math.sin(t*PI*BPM/60))*16:0,sq=on?1+Math.sin(t*2*PI*BPM/60)*.04:1;return `<ellipse cx="${x}" cy="${y+4}" rx="105" ry="15" fill="#3b1a2e" opacity=".3"/><g transform="translate(${x} ${y-j}) scale(${2-sq} ${sq})"><path d="M-62 -126 Q0 -196 62 -126" fill="none" stroke="${C.ink}" stroke-width="22"/><path d="M-62 -126 Q0 -196 62 -126" fill="none" stroke="#FFF3DC" stroke-width="10"/><rect x="-102" y="-132" width="204" height="130" rx="24" fill="#FF5A5F" stroke="${C.ink}" stroke-width="8"/>${[-52,52].map(d=>`<circle cx="${d}" cy="-58" r="${36+(on?j*.35:0)}" fill="#3A2B4A" stroke="${C.ink}" stroke-width="6"/><circle cx="${d}" cy="-58" r="14" fill="#FFD23F"/>`).join('')}<rect x="-32" y="-120" width="64" height="20" rx="6" fill="#BFF3E8" stroke="${C.ink}" stroke-width="5"/></g>`+(on?[0,1].map(k=>{const q=(t*.9+k*.5)%1;return `<g transform="translate(${x+60+k*50+q*60} ${y-170-q*170}) rotate(${Math.sin(t*6+k)*14})" opacity="${1-q}"><path d="M0 0 V-62 L34 -72 V-12" fill="none" stroke="#FFF3DC" stroke-width="9"/><ellipse cx="-12" cy="2" rx="16" ry="12" fill="#FFF3DC"/><ellipse cx="22" cy="-10" rx="16" ry="12" fill="#FFF3DC"/></g>`}).join(''):'')};
const bfly=(x,y,f,s=1,r=0)=>`<g transform="translate(${x} ${y}) rotate(${r}) scale(${s})"><g transform="scale(${f} 1)"><path d="M0 0 C-20 -58 -76 -52 -70 -14 C-68 8 -30 10 0 0 C-34 8 -52 40 -30 48 C-12 52 0 26 0 0 Z" fill="#5ED6F2" stroke="${C.ink}" stroke-width="6" stroke-linejoin="round"/><circle cx="-46" cy="-20" r="9" fill="#fff"/></g><g transform="scale(${-f} 1)"><path d="M0 0 C-20 -58 -76 -52 -70 -14 C-68 8 -30 10 0 0 C-34 8 -52 40 -30 48 C-12 52 0 26 0 0 Z" fill="#5ED6F2" stroke="${C.ink}" stroke-width="6" stroke-linejoin="round"/><circle cx="-46" cy="-20" r="9" fill="#fff"/></g><path d="M0 -20 V26" stroke="${C.ink}" stroke-width="12" stroke-linecap="round"/><path d="M0 -20 Q-10 -40 -20 -42 M0 -20 Q10 -40 20 -42" fill="none" stroke="${C.ink}" stroke-width="5" stroke-linecap="round"/></g>`;
const towel=(x,y,k,w=300,r=0)=>`<g transform="translate(${x} ${y}) rotate(${r})"><rect x="${-w/2}" y="-54" width="${w}" height="55" rx="25" fill="${TW[k%9]}" stroke="${C.ink}" stroke-width="7"/><path d="M${-w/2+20} -26 H${w/2-34}" stroke="${C.ink}" stroke-width="4" opacity=".45"/><path d="M${w/2-62} -51 V-3 M${w/2-44} -51 V-3" stroke="${TW[(k+4)%9]}" stroke-width="9"/></g>`;
// the tower of towels Mama carries. n towels, sway bends it, br = breathing
const pile=(x,y,n,sway=0,br=0)=>{let o='';for(let k=0;k<n;k++)o+=towel(x+sway*k*k*.42+(k%2?6:-6),y-k*(53+br),k,300-(k%3)*12,sway*k*.35);return o};
const MS=.7,MX=800,MY=1650;const armsUp={aL:30,bL:-60,aR:30,bR:-60};
function mam(t,o={}){const p={x:MX,y:MY,s:MS,...armsUp,...o};return mama(p)+(o.noPile?'':pile(p.x+Math.sin(rad(p.lean||0))*700*MS,p.y-(p.jump||0)-742*MS,o.n??10,o.sway||0,o.br||0))}
const K=(p,t)=>krishi2({S:KS,Y:G+30,X:500,talk:talk('k',t),...p});
const FK={aL:150,bL:172,aR:96,bR:24,hL:6,upR:.85,hR:14,kR:-20,lean:-6,tilt:7,swL:18,swR:-14};      // Krishi's frozen pose
const FP={aL:148,bL:178,aR:98,bR:60,hL:2,hR:34,kR:-64,lean:-4,tilt:-6};                                 // Papa's frozen pose, on one leg
const PX=215,PY=1660,PS=.68;
const PUP=(p,t)=>puppy({s:.72,x:300,y:1868,...p});
const face=(p,dy=-1188)=>{const l=rad((p.lean||0)),tl=rad((p.lean||0)+(p.tilt||0)*.6),x=0,y=dy*p.s;return [p.x+Math.sin(tl)*-y,p.y-(p.jump||0)+Math.cos(tl)*y]};
const wd=(t)=>.55+.45*Math.abs(Math.sin(t*15));
const zz=(u,x,y)=>{let o='';for(let k=0;k<3;k++){const q=((u*.55+k/3)%1);o+=`<text x="${x+q*120+Math.sin(q*9)*14}" y="${y-q*230}" font-family="Fredoka" font-weight="700" font-size="${44+q*52}" fill="#FFF9EA" stroke="${C.ink}" stroke-width="13" paint-order="stroke" stroke-linejoin="round" opacity="${Math.min(1,(1-q)*2)}">Z</text>`}return o};
const nap=(u,x,y)=>{const r=24+22*(.5+.5*Math.sin(u*3.4));return `<circle cx="${x+r*.7}" cy="${y+r*.5}" r="${r}" fill="#CFF3FF" opacity=".85" stroke="${C.ink}" stroke-width="5"/><path d="M${x+r*.4} ${y-r*.05} q${r*.2} ${-r*.3} ${r*.5} ${-r*.3}" stroke="#fff" stroke-width="7" fill="none" stroke-linecap="round"/>`};
const medal=(x,y,k)=>k<=0?'':`<g transform="translate(${x} ${y}) scale(${k})"><path d="M-46 -112 L0 -20 L46 -112" fill="none" stroke="${C.ink}" stroke-width="27"/><path d="M-46 -112 L0 -20 L46 -112" fill="none" stroke="#FF5A5F" stroke-width="15"/><circle r="50" fill="#FFD23F" stroke="${C.ink}" stroke-width="8"/>${star5(0,2,29,'#FFF9EA',5)}</g>`;
const danceP=(t)=>{const b=t*BPM/60*PI,s=Math.sin(b),p=Math.abs(s);return {aL:s>0?150:50,bL:s>0?172:130,aR:s>0?50:150,bR:s>0?130:172,hL:s>0?22:2,kL:s>0?-20:0,hR:s>0?2:22,kR:s>0?0:-20,lean:s*8,tilt:-s*7,jump:p*34,laugh:true}};
function draw(t,s,u){const i=TL.indexOf(s);let o='',z=1,cx=530,cy=1230;const bt=t*BPM/60*PI,sb=Math.sin(bt);
 const frozenAll=(ex={})=>papa({x:PX,y:PY,s:PS,...FP,...ex.p})+mam(t,ex.m||{})+PUP({rot:-16,paw:1,ear:-14,tail:24,mouth:.5,...ex.d},t);
 if(i===0){// everybody dances; the towers of towels sways
  o=roof(t)+radio(505,1520,true,t)+papa({x:PX,y:PY,s:PS,...danceP(t),talk:0})+mam(t,{jump:Math.abs(sb)*26,lean:sb*4,hL:sb>0?16:2,kL:sb>0?-18:0,hR:sb>0?2:16,kR:sb>0?0:-18,sway:sb*1.7,n:10});
  const k=add(dance(t,2,60/BPM),{});o+=PUP({jump:Math.abs(Math.sin(bt+1))*70,rot:sb*14,ear:sb*28,tail:Math.sin(t*22)*28,mouth:1},t)+K({...k,swL:sb*24,swR:sb*24,Y:G+45,X:510,aL:150+sb*16,bL:168+sb*16,aR:150-sb*16,bR:168-sb*16},t);
  z=1.0+.025*Math.pow(Math.abs(Math.cos(bt)),6);cy=1075}
 else if(i===1){// FREEZE! everyone stops in a silly pose; the camera bumps
  const q=1-Math.exp(-u*14),j=Math.sin(u*50)*Math.exp(-u*9);o=roof(t,0)+radio(505,1520,false,t)+frozenAll({p:{gx:u>.8?-8:0,lean:FP.lean+j*4,oh:u<.5},m:{sway:.5+j*1.4},d:{rot:-16+j*6}})+K({...FK,Y:G+45,X:510,lean:FK.lean+j*6,oh:false,gx:0},t);
  z=1.02+.04*q;cy=1075;cx=530+j*8}
 else if(i===2){// close-up: only her eyes move
  o=roof(t,0)+frozenAll({p:{},m:{sway:.5}})+K({...FK,Y:G+45,X:510,gx:u<.55?17:u<1.1?-17:0,mood:'worry'},t);z=lerp(1.55,1.63,u/1.75);cx=478;cy=1120}
 else if(i===3){// Papa wobbles on one leg. A butterfly lands on his nose
  const land=.8,w=u>land?Math.min(1,(u-land)/.7):0.12,out=u>1.72;const wob=Math.sin(u*(7+w*4))*w*13;let p={x:PX+110,y:PY+30,s:.7,...FP,lean:FP.lean+wob,tilt:-6-wob*.5,aL:148+Math.sin(u*15)*w*34,bL:178+Math.sin(u*15)*w*30,aR:98-Math.sin(u*15)*w*40,bR:60+Math.cos(u*15)*w*50,gy:u>land?9:0,gx:u<land?14:4,mood:'worry',oh:u>1.2};
  if(out){const e=u-1.72,f=cl(e/.26);p={...p,...keys(e,[[0,{aL:150,bL:170,aR:150,bR:170,hL:20,hR:30}],[.24,{aL:74,bL:20,aR:74,bR:20,hL:16,kL:-6,hR:16,kR:-6},.12],[.75,{aL:34,bL:-34,aR:92,bR:152,hL:4,hR:4},.25]]),lean:e<.24?14*(1-f):0,tilt:e>.75?7:0,jump:Math.sin(PI*f)*95,oh:e<.6,gy:e<.6?0:6,gx:0,mood:'worry',sy:1-Math.max(0,Math.sin((e-.24)*18))*Math.exp(-Math.max(0,e-.24)*6)*.12*(e>.24?1:0)}}
  o=roof(t,0)+radio(560,1520,false,t)+papa(p)+(out?puff(u-1.98,p.x,PY+30,'#FFE3BF'):'');
  const [nx,ny]=face(p);let bx,by,ff=wd(t);const q=cl(u/land);if(u<land){bx=lerp(620,nx,sm(q))+Math.sin(u*9)*40*(1-q);by=lerp(1000,ny+2,sm(q))+Math.cos(u*11)*46*(1-q)}else if(!out){bx=nx;by=ny+2;ff=.75+.25*Math.sin(t*6)}else{const e=u-1.72;bx=nx+e*330;by=PY-820-e*210+Math.sin(e*9)*40}
  const small=out||u<land;o+=bfly(bx,by,ff,u<land?lerp(1.1,.62,q):out?.9:.62,Math.sin(t*5)*8);
  o+=K({...FK,Y:G+75,X:770,S:.5,gx:-18,...(u>2.05?{mood:'',tilt:3}:{mood:'worry'})},t);z=lerp(1.04,1.1,sm(u/3));cx=lerp(505,490,sm(u/3));cy=1100}
 else if(i===4){// the ball rolls past Puppy
  const X0=520,bx=lerp(60,1330,u/2.0),go=u>1.22;const q=cl((u-1.22)/1.3);const px=lerp(X0,1330,q*q*.5+q*.5),pj=go?Math.abs(Math.sin(u*15))*50:0;
  o=roof(t,0);o+=K({...FK,Y:1610,X:250,S:.42,gx:16,...(u>1.5?{tilt:0}:{mood:'worry'})},t);
  const dog=puppy({x:0,y:1790,s:1.05,jump:pj,rot:go?8:-9,tilt:go?-6:lerp(-12,16,sm(cl((bx-250)/560))),ear:go?-26+Math.sin(u*16)*16:-8+Math.sin(u*26)*(u>.6?7:0),tail:Math.sin(u*(u>.5?34:6))*(u>.5?26:5),mouth:go?1:u>.8?.6:.1,gx:go?9:lerp(-10,10,sm(cl((bx-250)/560))),gy:3,legs:go?Math.sin(u*17)*24:0,paw:0,blink:false});
  const ball=`<ellipse cx="${bx}" cy="1862" rx="62" ry="11" fill="#3b1a2e" opacity=".3"/><g transform="translate(${bx} ${1802-Math.abs(Math.sin(u*4.4))*46}) rotate(${u*330})"><circle r="60" fill="#FF5A5F" stroke="${C.ink}" stroke-width="8"/><path d="M-58 -14 Q0 26 58 -14 M-50 32 Q0 66 50 32" fill="none" stroke="#fff" stroke-width="13"/><circle cx="-22" cy="-30" r="9" fill="#fff"/></g>`;
  o+=g(`translate(${px} 0)`,dog)+ball;if(go)for(let k=0;k<4;k++){const e=((u*2.4+k*.25)%1);o+=`<circle cx="${px-130-e*130}" cy="${1790-e*50}" r="${26*(1-e)+3}" fill="#FFE3BF" stroke="${C.tile2}" stroke-width="4" opacity="${1-e}"/>`}
  z=lerp(1.1,1.15,sm(u/2.4));cx=lerp(500,560,sm((u-1.2)/.8));cy=1290}
 else if(i===5){// only two left. Mama is amazing. The butterfly comes back... for Krishi's nose
  const L=1.95,sn=2.62,mv=u>sn;const br=Math.sin(u*2.6)*1.3;let k={...FK,X:300,Y:G+45,gx:u<1.75?18:4,gy:u>L?12:-4,oh:false};
  if(u>L&&!mv){const w=(u-L)/.67;k.tilt=7+Math.sin(u*34)*2.4*w;k.lean=-6+Math.sin(u*26)*2.2*w;k.mood='worry';k.closed=u>L+.42}
  if(mv){const e=u-sn;k={X:300,Y:G+45,...keys(e,[[0,{aL:60,bL:120,aR:60,bR:120,hL:14,hR:14,lean:9,tilt:12}],[.34,{aL:104,bL:158,aR:104,bR:158,hL:6,hR:6,lean:0},.16],[1.35,{aL:26,bL:-30,aR:26,bR:-30,hL:4,hR:4,tilt:8},.25]]),jump:e<.36?Math.sin(PI*e/.36)*120:0,closed:e<.3,oh:e>=.3&&e<1.3,sad:false,mood:'worry',gx:e<1.3?0:17,gy:e<1.3?0:-6,swL:e<.4?-30:Math.sin(u*8)*6,swR:e<.4?30:Math.sin(u*8)*6}}
  const kk={...FK,...k};if(mv){kk.upR=0;kk.upL=0;kk.kR=0}
  o=roof(t,0)+mam(t,{x:MX+22,sway:.5+Math.sin(u*2.6)*.12,br});o+=krishi2({S:.56,talk:talk('k',t),...kk});
  const [nx,ny]=bodyPt({...kk,S:.56},522,408,true);const q=cl((u-1.05)/(L-1.05));let bx,by,ff=wd(t);if(u<L){bx=lerp(760,nx,sm(q))+Math.sin(u*8)*50*(1-q);by=lerp(820,ny,sm(q))+Math.cos(u*10)*50*(1-q)}else if(!mv){bx=nx;by=ny;ff=.75+.25*Math.sin(t*6)}else{const e=u-sn;bx=nx+90+e*260;by=880-e*160+Math.sin(e*8)*40}
  if(u>1.0)o+=bfly(bx,by,ff,u<L?lerp(1,.5,q):mv?.85:.5,Math.sin(t*5)*8);z=lerp(1.02,1.09,sm(u/2.4));cx=lerp(530,505,sm(u/2.4));cy=1085}
 else if(i===6){// Mama wins! Everybody cheers. Mama... does not
  const h=hops(u,[.05,.45,.85],110,.36);const c=u<1.25;const br=Math.sin(u*2.6)*1.6;
  o=roof(t)+(u<2.6?confetti(u,540):'')+radio(505,1520,c,t)+papa({x:PX,y:PY,s:PS,...(c?{aL:150+Math.sin(u*15)*14,bL:172,aR:150-Math.sin(u*15)*14,bR:172,laugh:!(talk('p',t)>.2),talk:talk('p',t),jump:hops(u,[.0,.4,.8],70,.36)}:{...keys(u-1.25,[[0,{aL:150,bL:172,aR:150,bR:172}],[.05,{aL:24,bL:10,aR:88,bR:152},.25]]),gx:14,mood:'worry',tilt:6})});
  o+=mam(t,{sway:.5+Math.sin(u*2.6)*.15,br});
  o+=PUP({jump:hops(u,[.2,.6,1.0],70,.34),ear:Math.sin(u*14)*16,tail:Math.sin(u*22)*24,mouth:c?1:0,tilt:c?0:12,gx:6},t);
  o+=K({...(c?{aL:152+Math.sin(u*16)*12,bL:172,aR:152-Math.sin(u*16)*12,bR:172,hL:8,hR:8,laugh:true,jump:h}:keys(u-1.25,[[0,{aL:152,bL:172,aR:152,bR:172}],[.04,{aL:30,bL:14,aR:116,bR:148,gx:16,gy:-10,tilt:6,hL:4,hR:4},.22],[.75,{aL:30,bL:14,aR:128,bR:140,gx:16,gy:-10,tilt:9,lean:4,mood:'worry',hL:4,hR:4},.2]])),Y:G+45,X:500,swL:Math.sin(u*12)*(c?24:4),swR:Math.sin(u*12+1)*(c?24:4)},t);
z=lerp(1.0,1.07,sm((u-1.2)/1.6));cx=lerp(530,560,sm((u-1.2)/1.6));cy=1075}
 else if(i===7){// she pulls the top of the tower away: Mama is fast asleep, standing up
  const rv=u>.34,e=u-.34;const mp={x:MX-70,y:MY+30,closed:true,tilt:7+Math.sin(u*2.6)*2.2,n:rv?4:10,sway:rv?.25:.5,br:Math.sin(u*2.6)*1.6};
  o=roof(t,0)+(rv?burst(e,mp.x,900,11,430,['#FFD23F','#fff','#FF6FA3','#5ED6F2']):'')+mam(t,mp);
  const k={X:300,Y:G+40,...keys(u,[[0,{aL:24,bL:10,aR:132,bR:140,gx:16,gy:-8,lean:6}],[.2,{aL:40,bL:20,aR:112,bR:108,gx:16,gy:-8,lean:-8},.13],[.55,{aL:120,bL:164,aR:112,bR:162,oh:true,gx:16,gy:-8,hL:6,hR:6},.18],[1.5,{aL:30,bL:14,aR:100,bR:132,gx:4,gy:0,hL:4,hR:4,tilt:5},.22],[2.55,{aL:96,bL:150,aR:40,bR:-30,happyEyes:true,tilt:-6,hL:4,hR:4},.2]]),jump:hops(u,[.2],34,.3)+hops(u,[.62],50,.36)};
  if(rv)for(let n=0;n<6;n++){const q=cl(e/(.5+n*.05)),x0=mp.x,y0=mp.y-742*MS-(4+n)*53,x1=[560,1010,440,1080,630,960][n],y1=1880+(n%3)*18;const [x,y]=arc(q,x0,y0,x1,y1,8);o+=towel(x,y,4+n,270,q<1?q*(n%2?200:-200):(n%2?4:-5))}
  o+=krishi2({S:.54,talk:talk('k',t),...k});
  if(rv){const [fx,fy]=face({...mp,s:MS,lean:0},-1178);o+=nap(u,fx+12,fy+8)+zz(u,fx+88,fy-120)}
  z=lerp(1.04,1.16,sm((u-.4)/1.0));cx=lerp(530,560,sm((u-.4)/1));cy=lerp(1085,1040,sm((u-.4)/1))}
 else{// medal on. "Let the winner sleep." They tiptoe away... Mama mumbles, and everybody freezes again
  const fz=u>1.88,me=backE(cl((u-.05)/.25));const tp=(u>1.3&&!fz);const v=tp?u-1.3:.58;const mp={x:MX-60,y:MY+30,closed:true,tilt:7+Math.sin(u*2.6)*2.2,n:3,sway:.2,br:Math.sin(u*2.6)*1.6,oh:talk('m',t)>.3};
  o=roof(t,0)+mam(t,mp)+towel(930,1830,3,270,-4)+towel(900,1784,7,260,3)+towel(700,1862,5,270,5);const mx=mp.x,my=mp.y-742*MS-3*54;o+=medal(mx+4,my+72,me*.92);
  const j=fz?Math.sin((u-1.88)*46)*Math.exp(-(u-1.88)*8):0,st=Math.sin(v*13);
  let p={x:PX-10-v*30,y:PY,s:PS};p=fz?{...p,...FP,lean:-4+j*4,gx:15,oh:u<2.5,mood:'worry',happyEyes:false}:tp?{...p,aL:70,bL:150+st*10,aR:70,bR:150-st*10,hL:Math.max(0,st)*26,kL:-Math.max(0,st)*34,hR:Math.max(0,-st)*26,kR:-Math.max(0,-st)*34,lean:-4+st*3,jump:Math.abs(st)*12,gx:14}:{...p,talk:talk('p',t),aL:16,bL:8,aR:62,bR:164,happyEyes:u>.6&&u<1.2,tilt:5,gx:8};
  o+=papa(p);
  const pu={x:250-v*30,y:1868};o+=PUP(fz?{...pu,rot:-16+j*6,paw:1,ear:-14,tail:24,mouth:.1,gx:8}:{...pu,jump:tp?Math.abs(st)*16:0,ear:Math.sin(u*8)*8,tail:Math.sin(u*14)*16,gx:6,legs:tp?st*12:0},t);
  const kx=500-v*40;const k=fz?{...FK,X:kx,lean:-6+j*6,gx:17,gy:-6,mood:'worry',oh:u<2.5}:tp?{...tiptoe(v,-1,2.1),X:kx,gx:10}:{X:kx,...keys(u,[[0,{aL:92,bL:150,aR:92,bR:150,happyEyes:true,hL:4,hR:4}],[.7,{aL:30,bL:10,aR:80,bR:166,gx:6,hL:4,hR:4,tilt:5},.2]])};
  o+=K({...k,Y:G+45,swL:Math.sin(u*7)*(fz?0:6)+(fz?18:0),swR:Math.sin(u*7+1)*(fz?0:6)+(fz?-14:0)},t);
  const [fx,fy]=face({...mp,s:MS,lean:0},-1178);if(!mp.oh)o+=nap(u,fx+12,fy+8);o+=zz(u,fx+88,fy-120);
  z=lerp(1.04,1.08,sm(u/3.7));cx=530;cy=1070}
 return cam(cx,cy,z,0,o)}
const FILM={w:1080,h:1920,fps:30,subtitle:(c,t)=>capSub(c,t),audio:{style:'roofdisco',bpm:118,birds:false},shots,draw};

const covT=(l,y,fs)=>`<g font-family="Fredoka" font-weight="700" font-size="${fs}" text-anchor="middle">${l.map(([s,c],i)=>`<text x="540" y="${y+i*fs*1.02}" fill="${c}" stroke="#1d1013" stroke-width="44" paint-order="stroke" stroke-linejoin="round">${s}</text>`).join('')}</g>`;

FILM.draw=(t)=>{const k={...FK,X:470,Y:2130,S:.92,gx:-17,gy:2,mood:'worry',tilt:6,lean:-4};
return g('translate(-60 60) scale(1.1)',roof(3,1))+papa({x:120,y:1990,s:.86,...FP,gx:12,mood:'worry'})+mama({x:900,y:1990,s:.86,...armsUp})+pile(900,1990-742*.86,11,.35,0)+krishi2(k)+covT([['DO NOT','#FFF9EA'],['MOVE!','#FFD91F']],420,200)};
