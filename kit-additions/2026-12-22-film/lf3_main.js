// ------------------------------------------------------------------ KR-LF-003 main draw
const A=(v,u)=>Array.isArray(v)?lerp(v[0],v[1],sm(cl((u-(v[2]||0))/((v[3]||1)-(v[2]||0))))):v;
function stA(o,u){const r={};for(const k in o)r[k]=A(o[k],u);return r}
const TRANS={1:'heart',2:'whisk',3:'crayon',4:'petal',5:'balloon',6:'heart',7:'star',8:'fade'};
function transition(kind,q,t){if(q<=0)return'';const a=sm(q);
 if(kind==='fade')return `<rect x="0" y="0" width="1920" height="1080" fill="#0B1030" opacity="${a*.8}"/>`;
 if(kind==='heart')return `<g transform="translate(960 560) scale(${a*26})">${heartP(0,0,1,'#FF8FB8')}</g>`;
 if(kind==='balloon'){let o='';for(let k=0;k<16;k++){const x=k*130+40,y=lerp(1500,-300,a)+rnd(k)*500-250;o+=balloonD(x,y,1.6,BCOL[k%6],t,1,260)}return o}
 if(kind==='star'){let o='';for(let k=0;k<40;k++)o+=star(rnd(k)*1920,rnd(k+3)*1080,lerp(0,150,a)*(.6+rnd(k+5)*.6),t*60+k*30,['#FFD23F','#fff','#FF8FB8','#8FD8FF'][k%4]);return o}
 if(kind==='whisk'){let o='';for(let k=0;k<6;k++)o+=`<path d="M${lerp(-1400,2400,a)-k*120} ${k*200-60} q300 140 900 0 q300 -140 900 0" stroke="${['#FFF1CF','#FFD9A8','#FFB3C1'][k%3]}" stroke-width="240" fill="none" stroke-linecap="round"/>`;return o}
 if(kind==='crayon'){let o='';for(let k=0;k<12;k++)o+=`<rect x="-40" y="${k*92}" width="${lerp(0,2100,cl(a*1.4-k*.04))}" height="96" fill="${['#E8344E','#4FA8F0','#FFB326','#5BCB7A','#B68CFF','#FF8FB8'][k%6]}"/>`;return o}
 const col=['#FF8FB8','#C38BFF','#FFD447','#FF6FA3'];let o='';
 for(let k=0;k<60;k++){const x=rnd(k)*2100-100,y=rnd(k+5)*1200-60;const r=lerp(0,170,a)*(.7+rnd(k+9)*.6);o+=`<ellipse cx="${x}" cy="${y}" rx="${r}" ry="${r*.55}" transform="rotate(${k*37+t*90} ${x} ${y})" fill="${col[k%col.length]}"/>`}return o}
function listPop(lp,u){const q=cl((u-lp.a)/.4)*(1-cl((u-lp.a-(lp.d||4))/.4));if(q<=0)return'';const y=lerp(-300,230,backE(q));return `<g transform="translate(1720 ${y})">${listBoard(0,0,.85,lp.n,u,lp.a+.7)}</g>`}
function bg(s,t,u){const b=s.bg;if(b==='kitchen'||b==='kitchenPM')return kitchenBG(s,t,u,b==='kitchenPM');if(b==='craft')return craftBG(s,t,u);if(b==='garden')return gardenBG(s,t,u);if(b==='living')return livingBG(s,t,u);if(b==='listCU')return `<rect x="-300" y="-300" width="2600" height="1700" fill="#FFF1CF"/>`;return ''}
function draw(t,s,u){const i=TL.indexOf(s);let o=bg(s,t,u);const d=s.d;
 if(s.listCU)o+=`<g transform="translate(0 ${Math.sin(u*2)*6})">${listBoard(960,540,1.8,s.listCU.n,u,s.listCU.at??-9,s.pops||null)}</g>`+(s.listCU.pop?s.listCU.pop.map((a,k)=>u>a?`<g transform="translate(${960-126*1.8+0} ${540+(-140+k*96)*1.8})">${''}</g>`:'').join(''):'');
 if(s.bg==='living'&&s.hideC&&s.ch)o+=CHdraw(s,s.ch,t,u)+sofaBack(s);
 const L=[];
 if(s.gu)L.push(GUdraw(s,s.gu,t,u));
 if(s.gBalloon){const gx=span(s.gu,u,d),g=s.gBalloon,q=cl((u-.8)/2.4);if(u<g.fly){const sc=.3+q*1.4;L.push(balloonD(gx-110-70*sc,GY-170-10*sc,sc,'#FF5A6E',0,0))}else{const f=cl((u-g.fly)/2.6);const x=lerp(gx-240,1500,f)+Math.sin(f*20)*160,y=GY-330-Math.sin(f*PI)*420+f*80;L.push(balloonD(x,y,lerp(1.9,.55,f),'#FF5A6E',t*8,0)+`<path d="M${x+40} ${y+60} q30 30 70 20" stroke="#fff" stroke-width="6" fill="none" opacity=".7"/>`)}}
 if(s.pa)L.push(PAdraw(s,s.pa,t,u));
 if(s.ma)L.push(MAdraw(s,s.ma,t,u));
 if(s.ch&&!s.hideC)L.push(CHdraw(s,s.ch,t,u));
 if(s.r)L.push(Bdraw(s,s.r,t,u));
 o+=L.join('');
 if(s.stool)o+=stoolD(s.stool);
 if(s.k)o+=Kdraw(s,s.k,t,u);
 if(s.dog)o+=DOGdraw(s,s.dog,t,u);
 if(s.sofaOver)o+=sofaFront(s);
 if(s.curtain)o+=curtainFront(s,t);
 // props in hands and on tables
 if(s.bubbles)o+=bubbles(t,s.bubbles[0],s.bubbles[1]);
 if(s.table)o+=tableK(s.table[0],s.table[1],s.table[2]||600,s.table[3]);
 if(s.bowl){const b=s.bowl;o+=bowlD(b.x,b.y,b.s||.8,A(b.fill??1,u),t,b.stir?u*5:0)}
 if(s.cup&&s.k){const [hx,hy]=KH(s,t,u,'R');const q=cl((u-3.2)/.5)-cl((u-4.6)/.4);const cx=lerp(hx+10,s.bowl.x+70,cl((u-2.6)/.6)),cy=lerp(hy-10,s.bowl.y-110,cl((u-2.6)/.6));o+=cupD(cx,cy,lerp(0,-100,q),.8)+(q>.8?`<path d="M${cx-46} ${cy-14} q-6 30 -4 70" stroke="#fff" stroke-width="14" stroke-linecap="round"/>`:'')}
 if(s.flour)o+=flourPuff((u-s.flour[0])/1.1,s.flour[1],s.flour[2]);
 if(s.eggs){const e=s.eggs;e.forEach(([a,x,y])=>{if(u<a+1.2)o+=eggD(x,y-(u>a?0:0),0,cl((u-a)/.3))})}
 if(s.eggsP&&s.pa)for(const a of s.eggsP){const px=span(s.pa,u,d);if(u<a-1.4)continue;const c=cl((u-a)/.3);if(u<a+.8)o+=eggD(px-150,GY-410,0,c);if(u>=a+.4&&u<a+.9)o+=`<ellipse cx="${px-160}" cy="${lerp(GY-380,GY-240,cl((u-a-.4)/.4))}" rx="18" ry="24" fill="#FFC928"/>`}
 if(s.spoon&&s.k){const [hx,hy]=KH(s,t,u,'R');o+=spoonD(hx,hy-30,-20+Math.sin(u*5)*25)}
 if(s.cakeT){const c=s.cakeT;let st=c.st;if(typeof st==='object')st=stA(st,u);let x=A(c.x,u),y=A(c.y,u),r=0;if(c.slide){const q=cl((u-c.slide)/.5);x+=q*60;r=q*16;if(u>c.slide+.5)st='broken',r=0}
  o+=`<g transform="rotate(${r} ${x} ${y})">${cakeD(x,y,c.s||.8,st,t,u)}</g>`}
 if(s.cakeP&&s.pa){const px=span(s.pa,u,d);o+=cakeD(px-30,GY-420,.6,typeof s.cakeP==='object'?stA(s.cakeP,u):s.cakeP,t,u)}
 if(s.ovenPan&&s.pa){const px=span(s.pa,u,d);const q=cl((u-s.ovenPan[0])/s.ovenPan[1]);o+=cakeD(lerp(px+70,1710,q),lerp(GY-380,GY-170,q),.8,'pan',t,u)+`<g opacity="${1-q}"><circle cx="${px+20}" cy="${GY-380}" r="34" fill="#FF8FB8" ${oo2(4)}/><circle cx="${px+130}" cy="${GY-380}" r="34" fill="#FF8FB8" ${oo2(4)}/></g>`}
 if(s.cardT){const c=s.cardT;o+=cardD(c.x,c.y,c.s||.7,stA(c.st,u),t,u,c.flat??.45)}
 if(s.crayons)o+=crayonD(1160,GY-232,80,'#E8344E')+crayonD(1200,GY-236,70,'#4FA8F0')+crayonD(700,GY-232,-80,'#5BCB7A');
 if(s.crayonK&&s.k){const [hx,hy]=KH(s,t,u,'R');o+=crayonD(hx,hy-10,30,'#E8344E')}
 if(s.cardK&&s.k&&!(s.cardKUntil&&u>s.cardKUntil)){const [hx,hy]=KM(s,t,u);o+=cardD(hx,hy-10,s.cardK.s||.42,stA(s.cardK.st||{fold:1,draw:1,circles:1,text:1,sparkle:1},u),t,u,1)}
 if(s.ma&&s.cardMFrom!=null&&u>s.cardMFrom){const mx=span(s.ma,u,d);o+=cardD(mx,GY-470,.5,{fold:1,draw:1,circles:1,text:1,sparkle:1},t,u,1)}
 if(s.glitter&&s.r)o+=glitterD(u-s.glitter,span(s.r,u,d)+60,GY-560);
 if(s.chBouquet&&s.ch){const cx=span(s.ch,u,d);o+=bouquetD(cx,GY-230,.7,6,1)}
 if(s.smell)for(let k=0;k<3;k++){const q=(u*.35+k/3)%1;o+=`<path d="M${1600+k*60-q*500} ${GY-200-q*260} q-30 -30 0 -60 q30 -30 0 -60" stroke="#FFB3C1" stroke-width="10" fill="none" stroke-linecap="round" opacity="${Math.sin(q*PI)*.8}"/>`}
 if(s.bouquetK&&s.k){const [hx,hy]=KM(s,t,u);o+=bouquetD(hx,hy+50,.6,A(s.bouquetK.n??6,u),s.bouquetK.bow??1)}
 if(s.basket){const b=s.basket;o+=basketD(b[0],b[1],1)+bouquetD(b[0],b[1]-50,.6,Math.round(A(b[2],u)),0)}
 if(s.spray&&s.gu){const sp=s.spray,gx=span(s.gu,u,d);o+=sprayD(u,gx-250,GY-330,sp.x,sp.y,sp.a,sp.b)}
 if(s.pump&&s.pa){const px=span(s.pa,u,d),q=Math.abs(Math.sin(u*3.2));const g=cl(u/5);o+=pumpD(px,GY,q)+(u>.4?balloonD(px+170+g*20,GY-170-g*60,.3+g*.7,'#4FA8F0',t,0):'')}
 if(s.balloonK&&s.k){const [hx,hy]=KH(s,t,u,'R');s.balloonK.forEach((c,k)=>o+=`<path d="M${hx} ${hy} L${hx-60+k*60} ${hy-200-k%2*40}" stroke="${ink2}" stroke-width="3"/>`+balloonD(hx-60+k*60,hy-270-k%2*40,.7,BCOL[c],t,0))}
 if(s.streamer&&s.r){const bx=span(s.r,u,d),q=cl((u-1.4)/1.6);o+=`<path d="M${bx-200} ${lerp(GY-480,140,q)} Q${bx} ${lerp(GY-380,220,q)} ${bx+200} ${lerp(GY-480,140,q)}" stroke="#FFD23F" stroke-width="16" fill="none"/>`}
 if(s.flyB){const f=s.flyB,q=cl((u-f.a)/(f.b-f.a));const x=lerp(f.x[0],f.x[1],q),y=lerp(f.y[0],f.y[1],q)+Math.sin(u*3)*20;o+=balloonD(x,y,.75,BCOL[f.c||0],t,1,160)}
 if(s.candleLight&&s.pa){const px=span(s.pa,u,d);if(u<s.candleLight+.8)o+=`<rect x="${px-80}" y="${GY-470}" width="70" height="12" rx="6" fill="#4FA8F0" ${oo2(3)}/><circle cx="${px-84}" cy="${GY-464}" r="${8+6*Math.sin(t*20)}" fill="#FFB326"/>`}
 if(s.biscuit&&s.pa){o+=`<rect x="${s.biscuit[0]}" y="${s.biscuit[1]}" width="60" height="30" rx="12" fill="#D9963F" ${oo2(4)}/>`}
 if(s.confetti!=null)o+=confetti((u-s.confetti)/2.6,960,-80);
 if(s.burst)o+=burst(u-s.burst[0],s.burst[1],s.burst[2],12,240);
 if(s.word)o+=word(u-s.word[0],s.word[1],s.word[2],s.word[3],s.word[4]||110,s.word[5]||'#FF5A5F');
 if(s.sparkles)for(let k=0;k<10;k++)o+=star(s.sparkles[0]+Math.cos(t*.8+k)*s.sparkles[2],s.sparkles[1]+Math.sin(t*1.1+k*2)*s.sparkles[2]*.5,10+6*Math.abs(Math.sin(t*4+k)),t*50,['#FFD23F','#fff','#FF8FB8'][k%3]);
 if(s.dark!=null){const dk=s.lightsOn!=null?1-cl((u-s.lightsOn)/.15):s.dark;o+=darkL(dk*(s.dark||1),s.doorOpen?cl(u/.6):0)}
 if(s.theEnd)o+=`<g opacity="${cl((u-1.6)/.8)}"><text x="960" y="250" text-anchor="middle" font-family="Poppins, sans-serif" font-weight="700" font-size="120" fill="#FFF3C4" stroke="#2E3566" stroke-width="14" paint-order="stroke">The End</text></g>`;
 const c=s.cam,q=sm(u/s.d),z=lerp(c.z[0],c.z[1],q),cx=lerp(c.x[0],c.x[1],q),cy=lerp(c.y[0],c.y[1],q);
 const hw=960/z,hh=540/z,cxx=Math.max(hw-60,Math.min(1980-hw,cx)),cyy=Math.max(hh-60,Math.min(1110-hh,cy));
 let out=camL(cxx,cyy,z,s.shake?`<g transform="translate(${Math.sin(t*40)*5*cl((u-s.shake)/.1)*(1-cl((u-s.shake-.5)/.3))} 0)">${o}</g>`:o);
 if(s.listPop)out+=listPop(s.listPop,u);
 const nx=TL[i+1],e=s.d-u,kind=TRANS[ACT(s)];if(nx&&e<.35&&ACT(nx)!==ACT(s))out+=transition(TRANS[ACT(nx)],(.35-e)/.35,t);else if(i&&u<.35&&ACT(TL[i-1])!==ACT(s))out+=transition(kind,(.35-u)/.35,t);
 return out}
function subLF(c,t){const fs=48,L=wrap(c.text,46),q=cl((t-c.a)/.16);return `<g font-family="Poppins, sans-serif" font-weight="700" font-size="${fs}" text-anchor="middle" opacity="${q}">${L.map((l,k)=>`<text x="960" y="${1036-(L.length-1-k)*fs*1.15}" fill="${SPK2[c.who]||'#fff'}" stroke="#23343A" stroke-width="${fs*.22}" paint-order="stroke" stroke-linejoin="round">${l}</text>`).join('')}</g>`}
const SPK2={n:'#FFFFFF',k:'#FFE35A',p:'#9FDBFF',e:'#E2D4FF',c:'#FFC27A',m:'#A8F0E6',r:'#B9F5A8'};
const FILM={w:1920,h:1080,fps:24,subtitle:subLF,audio:{style:'polka',bpm:104},shots,draw};
