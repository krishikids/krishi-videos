// KG-014 PAPA TRIES... a quiet phone call: "It Is So Quiet Today"
// ONE LONG TAKE. Papa sits in front and tells Mama on the phone that everything is quiet. Behind him Krishi, Chiku, Puppy and Gullu carry the whole
// room away, piece by piece. When he looks round, Krishi freezes inside a picture frame. Then his own chair goes. The camera swings round: they have
// built a rocket out of everything, and it needs a captain. "Mama, I will be late. I am going to the moon!"
// Structure: one long take, the background tells the joke. Ending: Papa joins in, sweet twist. Never reuse the story.
const G=1085,KS=.36;FIT='confetti';HAIR='pig';BPM=112;
const shots=[
{d:12.3,title:'Quiet',music:'play',vo:[[.08,'All good here, Mama!','p',1.0],[2.35,'It is so *quiet* today!','p',1.0],[4.75,'She is reading a book.','p',1.0],[8.25,'What a nice picture!','p',1.0],[10.65,'Nothing is *missing!*','p',1.0]],
 sfx:[[0,'patpat'],[.35,'patpat'],[.7,'patpat'],[1.55,'rattle'],[2.2,'boing'],[2.65,'boing'],[3.1,'boing'],[3.55,'boing'],[4.4,'roll'],[5.3,'roll'],[6.55,'squeak'],[6.95,'pop'],[7.15,'plip'],[7.5,'creak'],[9.75,'twinkle'],[10.1,'patpat'],[10.5,'patpat'],[11.75,'strain']]},
{d:3.75,title:'Chair',music:'stop',vo:[[2.0,'Where is my chair?','p',1.0]],sfx:[[.02,'whoosh'],[.05,'pop'],[.55,'squeak'],[.95,'fallw'],[1.35,'thud'],[1.4,'boing'],[1.85,'pop'],[3.45,'whoosh']]},
{d:9.6,title:'Rocket',music:'full',vo:[[2.1,'Get in, Captain Papa!','k',1.0],[4.35,'Mama, I will be late.','p',1.0],[6.0,'I am going to the *moon!*','p',1.0],[7.75,'Three, two, one!','k',1.0]],sfx:[[.0,'pop'],[3.5,'patpat'],[3.75,'whoosh'],[4.05,'boing'],[7.3,'bark'],[7.7,'rumble'],[8.9,'upw'],[9.05,'whoosh']]}];
const T1=12.3,T2=16.05,END=25.65;
const C={ink:'#1d1013',wall:'#FFCF4D',wall2:'#FFC02E',wood:'#2C7D86',wood2:'#236A73',ch:'#E5484D',chd:'#BE2F3A',rg:'#3B5BD9'};
const bk=(t,o=.4)=>((t*.43+o)%1)<.05;const I=(w=8)=>`stroke="${C.ink}" stroke-width="${w}" stroke-linejoin="round" stroke-linecap="round"`;
const K=(p,t)=>krishi2({S:KS,Y:G,talk:talk('k',t),...p,closed:p.closed||(!p.oh&&!p.laugh&&!p.happyEyes&&!p.noblink&&bk(t,.2))});
// ---------- things in the room
const lampH=(x,y,r,s=1)=>`<g transform="translate(${x} ${y}) rotate(${r}) scale(${s})"><path d="M-210 0 H150" stroke="${C.ink}" stroke-width="25"/><path d="M-210 0 H150" stroke="#C98B4A" stroke-width="13"/><path d="M-226 -52 Q-196 0 -226 52 Z" fill="#8A5A3A" ${I()}/><path d="M130 -46 L252 -84 V84 L130 46 Z" fill="#FF8FB3" ${I()}/><path d="M168 -58 V58 M210 -71 V71" stroke="#fff" stroke-width="12"/></g>`;
const plant=(x,y,s=1,r=0,w=0)=>`<g transform="translate(${x} ${y}) rotate(${r}) scale(${s})">${[-62,-34,0,34,62].map((a,k)=>`<path transform="rotate(${a*.95+w}) " d="M0 -50 C-46 -110 -34 -190 0 -240 C34 -190 46 -110 0 -50 Z" fill="${k%2?'#3FAE5A':'#5CCB6F'}" ${I(7)}/>`).join('')}<path d="M-64 -84 H64 L48 0 H-48 Z" fill="#F07D2E" ${I()}/><path d="M-70 -96 H70 V-66 H-70 Z" fill="#FF9A4D" ${I(7)}/></g>`;
const cush=(x,y,s,r,c)=>`<g transform="translate(${x} ${y}) rotate(${r}) scale(${s})"><path d="M-84 -70 Q0 -50 84 -70 Q66 0 84 70 Q0 50 -84 70 Q-66 0 -84 -70 Z" fill="${c}" ${I()}/><circle r="13" fill="#fff" ${I(5)}/></g>`;
const scene=(x,y,w,h)=>`<g transform="translate(${x} ${y})"><rect x="${-w/2}" y="${-h/2}" width="${w}" height="${h}" fill="#BDEBFA" ${I(6)}/><circle cx="${w*.24}" cy="${-h*.22}" r="24" fill="#FFD23F"/><path d="M${-w/2+3} ${h/2-3} L${-w*.14} ${-h*.1} L${w*.12} ${h*.2} L${w*.24} ${h*.04} L${w/2-3} ${h/2-3} Z" fill="#4CB963"/></g>`;
const frameR=(x,y,w,h,r=0)=>{const a=w/2,b=h/2,i=26;return `<path transform="translate(${x} ${y}) rotate(${r})" fill-rule="evenodd" d="M${-a} ${-b} H${a} V${b} H${-a} Z M${-a+i} ${-b+i} V${b-i} H${a-i} V${-b+i} Z" fill="#E8A92E" ${I(7)}/>`};
const FW=290,FH=250,FX=800,FY=G-385+4;
// armchair: back part (behind Papa) and front arms
const chairB=(x,y,s=1)=>`<g transform="translate(${x} ${y}) scale(${s})"><path d="M-300 640 V150 Q-310 0 -170 -20 Q0 -46 170 -20 Q310 0 300 150 V640 Z" fill="${C.ch}" ${I(9)}/><path d="M-226 600 V160 Q-226 56 -140 44 Q0 26 140 44 Q226 56 226 160 V600 Z" fill="${C.chd}"/>${[[-90,170],[0,150],[90,170],[-45,290],[45,290]].map(([a,b])=>`<circle cx="${a}" cy="${b}" r="13" fill="#FFB9A8" ${I(5)}/>`).join('')}</g>`;
const chairF=(x,y,s=1,seat=1)=>`<g transform="translate(${x} ${y}) scale(${s})">${seat?`<path d="M-250 560 Q0 520 250 560 V700 H-250 Z" fill="${C.ch}" ${I(9)}/>`:''}${[-1,1].map(d=>`<g transform="scale(${d} 1)"><path d="M212 860 V440 Q206 352 282 350 Q362 352 356 440 V860 Z" fill="${C.ch}" ${I(9)}/><circle cx="284" cy="424" r="34" fill="${C.chd}" ${I(6)}/></g>`).join('')}${seat?`<path d="M-250 700 H250 V850 H-250 Z" fill="${C.chd}" ${I(9)}/><path d="M-330 860 h50 l-8 44 h-34 Z M330 860 h-50 l8 44 h34 Z" fill="#7A4B2C" ${I(7)}/>`:''}</g>`;
const phoneAt=([x,y],r=-14,s=1)=>`<g transform="translate(${x} ${y}) rotate(${r}) scale(${s})"><rect x="-27" y="-62" width="54" height="118" rx="13" fill="#2B2440" ${I(6)}/><rect x="-18" y="-48" width="36" height="84" rx="5" fill="#8BE3F5"/></g>`;
// ---------- the room. what is still there depends on the time
function room(t){let s=`<rect x="-900" y="-900" width="4400" height="1960" fill="${C.wall}"/>`;for(let k=0;k<26;k++)for(let j=0;j<8;j++){const x=-860+k*170+(j%2)*85,y=-150+j*150;s+=`<path d="M${x} ${y-16} L${x+13} ${y} L${x} ${y+16} L${x-13} ${y} Z" fill="${C.wall2}"/>`}
 // window with a sunny sky and the pale day moon (a clue)
 s+=`<rect x="70" y="520" width="330" height="330" rx="18" fill="#fff" ${I(9)}/><rect x="96" y="546" width="278" height="278" fill="#7FD6F5"/><circle cx="310" cy="608" r="30" fill="#F6FBFF"/><circle cx="300" cy="600" r="6" fill="#D8E8F2"/><circle cx="320" cy="618" r="8" fill="#D8E8F2"/>${`<g transform="translate(${170+((t*9)%60)} 690) scale(.55)">`+cloud(0,0,1)+'</g>'}<path d="M235 546 V824 M96 685 H374" stroke="#fff" stroke-width="14"/><path d="M40 505 H430" stroke="${C.ink}" stroke-width="20" stroke-linecap="round"/><path d="M56 508 Q80 690 40 872 H112 Q138 690 128 508 Z M414 508 Q390 690 430 872 H358 Q332 690 342 508 Z" fill="#22B8A8" ${I(7)}/>`;
 // shelf mark on the second wall, where the rocket is
 s+=`<rect x="1090" y="470" width="0" height="0"/>`;
 for(const [x,y,c] of [[2130,640,'#7FD6F5']])s+='';
 s+=`<rect x="-900" y="975" width="4400" height="46" fill="#fff" ${I(7)}/><rect x="-900" y="1018" width="4400" height="1900" fill="${C.wood}"/>`;for(let r=0;r<9;r++)s+=`<path d="M-900 ${1062+r*r*10+r*52} H3500" stroke="${C.wood2}" stroke-width="7"/>`;for(let k=0;k<40;k++){const r=k%8;s+=`<path d="M${-850+k*113} ${1062+r*r*10+r*52} v${60+r*20}" stroke="${C.wood2}" stroke-width="7"/>`}
 // pale marks where things used to be
 if(t>1.0)s+='';return s}
// rug lies along the back; Gullu rolls it up from the left. X = where the roll is
function rug(X,rr,spin,all){const y0=1052,y1=1128,x1=1190;let s='';const L=Math.max(X,-160);if(L<x1){s+=`<path d="M${L} ${y0} H${x1} L${x1+44} ${y1} H${L} Z" fill="${C.rg}" ${I(8)}/>`;for(let x=-120;x<x1-30;x+=120)if(x>L+6)s+=`<path d="M${x} ${y0+8} l46 0 l14 ${y1-y0-16} l-46 0 Z" fill="${(Math.round((x+120)/120))%2?'#FFF3DC':'#FF6F91'}"/>`}
 if(X>-150&&X<1400)s+=`<ellipse cx="${X}" cy="1136" rx="${rr+26}" ry="15" fill="#123" opacity=".3"/><circle cx="${X}" cy="${1130-rr}" r="${rr}" fill="${C.rg}" ${I(9)}/><circle cx="${X}" cy="${1130-rr}" r="${rr*.72}" fill="none" stroke="#FFF3DC" stroke-width="13" stroke-dasharray="${rr*.5} ${rr*.3}" transform="rotate(${spin} ${X} ${1130-rr})"/><path transform="translate(${X} ${1130-rr}) rotate(${spin})" d="M0 0 C${rr*.3} ${-rr*.2} ${rr*.4} ${rr*.35} 0 ${rr*.4} C${-rr*.55} ${rr*.4} ${-rr*.5} ${-rr*.45} 0 ${-rr*.5}" fill="none" stroke="${C.ink}" stroke-width="8"/>`;return s}
const dustB=(t,x,y,d=1)=>{let o='';for(let k=0;k<4;k++){const q=((t*2.4+k*.25)%1);o+=`<circle cx="${x-d*q*90}" cy="${y-q*36}" r="${(17-k*2)*(1-q)+2}" fill="#CFEDEE" opacity="${.9*(1-q)}"/>`}return o};
// ---------- everything that happens behind Papa
function behind(t){let o='';
 // the picture on the wall
 const taken=t>6.95;
 if(!taken)o+=scene(FX,FY,FW-40,FH-40)+frameR(FX,FY,FW,FH);
 // plant waits by the wall until Chiku takes it
 if(t<2.5)o+=plant(560,1078,.92,0,Math.sin(t*2)*2);
 // rug
 const X=t<4.35?-200:lerp(-120,1420,sm((t-4.35)/2.1)*.5+cl((t-4.35)/2.1)*.5);o+=rug(t<4.35?-200:X,58+cl((X+120)/1300)*52,X*.9);
 // 1. Krishi runs past with the lamp on her head
 if(t<1.75){const x=lerp(395,1300,Math.pow(cl(t/1.6),1.15));const r=runPose(t,1,3.0);const k={X:x,...r,aL:150,bL:176,aR:150,bR:176,gx:14,laugh:true,tilt:Math.sin(t*19)*4,lean:7,S:.375};const a=palm({...k,Y:G},'L',50),b=palm({...k,Y:G},'R',50);o+=dustB(t,x-60,G)+K(k,t)+lampH((a[0]+b[0])/2,(a[1]+b[1])/2-40,Math.sin(t*19)*5-3,.92)}
 // 2. Chiku hops in from the right, puts the plant on his head and hops away; Puppy follows with a cushion
 if(t>1.85&&t<4.6){const q=t-1.85;const get=q>.62;const x=q<.62?lerp(1190,575,sm(q/.62)):q<.8?575:lerp(575,1290,Math.pow(cl((q-.8)/1.25),1.1));const h=Math.abs(Math.sin(q*8.2))*70;o+=dustB(t,x,G,q<.62?-1:1)+chiku({x,y:G+4,s:.8,jump:h,rot:get?Math.sin(q*8.2)*5:-5,hL:get?[-110,-520]:[-190,-250],hR:get?[110,-520]:[150,-250],tail:Math.sin(t*12)*18,mouth:.9,happy:q>1.2&&q<1.7,gx:get?8:-8});if(get)o+=plant(x+Math.sin(q*8.2)*24,G+4-h-.8*482,.8,Math.sin(q*8.2)*7,Math.sin(t*9)*6);
  if(q>1.05){const px=lerp(-140,1300,cl((q-1.05)/1.65)),j=Math.abs(Math.sin(t*14))*34;o+=g(`translate(${2*px} 0) scale(-1 1)`,puppy({x:px,y:G+18,s:.62,jump:j,ear:Math.sin(t*14)*20,tail:Math.sin(t*24)*26,legs:Math.sin(t*14)*24,rot:-4}))+cush(px+34,G-118-j,.86,Math.sin(t*14)*9,'#FF6FA3')}}
 // 3. Gullu rolls up the rug
 if(t>4.15&&t<6.7){const gx=X-215;o+=gullu({x:gx,y:G+22,s:.62,ear:Math.sin(t*9)*16,tx:195,ty:-250,cx:80,cy:-420,legs:Math.sin(t*12)*15,rot:5+Math.sin(t*12)*2,gx:8,mouth:.5,tail:Math.sin(t*9)*16,blink:bk(t)})+dustB(t,gx-80,G+20)}
 // 4. Krishi and the picture frame
 if(t>6.35&&t<11.2){let k,f='';const walk=t<6.9;
  if(walk){const q=(t-6.35)/.55;k={X:lerp(1210,FX,sm(q)),...tiptoe(t,-1,2.6),gx:-12}}
  else if(t<10.0){// takes it down: the painting drops out, her own face is in the frame. She freezes
   const fz=t>7.55&&t<9.7;k={X:FX,aL:70,bL:158,aR:70,bR:158,handL:'fist',handR:'fist',noblink:fz,happyEyes:false,...(t<7.05?{oh:false,aL:112,bL:150,aR:112,bR:150,jump:Math.sin(PI*cl((t-6.75)/.3))*60}:t<7.5?{oh:true,gy:8}:fz?{gx:t>8.9&&t<9.25?-16:t>9.25&&t<9.55?16:0,mood:'',tilt:0}:{laugh:true,tilt:Math.sin(t*20)*3})}}
  else{const q=(t-10.0)/1.0;k={X:lerp(FX,1330,q*q*.4+q*.6),...runPose(t,1,2.8),aL:70,bL:158,aR:70,bR:158,laugh:true,gx:12}}
  if(t>6.95){const e=t-6.98,y=Math.min(G+4,FY+e*e*1500);if(t<10.9)o+=g(`translate(${FX-150} ${y>=G?G-20:y}) rotate(${y>=G?-6:e*40}) scale(1 ${y>=G?.32:1})`,scene(0,0,FW-40,FH-40))}
  o+=K(k,t);
  if(t>6.95){const [hx,hy]=bodyPt({...k,S:KS,Y:G},530,330,true);const dy=t<7.15?lerp(-30,0,cl((t-6.95)/.2)):0;f=frameR(hx,hy+4+dy,FW,FH,(k.lean||0)+(k.tilt||0)*.8);o+=f;
   const pl=palm({...k,S:KS,Y:G},'L',10),pr=palm({...k,S:KS,Y:G},'R',10);for(const [a,b,d] of [[...pl,-1],[...pr,1]])o+=`<g transform="translate(${hx+d*(FW/2-8)} ${hy+62+dy})">${[-15,0,15].map(v=>`<path d="M${-d*16} ${v} H${d*8}" stroke="${C.ink}" stroke-width="23" stroke-linecap="round"/>`).join('')}${[-15,0,15].map(v=>`<path d="M${-d*16} ${v} H${d*8}" stroke="${skin}" stroke-width="13" stroke-linecap="round"/>`).join('')}</g>`}}
 return o}
// Papa sitting in front (his legs are below the picture)
const PX=540,PY=2235,PS=.78;
function papaSit(t,o={}){const p={x:PX,y:PY,s:PS,talk:talk('p',t),tilt:4+Math.sin(t*2.3)*2,shadow:false,closed:bk(t,.55),...o};if(!o.free)Object.assign(p,papaReach({...p,x:0,y:0,s:1},'R',212,-1165,-1));return p}
const phoneP=(p)=>{const l=rad(p.lean||0),a=rad(p.aR),b=rad(p.bR);const hx=(138+Math.sin(a)*190+Math.sin(b)*170)*p.s,hy=(-1010+Math.cos(a)*190+Math.cos(b)*170)*p.s;return [p.x+hx*Math.cos(l)-hy*Math.sin(l),p.y-(p.jump||0)+hx*Math.sin(l)+hy*Math.cos(l)]};
// ---------- the rocket made of everything
const RX=1700,RB=1760;
function rocket(t,u,lift){const w=Math.sin(t*3)*1.2;const L=a=>`translate(${RX} ${RB-lift}) rotate(${w*.6}) `;let o=`<ellipse cx="${RX}" cy="${RB+66}" rx="${430-lift*.4}" ry="36" fill="#0d3a40" opacity=".35"/><g transform="${L()}">`;
 o+=cush(-300,-150,1.5,24,'#FF6FA3')+cush(300,-150,1.5,-24,'#7A4FD0')+plant(-190,16,.95,-150,Math.sin(t*20)*3).replace('','')+plant(190,16,.95,150,Math.sin(t*20)*3);
 // rolled rug = body
 o+=`<path d="M-215 0 V-900 H215 V0 Q0 46 -215 0 Z" fill="${C.rg}" ${I(10)}/>`;for(let k=0;k<4;k++)o+=`<path d="M-211 ${-60-k*215} Q0 ${-14-k*215} 211 ${-60-k*215} V${-150-k*215} Q0 ${-104-k*215} -211 ${-150-k*215} Z" fill="${k%2?'#FF6F91':'#FFF3DC'}"/>`;o+=`<path d="M120 -898 V24" stroke="${C.ink}" stroke-width="7" opacity=".5"/>`;
 // lampshade = nose
 o+=`<path d="M-236 -886 H236 L84 -1080 H-84 Z" fill="#FF8FB3" ${I(10)}/><path d="M-138 -1000 H138 M-190 -938 H190" stroke="#fff" stroke-width="15"/><path d="M0 -1080 V-1110" stroke="${C.ink}" stroke-width="22"/>${star5(0,-1130,38,'#FFD23F',8)}</g>`;return o}
function draw(t,s,u0){let o=room(t),z,cx,cy;
 const dropT=T1+.95,popT=T1+1.85,panT=T1+3.3;
 // ----- part one and two: Papa in his chair
 if(t<T2+1.0){
  o+=behind(t);
  // chair is pulled away by a trunk from the right
  const pull=t<T1?0:Math.pow(cl((t-T1)/.42),1.7)*1500;const tr=sm((t-11.35)/.45);
  let p;const look=t>7.45&&t<9.55;
  if(t<T1){p=papaSit(t,look?{gx:15,gy:-13,tilt:t<8.2?11:8,mood:t<8.2?'worry':'',lean:3}:{gx:t<7.45&&t>6.95?12:0,happyEyes:(t>3.2&&t<3.9)||(t>9.75&&t<10.4)||(t>1.1&&t<1.6)});
   // the free hand talks too
   const w=Math.sin(t*6);if(t<1.8)Object.assign(p,{aL:58+w*6,bL:142+w*16});else if(t<4.6)Object.assign(p,{aL:36,bL:t<3.6?120+w*10:-30});else if(t<6.7)Object.assign(p,{aL:40+w*3,bL:74+w*14});else if(t<9.6)Object.assign(p,{aL:20,bL:look&&t>8.2?128:-40});else Object.assign(p,{aL:62,bL:t>10.7?96+w*20:30})}
  else if(t<dropT){const e=t-T1;p=papaSit(t,{gy:e>.45?13:0,gx:e<.45?(e>.2?12:0):0,mood:'worry',oh:e>.55,tilt:0,lean:Math.sin(e*30)*1.5});Object.assign(p,{aL:40,bL:60})}
  else if(t<popT){const e=t-dropT;p=papaSit(t,{oh:true,mood:'worry',tilt:0});p.y=PY+e*e*7000+e*400;Object.assign(p,{aL:150,bL:172})}
  else{const e=t-popT,b=backE(cl(e/.3));p=papaSit(t,{gx:t>T1+2.9?16:e<.7?-14:12,mood:'worry',tilt:t>T1+2.9?8:Math.sin(e*7)*7,oh:t>panT-.15&&talk('p',t)<.1});p.y=lerp(PY+1150,PY+170,b);Object.assign(p,{aL:64,bL:150+Math.sin(e*8)*10})}
  if(pull<1450)o+=chairB(PX+pull,1125);
  if(t<popT){const kn=t<T1?'':[-1,1].map(d=>`<path d="M${p.x+d*92} ${p.y-300} V${p.y+40}" stroke="${C.ink}" stroke-width="116" stroke-linecap="round"/><path d="M${p.x+d*92} ${p.y-300} V${p.y+40}" stroke="#D9B27C" stroke-width="101" stroke-linecap="round"/><path d="M${p.x+d*92-34} ${p.y-322} q34 -22 68 0" fill="none" stroke="#B98F58" stroke-width="7" stroke-linecap="round"/>`).join('');o+=`<clipPath id="lap"><rect x="-900" y="-900" width="4400" height="${900+p.y-335}"/></clipPath><g clip-path="url(#lap)">${papa(p)}</g>`+kn}else o+=papa(p);
  o+=phoneAt(phoneP(p),-12+(p.tilt||0),1.0)+(()=>{const [x,y]=phoneP(p);return [0,1,2].map(k=>`<path d="M${x-34} ${y-22+k*24} H${x+10}" stroke="${C.ink}" stroke-width="27" stroke-linecap="round"/>`).join('')+[0,1,2].map(k=>`<path d="M${x-34} ${y-22+k*24} H${x+10}" stroke="${skin}" stroke-width="17" stroke-linecap="round"/>`).join('')})();
  if(pull<1450)o+=chairF(PX+pull,1125,1,1);
  // Gullu's trunk hooks the chair
  if(t>11.3&&pull<1450){const x0=1240,x1=lerp(1240,890,tr)+pull,y1=1520+Math.sin(t*8)*(tr<1?14:0),d=`M${x0+pull+60} 1360 Q${(x0+x1)/2+40} ${1330} ${x1+20} ${1470} Q${x1-14} ${y1+40} ${x1-64} ${y1-6}`;o+=`<path d="${d}" fill="none" stroke="${C.ink}" stroke-width="86" stroke-linecap="round"/><path d="${d}" fill="none" stroke="#B9A3EE" stroke-width="72" stroke-linecap="round"/>`+[.2,.4].map((q,k)=>`<path d="M${lerp(x1+20,x0+pull,q+.2)} ${1330-k*8} v56" stroke="#A48BE0" stroke-width="9" stroke-linecap="round"/>`).join('')}
  if(t>T1&&t<T1+.6)o+=puff(t-T1-.05,PX,1800,'#FFF3DC');if(t>dropT+.3&&t<dropT+.9)o+=puff(t-dropT-.32,PX,1880,'#FFF3DC')}
 // ----- part three: the rocket
 if(t>panT-.1){const u=t-T2;const blast=u-7.7,li=u>8.9?Math.pow((u-8.9)/.7,2)*230:0,shk_=blast>0?Math.min(1,blast)*7:0;const jx=Math.sin(t*70)*shk_,jy=Math.cos(t*83)*shk_;let R='';
  if(u>-.4&&u<.9)R+=burst(u+.05,RX,1000,14,640,['#FFD23F','#fff','#FF6FA3','#5ED6F2']);
  // helpers behind
  R+=gullu({x:RX+395,y:RB+20,s:.66,ear:Math.sin(t*(blast>0?18:7))*(blast>0?20:12),tx:blast>0?-190:-110,ty:blast>0?-90:-420+Math.sin(t*9)*40,cx:-120,cy:blast>0?-300:-230,mouth:.8,puff:blast>0?1:0,squint:blast>.2,blink:bk(t),jump:u<1.8?Math.abs(Math.sin(u*8))*40:0,tail:Math.sin(t*9)*16});
  R+=chiku({x:RX-405,y:RB+6,s:.92,jump:u<1.8?Math.abs(Math.sin(u*8+1))*60:blast>0?Math.abs(Math.sin(t*13))*30:0,hL:u<1.8||blast>0?[-150,-460]:[-150,-130],hR:u<1.8||blast>0?[150,-460]:[190,-300],mouth:.9,tail:Math.sin(t*9)*16,gx:8,happy:u>5.9&&u<6.8,blink:bk(t,.3)});
  let r=rocket(t,u,li);
  // Krishi looks out of the picture frame, high up
  const fx=RX,fy=RB-736-li,ks=.37;const k={X:fx+4,Y:fy+(1470-425)*ks,S:ks,talk:talk('k',t),ground:false,...(u<1.9?{laugh:true,tilt:Math.sin(u*9)*7}:u<3.9?{tilt:6,gy:9}:u<7.6?{gy:u<5.6?10:0,tilt:-5+Math.sin(u*4)*4,happyEyes:u>6.2&&u<7.2}:{tilt:Math.sin(u*16)*4,laugh:u>8.95}),swL:Math.sin(t*9)*9,swR:Math.sin(t*9+1)*9};
  const kc=bk(t,.2)&&!k.laugh;r+=`<clipPath id="ph"><rect x="${fx-260}" y="${fy-300}" width="520" height="424"/></clipPath><rect x="${fx-150}" y="${fy-128}" width="300" height="256" fill="#2A2560"/>${star5(fx-110,fy-88,14,'#FFD23F',0)}${star5(fx+112,fy-70,11,'#fff',0)}`+frameR(fx,fy,340,296)+`<g clip-path="url(#ph)">${krishi2({...k,closed:kc})}</g>`;
  // captain's chair at the bottom, then Papa jumps in
  const cs=.667,chy=RB-529-li;r+=chairB(RX,chy,cs);const inn=u>4.0;let P='';
  if(u>3.2&&!inn){const q=cl((u-3.2)/.8),x=lerp(RX-760,RX,sm(q)),y=RB+lerp(60,211,sm((q-.5)/.5))-Math.sin(PI*cl((q-.35)/.65))*120;P=papa({x,y,s:.52,aL:130,bL:168,aR:130,bR:168,laugh:true,lean:9*(1-q),hL:20,kL:-30*q,hR:20,kR:-30*q,shadow:false})}
  if(inn){const e=u-4.0,sq=Math.sin(e*20)*Math.exp(-e*5);let p={x:RX,y:RB+211-li+sq*22,s:.52,talk:talk('p',t),shadow:false,tilt:e<2?5+Math.sin(t*3)*3:Math.sin(t*5)*5,closed:bk(t,.55),happyEyes:(e>1.4&&e<1.95)||(blast>1.25),laugh:blast>.05&&blast<1.25,gx:0,gy:e>2&&e<3.4?-10:0};
   const ph=u<7.65;if(ph)Object.assign(p,papaReach({...p,x:0,y:0,s:1},'R',212,-1165,-1));else Object.assign(p,{aR:150+Math.sin(t*16)*9,bR:172});Object.assign(p,e<2?{aL:30,bL:-24}:e<3.55?{aL:138,bL:168}:{aL:150-Math.sin(t*16)*9,bL:172});
   P=papa(p);if(ph){const [x,y]=phoneP(p);P+=phoneAt([x,y],-10,.68)+[0,1,2].map(k=>`<path d="M${x-26} ${y-17+k*18} H${x+8}" stroke="${C.ink}" stroke-width="21" stroke-linecap="round"/>`).join('')+[0,1,2].map(k=>`<path d="M${x-26} ${y-17+k*18} H${x+8}" stroke="${skin}" stroke-width="13" stroke-linecap="round"/>`).join('')}}
  if(!inn)r+=chairF(RX,chy,cs,1)+P;else r+=`<clipPath id="lp2"><rect x="900" y="-900" width="1700" height="${900+RB+5-li}"/></clipPath><g clip-path="url(#lp2)">${P}</g>`+chairF(RX,chy,cs,1);
  // smoke
  if(blast>0){let q='';for(let n=0;n<20;n++){const a=((blast*1.1+n*.05)%1),d=n%2?1:-1;if(blast*1.1+n*.05<1&&n*.05>blast*1.1+.0)continue;q+=`<circle cx="${RX+d*(60+a*520)}" cy="${RB+70-Math.sin(a*2.4)*90*(n%3)*.5}" r="${34+a*62}" fill="${n%3?'#fff':'#FFE9C7'}" opacity="${.95*(1-a)}"/>`}r+=q}
  R+=g(`translate(${jx} ${jy})`,r);
  R+=puppy({x:RX-250,y:RB+128,s:.6,jump:u<1.8?Math.abs(Math.sin(u*9))*50:0,ear:Math.sin(t*(blast>0?18:6))*14,tail:Math.sin(t*22)*24,mouth:u<1.8||u>7.2?1:.2,gx:5,gy:-5,tilt:8,blink:bk(t,.8)});
  if(u>0&&u<2.0)R+=confetti(u,RX);
  o+=R}
 // ----- one continuous camera
 const pan=sm((t-panT)/.75);const z1=t<1.9?lerp(1.07,1.0,sm(t/1.9)):t<7.3?lerp(1,1.03,sm((t-2)/5)):t<9.6?lerp(1.03,1.05,sm((t-7.3)/.6)):lerp(1.05,1.0,sm((t-9.6)/1.2));
 z=lerp(z1,t<T2+4.3?.93:lerp(.93,1.0,sm((t-T2-4.3)/1.5)),pan);cx=lerp(t<7.3?540:lerp(540,585,sm((t-7.3)/.6))-45*sm((t-9.6)/1.2),RX,pan)+shake(t,dropT+.38,.35,10);cy=lerp(1040+(t<1.9?lerp(-10,0,t/1.9):0),t<T2+4.3?1115:lerp(1115,1100,sm((t-T2-4.3)/1.5)),pan)+shake(t,dropT+.38,.4,14);
 return cam(cx,cy,z,0,o)}
const FILM={w:1080,h:1920,fps:30,subtitle:(c,t)=>capSub(c,t),audio:{style:'loungecall',bpm:112,birds:false},shots,draw};

const covT=(l,y,fs)=>`<g font-family="Fredoka" font-weight="700" font-size="${fs}" text-anchor="middle">${l.map(([s,c],i)=>`<text x="540" y="${y+i*fs*1.02}" fill="${c}" stroke="#1d1013" stroke-width="44" paint-order="stroke" stroke-linejoin="round">${s}</text>`).join('')}</g>`;

FILM.draw=(t)=>{const k={X:560,Y:2190,S:1.04,aL:70,bL:158,aR:70,bR:158,handL:'fist',handR:'fist',mood:'worry',gx:-18};const [hx,hy]=bodyPt(k,530,330,true);
return g('translate(-560 -820) scale(1.5)',room(12))+g(`translate(${hx} ${hy+30}) scale(2.95)`,`<rect x="-145" y="-125" width="290" height="250" fill="#BDEBFA"/>`)+krishi2(k)+g(`translate(${hx} ${hy+30}) scale(2.95)`,frameR(0,0,FW,FH))+[-1,1].map(d=>`<g transform="translate(${hx+d*395} ${hy+230}) scale(2.7)">${[-15,0,15].map(v=>`<path d="M${-d*16} ${v} H${d*8}" stroke="#1d1013" stroke-width="21" stroke-linecap="round"/>`).join('')}${[-15,0,15].map(v=>`<path d="M${-d*16} ${v} H${d*8}" stroke="${skin}" stroke-width="15" stroke-linecap="round"/>`).join('')}</g>`).join('')+covT([['TOO','#FFF9EA'],['QUIET...','#FFD91F']],290,190)};
