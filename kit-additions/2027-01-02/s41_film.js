// KG-025 KRISHI LOGIC: "You Cannot See Me!"
// Krishi hides in the middle of the room with her hands over her eyes: if she cannot see them, they cannot see her. Papa looks for her in a teapot, a strawberry "flies", Gullu and Puppy hide too.
// Then Mama comes with a tower of dirty dishes. "Who will wash these?" Papa slowly covers his own eyes: "You cannot see me!" "Who wants ice cream?" Every hand comes down. "Found you!"
// Structure: a rule that spreads from the child to the grown-up. Ending: a tricked trickster, Mama wins. Never reuse the story.
const G=1850,KS=.56;FIT='banana';HAIR='pig';BPM=120;
const shots=[
{d:2.6,title:'You cannot see me',music:'play',vo:[[.25,'You cannot *see* me!','k',.95]],sfx:[[0,'pop'],[.05,'clinkl'],[1.5,'clinkl'],[2.0,'plip']]},
{d:2.7,title:'Where is Krishi',music:'play',vo:[[.75,'Where is Krishi?','p',.97]],sfx:[[0,'swish'],[.1,'creak'],[2.05,'plip']]},
{d:3.3,title:'Flying strawberry',music:'sneak',vo:[[1.35,'A *flying* strawberry!','p',1.0]],sfx:[[.1,'tip'],[.45,'tip'],[.8,'pop'],[1.0,'flutter'],[2.85,'munch']]},
{d:3.2,title:'Everybody hides',music:'full',vo:[[.6,'You cannot see us!','e',.97]],sfx:[[.02,'hop'],[.3,'flap'],[.5,'flump'],[1.75,'whoosh'],[2.1,'pop'],[2.5,'scrib']]},
{d:3.0,title:'The dishes',music:'stop',vo:[[1.0,'Who will wash these?','m',.97]],sfx:[[0,'dishes'],[.5,'clinkl'],[2.35,'clinkl'],[2.6,'bonk']]},
{d:3.5,title:'Papa hides',music:'stop',vo:[[2.0,'You cannot see *me!*','p',.92]],sfx:[[.25,'tick'],[.65,'tick'],[1.05,'tick'],[1.45,'swish']]},
{d:3.2,title:'Ice cream',music:'sneak',vo:[[.75,'Who wants *ice cream?*','m',.95]],sfx:[[2.02,'whoosh'],[2.06,'pop'],[2.1,'boing'],[2.35,'bark']]},
{d:4.1,title:'Found you',music:'play',vo:[[.15,'Found you, Papa!','m',.97]],sfx:[[0,'dishes'],[1.28,'squeak'],[1.86,'squish'],[2.3,'bub1'],[2.8,'bub1'],[3.3,'bub1']]}];
const C={wall:'#B5DE7B',wall2:'#C3E78F',fl:'#D9704A',fl2:'#C55F3B',rug:'#FFF1D0',rug2:'#FF9CB8',fr:'#FFFDF6'};
const bk=(t,o=.4)=>((t*.43+o)%1)<.05;
const K=(p,t)=>krishi2({S:KS,Y:G,talk:talk('k',t),swL:Math.sin(t*7)*6,swR:Math.sin(t*7+1)*6,...p,closed:p.closed||(!p.oh&&!p.happyEyes&&!p.laugh&&!p.nb&&bk(t))});
const PP=f=>(p,t)=>f({s:.66,talk:talk('p',t),...p,closed:p.closed||(!p.oh&&!p.happyEyes&&!p.nb&&bk(t,.6))});const P=PP(papa),PF=PP(papaF);
const MA=(p,t)=>mama({s:.66,talk:talk('m',t),...p,closed:p.closed||(!p.oh&&!p.happyEyes&&!p.nb&&bk(t,.2))});
const PU=(p,t)=>puppyC({s:.6,blink:bk(t,.1),...p});
const GU=(p,t)=>gulluC({s:.9,blink:bk(t,.3),ear:Math.sin(t*8)*7,...p,mouth:Math.max(p.mouth||0,talk('e',t))});
const leaf=(x,y,s,r)=>`<g transform="translate(${x} ${y}) rotate(${r}) scale(${s})"><path d="M0 40 C-34 10 -28 -30 0 -50 C28 -30 34 10 0 40 Z" fill="${C.wall2}"/><path d="M0 46 V-26" stroke="${C.wall}" stroke-width="7"/></g>`;
function room(t,o={}){let s=`<rect x="-900" y="-900" width="3000" height="2500" fill="${C.wall}"/>`;for(let r=0;r<11;r++)for(let c=0;c<16;c++)s+=leaf(-860+c*180+(r%2)*90,430+r*115,.62,(r+c)%2?24:-24);
 if(o.win!==false)s+=`<g transform="translate(${o.wx||180} 0)"><path d="M-130 1130 V880 A130 130 0 0 1 130 880 V1130 Z" fill="#9FE0FF" ${Ik(9)}/><circle cx="52" cy="860" r="36" fill="#FFF3A8"/><path d="M-126 1060 Q-50 990 20 1046 Q80 1006 126 1040 V1126 H-126 Z" fill="#5DB678"/><path d="M0 752 V1130 M-130 950 H130" stroke="#fff" stroke-width="16"/><path d="M-130 1130 V880 A130 130 0 0 1 130 880 V1130 Z" fill="none" stroke="#fff" stroke-width="24"/><path d="M-143 1143 V880 A143 143 0 0 1 143 880 V1143 Z" fill="none" ${Ik(8)}/></g>`;
 if(o.lamp!==false)s+=`<g transform="translate(${o.lx||1000} 0)"><path d="M0 1500 V960" ${Ik(26)}/><path d="M0 1500 V960" stroke="#FFD23F" stroke-width="12"/><path d="M-96 980 L-58 830 H58 L96 980 Z" fill="#7C5CFF" ${Ik(9)}/><path d="M-50 950 L-30 860" stroke="#B7A4FF" stroke-width="13" stroke-linecap="round"/></g>`;
 s+=`<rect x="-900" y="1500" width="3000" height="1500" fill="${C.fl}"/>`;for(let k=0;k<9;k++)s+=`<path d="M-900 ${1560+k*80} H2100" stroke="${C.fl2}" stroke-width="7"/>`;s+=`<rect x="-900" y="1474" width="3000" height="36" fill="#fff" ${Ik(7)}/>`;
 if(o.rug!==false)s+=`<ellipse cx="540" cy="1835" rx="640" ry="185" fill="${C.rug}" ${Ik(8)}/><ellipse cx="540" cy="1835" rx="556" ry="147" fill="none" stroke="${C.rug2}" stroke-width="18" stroke-dasharray="36 26"/>`;
 return s}
const lift=q=>Math.sin(cl(q)*PI);
const scr=(x,y,d,u)=>[0,1,2].map(k=>`<path d="M${x+d*k*26} ${y-k*26+Math.sin(u*20+k)*3} q${d*26} -34 ${d*8} -62" fill="none" stroke="#fff" stroke-width="12" stroke-linecap="round"/>`).join('');
function draw(t,s,u){const i=TL.indexOf(s);let o='',z=1,cx=540,cy=1200,fg='';
 if(i===0){// frame one: she hides in the middle of the room, he looks in the teapot
  o+=room(t,{wx:545,lx:1020});
  const bo=Math.abs(Math.sin((u+.12)*6.2)),k=hideK({X:330,Y:1716,S:.66,happyEyes:true,tilt:Math.sin(u*6.2)*4,lean:Math.sin(u*6.2)*2.5,jump:bo*26,sy:1-(.12-Math.min(.12,bo*.3)),hL:3,hR:3},1,{w:Math.sin(u*14)*4});
  const pk=u>2.0,lf=u<.34?lift((u+.1)/.44)*150:0,near=sm(u/.5);
  const p={x:842,y:1900,s:.72,nb:true,lean:-7*near+(pk?5:0),tilt:pk?4:-13*near,gx:pk?-2:-13,gy:pk?0:13,mood:'worry',closed:u>1.02&&u<1.1,oh:u<.3};
  const tx=700,ty=1420-near*40+(pk?30:0);Object.assign(p,papaReach({...p,lean:0},'L',tx+86,ty+30,1),papaReach({...p,lean:0},'R',tx+190,ty-205+(pk?40:0),1));
  o+=pouf20(330,1880,1.12)+K(k,t)+P(p,t)+pot20(tx,ty,1.12,-8+Math.sin(u*9)*3);const [rx,ry]=papaHand(p,'R');
  o+=lid20(lerp(tx,rx-44,sm((u-.1)/.25)),lerp(ty-118,ry-34,sm((u-.1)/.25))-lf,1.05,u<.35?u*900%360:16)+grip(rx-2,ry-26,.7,1,-10,3);
  o+=PU({x:590,y:1985,s:.56,gx:u<1.2?-8:7,gy:-7,tail:Math.sin(u*18)*20,tilt:u<1.2?-8:8,ear:Math.sin(u*9)*6},t);
  if(u<.3)fg+=burst(u,tx,ty-200,7,170);
  for(const d of [-1,1])fg+=`<path d="M${330+d*252} ${1210-bo*20} q${d*30} 44 ${d*6} 92" fill="none" stroke="#fff" stroke-width="12" stroke-linecap="round"/>`;
  z=lerp(1.04,1.09,sm(u/2.6));cx=540;cy=1225}
 else if(i===1){// very close: his face comes nearer and nearer
  o+=room(t,{win:false,lamp:false,rug:false});
  const ap=sm((u-.05)/1.1),us=u>1.95;
  const p={x:lerp(1000,905,ap),y:2420,s:1.02,lean:lerp(0,-9,ap),tilt:us?6:lerp(0,-9,ap),gx:us?0:-15,gy:us?0:7,mood:'worry',nb:true,closed:u>1.85&&u<1.95,aL:12,bL:6,aR:us?40:20,bR:us?-60:-10};
  const k=hideK({X:458,Y:2330,S:.98,tilt:Math.sin(u*9)*3-3,lean:-ap*3,jump:Math.abs(Math.sin(u*9))*12,laugh:u<.75,happyEyes:true},1,{w:Math.sin(u*16)*4});
  o+=P(p,t)+K(k,t);
  z=lerp(1.09,1.15,sm(u/2.6));cx=lerp(560,572,sm(u/2));cy=1240}
 else if(i===2){// one hand sneaks out. A strawberry with wings
  o+=room(t,{wx:940,lamp:false});
  const PLx=650,PLy=1400,g0=.8,fl=cl((u-.95)/1.65),eat=u>2.75;
  const m={x:890,y:1900,s:.70,gx:u<1?-14:-15,gy:u<1?8:0,happyEyes:u>1.9,nb:true,tilt:-4+Math.sin(u*3)*2,lean:-2};Object.assign(m,mamaReach(m,'L',PLx+80,PLy+18,1),{aR:34,bR:-44});
  const sx=lerp(PLx-36,362,sm(fl)),sy=lerp(PLy-84,1082,sm(fl))-Math.sin(fl*PI)*70+Math.sin(u*13)*10*(1-fl);
  let k={X:330,Y:1716,S:.66,happyEyes:true,tilt:u>.3&&u<1?9:3,lean:u<1?4:0,hL:3,hR:3,talk:0,sy:1+(eat?Math.sin(u*26)*.012:0),laugh:u>2.5&&!eat};
  const re=u<g0?sm(u/.7):1;const tg=u<g0?[lerp(470,PLx-46,re),lerp(1540,PLy-60,re)]:[sx+24,sy+52];const r0=kTo(k,'R',...tg,1);k={...k,...r0};k=hideK(k,1,{r:false,one:true});k.armsFront=true;
  const p={x:600,y:1770,s:.62,gx:u<.95?-4:clampG((sx-600)/16),gy:u<.95?4:clampG((sy-1040)/20),oh:u>1.0&&u<1.35,mood:'worry',nb:true,aL:24,bL:-20,aR:u>1.1?42:20,bR:u>1.1?-70:-10,tilt:u>1?Math.sin(u*4)*4:0,jump:hops(u,[1.02],40,.3)};
  o+=P(p,t)+pouf20(330,1880,1.12)+MA(m,t)+K(k,t);
  const sh=(a,b,q)=>straw20(PLx+a,PLy+b,.62,q);
  o+=sh(-58,-44,-12)+sh(58,-42,14)+sh(2,-50,4)+sh(-26,-82,8)+(u<g0?straw20(PLx-36,PLy-84,.66):'')+sh(32,-84,-8)+dish20(PLx,PLy,.84)+grip(PLx+96,PLy-6,.8,1,10,3);
  if(u>=g0&&!eat)fg+=wings20(sx,sy,t,1.15)+straw20(sx,sy,1.1,Math.sin(u*11)*12)+grip(sx+26,sy+40,.6,1,60,2);
  
  o+=PU({x:560,y:1995,s:.5,gx:-3,gy:u>1?-9:-6,tail:Math.sin(u*18)*20,tilt:u>1?-9:4,mouth:u>1?.5:0},t);
  z=lerp(1.05,1.12,sm(u/3));cx=lerp(560,525,sm((u-.9)/1.6));cy=1215}
 else if(i===3){// Gullu folds his ears over his eyes. Puppy too. Nobody here at all
  const po=sm((u-1.7)/.45);o+=room(t,{wx:900,lx:560,lamp:false});
  const f=sm((u-.3)/.22),pf=sm((u-2.0)/.18);
  const p={x:850,y:1850,s:.68,gx:u<2.5?-15:0,gy:u<2.5?4:0,mood:'worry',nb:true,tilt:6+Math.sin(u*3)*2,aL:30,bL:-60};{const [hx,hy]=[850+78,1850-1330*.68];Object.assign(p,papaReach(p,'R',hx+20,hy+Math.sin(u*22)*7-10,-1))}
  o+=P(p,t);if(po>.4)fg+=scr(955,905,1,u);
  const k=hideK({X:565,Y:1790,S:.56,happyEyes:true,tilt:Math.sin(u*7)*4,jump:Math.abs(Math.sin(u*7))*12,hL:3,hR:3},1,{w:Math.sin(u*15)*4});
  o+=pouf20(565,1930,.95)+K(k,t);
  o+=GU({x:250,y:1900,s:1.08,cov:f,jump:hops(u,[.02,.95],38,.34),tilt:Math.sin(u*6)*4,tx:-120+Math.sin(u*5)*20,ty:-120,sy:1+Math.sin(u*12)*.008},t);
  if(po>.02)o+=PU({x:775,y:2000,s:.68,cov:pf,jump:hops(u,[2.0],50,.35),tail:Math.sin(u*22)*24,mouth:pf*.5,gx:-7,gy:-6},t);
  z=lerp(1.3,1.05,po);cx=lerp(338,540,po);cy=lerp(1345,1215,po)}
 else if(i===4){// clatter. A tower of dirty dishes with Mama behind it
  o+=room(t,{wx:180,lx:1010});const wb=Math.sin(u*4.6)*9*(1-sm((u-2.2)/.6)*.3),TX=505,TY=1492;
  const m={x:745,y:1900,s:.76,gx:u<2.2?-3:-15,gy:3,mood:u>.6?'cross':'worry',nb:true,tilt:-wb*.35,lean:wb*.16,hL:5,hR:5,closed:u>.55&&u<.63};Object.assign(m,mamaReach(m,'L',TX-30,TY+14,1),mamaReach(m,'R',TX+132,TY+10,1));
  o+=MA(m,t)+tower20(TX,TY,.98,-wb,11);const [ax,ay]=mHand(m,-1,0),[bx,by]=mHand(m,1,0);o+=grip(ax-8,ay-14,1.0,-1,-20,3)+grip(bx-4,by-14,1.0,1,10,3);
  const p={x:200,y:1880,s:.68,gx:14,gy:u<.9?-6:3,oh:u<1.0,mood:'worry',nb:true,tilt:u>2.2?-7:3,lean:-5,aL:20,bL:10,aR:30,bR:20,jump:hops(u,[.03],50,.34)};
  o+=P(p,t);if(u>1.4)fg+=sweat17(u,262,960,2,1);
  const k=hideK({X:330,Y:1995,S:.46,tilt:5,happyEyes:true,hL:3,hR:3},1,{w:Math.sin(u*12)*3});
  const pe=u>.25;if(pe){k.happyEyes=false;k.nb=true;k.gx=14;k.gy=-10;Object.assign(k,hideK({...k},1,{w:26}))}
  o+=K(k,t)+PU({x:915,y:1985,s:.58,cov:u<.3?1:1-sm((u-.3)/.15),gx:-6,gy:-9,ear:20,tilt:-7},t);
  if(u>2.3){const q=u-2.3;fg+=`<g transform="translate(${420-q*120} ${1030+900*q*q*1.6}) rotate(${q*700})"><path d="M0 40 V-40" ${Ik(20)}/><path d="M0 40 V-40" stroke="#D5DCE6" stroke-width="8" stroke-linecap="round"/><ellipse cx="0" cy="-54" rx="20" ry="28" fill="#D5DCE6" ${Ik(7)}/></g>`}
  z=lerp(1.03,1.08,sm(u/3));cx=540;cy=1190+(u<.3?Math.sin(u*70)*6:0)}
 else if(i===5){// Papa looks left. Papa looks right. Papa has an idea
  o+=room(t,{win:false,lx:80,rug:false});const wb=Math.sin(t*3)*4;
  const m={x:905,y:1850,s:.60,gx:-14,gy:5,mood:'cross',nb:true,hL:4,hR:4,closed:u>2.9&&u<3.0,tilt:u>2.6?-7:0};Object.assign(m,mamaReach(m,'L',760,1525,1),mamaReach(m,'R',900,1525,1));
  o+=MA(m,t)+tower20(800,1520,.62,wb,11);
  const h=sm((u-1.4)/.55),gx=u<.28?0:u<.66?-16:u<1.05?16:0,gy=u<1.05?0:3;
  let p={x:430,y:2370,s:1.06,gx,gy,mood:h<.4?'worry':'',nb:true,tilt:u<.28?0:u<.66?-4:u<1.05?4:Math.sin(u*2.4)*2,aL:20,bL:8,aR:20,bR:8,happyEyes:h>.6,closed:u>1.1&&u<1.2};
  p=hideP(p,h);o+=PF(p,t);
  const k={X:192,Y:2150,S:.60,...keys(u,[[0,{aL:18,bL:8,aR:18,bR:8,gx:12,gy:-10,tilt:6}],[1.9,{aL:50,bL:130,aR:50,bR:130,gx:12,gy:-11,laugh:true,tilt:8},.2]]),nb:true,jump:hops(u,[1.95,2.4],40,.36)};
  o+=K(k,t);
  if(u>1.9)for(let k=0;k<7;k++){const f=(u*.9+k/7)%1,a=k*.9+.4;fg+=star(430+Math.cos(a)*(330+f*50),1130+Math.sin(a)*(300+f*50),26*Math.sin(f*PI),u*80+k*30,['#FFD91F','#fff','#FF9CB8'][k%3])}
  z=lerp(1.0,1.09,sm((u-.9)/1.4));cx=lerp(540,520,sm(u/2));cy=1160}
 else if(i===6){// "Who wants ice cream?" Every hand comes down
  const dn=sm((u-2.02)/.14),H=1-dn,v=u-2.02;o+=room(t,{wx:420,lamp:false});
  const m={x:912,y:1870,s:.72,gx:u<.6?-15:u<2?-4:-14,gy:2,nb:true,tilt:u<.6?-3:6,lean:u>.6?-3:0,happyEyes:u>2.25,closed:u>.5&&u<.58,aR:u>.6?40:36,bR:-50};Object.assign(m,u>.6&&u<2?mamaReach(m,'L',822,1065,-1):{aL:40,bL:-46});
  let p={x:585,y:1830,s:.68,tilt:Math.sin(u*3)*2,happyEyes:H>.5,oh:dn>.5&&v<.3,laugh:v>=.3,gx:15,gy:-2,nb:true,lean:dn*7,jump:v>0?hops(u,[2.04,2.5,2.9],60,.38):0};p=hideP({...p,aL:142+(v>0?Math.sin(u*16)*6:0),bL:166+(v>0?Math.sin(u*16)*14:0),aR:30,bR:-62},H);
  let k={X:372,Y:1925,S:.56,tilt:Math.sin(u*5)*3+dn*3,happyEyes:H>.5,laugh:dn>.5,gx:16,gy:-8,nb:true,hL:3+dn*9,hR:3+dn*9,jump:v>0?hops(u,[2.04,2.45,2.85],70,.36):0,lean:dn*6,aL:58,bL:-50,aR:80,bR:118};k=hideK(k,H);
  o+=MA(m,t)+(H>.3?PF(p,t):P(p,t));
  o+=GU({x:165,y:1880,s:.84,cov:H,jump:v>0?hops(u,[2.04,2.5],56,.38):0,mouth:dn*.8,gx:9,gy:-3,tx:-95,ty:-170-dn*40},t)+K(k,t);
  o+=PU({x:640,y:1995,s:.58,cov:H,gx:7,gy:-8,mouth:dn,tail:Math.sin(u*24)*26,jump:v>0?hops(u,[2.1,2.5,2.85],60,.34):0},t);
  if(v>0)for(const [a,b] of [[165,1090],[372,1150],[610,800]])fg+=v<.35?[-1,0,1].map(q=>`<path d="M${a+q*46} ${b-20} l${q*26} ${-54+Math.abs(q)*12}" stroke="#fff" stroke-width="13" stroke-linecap="round" opacity="${1-v/.35}"/>`).join(''):'';
  if(u>.72&&u<1.95)for(const q of [0,1,2]){const e=((u-.72)*1.3+q/3)%1;fg+=`<path d="M${797-e*90} ${1010-e*16} q-26 34 -4 74" fill="none" stroke="#FFD91F" stroke-width="${13*(1-e)+3}" stroke-linecap="round"/>`}
  const pz=sm((u-1.75)/.2);z=lerp(1.03,1.07,sm(u/1.6));cx=540;cy=1215}
 else{// "Found you, Papa!" His arms are full, so he can only shut his eyes
  o+=room(t,{wx:180,lamp:false});const sq=u>1.3,TX=335,TY=1560,wb=Math.sin(u*4)*5,hit=u>1.87?Math.exp(-(u-1.87)*5)*Math.sin((u-1.87)*24):0;
  const m={x:880,y:1800,s:.68,nb:true,happyEyes:u>.9,gx:-15,gy:2,tilt:-4+Math.sin(u*5)*2,...(u<1.0?{}:{aL:36,bL:-44})};if(u<1)Object.assign(m,mamaReach(m,'L',690,1160+Math.sin(u*16)*8,1));
  const ic={};Object.assign(m,mamaReach(m,'R',u>1.2?985:1000,u>1.2?1165-Math.abs(Math.sin(u*5))*26:1230,1));const [ix,iy]=mHand(m,1,10);
  o+=MA(m,t)+cone20(ix-4,iy-46,.86,-12,'#8FE3BF',sm(u/4))+grip(ix+4,iy+16,.75,1,0,3);
  let p={x:505,y:1930,s:.80,nb:true,mood:'worry',gx:u<.55?14:-13,gy:u<.55?-3:12,closed:sq,oh:u<.5,tilt:sq?5+Math.sin(u*9)*1.5:u<.55?5:-6,lean:3,sy:1-Math.max(0,hit)*.05};Object.assign(p,papaReach(p,'L',TX-60,TY+20,1),papaReach(p,'R',TX+120,TY+16,1));
  o+=P(p,t)+tower20(TX,TY,.9,-5+wb,9);const [ax,ay]=papaHand(p,'L'),[bx,by]=papaHand(p,'R');o+=grip(ax-10,ay-8,1.0,-1,-10,3)+grip(bx,by-8,1.0,1,10,3);
  // the sponge lands on his head
  if(u>1.65){const q=cl((u-1.65)/.22),yy=lerp(480,1930-1462*.80,q*q);o+=sponge20(lerp(560,538,q),yy-Math.max(0,hit)*10,.9,sq?4+hit*8:0)}
  if(u>1.87)fg+=puff(u-1.87,540,800,'#fff')+bubbles20(u,540,860,7,420,190);
  const cv=sm((u-2.45)/.25);let k={X:770,Y:1965,S:.58,gx:-14,gy:-10,nb:true,tilt:-4+Math.sin(u*6)*2,laugh:u>.2&&u<2.4,happyEyes:u>=2.4,hL:5,hR:5,jump:hops(u,[.2,1.75],50,.36),aL:30,bL:20};k={...k,...kReach(k,'R',790,640-Math.abs(Math.sin(u*4))*22*(1-cv),1)};if(cv>0)k=hideK(k,cv,{r:false,one:true});
  const [cxx,cyy]=palm(k,'R',30);o+=K(k,t)+cone20(cxx,cyy-40,.8,8,'#FF9CC2',sm(u/4))+grip(cxx+8,cyy+18,.72,1,0,3);
  o+=PU({x:545,y:2010,s:.52,gx:-4,gy:-9,tail:Math.sin(u*18)*22,mouth:.5,tilt:u>1.7?-8:4,jump:hops(u,[1.74],40,.33)},t);
  z=lerp(1.04,1.08,sm(u/4));cx=540;cy=1150;
  return cam(cx,cy,z,0,o+fg)+follow20(u,2.15,[['Krishi has more','#FFF9EA'],['big ideas. <tspan fill="#FFD91F">Follow</tspan>','#FFF9EA']])}
 return cam(cx,cy,z,0,o+fg)}
const clampG=v=>Math.max(-16,Math.min(16,v));
const FILM={w:1080,h:1920,fps:30,subtitle:(c,t)=>capSub(c,t),audio:{style:'peekaboo',bpm:120,birds:false},shots,draw};
