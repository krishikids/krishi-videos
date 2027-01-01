// KG-023 PAPA SAYS IT IS EASY: "Papa and the Pop-Up Tent"
// The pop-up tent must go back into its tiny bag. Papa wears it, sits on it (it throws him, and his car keys drop into the tent, seen only by the viewers), rolls away in it,
// and at last wins in a cloud of dust. "Told you. Easy!" But the van is locked... "Where are my keys?" Jingle. "In the tent!" BOING: the last picture is the first picture.
// Structure: a contest between Papa and a thing, with a clue dropped on the way. Ending: smooth loop. Never reuse the story.
const G=1800,KS=.54;FIT='toad';HAIR='pig';BPM=138;
const shots=[
{d:2.5,title:'It is easy',music:'play',vo:[[.5,'It is *easy!*','p',.98]],sfx:[[0,'sproing'],[.55,'hop'],[1.1,'hop'],[1.65,'hop'],[2.2,'hop']]},
{d:2.4,title:'In this tiny bag',music:'sneak',vo:[[.35,'In this *tiny* bag?','k',.95]],sfx:[[.02,'pop'],[1.75,'creak']]},
{d:3.7,title:'Flat',music:'sneak',vo:[[.3,'Look, it is *flat!*','p',1.0]],sfx:[[0,'flump'],[1.35,'strain'],[1.78,'sproing'],[1.95,'upw'],[2.3,'keysj'],[2.72,'plop'],[2.95,'fallw'],[3.3,'thud']]},
{d:2.7,title:'The tent is winning',music:'full',vo:[[.75,'The tent is winning!','k',.95]],sfx:[[0,'roll'],[.95,'roll'],[1.85,'bonk'],[1.95,'roll']]},
{d:3.7,title:'The fight',music:'sneak',vo:[],sfx:[[.1,'tip'],[.4,'tip'],[.7,'tip'],[1.05,'whoosh'],[1.3,'scuffle'],[1.9,'boing'],[2.3,'bonk'],[2.8,'boing'],[3.2,'zipz']]},
{d:3.0,title:'Told you',music:'stop',vo:[[.75,'Told you.','p',.95],[1.62,'Easy!','p',.95]],sfx:[[0,'pop'],[1.55,'hop']]},
{d:3.5,title:'Keys',music:'stop',vo:[[.2,'Where are my keys?','p',1.0],[2.1,'They are in the *tent!*','k',.95]],sfx:[[.15,'patpat'],[.75,'patpat'],[1.42,'keysj'],[1.72,'keysj']]},
{d:3.6,title:'Boing',music:'stop',vo:[],sfx:[[.15,'tick'],[.55,'tick'],[.95,'tick'],[1.1,'zipz'],[1.62,'sproing'],[1.66,'pop'],[2.2,'hop'],[2.45,'keysj'],[2.75,'hop'],[3.3,'hop']]}];
const C={sky:'#8FE0F2',sky2:'#D7F6F4',hill:'#7CCB8B',hill2:'#5DB678',lake:'#4FB3E3',gr:'#A6DB5B',gr2:'#8FCB45',pine:'#2F8F62',pine2:'#3FA875'};
const bk=(t,o=.4)=>((t*.43+o)%1)<.05;
const K=(p,t)=>krishi2({S:KS,Y:G,talk:talk('k',t),swL:Math.sin(t*7)*6,swR:Math.sin(t*7+1)*6,...p,closed:p.closed||(!p.oh&&!p.happyEyes&&!p.laugh&&!p.nb&&bk(t))});
const P=(p,t)=>papaT({s:.64,talk:talk('p',t),...p,closed:p.closed||(!p.oh&&!p.happyEyes&&!p.nb&&bk(t,.6))});
const PU=(p,t)=>puppy({s:.6,blink:bk(t,.1),...p});
const pine=(x,y,s)=>`<g transform="translate(${x} ${y}) scale(${s})"><rect x="-18" y="-60" width="36" height="64" fill="#8A5A3A" ${Ik(7)}/><path d="M0 -420 L92 -270 H56 L128 -150 H80 L160 -40 H-160 L-80 -150 H-128 L-56 -270 H-92 Z" fill="${C.pine}" ${Ik(8)}/><path d="M-20 -350 L-50 -290 M-34 -240 L-70 -180" stroke="${C.pine2}" stroke-width="16" stroke-linecap="round"/></g>`;
function camp(t,o={}){const X=o.x||0;let s=`<defs><linearGradient id="sk39" x1="0" y1="0" x2="0" y2="1"><stop offset=".25" stop-color="${C.sky}"/><stop offset="1" stop-color="${C.sky2}"/></linearGradient></defs><rect x="-900" y="-300" width="3000" height="1760" fill="url(#sk39)"/><g transform="translate(${X} 0)">`+cloud(200+Math.sin(t*.3)*30,800,.6)+cloud(880-Math.sin(t*.25)*30,740,.5)+cloud(-420,820,.6)+cloud(1500,790,.6);
 s+=`<path d="M-900 1330 Q-560 1050 -200 1260 Q120 1000 480 1230 Q800 1040 1120 1240 Q1500 1040 2100 1300 V1500 H-900 Z" fill="${C.hill}" ${Ik(7)}/><rect x="-900" y="1320" width="3000" height="110" fill="${C.lake}"/><path d="M-900 1320 H2100" ${Ik(6)}/>`;for(let k=0;k<14;k++)s+=`<path d="M${-700+k*190+Math.sin(t*1.6+k)*16} ${1350+(k%3)*24} h70" stroke="#C6EEFF" stroke-width="8" stroke-linecap="round"/>`;
 s+=`<path d="M-900 1420 Q0 1380 540 1414 Q1200 1380 2100 1420 V2600 H-900 Z" fill="${C.gr}" ${Ik(8)}/>`;
 for(const [x,y,q] of [[-330,1450,.8],[40,1440,.62],[1050,1446,.78],[1330,1460,.9]])s+=pine(x,y,q);
 for(let k=0;k<26;k++){const x=-700+k*113,y=1500+rnd(k+2)*420;s+=`<path d="M${x-16} ${y} l6 -26 M${x} ${y} v-34 M${x+16} ${y} l-6 -26" stroke="${C.gr2}" stroke-width="9" stroke-linecap="round"/>`;if(k%3===0)s+=`<circle cx="${x+50}" cy="${y+16}" r="10" fill="#fff"/><circle cx="${x+50}" cy="${y+16}" r="4" fill="#FFC21F"/>`}
 return s+'</g>'}
const EXH=(p,t,g_=1)=>g_?onPapa(p,grassHead):'';
// Papa wearing the tent. h = hop 0..1
function wear(x,y,s,t,o={}){const a=(t)*2*PI*.9,h=Math.abs(Math.sin(a)),sw=Math.sin(a*.5+1)*7+(o.rot||0),run=t*2*PI*2.6;THB=o.th?1:0;
 const p={x,y,s,jump:h*46,lean:sw*.6,tilt:-sw*.9,hL:16+Math.sin(run)*26,kL:-Math.max(0,Math.cos(run))*46,hR:16-Math.sin(run)*26,kR:-Math.max(0,-Math.cos(run))*46,aL:104+Math.sin(t*15)*16,bL:138+Math.sin(t*15+1)*26,aR:o.th?64:104-Math.sin(t*15)*16,bR:o.th?96+Math.sin(t*9)*4:138,nb:true,...o.p};
 const X=x+Math.sin(rad(p.lean))*200*s,Y=y-p.jump-200*s,w=(h-.5)*.09,T=s*1.66;const st={rot:p.lean+Math.sin(a)*3,w:-w,sw:Math.sin(a*2)};
 const r=skirt19(X,Y,T,'b',st)+P(p,t)+(o.hair?EXH(p,t):'')+skirt19(X,Y,T,'f',st);const hd=papaHand(p,'R');THB=0;return {svg:r,hd,p}}
const FR={X:196,Y:1880,S:.46};
const back=u=>({aL:66,bL:-32,aR:60,bR:118+Math.sin(u*20)*5,lean:-9+Math.sin(u*16)*.8,tilt:-4,hL:6,hR:6,upL:.35,oh:true,gx:18,gy:-6,nb:true});
const K_BAG=(k,t,r=0,s=.62)=>{const [x,y]=palm(k,'R',70);return K(k,t)+tbag19(x,y-96*s,s,r)+grip(x+4,y-10,.62*(k.S||KS)*2,1,80,3)};
const speed=(x,y,d,u,n=3)=>[...Array(n).keys()].map(k=>`<path d="M${x} ${y+k*110} h${d*(90+k*14)}" stroke="#fff" stroke-width="13" stroke-linecap="round"/>`).join('');
function draw(t,s,u){const i=TL.indexOf(s);let o='',z=1,cx=540,cy=1200,fg='';THB=0;
 if(i===0){// frame one: Papa wears the tent and insists
  const W=wear(655,1850,.6,u+.18,{th:u>.36,p:u<.36?{oh:true,gx:-10}:{happyEyes:u>1.2,gx:-6,gy:2}});
  o+=camp(t)+W.svg;
  const hp=Math.abs(Math.sin((u+.18)*2*PI*.9));
  for(const d of [-1,1])o+=`<path d="M${655+d*345} ${1500-hp*46} q${d*36} 40 ${d*8} 92 M${655+d*372} ${1470-hp*46} q${d*44} 60 ${d*8} 130" fill="none" stroke="#fff" stroke-width="12" stroke-linecap="round"/>`;
  o+=K_BAG({...FR,...back(u),jump:u<.4?Math.sin((u+.1)/.5*PI)*40:0},t,-8,.56);
  o+=PU({x:318,y:1975,s:.42,jump:hops(u,[.55,1.65],36,.35),ear:Math.sin(u*14)*12,tail:Math.sin(u*20)*20,gx:7,gy:-6,tilt:-6},t);
  z=lerp(1.04,1.07,sm(u/2.5));cx=lerp(535,540,sm(u/2.5));cy=1215}
 else if(i===1){// close: the bag is as small as a pancake
  const wv=u;o+=camp(t,{x:180});
  const W=wear(905,1745,.5,u+.6,{th:true,p:{happyEyes:true}});o+=W.svg;
  const lk=u<1.0?{gx:15,gy:4}:u<1.65?{gx:17,gy:-9}:{gx:0,gy:0};
  const k={X:372,Y:2150,S:.94,...keys(u,[[0,{aL:14,bL:6,aR:58,bR:150,tilt:4,lean:1}],[1.0,{aL:14,bL:6,aR:62,bR:150,tilt:-7,lean:-3,mood:'worry'},.22],[1.68,{aL:40,bL:150,aR:60,bR:150,tilt:6,mood:'worry',nb:true},.22]]),jump:hops(u,[.02],30,.3)};Object.assign(k,lk);
  o+=K_BAG(k,t,Math.sin(u*4)*4,1.05);
  o+=PU({x:905,y:2010,s:.62,tilt:u<1.0?-9:12,ear:u>1.0?10:0,tail:Math.sin(u*13)*16,gx:-7,gy:-5},t);
  z=lerp(1.0,1.05,sm(u/2.4));cx=lerp(540,520,sm(u/2));cy=1190}
 else if(i===2){// flat... and up he goes. The keys fall into the tent
  const TX=650,TY=1800,sp=1.78;o+=camp(t);const tr=u>1.3&&u<sp?Math.sin(u*75)*(u-1.3)*9:0;
  const up=u<sp?.13+Math.max(0,.10*Math.exp(-u*7)*Math.cos(u*24))+(u>1.3?(u-1.3)*.09:0):.13+.87*(1+1.0*Math.exp(-(u-sp)*5)*Math.sin((u-sp)*21)-Math.exp(-(u-sp)*24));
  const wd=1+(1-Math.min(1,up))*.16;
  const keyT=cl((u-2.12)/.62);
  // Krishi and Puppy follow him with their eyes
  const eye=u<sp?{gx:16,gy:4}:u<2.35?{gx:14,gy:-11}:u<2.95?{gx:8,gy:-11}:{gx:18,gy:6};
  o+=K_BAG({X:228,Y:1880,S:.48,...keys(u,[[0,{aL:14,bL:6,aR:52,bR:140,tilt:5,hL:4,hR:4}],[1.35,{aL:14,bL:6,aR:52,bR:140,tilt:9,lean:5,mood:'worry',hL:4,hR:4},.2],[sp,{aL:60,bL:-30,aR:56,bR:132,lean:-9,tilt:-9,oh:true,hL:6,hR:6},.12],[3.3,{aL:52,bL:-48,aR:52,bR:140,tilt:4,oh:true,hL:4,hR:4},.16]]),...eye,jump:hops(u,[sp,3.3],44,.32)},t,-6,.56);
  if(u<sp){o+=tent19(TX+tr,TY,.98,{sy:up,sx:wd,nodoor:true});
   THB=u>.75?1:0;o+=P({x:TX+tr,y:TY+150-430*.98*(up-.13)*.5,s:.64,hL:74,kL:-30,hR:74,kR:-30,shadow:false,aL:34,bL:10,aR:u>.75?66:34,bR:u>.75?95:10,happyEyes:u>.2&&u<1.25,mood:u>1.35?'worry':'',gx:u>1.35?-8:0,gy:u>1.35?16:0,nb:u>1.3,tilt:u>1.35?-4:4,jump:u>1.3?Math.abs(Math.sin(u*40))*8:Math.exp(-u*7)*Math.abs(Math.sin(u*14))*40},t);THB=0;
   if(u>1.3)for(const d of [-1,1])fg+=`<path d="M${TX+d*410} ${1690+Math.sin(u*40)*6} q${d*30} 30 0 62 M${TX+d*446} ${1680-Math.sin(u*40)*6} q${d*34} 40 0 82" fill="none" stroke="#fff" stroke-width="11" stroke-linecap="round"/>`}
  else{const f=(u-sp)/.42,ins=u>2.7?keys19(0,-66,.82,86+Math.sin(u*3)*2,0)+star(52,-120,24*Math.abs(Math.sin(u*5)),u*80,'#fff'):'';
   o+=burst(u-sp,TX,1560,11,430,['#fff','#FFD91F','#FF7A2E'])+tent19(TX,TY,.98,{sy:up,sx:wd,inside:ins});
   if(f<1)o+=P({x:TX+f*40,y:lerp(1660,420,1-Math.pow(1-f,2)),s:.64,aL:150,bL:166,aR:150,bR:166,hL:40,kL:-30,hR:50,kR:-60,oh:true,nb:true,shadow:false,lean:f*40},t);
   // keys drop out of the sky into the open door
   if(keyT>0&&u<2.72){const e=keyT;fg+=keys19(lerp(690,TX,e),lerp(560,1735,e*e),.98,u*520,Math.sin(u*40)*10)}
   if(u>2.72&&u<3.1){for(let k=0;k<4;k++){const a=-PI/2+(k-1.5)*.6,q=(u-2.72)/.38;fg+=`<path d="M${TX+Math.cos(a)*(70+q*60)} ${1700+Math.sin(a)*(70+q*60)} l${Math.cos(a)*44} ${Math.sin(a)*44}" stroke="#FFD91F" stroke-width="${13*(1-q)}" stroke-linecap="round"/>`}}
   // he comes down beside the tent
   if(u>2.98){const e=cl((u-2.98)/.34),q=u-3.32;o+=P({x:lerp(860,905,e),y:lerp(500,2030,e*e)-Math.abs(Math.sin(cl(q/.25)*PI))*40,s:.55,hL:48,kL:-6,hR:60,kR:-20,aL:e<1?150:34,bL:e<1?160:16,aR:e<1?150:34,bR:e<1?160:16,oh:true,nb:true,gx:-12,gy:-4,shadow:false,mood:'worry',tilt:q>0?Math.sin(q*22)*7*Math.exp(-q*4):0},t)+EXH({x:902,y:2030,s:.6},t,0)}}
  o+=PU({x:372,y:1975,s:.42,ear:u>sp?16:Math.sin(u*8)*8,tail:Math.sin(u*16)*18,gx:5,gy:u>sp&&u<2.9?-8:-3,tilt:u>sp&&u<2.9?-14:4,jump:hops(u,[sp],50,.35)},t);
  z=lerp(1.12,1.06,sm((u-1.6)/.4));z=lerp(z,1.16,sm((u-2.45)/.25)*(1-sm((u-2.95)/.2)));cx=lerp(540,545,sm(u/2));cy=lerp(1225,1205,sm((u-1.6)/.4))}
 else if(i===3){// the tent is a wheel now, with Papa in it
  o+=camp(t);const R=296,turn=1.85;let x,a,dz=0;
  if(u<turn){x=lerp(1120,650,sm(u/turn*1.15));a=-(1120-x)/R*57.3}else{const q=(u-turn)/.9;x=650+q*q*760+q*60;a=-(1120-650)/R*57.3+(x-650)/R*57.3;dz=1}
  const y=1812-R-30,run=u*2*PI*3.4;
  o+=`<ellipse cx="${x}" cy="1822" rx="${R*1.05}" ry="30" fill="#1f3a36" opacity=".25"/>`+hoop19(x,y,R,a,'b');
  const rp=dz?a+(1120-650)/R*57.3:Math.sin(u*9)*8;
  const p={x:0,y:R-22,s:.37,shadow:false,hL:12+Math.sin(run)*40,kL:-Math.max(0,Math.cos(run))*60,hR:12-Math.sin(run)*40,kR:-Math.max(0,-Math.cos(run))*60,aL:88+Math.sin(run)*30,bL:140,aR:88-Math.sin(run)*30,bR:140,oh:Math.sin(u*8)>-.3,nb:true,gx:-10,mood:'worry',lean:dz?0:-6};
  o+=g(`translate(${x} ${y}) rotate(${rp})`,P(p,t)+(1?onPapa(p,grassHead):''))+hoop19(x,y,R,a,'f');
  if(u<turn-.2)fg+=speed(x+R+70,y-110,1,u);else if(u>turn+.12)fg+=speed(x-R-70,y-110,-1,u);
  o+=puff((u%.45),x+(dz?-R*.7:R*.7),1810,'#E9F5C9');
  const kx=222;o+=K_BAG({X:kx,Y:1905,S:.48,...keys(u,[[0,{aL:20,bL:30,aR:50,bR:138,tilt:3,gx:18,gy:-3,oh:true}],[.7,{aL:18,bL:8,aR:96,bR:150,tilt:-6,lean:-3,gx:18,gy:-3},.2],[1.8,{aL:62,bL:-30,aR:54,bR:136,lean:-7,tilt:-6,oh:true,gx:18,gy:-3},.14]]),jump:hops(u,[.75,1.12,1.8],38,.34)},t,u*30%8,.58);
  if(u>turn&&u<turn+.35)fg+=burst(u-turn,350,1560,7,170);
  o+=PU({x:365,y:1990,s:.4,jump:Math.abs(Math.sin(u*10))*24,ear:Math.sin(u*12)*12,tail:Math.sin(u*22)*24,gx:7,gy:-6,mouth:.6},t);
  z=lerp(1.07,1.13,sm(u/2));cx=lerp(560,540,sm(u/1.5));cy=1220}
 else if(i===4){// tiptoe, jump, dust
  const TX=700,j=1.02,f=1.3;o+=camp(t,{x:-60});
  if(u<f){const br=1+Math.sin(u*9)*.025;o+=tent19(TX+20,1800,.98,{sy:br,sx:2-br,door:0,rot:u>.8?Math.sin(u*40)*1.2:0});
   if(u<j){const q=u/j;o+=P({x:lerp(430,480,q),y:1880,s:.62,...tiptoe(u,1,1.7),hL:8+Math.max(0,Math.sin(u*10.7))*18,hR:8+Math.max(0,-Math.sin(u*10.7))*18,upL:0,upR:0,aL:52,bL:138,aR:62,bR:146,lean:9,tilt:-3,gx:16,gy:0,mood:'cross',nb:true},t)+EXH({x:lerp(430,480,q),y:1880,s:.62,lean:9,tilt:-3},t,0)}
   else{const q=(u-j)/(f-j);const p={x:lerp(480,TX,q),y:lerp(1880,1760,q)-Math.sin(q*PI)*200,s:.62,lean:lerp(9,62,q),aL:150,bL:165,aR:150,bR:165,hL:30,hR:30,kL:-30,kR:-30,oh:true,nb:true,shadow:false};o+=P(p,t)}}
  else{const q=u-f,R=lerp(150,276,backE(cl(q/.3)))*(u>3.3?1-sm((u-3.3)/.4)*.12:1);o+=`<ellipse cx="${TX}" cy="1815" rx="${R*1.2}" ry="34" fill="#1f3a36" opacity=".28"/>`+fight19(q,TX+Math.sin(q*9)*26,1545+Math.sin(q*13)*14,R)}
  // Krishi and Puppy hide behind the picnic box
  const pk=u<f?0:(u<1.9?1:(u<2.35?.25:(u<2.75?1:.2)));const pr=u<f?0:(u<f+.18?sm((u-f)/.18):1);const dn=u<f?0:lerp(pr,pk,sm((u-1.8)/.16));
  o+=`<clipPath id="hb39"><rect x="-900" y="-900" width="3000" height="2850"/></clipPath><g clip-path="url(#hb39)">`+K({X:222,Y:1880+dn*250,S:.5,aL:26,bL:158,aR:26,bR:158,oh:u>.9&&u<2.2,mood:'worry',gx:17,gy:-2,nb:true,tilt:Math.sin(u*9)*3,ground:false,happyEyes:false},t);
  o+=PU({x:385,y:1925+(u<f?0:dn*130),s:.42,ear:Math.sin(u*13)*12,gx:7,gy:-3,tail:Math.sin(u*18)*20},t)+`</g>`+cool19(250,1985,1.02);
  z=lerp(1.08,1.15,sm(u/3.4))+(u>f?Math.sin(u*47)*.004:0);cx=lerp(520,548,sm(u/1.4));cy=1240+(u>f?Math.sin(u*39)*4:0)}
 else if(i===5){// silence. It is in the bag
  o+=camp(t,{x:40});const PX=640,q=u;THB=u>1.5?-1:0;
  const p={x:PX,y:1850,s:.68,...keys(u,[[0,{aL:52,bL:-46,aR:62,bR:158,hL:9,hR:9}],[1.52,{aL:64,bL:94,aR:62,bR:158,hL:9,hR:9,tilt:-4},.2]]),mood:'',closed:u<.35,happyEyes:u>1.55,tilt:u<1.5?Math.sin(u*3)*2:-5,nb:true,gx:-8,sy:1+Math.exp(-u*5)*Math.sin(u*20)*.03};
  o+=`<circle cx="${PX}" cy="1240" r="430" fill="#FFF6C9" opacity=".45"/>`;for(let k=0;k<12;k++)o+=`<path transform="translate(${PX} 1240) rotate(${k*30+u*14})" d="M-34 -330 L34 -330 L70 -640 L-70 -640 Z" fill="#fff" opacity=".28"/>`;
  o+=burst(u,PX,1250,12,470,['#FFD91F','#fff','#E23B86'])+P(p,t)+onPapa(p,grassHead);const [hx,hy]=papaHand(p,'R');o+=tbag19(hx+4,hy-112,.98*backE(cl((u+.1)/.25)),Math.sin(u*3)*5)+grip(hx+6,hy-18,.78,1,78,3);THB=0;
  for(let k=0;k<4;k++){const f=(u*.8+k*.25)%1;fg+=star(hx+Math.cos(k*1.7+1)*150,hy-112+Math.sin(k*1.7+1)*140,22*Math.sin(f*PI),f*90,'#FFD91F')}
  if(u<.45)for(let k=0;k<7;k++){const e=u/.45,a=k*.9;fg+=`<circle cx="${PX+Math.cos(a)*(180+e*260)}" cy="${1560+Math.sin(a)*(120+e*130)}" r="${88*(1-e)}" fill="#F5E6C6" opacity="${.9-e*.5}"/>`}
  o+=K({X:232,Y:1895,S:.5,...keys(u,[[0,{aL:26,bL:150,aR:26,bR:150,oh:true,gx:17,gy:-7,lean:-3}],[.62,{aL:142,bL:160,aR:142,bR:160,laugh:true,gx:16,gy:-7,hL:12,hR:12,kL:-14,kR:-14},.16],[1.75,{aL:55,bL:-52,aR:55,bR:-52,happyEyes:true,tilt:6},.22]]),jump:hops(u,[.62,1.05],84,.4)},t);
  o+=PU({x:420,y:1985,s:.42,jump:hops(u,[.7,1.1,1.5],40,.34),tail:Math.sin(u*24)*26,mouth:.8,ear:Math.sin(u*12)*12,gx:6,gy:-7},t);
  z=lerp(1.07,1.12,sm(u/3));cx=lerp(540,552,sm(u/3));cy=1200}
 else if(i===6){// the van is locked
  o+=camp(t,{x:-200})+van19(640,1690,1.06);
  const a=Math.sin(u*14),sr=u<1.3,PX=700,no=u>2.75;
  const p={x:PX,y:1880,s:.66,...(sr?(u<.7?{aL:20,bL:-34+a*12,aR:20,bR:-34-a*12}:{aL:44,bL:-108+a*12,aR:44,bR:-108-a*12}):{aL:26,bL:26,aR:26,bR:26}),gx:sr?(u<.7?-6:8):-15,gy:sr?13:6,mood:'worry',nb:true,tilt:sr?a*2.5:(no?-9:-5),hL:5,hR:5,oh:no,closed:u>2.62&&u<2.72,lean:sr?a*1.2:0};
  o+=P(p,t)+onPapa(p,grassHead);
  // Krishi listens to the bag
  const sh=u>1.38&&u<2.0?Math.sin(u*46):0;const k={X:265,Y:1905,S:.6,...keys(u,[[0,{aL:16,bL:8,aR:46,bR:142,tilt:-3,gx:16,gy:-8}],[1.2,{aL:16,bL:8,aR:58,bR:164,tilt:10,gx:14,gy:4},.2],[2.08,{aL:55,bL:-52,aR:56,bR:152,tilt:-4,gx:16,gy:-8,nb:true},.2]]),jump:hops(u,[2.12],46,.36)};k.aR+=sh*5;
  o+=K_BAG(k,t,sh*16,.74);if(sh){const [x,y]=palm(k,'R',70);for(const d of [-1,1])fg+=`<path d="M${x+d*98} ${y-140} q${d*26} 40 0 84 M${x+d*126} ${y-154} q${d*34} 56 0 112" fill="none" stroke="#FFD91F" stroke-width="12" stroke-linecap="round"/>`}
  o+=PU({x:458,y:1975,s:.42,tilt:u>1.35?14:0,ear:u>1.35?14:4,tail:Math.sin(u*14)*16,gx:u>1.2?-6:6,gy:-7},t);
  z=lerp(1.08,1.2,sm((u-1.1)/.5))-sm((u-2.05)/.3)*.06;cx=lerp(545,505,sm((u-1.1)/.5))+sm((u-2.05)/.3)*30;cy=lerp(1210,1250,sm((u-1.1)/.5))-sm((u-2.05)/.3)*30}
 else{// open it... BOING: the first picture again, with the keys
  const bo=1.62;
  if(u<bo){o+=camp(t);const PX=620,sh=u>1.1?Math.sin(u*70)*(u-1.1)*10:0;const p={x:PX,y:2010,s:.84,gx:0,gy:15,mood:'worry',nb:true,tilt:Math.sin(u*2)*2,closed:(u>.36&&u<.46)||u>1.42,turn:0,oh:false};Object.assign(p,papaReach(p,'L',PX-78,1500,1),papaReach(p,'R',PX+92+Math.max(0,u-1.1)*30,1478,1));
   o+=P(p,t)+onPapa(p,grassHead)+tbag19(PX+sh,1490+Math.abs(sh)*.4,1.22*(u>1.1?1+(u-1.1)*.22:1),sh*.7)+grip(PX-122+sh,1500,1.05,-1,8,4)+grip(PX+122+sh,1486,1.05,1,-8,4);
   const hd=sm(u/.55);o+=K({X:lerp(262,240,hd),Y:1945+hd*110,S:.5,aL:26,bL:158,aR:26,bR:158,mood:'worry',gx:17,gy:-6,nb:true,closed:u>1.2,ground:false,tilt:4},t)+cool19(240,2085,1.05)+PU({x:892,y:2010+hd*30,s:.52,ear:u>1?20:4,tilt:-8,gx:-7,gy:-6,blink:u>1.2},t);
   z=lerp(1.04,1.12,sm(u/1.5));cx=lerp(545,552,sm(u/1.5));cy=lerp(1200,1215,sm(u/1.5))}
  else{const v=u-bo,E=3.6-bo;const W=wear(655,1850,.6,v+.18+(2/ .9-E)/1*0+((1/.9*2)-E)%(1/.9),{hair:false,th:false,p:{oh:v<.55||v>1.6,happyEyes:v>.95&&v<1.5,gx:v>.55?10:0,gy:v>.55?-6:0,...(v>.4?{aR:66,bR:152+Math.sin(v*12)*8}:{})}});
   o+=camp(t)+burst(v,655,1420,14,520,['#FFD91F','#fff','#FF7A2E'])+W.svg;
   if(v>.34){const [hx,hy]=W.hd;fg+=keys19(hx+14,hy-10,.86,Math.sin(v*13)*16,Math.sin(v*21)*8)}
   const e=v/E;o+=K_BAG({...FR,...keys(v,[[0,{...back(v)}],[.5,{aL:55,bL:-52,aR:54,bR:136,laugh:true,gx:16,gy:-6,tilt:5,hL:4,hR:4},.18],[1.62,{...back(v)},.2]]),jump:hops(v,[0,.55,.95],44,.36)},t,-8,.56);
   o+=PU({x:318,y:1975,s:.42,jump:hops(v,[0,.6,1.0],40,.35),ear:Math.sin(v*14)*12,tail:Math.sin(v*20)*20,gx:7,gy:-6,tilt:-6,mouth:v>.5?.7:0},t);
   if(v<.12)fg+=`<rect x="-900" y="-900" width="3000" height="4000" fill="#fff" opacity="${.85*(1-v/.12)}"/>`;
   z=1.04+.05*Math.exp(-v*4)*Math.cos(v*16);cx=535;cy=1215}}
 THB=0;return cam(cx,cy,z,0,o+fg)}
const FILM={w:1080,h:1920,fps:30,subtitle:(c,t)=>capSub(c,t),audio:{style:'campkazoo',bpm:138,birds:false},shots,draw};
