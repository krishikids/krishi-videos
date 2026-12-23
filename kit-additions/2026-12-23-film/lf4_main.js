// ------------------------------------------------------------------ KR-LF-004 main draw
const A=(v,u)=>Array.isArray(v)?lerp(v[0],v[1],sm(cl((u-(v[2]||0))/((v[3]||1)-(v[2]||0))))):v;
const TRANS={1:'star',2:'sand',3:'ripple',4:'gear',5:'sock',6:'heart',7:'fade'};
const TCOL={star:'#B68CFF',sand:'#F7D98C',ripple:'#4FB6E8',gear:'#FF9F45',sock:'#FFF4D6',heart:'#FF8FB8'};
function transition(kind,q,t){if(q<=0)return'';const a=sm(q);return (kind!=='fade'&&kind!=='heart'?`<rect width="1920" height="1080" fill="${TCOL[kind]}" opacity="${cl(a*1.6-.6)}"/>`:'')+transition4(kind,q,t)}
// the map of yesterday: home, park, river, workshop
function mapD(s,t,u){const P=s.pops||[99,99,99];let o=`<g transform="translate(1180 520)"><rect x="-560" y="-380" width="1120" height="700" rx="30" fill="#FFF4D6" ${oo2(9)}/><rect x="-540" y="-360" width="1080" height="660" rx="22" fill="#F3E2B8"/>`;
 const pts=[[-420,180],[-120,-120],[150,150],[400,-140]];o+=`<path d="M-420 180 Q-300 -60 -120 -120 Q60 -160 150 150 Q260 300 400 -140" stroke="#C8553D" stroke-width="12" fill="none" stroke-dasharray="26 22"/>`;
 o+=`<g transform="translate(-420 180)"><rect x="-70" y="-60" width="140" height="110" fill="#FFD9A8" ${oo2(6)}/><path d="M-90 -50 L0 -130 L90 -50 Z" fill="#C8553D" ${oo2(6)}/><rect x="-20" y="0" width="40" height="50" fill="#6A9BD8"/></g>`;
 const icon=k=>k===0?`<path d="M-90 40 Q0 0 90 40 L80 70 Q0 90 -80 70 Z" fill="#F7D98C" ${oo2(5)}/><path d="M-60 40 L-40 -60 M-20 -60 L0 40" ${oo2(7)}/><path d="M-40 -60 H-20" ${oo2(7)}/>${bucketD(50,20,.5)}`:k===1?`<path d="M-100 -10 Q0 -40 100 -10 V50 Q0 80 -100 50 Z" fill="#4FB6E8" ${oo2(5)}/><path d="M-70 20 q20 -10 40 0 q20 10 40 0" stroke="#fff" stroke-width="6" fill="none"/>`:`<rect x="-80" y="-40" width="160" height="100" rx="10" fill="#2F8F95" ${oo2(5)}/>${gearD(0,10,32,'#FFB326',t*60)}`;
 for(let k=0;k<3;k++){const q=backE(cl((u-P[k])/.35));if(q<=0)continue;const [x,y]=pts[k+1];o+=`<g transform="translate(${x} ${y}) scale(${q})">${icon(k)}<circle cx="70" cy="-90" r="34" fill="#FF5A6E" ${oo2(5)}/><text x="70" y="-76" text-anchor="middle" font-family="Poppins, sans-serif" font-weight="700" font-size="44" fill="#fff">${k+1}</text></g>`}
 return o+'</g>'}
function bg(s,t,u){const b=s.bg;if(b==='bed')return bedroomBG(s,t,u,0);if(b==='bedN')return bedroomBG(s,t,u,1);if(b==='park')return parkBG(s,t,u);if(b==='river')return riverBG(s,t,u);if(b==='shop')return shopBG(s,t,u);if(b==='yard'||b==='picnic')return yardBG(s,t,u);return ''}
function draw(t,s,u){const i=TL.indexOf(s);let o=bg(s,t,u);const d=s.d;
 if(s.line==='honey')o+=lineTeddy(s,t,u);
 if(s.map)o+=`<rect x="-300" y="-300" width="2600" height="1700" fill="#2A2050" opacity=".25"/>`+mapD(s,t,u);
 if(s.proj)o+=projD(s,t,u,s.proj[0],span(s.r,u,d)-20);
 if(s.mound){const x=s.mound.x;o+=`<circle cx="${x-46}" cy="${GY-14}" r="30" fill="#B57A45" ${oo2(5)}/><circle cx="${x-46}" cy="${GY-14}" r="14" fill="#E9C79A"/><circle cx="${x+46}" cy="${GY-18}" r="30" fill="#B57A45" ${oo2(5)}/><circle cx="${x+46}" cy="${GY-18}" r="14" fill="#E9C79A"/><ellipse cx="${x}" cy="${GY+10}" rx="140" ry="34" fill="#EFC66E"/>`}
 if(s.blanket)o+=blanketD();
 // Gullu in the river stands behind the water line
 const inRiver=s.bg==='river'&&s.gu&&!(s.gu.m==='walkS');
 if(s.gu&&inRiver){const p=GUp(s,s.gu,t,u);o+=p?gullu(p):GUdraw(s,s.gu,t,u)}
 if(s.fount&&s.gu){const p=GUp(s,s.gu,t,u);const [x,y]=gTip(p);for(let k=0;k<22;k++){const q=((u*1.3+k/22)%1),a=(rnd(k)-.5)*1.6;o+=`<circle cx="${x+a*q*260}" cy="${y-Math.sin(q*PI)*160+q*q*380}" r="${7+q*7}" fill="#8FD8FF" stroke="#4FA8F0" stroke-width="2" opacity="${1-q*.5}"/>`}}
 if(s.fish)s.fish.forEach((a,k)=>{const q=(u-a)/1.1;if(q<0||q>1)return;const x=700+k*170+q*120,y=700-Math.sin(q*PI)*220;o+=`<g transform="translate(${x} ${y}) rotate(${lerp(-40,40,q)})"><ellipse rx="44" ry="24" fill="${['#FF9F45','#FFD23F','#FF5A6E'][k]}" ${oo2(4)}/><path d="M40 0 L70 -22 L70 22 Z" fill="${['#FF9F45','#FFD23F','#FF5A6E'][k]}" ${oo2(4)}/><circle cx="-22" cy="-6" r="5" fill="${ink2}"/></g>`});
 if(s.bg==='river')o+=riverFront(s,t);
 const L=[];
 if(s.gu&&!inRiver)L.push(GUd(s,s.gu,t,u));
 if(s.pa)L.push(PAdraw(s,s.pa,t,u));
 if(s.ma)L.push(MAd(s,s.ma,t,u)+MAprop(s,s.ma,t,u));
 if(s.ch)L.push(CHd(s,s.ch,t,u));
 if(s.r)L.push(Bd(s,s.r,t,u));
 o+=L.join('');
 if(s.scan&&s.r)o+=bipEyes(span(s.r,u,d),u>s.scan[0]&&u<s.scan[1])+scanD(u,s.scan[0],s.scan[1],span(s.r,u,d));
 if(s.proj&&s.r)o+=bipEyes(span(s.r,u,d),u>s.proj[0]);
 // things popping out from under the bed and out of the toy box
 if(s.popItems)s.popItems.forEach(([a,k,x,y])=>{const q=cl((u-a)/.45);if(q<=0)return;const xx=lerp(1240,x,q),yy=lerp(GY-60,y,q)-Math.sin(q*PI)*160;o+=k==='sock'?sockD(xx,yy-30,.8,'#4FA8F0',q*200):ballD(xx,yy,.8,q*300)});
 if(s.toss)s.toss.forEach(([a,k],j)=>{const q=cl((u-a)/.9);if(q<=0)return;const xx=lerp(520,880+j*150,q),yy=lerp(GY-230,GY-30,q)-Math.sin(q*PI)*380;const r=q*400;o+=k==='block'?blockD(xx,yy,.8,r,'#5BCB7A','K'):k==='drum'?drumD(xx,yy,.7,r):duckD(xx,yy,.7,r)});
 if(s.honeySit)o+=teddyD(s.honeySit[0],s.honeySit[1],.5,{clean:0});
 if(s.fruit&&s.ma&&u>s.ma.t[1])o+=fruitBowl(1060,GY-6,.7);
 if(s.sandFly&&s.dog&&u>s.sandFly[0]&&u<s.sandFly[1])for(let k=0;k<18;k++){const q=(u*1.4+k/18)%1,x=span(s.dog,u,d)+40+q*260*(k%2?1:.6),y=GY-30-Math.sin(q*PI)*(120+k%3*60);o+=`<circle cx="${x}" cy="${y}" r="${6+k%3*3}" fill="#EFC66E" opacity="${1-q}"/>`}
 if(s.k)o+=Kdraw(s,s.k,t,u);
 if(s.dog)o+=DOGd(s,s.dog,t,u);
 if(s.k&&s.bg==='bedN')o+=bedFront(s,t);
 if(s.unpeg&&s.ma&&u>s.unpeg[2]){const X=span(s.ma,u,d);o+=teddyD(X-6,GY-250,.5,{clean:1})}
 // props in hands
 const kh=()=>KH(s,t,u,'R'),km=()=>KM(s,t,u);
 if(s.teddyK&&s.k){const [x,y]=km();o+=teddyD(x,y+88,.5,{clean:1})}
 if(s.teddyBed&&s.k){const [x,y]=km();o+=teddyD(x,y+88,.5,{})}
 if(s.finds&&s.findT){const F=s.findT;[[0,'bucket',760],[1,'spade',1250],[2,'shell',920]].forEach(([k,w,x])=>{const q=cl((u-F[k])/.4);if(q<=0)return;const y=GY-20-backE(q)*150+cl((u-F[k]-1.4)/.5)*130;const r=0;o+=w==='bucket'?bucketD(x,y,.7):w==='spade'?spadeD(x,y+30,.8,-20):shellD(x,y,.8)})}
 if(s.glove&&s.k){const [x,y]=km();const q=cl(u/.5);o+=gloveD(x,lerp(GY,y-70,q),.7,Math.sin(u*4)*8)}
 if(s.coco){const p=GUp(s,s.gu,t,u);const [tx,ty]=gTip(p);if(u<1.8)o+=cocoD(tx-10,ty+30,.55);else{const [x,y]=km();o+=cocoD(x,y+16,.55)}}
 if(s.brushB&&s.r){const sp=s.r,X=span(sp,u,d);const [x,y]=bipHandR(sp,X,150+Math.sin(u*6)*8);o+=brushD(x,y-30,.9,20)}
 if(s.give&&s.k){const g=s.give,q=cl((u-g.at)/.6);const [hx,hy]=kh();let x=hx,y=hy-10;
  if(g.to==='c'&&s.ch){const cx=span(s.ch,u,d);const q2=cl((u-1.3)/.4);x=lerp(hx,cx+40*.48,q2);y=lerp(hy-10,GY-230*.48-10,q2);if(u>3.4)x=-999}
  if(g.to==='e'&&s.gu){const p=GUp(s,s.gu,t,u);const [tx,ty]=gTip(p);const q2=cl((u-1.3)/.4);x=lerp(hx,tx,q2);y=lerp(hy-10,ty+20,q2);if(u>2.8)x=-999}
  if(g.to==='r'&&s.r){const bx=span(s.r,u,d);const q2=cl((u-1.6)/.6);x=lerp(hx,bx,q2);y=lerp(hy-10,GY-250*BIPS*1.0-60,q2)}
  if(x>-900)o+=g.what==='banana'?bananaD(x,y,.6,-20):g.what==='apple'?appleD(x,y,.6):stickerD(x,y,.7)}
 if(s.bipStar&&s.r&&u>s.bipStar){}
 if(s.give&&s.give.what==='star'&&s.r&&u>2.2)o+=stickerD(span(s.r,u,d),GY-250*BIPS*1.0-60,.7);
 if(s.biscuit&&s.pa)o+=`<rect x="${s.biscuit[0]}" y="${s.biscuit[1]}" width="60" height="30" rx="12" fill="#D9963F" ${oo2(4)}/>`;
 if(s.teaCup&&s.k){const [hx,hy]=kh();const q=cl((u-2.6)/.6);o+=q<1?cupT(lerp(hx,s.honeySit[0]+70,q),lerp(hy-10,GY-20,q),.6):cupT(s.honeySit[0]+70,GY-20,.6)}
 if(s.hearts){const hx=Array.isArray(s.hearts)?s.hearts[0]-80:1160,hy=Array.isArray(s.hearts)?s.hearts[1]:560;for(let k=0;k<6;k++){const q=((u*.4+k/6)%1);o+=heartP(hx+k*34+Math.sin(u*3+k)*20,hy-q*300,.5+q*.3,'#FF5A6E',`opacity="${Math.sin(q*PI)}"`)}}
 if(s.smell)for(let k=0;k<3;k++){const q=(u*.35+k/3)%1;o+=`<path d="M${1180+k*50} ${640-q*220} q-30 -30 0 -60 q30 -30 0 -60" stroke="#FFB3C1" stroke-width="10" fill="none" stroke-linecap="round" opacity="${Math.sin(q*PI)*.8}"/>`}
 if(s.sparkL)for(let k=0;k<10;k++)o+=star(1600+Math.cos(t*.8+k)*170,500+Math.sin(t*1.1+k*2)*120,10+6*Math.abs(Math.sin(t*4+k)),t*50,['#FFD23F','#fff','#FF8FB8'][k%3]);
 if(s.bg==='park')o+=`<path d="M520 ${GY+60} Q1000 ${GY+100} 1480 ${GY+60} L1500 ${GY+75} Q1000 ${GY+112} 500 ${GY+75} Z" fill="#B9774A"/>`;
 if(s.burst)o+=burst(u-s.burst[0],s.burst[1],s.burst[2],12,240);
 if(s.theEnd)o+=`<g opacity="${cl((u-1.6)/.8)}"><text x="1500" y="300" text-anchor="middle" font-family="Poppins, sans-serif" font-weight="700" font-size="120" fill="#FFF3C4" stroke="#2E3566" stroke-width="14" paint-order="stroke">The End</text></g>`;
 const c=s.cam,q=sm(u/s.d),z=lerp(c.z[0],c.z[1],q),cx=lerp(c.x[0],c.x[1],q),cy=lerp(c.y[0],c.y[1],q);
 const hw=960/z,hh=540/z,cxx=Math.max(hw-60,Math.min(1980-hw,cx)),cyy=Math.max(hh-60,Math.min(1110-hh,cy));
 let out=camL(cxx,cyy,z,o);
 const nx=TL[i+1],e=s.d-u,kind=TRANS[ACT(s)];if(nx&&e<.35&&ACT(nx)!==ACT(s))out+=transition(TRANS[ACT(nx)],(.35-e)/.35,t);else if(i&&u<.35&&ACT(TL[i-1])!==ACT(s))out+=transition(kind,(.35-u)/.35,t);
 return out}
function subLF(c,t){const fs=48,L=wrap(c.text,46),q=cl((t-c.a)/.16);return `<g font-family="Poppins, sans-serif" font-weight="700" font-size="${fs}" text-anchor="middle" opacity="${q}">${L.map((l,k)=>`<text x="960" y="${1036-(L.length-1-k)*fs*1.15}" fill="${SPK2[c.who]||'#fff'}" stroke="#23343A" stroke-width="${fs*.22}" paint-order="stroke" stroke-linejoin="round">${l}</text>`).join('')}</g>`}
const SPK2={n:'#FFFFFF',k:'#FFE35A',p:'#9FDBFF',e:'#E2D4FF',c:'#FFC27A',m:'#A8F0E6',r:'#B9F5A8'};
const FILM={w:1920,h:1080,fps:24,subtitle:subLF,audio:{style:'toybox',bpm:100},shots,draw};
