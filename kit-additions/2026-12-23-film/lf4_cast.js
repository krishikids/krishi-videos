// ------------------------------------------------------------------ KR-LF-004 performers: new poses only (same rigs, faces and voices as the kit)
function KPX(s,sp,t,u){const m=sp.m,d=s.d,X=span(sp,u,d),T=talk('k',t);const base={X,Y:GY+(sp.yoff||0),S:KS0,talk:T};let p=null;
 const hold={aL:35,bL:-60,aR:35,bR:-60,hL:6,hR:6};
 if(m==='dig'){const c=(u*1.5)%1,dn=Math.sin(c*PI*2);const happy=s.findT&&s.findT.some(a=>u>a&&u<a+1.6);p={aL:62+dn*22,bL:70+dn*50,aR:62-dn*22,bR:70-dn*50,hL:30,kL:-50,hR:30,kR:-50,sy:.88,lean:8,gx:10,gy:happy?-6:16,jump:-14,happyEyes:happy,laugh:happy&&T<.1}}
 else if(m==='toss'){const c=(u*.85)%1,q=Math.sin(c*PI);p={aL:lerp(40,150,q),bL:lerp(-20,210,q),aR:lerp(150,40,q),bR:lerp(210,-20,q),hL:6,hR:6,lean:-6+q*4,gx:-14,gy:10-q*24,tilt:-6+q*10,jump:q*10}}
 else if(m==='think'){p={aL:20,bL:-40,aR:70,bR:165,hL:4,hR:4,gy:-16,gx:8,tilt:8+Math.sin(u*2)*3,lean:Math.sin(u*1.4)*2};if(u>2.6)p={...gest(u,3),happyEyes:true}}
 else if(m==='hugT')p={...hold,closed:u<3,happyEyes:u>=3,tilt:Math.sin(u*2)*9,lean:Math.sin(u*2)*3,jump:bob(u,.7)*6};
 else if(m==='carryT')p={...hold,happyEyes:T<.1&&u>1,tilt:Math.sin(u*1.6)*5,jump:bob(u,.8)*5,gx:sp.gx??8};
 else if(m==='sniffT')p={...hold,closed:true,laugh:u>1.4,tilt:Math.sin(u*2)*8,jump:bob(u,.6)*10,lean:-3};
 else if(m==='waveT')p={aL:35,bL:-60,aR:150,bR:170+Math.sin(u*12)*28,hL:6,hR:6,tilt:-5,happyEyes:u>2};
 else if(m==='reachUp'){if(moving(sp,u,d))return {side:true,q:{...base,...runS(u,2.6),dir:1,talk:T,closed:false}};
  p=u<3.8?{aL:165,bL:182,aR:165,bR:182,hL:4,hR:4,gy:-22,jump:hops(u,[1.7,2.5,3.2],42,.45),oh:u>2.4}:{aL:40,bL:110,aR:120,bR:160,hL:4,hR:4,gx:-14,happyEyes:true}}
 else if(m==='bed'){const sl=sp.sleep;p={...hold,seat:'cross',Y:GY-268,...(sl?{closed:true,tilt:-12+Math.sin(u*1.2)*2,lean:-4}:{tilt:Math.sin(u*1.4)*5,gx:-12,happyEyes:T<.1&&u>2})}}
 else if(m==='pourTea'){const q=cl((u-2.6)/.6);p={aL:30,bL:-20,aR:lerp(40,70,q),bR:lerp(-40,70,q),hL:6,hR:6,lean:q*6,gx:12,gy:10,happyEyes:u>4}}
 if(p)return {q:{...base,...p,...KB(t,p),...(sp.p||{})}};
 const r=KP(s,sp,t,u);if(!r.side&&(m==='crouch'||m==='point'||m==='look'||m==='sad')){r.q.tilt=(r.q.tilt||0)+Math.sin(u*1.7)*5;r.q.lean=(r.q.lean||0)+Math.sin(u*1.1)*2.5;if(m==='point'){r.q.aR=(r.q.aR||0)+Math.sin(u*2.4)*8}}return r}
function Kdraw(s,sp,t,u){const r=KPX(s,sp,t,u);return r.side?krishiS(r.q):krishi2(r.q)}
function KH(s,t,u,side='R'){const r=KPX(s,s.k,t,u);if(r.side)return palmS(r.q,'N');return palm(r.q,side)}
function KM(s,t,u){const a=KH(s,t,u,'L'),b=KH(s,t,u,'R');return [(a[0]+b[0])/2,(a[1]+b[1])/2]}
// ---- Mama: carrying bread, pointing, reaching up to the washing line, tucking in
function MAd(s,sp,t,u){const d=s.d,X=span(sp,u,d),m=sp.m,mv=moving(sp,u,d),T=talk('m',t);let p=null;
 if(m==='bread'||m==='carryBowl'){if(mv){const w=walkPose(u);p={aL:20,bL:-70,aR:20+Math.sin(u*8.5)*12,bR:10,hL:w.legL*.3,hR:w.legR*.3,jump:w.jump*.6,gx:-8}}else p={...gest(u,1,1.4,[{aL:20,bL:-70,aR:90,bR:140},{aL:20,bL:-70,aR:40,bR:60}]),laugh:T<.1}}
 else if(m==='pointR')p={aL:20,bL:-10,aR:100,bR:95,gx:14,gy:-8,laugh:T<.1&&u>2};
 else if(m==='unpeg'){const up=s.unpeg||[9,9,9];p=u<up[2]?{aL:150,bL:178,aR:150,bR:178,gy:-20,gx:4}:{aL:30,bL:-70,aR:30,bR:-70,gx:-12,gy:10,laugh:true,lean:-4}}
 else if(m==='tuck')p={...gest(u,2,1.8,[{aL:20,bL:-30,aR:40,bR:40},{aL:30,bL:20,aR:20,bR:-30}]),lean:-6,tilt:8,gx:12,gy:10,laugh:T<.1};
 if(!p)return MAdraw(s,sp,t,u);
 return mama({x:X,y:sp.y||GY,s:.5,talk:T,oh:T>.35,closed:((t*.4)%1)<.04,...p,...(sp.p||{})})}
function MAprop(s,sp,t,u){const X=span(sp,u,s.d);if(sp.m==='bread')return breadBag(X+110,GY-300,.8);if(sp.m==='carryBowl'&&moving(sp,u,s.d))return fruitBowl(X,GY-330,.7);return ''}
// ---- Gullu: bath fountain, thinking, pointing, giving, taking
function gTip(g){return [g.x+g.tx*g.s*(g.sx||1),g.y+g.ty*g.s]}
function GUp(s,sp,t,u){const d=s.d,X=span(sp,u,d),m=sp.m,T=talk('e',t);let y=sp.y||GY;if(Array.isArray(sp.y))y=lerp(sp.y[0],sp.y[1],sm((u-(sp.t?sp.t[0]:0))/((sp.t?sp.t[1]:d)-(sp.t?sp.t[0]:0))));
 let p={x:X,y,s:.55,mouth:T,blink:((t*.5+.2)%1)<.05,ear:Math.sin(t*3)*6};
 if(m==='bath'){const q=Math.sin(u*2);p.tx=-80+q*20;p.ty=-640;p.cx=-200;p.cy=-420;p.ear=Math.sin(u*8)*14;p.squint=true;p.jump=bob(u,.8)*8}
 else if(m==='think'){p.tx=-60;p.ty=-300;p.cx=-150;p.cy=-260;p.ear=Math.sin(u*1.5)*12;p.gy=-12;p.gx=-10;p.tilt=Math.sin(u*1.2)*4}
 else if(m==='point'){p.sx=-1;p.tx=-300;p.ty=-380;p.cx=-170;p.cy=-300;p.ear=10}
 else if(m==='give'){const q=cl((u-.2)/1.4);p.tx=lerp(-200,-330,q);p.ty=lerp(-330,-260,q);p.cx=-150;p.cy=-250;p.ear=12;p.squint=u>3}
 else if(m==='take'){const q=cl((u-.8)/.8),e=cl((u-2.2)/.6);p.tx=lerp(-330,-150,e);p.ty=lerp(-240,-330,e);p.cx=-160;p.cy=-260;p.squint=u>2.6;p.ear=Math.sin(u*6)*8}
 else if(m==='walkS'&&!moving(sp,u,d)){p.tx=-120;p.ty=-280}
 else return null;
 return p}
function GUd(s,sp,t,u){const p=GUp(s,sp,t,u);if(!p){if(Array.isArray(sp.y)){const d=s.d,tt=sp.t||[0,d];sp={...sp,y:lerp(sp.y[0],sp.y[1],sm((u-tt[0])/(tt[1]-tt[0])))}}return GUdraw(s,sp,t,u)}return gullu(p)}
// ---- Chiku: digging, taking a banana
function CHd(s,sp,t,u){if(sp.m==='hug')sp={...sp,m:'give'};const X=span(sp,u,s.d),m=sp.m,T=talk('c',t),y=sp.y||GY;let p={x:X,y,s:.48,talk:T,blink:((t*.5+.3)%1)<.05};
 if(m==='dig'){const c=(u*1.7)%1,dn=Math.sin(c*PI*2);p.hL=[-150,-110+dn*70];p.hR=[150,-110-dn*70];p.jump=-6;const happy=s.findT&&u>s.findT[1]&&u<s.findT[1]+1.6;p.happy=happy;p.oh=false}
 else if(m==='take'){const q=cl((u-.9)/.5);p.hL=[lerp(-170,40,q),lerp(-150,-230,q)];p.hR=[lerp(170,120,q),lerp(-150,-230,q)];p.happy=u>1.4;p.jump=hops(u,[2.4],50,.4)}
 else return CHdraw(s,sp,t,u);
 return chiku({...p,...(sp.p||{})})}
// ---- Bip: scanning, holding the brush, projecting a memory
function bipHand(sp,X,side='R'){const a=side==='R'?sp:sp;return 0}
function Bd(s,sp,t,u){const X=span(sp,u,s.d),m=sp.m;let p=null;
 if(m==='scan'){p={x:X,y:GY,t,aL:60,aR:60,head:Math.sin(u*2.2)*10,jump:bob(u,1)*6}}
 else if(m==='holdB'){p={x:X,y:GY,t,aL:70,aR:150+Math.sin(u*6)*8,jump:hops(u,[3.4],30,.4),rot:u>3.2?Math.sin(u*10)*6*Math.exp(-(u-3.2)):0}}
 else if(m==='project'){p={x:X,y:GY,t,aL:110,aR:110,head:-6}}
 else if(m==='take'){p={x:X,y:GY,t,aL:60,aR:120}}
 if(!p)return Bdraw(s,sp,t,u);
 const x=X,y=GY;return `<g transform="translate(${x} ${y}) scale(${sp.s||BIPS}) translate(${-x} ${-y})">${bip({...p,face:{on:1,mouth:talk('r',t)*1.2+.2},...(sp.p||{})})}</g>`}
function bipHandR(sp,X,aR){const S=sp.s||BIPS;return [X+S*(125+Math.sin(rad(aR))*125),GY+S*(-330+Math.cos(rad(aR))*125)]}
function bipEyes(X,on){if(!on)return'';const S=BIPS;return [-40,40].map(dx=>`<circle cx="${X+dx*S}" cy="${GY-486*S}" r="${20*S}" fill="#7CFF9A" opacity=".85"/>`).join('')}
// ---- the puppy: digging in the sand (same artwork)
function DOGd(s,sp,t,u){if(sp.m!=='dig')return DOGdraw(s,sp,t,u);const X=span(sp,u,s.d);const on=!s.sandFly||(u>s.sandFly[0]&&u<s.sandFly[1]);
 return puppy({x:X,y:GY+10,s:.3,tail:Math.sin(t*16)*28,blink:((t*.4+.6)%1)<.05,rot:on?-12+Math.sin(u*18)*5:0,legs:on?Math.sin(u*22)*24:0,ear:on?14:Math.sin(u*2)*6,jump:on?bob(u,3)*8:0,mouth:on?.3:.4})}
