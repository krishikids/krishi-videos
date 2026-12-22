// ------------------------------------------------------------------ KR-LF-003 performers (same rigs and looks as the kit; only poses are new)
const GEST=[{aL:30,bL:-20,aR:100,bR:150,hL:4,hR:10,tilt:6,gx:6},{aL:96,bL:160,aR:40,bR:20,hL:12,kL:-20,hR:2,tilt:-6,gx:-4},{aL:60,bL:150,aR:60,bR:150,hL:6,hR:6,tilt:0},{aL:140,bL:200,aR:30,bR:-10,hL:4,hR:16,kR:-26,tilt:8,gx:8},{aL:20,bL:60,aR:110,bR:60,hL:2,hR:8,tilt:-4,gx:-8},{aL:92,bL:92,aR:92,bR:92,hL:8,hR:8,tilt:4},{aL:40,bL:110,aR:150,bR:180,hL:10,hR:4,kL:-20,tilt:-8,gx:10},{aL:70,bL:170,aR:20,bR:-30,hL:4,hR:4,tilt:6,gx:-6}];
function gest(u,seed=0,step=1.15,list=GEST){const L=[];for(let k=0;k*step<60;k++)L.push([k*step,list[(k*3+seed*5)%list.length],.32]);return keys(u,L)}
const KB=(t,p)=>({closed:!p.oh&&!p.happyEyes&&!p.laugh&&!p.closed?((t*.43+.2)%1)<.05:p.closed});
// Krishi's pose for a shot at time u: {side:true,q} for the side view, else {q} for the front/back view
function KP(s,sp,t,u){const d=s.d,X=span(sp,u,d),mv=moving(sp,u,d),T=talk('k',t);let p={},side=null;const m=sp.m;
 const base={X,Y:GY+(sp.yoff||0),S:KS0,talk:T};
 if(m==='gest')p=gest(u,sp.seed||0);
 else if(m==='jump')p={...keys(u%1.1,[[0,{aL:150,bL:190,aR:150,bR:190,hL:20,kL:-30,hR:20,kR:-30,happyEyes:true}],[.55,{aL:110,bL:40,aR:110,bR:40,hL:6,hR:6,laugh:true}]]),jump:hops(u%1.1,[0],70,.5)};
 else if(m==='cheer')p={...dance(u,0,.45),jump:bob(u,1.1)*40};
 else if(m==='clap'){const c=clapAt(u,[.5,1.0,1.5,2.0,2.5,3.6,4.1,4.6]);p={aL:lerp(70,92,c),bL:lerp(150,95,c),aR:lerp(70,92,c),bR:lerp(150,95,c),hL:6,hR:6,happyEyes:c>.3,jump:c*20,tilt:Math.sin(u*3)*5}}
 else if(m==='look')p={aL:30,bL:-20,aR:150,bR:250,hL:4,hR:10,gy:-16,gx:(sp.gx??0)+Math.sin(u*1.2)*10,tilt:-6,lean:Math.sin(u*1.5)*3};
 else if(m==='point')p={aL:20,bL:10,aR:140,bR:150,hL:4,hR:10,gy:-14,gx:sp.gx??-12,tilt:-6,oh:u>.6&&u<2};
 else if(m==='wave')p={aL:20,bL:-10,aR:150,bR:170+Math.sin(u*12)*28,hL:4,hR:8,tilt:-5,happyEyes:u>2};
 else if(m==='hug')p={aL:60,bL:120,aR:60,bR:120,hL:6,hR:6,happyEyes:true,tilt:Math.sin(u*2)*8,lean:Math.sin(u*2)*3};
 else if(m==='carry')p={aL:30,bL:-55,aR:30,bR:-55,hL:6,hR:6,happyEyes:u>1.5,tilt:Math.sin(u*1.6)*5,jump:bob(u,.8)*6};
 else if(m==='holdUp'){const q=cl((u-.3)/.6);p={aL:lerp(60,150,q),bL:lerp(110,175,q),aR:lerp(60,150,q),bR:lerp(110,175,q),hL:6,hR:6,happyEyes:q>.9,jump:bob(u,1)*10*q,gy:-10}}
 else if(m==='give'){const q=cl((u-(sp.at||.5))/.6);p={aL:30,bL:-55,aR:lerp(30,50,q),bR:lerp(-55,40,q),hL:6,hR:6,lean:q*4,gx:12,gy:-12,happyEyes:u>(sp.at||.5)+1.6}}
 else if(m==='tip')p=tiptoe(u,sp.dir||1,1.4);
 else if(m==='runF')p=u<(sp.t?sp.t[1]:0)?runPose(u,sp.dir||-1,2.6):{...gest(u,2),aL:150,bL:200,aR:150,bR:200,happyEyes:true,jump:hops(u,[(sp.t?sp.t[1]:0)+.1,(sp.t?sp.t[1]:0)+.7],60,.45)};
 else if(m==='sad'){const lf=sp.lift||99;p=u<lf?{aL:14,bL:20,aR:14,bR:20,hL:2,hR:2,sad:true,mood:'worry',tilt:Math.sin(u*.8)*4,gy:10}:keys(u,[[lf,{aL:60,bL:150,aR:60,bR:150,hL:6,hR:6,gy:-10,gx:10,oh:true}],[lf+1.2,{...GEST[3],happyEyes:true}]])}
 else if(m==='crouch')p={aL:60,bL:110,aR:sp.pet?70+Math.sin(u*5)*12:40,bR:sp.pet?100+Math.sin(u*5)*20:80,hL:30,kL:-50,hR:30,kR:-50,sy:.88,lean:10,gx:14,gy:12,tilt:10,jump:-14,happyEyes:sp.pet&&u>2};
 else if(m==='pick'){const c=u%2.2,dn=c<1.1?sm(c/.5)*(1-sm((c-.7)/.4)):0;p={aL:lerp(30,70,dn),bL:lerp(-10,100,dn),aR:lerp(110,70,dn),bR:lerp(150,60,dn),hL:6+dn*24,kL:-dn*44,hR:6+dn*24,kR:-dn*44,sy:1-dn*.1,lean:dn*12,gy:dn*14,gx:10,jump:-dn*14,happyEyes:dn<.2}}
 else if(m==='stir'){const a=u*5;p={aL:30,bL:-50,aR:34+Math.sin(a)*8,bR:-20+Math.cos(a)*25,hL:6,hR:6,lean:5,gy:16,gx:6,tilt:Math.sin(a)*5,happyEyes:((u*.5)%2)>1.2}}
 else if(m==='pour'){const q=cl((u-.5)/.6)-cl((u-2.4)/.5);p={aL:lerp(30,40,q),bL:lerp(-50,-20,q),aR:lerp(30,55,q),bR:lerp(-50,60,q),hL:6,hR:6,lean:q*5,gy:14,gx:8,oh:u>2.5&&u<3.4,laugh:u>3.4}}
 else if(m==='wash'){const r=Math.sin(u*14);p={aL:30+r*4,bL:-60-r*15,aR:30-r*4,bR:-60+r*15,hL:6,hR:6,gy:14,gx:-6,happyEyes:u>2,lean:4}}
 else if(m==='draw'){p={aL:40,bL:30,aR:100+Math.sin(u*9)*12,bR:140+Math.sin(u*9+1)*30,hL:4,hR:8,lean:6,gx:10,gy:16,tilt:8}}
 else if(m==='sniff'){p={aL:60,bL:150,aR:60,bR:150,hL:4,hR:4,closed:true,laugh:u>1.2,tilt:Math.sin(u*2)*8,jump:bob(u,.6)*14,lean:-3}}
 else if(m==='step'){p=keys(u,[[0,{aL:30,bL:-10,aR:30,bR:-10,hL:4,hR:4}],[.8,{aL:20,bL:0,aR:20,bR:0,hL:-8,kL:20,hR:4,lean:-6,gx:8}],[1.6,{aL:40,bL:60,aR:120,bR:150,hL:4,hR:4,gx:10,happyEyes:true}]]);p.X=X-cl((u-.6)/.8)*60}
 else if(m==='worried')p={aL:150,bL:220,aR:150,bR:220,hL:4,hR:4,oh:true,mood:'worry',jump:hops(u,[.2],30,.3)};
 else if(m==='hide')p={aL:110,bL:40,aR:110,bR:40,hL:20,kL:-40,hR:20,kR:-40,sy:.92,oh:true,gx:14,lean:-6,jump:-10};
 else if(m==='surprise'){const q=cl((u-(sp.at||.3))/.3);p={aL:lerp(60,160,q),bL:lerp(110,200,q),aR:lerp(60,160,q),bR:lerp(110,200,q),hL:6,hR:6,laugh:q>.5,jump:q>0?hops(u,[sp.at||.3,(sp.at||.3)+.8],90,.5):0}}
 else if(m==='danceF')p={...dance(u,sp.move??Math.floor(u/2.4)%4,.42),jump:bob(u,1.2)*24};
 else if(m==='sitSofa'){p={...gest(u,sp.seed||2,1.8,[{aL:50,bL:120,aR:50,bR:120,gy:-6},{aL:30,bL:-20,aR:100,bR:150,gy:-10},{aL:110,bL:170,aR:40,bR:80}]),seat:'cross',Y:SOFA.seat+30,...(sp.sleep?{aL:40,bL:60,aR:40,bR:60,closed:true,tilt:-14+Math.sin(u*1.4)*2}:{}),...(sp.hugM?{aL:80,bL:60,aR:20,bR:10,tilt:-8,happyEyes:true}:{})}}
 else if(m==='pose')p={};
 else if(m==='laughK')p={aL:40,bL:110,aR:40,bR:110,laugh:true,jump:bob(u,3)*8,tilt:Math.sin(u*6)*5};
 if(['runS','walkS','tipS'].includes(m)){const fn={runS,walkS,tipS}[m];const go=mv||!sp.t||!sp.x||sp.x[0]===sp.x[1];side={...(go?fn(u,m==='runS'?2.6:1.5):{}),dir:sp.dir||1}}
 if(side)return {side:true,q:{...base,...side,...(sp.p||{}),talk:T,closed:((t*.43)%1)<.05}};
 return {q:{...base,...p,...KB(t,p),...(sp.p||{})}}}
function Kdraw(s,sp,t,u){const r=KP(s,sp,t,u);return r.side?krishiS(r.q):krishi2(r.q)}
function KH(s,t,u,side='R'){const r=KP(s,s.k,t,u);if(r.side)return [r.q.X+60*(r.q.dir||1),GY-300];return palm(r.q,side)}
function KM(s,t,u){const a=KH(s,t,u,'L'),b=KH(s,t,u,'R');return [(a[0]+b[0])/2,(a[1]+b[1])/2]}
// ---- Papa
function PAdraw(s,sp,t,u){const X=span(sp,u,s.d),T=talk('p',t),m=sp.m;let p={};
 if(m==='gest')p=gest(u,sp.seed||0,1.3,[{aL:30,bL:-10,aR:90,bR:140},{aL:90,bL:140,aR:30,bR:-10},{aL:60,bL:120,aR:60,bR:120},{aL:20,bL:-20,aR:130,bR:170},{aL:70,bL:30,aR:20,bR:0}]);
 else if(m==='watch')p={aL:40,bL:-40,aR:40,bR:-40,gx:-14,gy:8,tilt:Math.sin(u*1.5)*4,happyEyes:u>3};
 else if(m==='laugh')p={aL:40,bL:110,aR:40,bR:110,laugh:true,jump:bob(u,3)*6,tilt:Math.sin(u*6)*4};
 else if(m==='cheer')p={aL:150,bL:180+Math.sin(u*10)*20,aR:150,bR:180-Math.sin(u*10)*20,laugh:true,jump:bob(u,1.2)*20};
 else if(m==='walkF'){const w=walkPose(u);p={aL:20+Math.sin(u*8.5)*14,bL:10,aR:20-Math.sin(u*8.5)*14,bR:10,hL:w.legL*.3,hR:w.legR*.3,jump:w.jump*.6,gx:-8}}
 else if(m==='kneel'||m==='kneelGest')p={...(m==='kneelGest'?gest(u,1,1.4,[{aL:30,bL:-10,aR:80,bR:130},{aL:80,bL:130,aR:30,bR:-10},{aL:60,bL:110,aR:60,bR:110}]):{aL:25,bL:-50,aR:25,bR:-50}),lean:-7,tilt:8,gx:-12,gy:14};
 else if(m==='look')p={aL:30,bL:-20,aR:150,bR:250,gy:-16,gx:6};
 else if(m==='wave')p={aL:20,bL:-10,aR:150,bR:170+Math.sin(u*10)*28,happyEyes:true};
 else if(m==='carry')p={aL:20,bL:-70,aR:20,bR:-70,gy:8,gx:-8,jump:Math.sin(u*2)*4,happyEyes:u>2};
 else if(m==='tie'||m==='crack')p={aL:25+Math.sin(u*12)*5,bL:-70+Math.sin(u*12)*10,aR:25-Math.sin(u*12)*5,bR:-70-Math.sin(u*12)*10,gx:-10,gy:12,lean:-4};
 else if(m==='oven')p={aL:20,bL:-40,aR:45,bR:40,lean:8,gx:12,gy:12};
 else if(m==='pump'){const q=Math.abs(Math.sin(u*3.2));p={aL:12,bL:-6,aR:12,bR:-6,gx:-10,gy:14,jump:-q*24,sy:1-q*.03}}
 else if(m==='switch'){const q=cl((u-(sp.at||.4))/.3);p={aL:20,bL:-10,aR:lerp(20,60,q),bR:lerp(-10,150,q),gx:12,laugh:u>1}}
 else if(m==='dance')p={aL:120+Math.sin(u*7)*30,bL:170,aR:120-Math.sin(u*7)*30,bR:170,laugh:true,jump:bob(u,1.2)*16,tilt:Math.sin(u*3.5)*6,lean:Math.sin(u*3.5)*4};
 else if(m==='point')p={aL:20,bL:-10,aR:100,bR:100,gx:12,gy:-6,oh:u<1.5};
 else if(m==='candle')p={aL:50,bL:70,aR:20,bR:-30,gx:-12,gy:12,lean:-5};
 return papa({x:X,y:GY,s:.5,talk:T,closed:((t*.37+.5)%1)<.04,...p,...(sp.p||{})})}
// ---- Mama (same artwork; poses only)
function MAdraw(s,sp,t,u){const X=span(sp,u,s.d),T=talk('m',t),m0=sp.m,mv=moving(sp,u,s.d);const m=mv?'walkF':(m0==='walkF'?'gest':m0);let p={};
 if(m==='walkF'){const w=walkPose(u);p={aL:20+Math.sin(u*8.5)*12,bL:10,aR:30,bR:60,hL:w.legL*.3,hR:w.legR*.3,jump:w.jump*.6,gx:sp.gx??10}}
 else if(m==='wave')p={aL:30,bL:60,aR:150,bR:170+Math.sin(u*10)*28,laugh:true};
 else if(m==='gest')p=gest(u,sp.seed||0,1.4,[{aL:30,bL:-10,aR:90,bR:140},{aL:90,bL:140,aR:30,bR:-10},{aL:60,bL:120,aR:60,bR:120}]);
 else if(m==='oh'){const q=cl((u-(sp.at||.2))/.4);p={aL:lerp(20,150,q),bL:lerp(-10,230,q),aR:lerp(20,150,q),bR:lerp(-10,230,q),oh:q>.4&&u<2.6,laugh:u>2.6,jump:hops(u,[sp.at||.2],20,.3)}}
 else if(m==='dark')p={aL:20,bL:10,aR:60,bR:110,gx:-14,gy:-4,oh:true};
 else if(m==='read')p={aL:20,bL:-80,aR:20,bR:-80,gx:0,gy:14,laugh:u>2.5,tilt:6};
 else if(m==='hug')p={aL:35,bL:-45,aR:35,bR:-45,lean:-8,tilt:10,laugh:true,gy:16,gx:-10};
 else if(m==='blow'){const q=cl((u-(sp.at||1))/.3)-cl((u-(sp.at||1)-1)/.3);p={aL:20,bL:-10,aR:20,bR:-10,lean:-6*q,oh:q>.5,gx:-8,gy:14,laugh:u>(sp.at||1)+1.3}}
 else if(m==='laugh')p={aL:40,bL:110,aR:40,bR:110,laugh:true,jump:bob(u,3)*6,tilt:Math.sin(u*6)*4};
 else if(m==='dance')p={aL:120+Math.sin(u*7)*30,bL:170,aR:120-Math.sin(u*7)*30,bR:170,laugh:true,jump:bob(u,1.2)*14,tilt:Math.sin(u*3.5)*6};
 else if(m==='sit')p={aL:sp.hugK?45:20,bL:sp.hugK?-20:-10,aR:20,bR:-60,gx:-12,gy:10,tilt:sp.hugK?8:0};
 return mama({x:X,y:sp.y||GY,s:.5,talk:T,oh:T>.35,closed:((t*.4)%1)<.04,...p,...(sp.p||{})})}
// ---- the puppy
function DOGdraw(s,sp,t,u){const X=span(sp,u,s.d),m=sp.m;let p={x:X,y:GY+10,s:.3,tail:Math.sin(t*12)*24,blink:((t*.4+.6)%1)<.05};
 if(m==='run'&&!moving(sp,u,s.d)&&sp.t){p.tilt=Math.sin(u*1.4)*14;p.ear=12;p.mouth=.2}
 else if(m==='run'){p.jump=bob(u,3)*36;p.legs=Math.sin(u*20)*22;p.ear=Math.sin(u*20)*14;p.rot=Math.sin(u*10)*4}
 else if(m==='sit'){p.tilt=Math.sin(u*1.4)*8;p.ear=Math.sin(u*2)*6}
 else if(m==='tilt'){p.tilt=u>1?18:0;p.ear=u>1?20:0}
 else if(m==='jumpy'){p.jump=hops(u%1,[0],80,.5);p.mouth=bob(u,1)*.5;p.ear=20}
 else if(m==='sniff'){p.rot=-6+Math.sin(u*14)*3;p.tilt=-8;p.x=X+Math.sin(u*2)*20}
 else if(m==='sad'&&sp.happyAt&&u>sp.happyAt){p.jump=bob(u,1.6)*24;p.ear=16;p.mouth=.4}
 else if(m==='sad'){p.ear=-16;p.tail=Math.sin(t*3)*4;p.tilt=8;p.gy=8;p.sy=.95}
 else if(m==='happy'){p.jump=bob(u,1.6)*24;p.ear=16;p.mouth=.4}
 else if(m==='chaseUp'){p.jump=hops(u,[.4,1.3,2.2],140,.6);p.legs=Math.sin(u*20)*22;p.ear=24;p.mouth=.4}
 else if(m==='hide'){p.y=GY+10;p.ear=-6}
 else if(m==='eat'){p.tilt=-10+Math.sin(u*10)*6;p.mouth=Math.abs(Math.sin(u*8))*.4}
 return puppy(p)}
// ---- Gullu, Chiku, Bip
function GUdraw(s,sp,t,u){const X=span(sp,u,s.d),m=sp.m,T=talk('e',t);let p={x:X,y:sp.y||GY,s:.55,mouth:T,blink:((t*.5+.2)%1)<.05,ear:Math.sin(t*3)*6};
 if(m==='walkS'||m==='trot'){p.legs=Math.sin(u*(m==='trot'?16:10))*16;p.jump=bob(u,m==='trot'?2.6:1.6)*(m==='trot'?30:12);p.ear=Math.sin(u*10)*14;p.tx=-60;p.ty=-180}
 else if(m==='look'){p.gy=-10;p.tx=-120;p.ty=-280;p.ear=Math.sin(u*2)*8}
 else if(m==='spray'){p.tx=-260;p.ty=-330;p.cx=-150;p.cy=-300;p.ear=10;p.squint=u>1}
 else if(m==='blow'){const q=cl((u-.8)/2.4);p.tx=-200;p.ty=-300;p.cx=-120;p.cy=-260;p.puff=q;p.ear=q*20;p.squint=q>.5}
 else if(m==='oops'){p.ear=Math.sin(u*14)*20*Math.exp(-u);p.squint=u<1.2;p.tx=-140;p.ty=-380}
 else if(m==='hideC'){p.ear=sp.fold&&u>sp.fold?-10:Math.sin(u*3)*16+18;p.tx=-80;p.ty=-200}
 else if(m==='happy'||m==='dance'){p.ear=Math.sin(u*8)*20;p.jump=bob(u,2)*24;p.tx=-120+Math.sin(u*6)*80;p.ty=-320;p.squint=true}
 else if(m==='give'){p.tx=-240;p.ty=-300;p.cx=-130;p.cy=-260;p.ear=12;p.squint=u>2}
 return gullu(p)}
function CHdraw(s,sp,t,u){const X=span(sp,u,s.d),m=sp.m,T=talk('c',t),y=sp.y||GY;let p={x:X,y,s:.48,talk:T,blink:((t*.5+.3)%1)<.05};
 if(m==='branch'){p.hL=[-170,-260];p.hR=[170,-150+Math.sin(u*8)*30];p.tail=Math.sin(u*3)*20;p.happy=u>1.2;p.y=y+Math.sin(u*2)*4}
 else if(m==='drop'){const q=cl(u/.7);p.y=lerp(y-520,y,q*q);p.hL=[-170,-300];p.hR=[170,-300];p.jump=q>=1?hops(u,[.7],40,.35):0;p.happy=u>.8;p.oh=u<.7}
 else if(m==='wave'){p.hL=[-170,-150];p.hR=[180,-300+Math.sin(u*12)*40];p.happy=true}
 else if(m==='pick'){const c=u%2,dn=c<1?sm(c/.4)*(1-sm((c-.6)/.4)):0;p.hL=[-150,-150+dn*120];p.hR=[150,-150+dn*120];p.jump=-dn*10;p.happy=dn<.2}
 else if(m==='wet'){p.hL=[-170,-300+Math.sin(u*16)*20];p.hR=[170,-300-Math.sin(u*16)*20];p.oh=u<1.8;p.happy=u>1.8;p.rot=Math.sin(u*18)*8*Math.exp(-u)}
 else if(m==='dance'){p.hL=[-170,-200+Math.sin(u*9)*80];p.hR=[170,-200-Math.sin(u*9)*80];p.jump=bob(u,2)*30;p.rot=Math.sin(u*4.5)*10;p.happy=true}
 else if(m==='give'){p.hL=[-60,-220];p.hR=[60,-220];p.happy=u>1}
 else if(m==='hop'){p.jump=hops(u%.6,[0],70,.5);p.hL=[-170,-260];p.hR=[170,-260];p.happy=true}
 else if(m==='point'){p.hL=[-150,-150];p.hR=[200,-260];p.oh=true}
 else if(m==='peek'){p.hL=[-140,-200];p.hR=[140,-200];p.tail=Math.sin(u*4)*30}
 return chiku({...p,...(sp.p||{})})}
const BIPS=.5;function Bdraw(s,sp,t,u){const X=span(sp,u,s.d),m=sp.m;let p={x:X,y:GY,t};
 if(m==='roll'){p.jump=bob(u,2)*20;p.rot=Math.sin(u*6)*6;p.aL=60+Math.sin(u*8)*20;p.aR=60-Math.sin(u*8)*20}
 else if(m==='wave'){p.aL=70;p.aR=160+Math.sin(u*10)*15;p.jump=bob(u,1)*10}
 else if(m==='draw'){p.aL=60;p.aR=120+Math.sin(u*8)*20;p.limb=1.1}
 else if(m==='sprinkle'){p.aL=150;p.aR=150+Math.sin(u*14)*14;p.spin=u*400;p.hat=bob(u,2)*20;p.jump=hops(u,[.4],40,.4)}
 else if(m==='spin'){p.spin=u*500;p.hat=bob(u,2)*24;p.rot=Math.sin(u*5)*8;p.aL=120;p.aR=120;p.jump=bob(u,1.5)*20}
 else if(m==='reach'){const q=cl((u-.4)/1.2);p.aL=lerp(90,170,q);p.aR=lerp(90,170,q);p.limb=lerp(1,2.3,q);p.jump=q*10}
 else if(m==='dance'){p.aL=90+Math.sin(u*8)*60;p.aR=90-Math.sin(u*8)*60;p.jump=bob(u,2)*30;p.rot=Math.sin(u*4)*10;p.spin=u*200;p.hat=bob(u,2)*16}
 else if(m==='hideB'){p.aL=40;p.aR=40}
 const x=p.x,y=GY;return `<g transform="translate(${x} ${y}) scale(${sp.s||BIPS}) translate(${-x} ${-y})">${bip({...p,y:GY,face:{on:1,mouth:talk('r',t)*1.2+.2},...(sp.p||{})})}</g>`}
