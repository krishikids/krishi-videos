// ------------------------------------------------------------------ KR-LF-006 performers: new poses only (same rigs, faces and voices as the kit)
// Krishi: the join-in "binocular eyes" gesture, sitting on the blanket, hands to cheeks, hug
const KBINO={aL:132,bL:206,aR:132,bR:206,hL:6,hR:6,gy:-6};
function KP6(s,sp,t,u){const m=sp.m,d=s.d,X=span(sp,u,d),T=talk('k',t);const base={X,Y:GY+(sp.yoff||0),S:KS0,talk:T};let p=null;
 if(m==='bino'){const a=sp.at??.4;p=keys(u,[[0,{aL:30,bL:-10,aR:30,bR:-10,hL:4,hR:4}],[a,{aL:100,bL:95,aR:20,bR:-10,hL:4,hR:4,gx:-18,tilt:-8,lean:-3}],[a+.5,{aL:20,bL:-10,aR:100,bR:95,hL:4,hR:4,gx:18,tilt:8,lean:3}],[a+1.05,{aL:62,bL:150,aR:62,bR:150,hL:6,hR:6,gx:0,tilt:0,oh:true}],[a+2.4,{aL:62,bL:150,aR:62,bR:150,hL:6,hR:6,happyEyes:true}]]);p.jump=u>a+1.05&&u<a+1.6?hops(u,[a+1.05],26,.4):0;if(u>(sp.he??9))p.happyEyes=true}
 else if(m==='cheeks')p={aL:90,bL:230,aR:90,bR:230,hL:4,hR:4,oh:true,mood:'worry',tilt:Math.sin(u*6)*4,jump:hops(u,[.2],24,.3)};
 else if(m==='hugC')p={aL:60,bL:120,aR:60,bR:120,hL:6,hR:6,happyEyes:true,closed:u>1&&u<2.6,tilt:Math.sin(u*2)*8,lean:Math.sin(u*2)*3};
 else if(m==='giveR'){const q=Math.sin(((u*.6)%1)*PI);p={aL:30,bL:-50,aR:lerp(40,80,q),bR:lerp(-20,80,q),hL:6,hR:6,gx:12,lean:q*4,happyEyes:T<.1}}
 if(p)return {q:{...base,...p,...KB(t,p),...(sp.p||{})}};
 return KPX(s,sp,t,u)}
function Kdraw(s,sp,t,u){const r=KP6(s,sp,t,u);return r.side?krishiS(r.q):krishi2(r.q)}
function KH(s,t,u,side='R'){const r=KP6(s,s.k,t,u);if(r.side)return palmS(r.q,'N');return palm(r.q,side)}
// ---- Papa
function PAp(s,sp,t,u){const d=s.d,X=span(sp,u,d),T=talk('p',t),m=sp.m;let p=null;const base={x:X,y:sp.y||GY,s:.5,talk:T,closed:((t*.37+.5)%1)<.04};
 if(m==='holdS'){const q=cl((u-(sp.lift??.2))/.6);const hx=lerp(X+130,X+120,q),hy=lerp(GY-400,GY-545,q);p={...papaReach(base,'R',hx,hy),aL:20,bL:-10,closed:q>.5&&u<(sp.chomp??9),happyEyes:u<(sp.chomp??9)&&q>.5,gx:6,gy:-4}
  if(u>(sp.chomp??9)){const c=Math.abs(Math.sin((u-sp.chomp)*14));p={...p,aR:30,bR:20,oh:c>.5,closed:false,happyEyes:false,jump:hops(u,[sp.chomp],16,.3)};if(u>sp.chomp+.9)p={...p,oh:true}}}
 else if(m==='empty')p={aL:45,bL:100+Math.sin(u*3)*8,aR:45,bR:100-Math.sin(u*3)*8,gx:-4,gy:6,oh:u<2.2,tilt:Math.sin(u*2)*5};
 else if(m==='bino'){const a=sp.at??.4;p=keys(u,[[0,{aL:20,bL:-10,aR:20,bR:-10}],[a,{aL:95,bL:92,aR:20,bR:-10,gx:-14,tilt:-6}],[a+.5,{aL:20,bL:-10,aR:95,bR:92,gx:14,tilt:6}],[a+1.05,{aL:45,bL:100,aR:45,bR:100,gx:0,tilt:0,oh:true}]]);if(u>(sp.he??9))p.laugh=true}
 else if(m==='tip'){const mv=moving(sp,u,d),w=walkPose(u*.6);p={aL:40,bL:120,aR:40,bR:120,hL:mv?w.legL*.3:2,hR:mv?w.legR*.3:2,jump:mv?Math.abs(Math.sin(u*5))*14:0,lean:8,gx:12,gy:6,tilt:Math.sin(u*2.5)*4,sy:.97}}
 else if(m==='up')p={aL:20,bL:-10,aR:160,bR:172,gy:-24,gx:8,oh:u>(sp.ohAt??0)&&u<(sp.ohAt??0)+1.8,laugh:u>(sp.lAt??9)};
 else if(m==='carryP')p={aL:24,bL:-80,aR:24,bR:-80,gx:-6,gy:6,laugh:true,jump:bob(u,1.4)*6,tilt:Math.sin(u*3)*5};
 else if(m==='pounce'){const q=cl((u-(sp.at??.3))/.4);p={aL:lerp(70,110,q),bL:lerp(150,60,q),aR:lerp(60,110,q),bR:lerp(140,60,q),lean:lerp(8,14,q),jump:hops(u,[sp.at??.3],60,.4),oh:q>0&&q<1}}
 else if(m==='slide'){const [a,b]=sp.slide,q=cl((u-a)/(b-a));const P=[[205,470],[330,560],[440,700],[520,GY-150],[640,GY]];const f=q*(P.length-1),k=Math.min(P.length-2,Math.floor(f)),r=f-k;base.x=lerp(P[k][0],P[k+1][0],r);base.y=lerp(P[k][1],P[k+1][1],r)+(q<1?40:0);base.s=lerp(.34,.5,sm(q));
  p=q<1?{aL:150,bL:200,aR:150,bR:200,hL:40,kL:-60,hR:40,kR:-60,oh:q<.3,laugh:q>=.3,lean:-10,tilt:-8,sy:.9}:{aL:40,bL:110,aR:40,bR:110,hL:50,kL:-70,hR:50,kR:-70,sy:.85,laugh:true,jump:-40,tilt:Math.sin(u*6)*4}}
 else if(m==='sat'){p={aL:40,bL:110,aR:40,bR:110,hL:50,kL:-70,hR:50,kR:-70,sy:.85,laugh:true,jump:-40,tilt:Math.sin(u*6)*4}}
 else if(m==='brow')p={aL:20,bL:-10,aR:120,bR:230,gx:Math.sin(u*1.3)*16,gy:-10,tilt:Math.sin(u*1.3)*6};
 else if(m==='sneeze'){const a=sp.at??1;p=u<a?{aL:20,bL:-10,aR:20,bR:-10,closed:true,gy:-14,tilt:-6,lean:-6*cl((u-a+1)/1)}:u<a+.6?{aL:40,bL:30,aR:40,bR:30,closed:true,lean:10,gy:10,jump:hops(u,[a],20,.3)}:{aL:20,bL:-10,aR:20,bR:-10,laugh:true}}
 else if(m==='hold2'){const [hx,hy]=sp.h;p={...papaReach(base,'R',hx+40,hy),...papaReach(base,'L',hx-40,hy),gx:4,gy:12,happyEyes:u>(sp.he??9)}}
 else if(m==='holdStar'){const [hx,hy]=sp.h;p={...papaReach(base,'R',hx,hy),aL:20,bL:-10,happyEyes:u<(sp.chomp??9),laugh:T<.1&&u<(sp.chomp??9)};if(u>(sp.chomp??9)){const c=Math.abs(Math.sin((u-sp.chomp)*14));p={...p,oh:c>.5,happyEyes:false,laugh:u>sp.chomp+1.4}}}
 else if(m==='hugF')p={aL:60,bL:120,aR:60,bR:120,happyEyes:true,lean:-4,tilt:-6+Math.sin(u*2)*3};
 if(!p)return null;return {...base,...p,...(sp.p||{})}}
function PAdraw6(s,sp,t,u){const p=PAp(s,sp,t,u);if(!p)return PAdraw(s,sp,t,u);return papa(p)}
// ---- Mama
function MAp(s,sp,t,u){const d=s.d,X=span(sp,u,d),T=talk('m',t),m=sp.m;let p=null;const base={x:X,y:sp.y||GY,s:.5,talk:T,oh:T>.35,closed:((t*.4)%1)<.04};
 if(m==='pourJ'){const q=cl((u-.3)/.5)-cl((u-(sp.down??2))/.4);p={aL:20,bL:-10,aR:lerp(40,60,q),bR:lerp(60,95,q),gx:14,gy:12,lean:q*4,laugh:T<.1}}
 else if(m==='waveM')p={aL:30,bL:60,aR:150,bR:170+Math.sin(u*10)*28,laugh:true,gx:-10};
 else if(m==='holdC'){const off=sp.off!=null&&u>sp.off+.5;p=off?{aL:45,bL:100,aR:45,bR:100,gy:-20,oh:u<sp.off+2.2}:{aL:22,bL:-78,aR:22,bR:-78,gx:-6,gy:sp.off!=null&&u>sp.off-.4?-24:10,happyEyes:T<.1}}
 else if(m==='cheekM')p={aL:40,bL:205,aR:40,bR:205,oh:true,jump:hops(u,[.2],20,.3)};
 else if(m==='kneelM')p={...gest(u,1,1.6,[{aL:30,bL:-10,aR:80,bR:130},{aL:60,bL:110,aR:60,bR:110}]),lean:-8,tilt:8,gx:-12,gy:14,laugh:T<.1};
 else if(m==='bino'){const a=sp.at??.4;p=keys(u,[[0,{aL:20,bL:-10,aR:20,bR:-10}],[a,{aL:95,bL:92,aR:20,bR:-10,gx:-14}],[a+.5,{aL:20,bL:-10,aR:95,bR:92,gx:14}],[a+1.05,{aL:45,bL:100,aR:45,bR:100,gx:0,oh:true}]]);if(u>(sp.he??9))p.laugh=true}
 else if(m==='up')p={aL:20,bL:-10,aR:150,bR:170,gy:-24,gx:6,laugh:true};
 else if(m==='hugF')p={aL:60,bL:120,aR:60,bR:120,laugh:true,lean:4,tilt:6+Math.sin(u*2)*3};
 if(!p)return null;return {...base,...p,...(sp.p||{})}}
function MAdraw6(s,sp,t,u){const p=MAp(s,sp,t,u);if(!p)return MAd(s,sp,t,u);return mama(p)}
// ---- Chiku: pop-up, join-in eyes, sorry, giving
function CHd6(s,sp,t,u){const X=span(sp,u,s.d),m=sp.m,T=talk('c',t),y=sp.y||GY;let p={x:X,y,s:.48,talk:T,blink:((t*.5+.3)%1)<.05};
 if(m==='pop'){const a=sp.at??.2,q=cl((u-a)/.35);p.y=lerp(y+420,y,backE(q));p.hL=[-180,-330];p.hR=[180,-330];p.happy=q>.6;p.oh=q<.6;p.tail=Math.sin(u*6)*30}
 else if(m==='bino'){const a=sp.at??.4;const ph=u<a?0:u<a+.5?1:u<a+1.05?2:3;p.hL=ph===1?[-280,-200]:ph===3?[-200,-300]:[-150,-150];p.hR=ph===2?[280,-200]:ph===3?[200,-300]:[150,-150];p.happy=u>(sp.he??9);p.oh=ph===3&&u<(sp.he??9);p.jump=ph===3?bob(u,1)*14:0;p.tail=Math.sin(u*5)*30}
 else if(m==='sorry'){const ok=u>(sp.ok??9);p.hL=[-60,-150];p.hR=[60,-150];p.sad=!ok;p.happy=ok;p.tilt=ok?Math.sin(u*3)*6:-8;p.jump=ok?bob(u,1.4)*16:0}
 else if(m==='present'){p.hL=[-170,-300+Math.sin(u*5)*20];p.hR=[220,-180];p.happy=true;p.jump=bob(u,1.2)*12;p.tail=Math.sin(u*4)*30}
 else if(m==='giggle'){p.hL=[-50,-200];p.hR=[50,-200];p.happy=true;p.jump=bob(u,3)*8;p.rot=Math.sin(u*10)*4}
 else return CHdraw(s,sp,t,u);
 return chiku({...p,...(sp.p||{})})}
// ---- Gullu: a big leaf umbrella held up with his trunk; hiding behind the slide; join-in (trunk curl)
function GUp6(s,sp,t,u){const m=sp.m;if(m==='leaf'){const p=GUp(s,{...sp,m:'think'},t,u);return {...p,tx:-60,ty:-720,cx:-140,cy:-560,squint:u>1.6,ear:Math.sin(u*3)*10}}
 if(m==='bino'){const p=GUp(s,{...sp,m:'think'},t,u);return {...p,tx:-40+Math.sin(u*2.4)*30,ty:-520,cx:-110,cy:-480,squint:u>(sp.he??9),ear:Math.sin(u*4)*12}}
 return GUp(s,sp,t,u)}
function GUd6(s,sp,t,u){const p=GUp6(s,sp,t,u);if(p)return gullu(p)+(sp.m==='leaf'?bigLeaf(...gTip(p),.8,Math.sin(u*1.5)*5):'');return GUd(s,sp,t,u)}
