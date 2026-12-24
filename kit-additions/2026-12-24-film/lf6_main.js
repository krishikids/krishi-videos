// ------------------------------------------------------------------ KR-LF-006 main draw
const TRANS6={1:'leaf',2:'ripple',3:'petal',4:'sand',5:'heart'};
const TCOL6={leaf:'#9AD47A',ripple:'#4FB6E8',petal:'#FFC1D6',sand:'#F7D98C',heart:'#FF8FB8'};
function trans6(kind,q,t){if(q<=0)return'';const a=sm(q);return (kind!=='heart'?`<rect width="1920" height="1080" fill="${TCOL6[kind]}" opacity="${cl(a*1.6-.6)}"/>`:'')+transition6(kind,q,t)}
function bg6(s,t,u){const b=s.bg;if(b==='meadow')return meadowBG(s,t,u);if(b==='river')return riverBG(s,t,u);if(b==='park')return parkBG(s,t,u)+`<rect x="-300" y="-300" width="2600" height="1700" fill="#FFD23F" opacity=".07"/>`;return ''}
function draw(t,s,u){const i=TL.indexOf(s);let o=bg6(s,t,u);const d=s.d;
 if(s.party)o+=partyD(t,u,1);
 if(s.blanket6)o+=blanket6(s.blanket6[0],s.blanket6[1]||900);
 if(s.props)s.props.forEach(([w,x,y,sc,r])=>{o+=w==='basket'?basket6D(x,y,sc,r||0):w==='parasolC'?parasolClosed(x,y,sc,r||0):w==='cup'?cup6D(x,y,sc,r??1):w==='cupE'?cup6D(x,y,sc,0):w==='cake'?cake6D(x,y,sc,r||0):w==='peel'?peelD(x,y,sc,r||0):w==='leafS'?smileLeaf(x,y,sc,r||0):w==='ball'?ballP(x,y,sc):w==='bigprint'?bigPrint(x,y,sc):itemD(w,x,y,sc,r||0)});
 if(s.crumbs){const [x0,y0,x1,y1]=s.crumbs;for(let k=0;k<14;k++){const f=k/13;o+=`<circle cx="${lerp(x0,x1,f)+Math.sin(k*2.1)*16}" cy="${lerp(y0,y1,f)+Math.cos(k*1.7)*8}" r="${7-f*2}" fill="#E9B76A" ${oo2(2)}/>`}}
 if(s.prints){const P=s.prints;for(let k=0;k<P.n;k++){const f=k/(P.n-1),q=cl((u-(P.at||0)-k*.12)/.2);if(q<=0)continue;o+=`<g opacity="${q}">${printD(lerp(P.from[0],P.to[0],f)+(k%2?14:-14),lerp(P.from[1],P.to[1],f),P.s||.6,P.r||80)}</g>`}}
 if(s.peels){const P=s.peels;P.pts.forEach(([x,y],k)=>{const g=P.glow?cl((u-P.glow[k])/.3):0;o+=peelD(x,y,P.s||.7,k*40-30,g)})}
 if(s.bigP&&u>s.bigP[2])o+=bigPrint(s.bigP[0],s.bigP[1],cl((u-s.bigP[2])/.2)*.9);
 if(s.trap){const T=s.trap,q=cl((u-T.fall)/.18);if(u<T.fall){o+=stickD(T.x-90,GY-10,1,-8)+basket6D(T.x,GY-150,.9,8,1);if(!T.gone||u<T.gone)o+=bananaD(T.x,GY-30,.7)}else{o+=basket6D(T.x,lerp(GY-150,GY-56,q),.9,lerp(8,0,q),1);if(q>=1&&T.lift&&u>T.lift){}}}
 if(s.lift){const L=s.lift,q=cl((u-L.at)/.5);o+=peelD(L.x-40,GY-20,.7,20)+smileLeaf(L.x+60,GY-30,.5,30)+basket6D(L.x+lerp(0,320,q),lerp(GY-56,GY-360,q),.9,lerp(0,30,q),1)}
 if(s.lump)o+=lumpD(span(s.lump,u,d),u);
 if(s.gu){o+=GUd6(s,s.gu,t,u)}
 if(s.fount&&s.gu){const p=GUp6(s,s.gu,t,u);const [x,y]=gTip(p);for(let k=0;k<22;k++){const q=((u*1.3+k/22)%1),a=(rnd(k)-.5)*1.6;o+=`<circle cx="${x+a*q*260}" cy="${y-Math.sin(q*PI)*160+q*q*380}" r="${7+q*7}" fill="#8FD8FF" stroke="#4FA8F0" stroke-width="2" opacity="${1-q*.5}"/>`}}
 if(s.bg==='river'&&s.gu&&s.gu.y&&s.gu.y<900)o+=riverFront(s,t);
 if(s.umbrella)o+=parasolD(s.umbrella[0],s.umbrella[1],s.umbrella[2]||.8);
 if(s.grab&&s.grab.back)o+=grabD(s.grab,u);
 const L=[];
 const paOn=!(s.hideAfter&&u>s.hideAfter.pa);if(s.lumpAt&&u>s.lumpAt)o+=lumpD(960,u);
 if(s.pa&&!s.pa.front&&paOn)L.push(PAdraw6(s,s.pa,t,u));
 if(s.ma)L.push(MAdraw6(s,s.ma,t,u));
 if(s.ch)L.push(CHd6(s,s.ch,t,u));
 if(s.r)L.push(Bd(s,s.r,t,u));
 o+=L.join('');
 if(s.scan&&s.r)o+=bipEyes(span(s.r,u,d),u>s.scan[0]&&u<s.scan[1])+scanD(u,s.scan[0],s.scan[1],span(s.r,u,d));
 if(s.k)o+=Kdraw(s,s.k,t,u);
 if(s.dog)o+=DOGd(s,s.dog,t,u);
 if(s.dropBall&&s.dog&&u>s.dropBall){const q=cl((u-s.dropBall)/1.6),X=span(s.dog,u,d);o+=ballP(X-60-q*260,GY-90+Math.abs(Math.sin(q*PI*2.5))*-120*(1-q)+q*60,.5)}
 if(s.pa&&s.pa.front)o+=PAdraw6(s,s.pa,t,u);
 // held props
 if(s.paSand&&s.pa){const p=PAp(s,s.pa,t,u);const [x,y]=papaHand(p,'R');if(!s.grab||u<s.grab.at+.5)o+=sandwichD(x+10,y-20,.55,-10)}
 if(s.paStar&&s.pa){const p=PAp(s,s.pa,t,u);const [x,y]=papaHand(p,'R');if(!s.grab||u<s.grab.at+.5)o+=starSandD(x,y-24,.85,-10)}
 if(s.paParasol&&s.pa){const p=PAp(s,s.pa,t,u)||{x:span(s.pa,u,d),y:GY,s:.5,aL:20,bL:-70,aR:20,bR:-70};const [x,y]=papaHand(p,'R');o+=parasolClosed(x+145,y-39,.6,75)}
 if(s.paPup&&s.pa){const p=PAp(s,s.pa,t,u);const [x,y]=papaHand(p,'R'),[x2,y2]=papaHand(p,'L');o+=puppy({x:(x+x2)/2,y:(y+y2)/2+30,s:.26,tail:Math.sin(t*16)*28,mouth:.4+Math.abs(Math.sin(u*8))*.2,ear:16,blink:((t*.4+.6)%1)<.05,tilt:Math.sin(u*6)*10})}
 if(s.maJug&&s.ma){const X=span(s.ma,u,d),dn=s.ma.down??2,q=cl((u-.3)/.5)-cl((u-dn)/.4);if(u<dn+.4)o+=jugD(X+150+q*10,GY-430+q*10,.55,q*-60)}
 if(s.maCake&&s.ma){const X=span(s.ma,u,d);if(!s.grab||u<s.grab.at+.5)o+=cakeBox(X-6,GY-340,.62)}
 if(s.maBasket&&s.ma){const X=span(s.ma,u,d);o+=basket6D(X+140,GY-380,.5)}
 if(s.drape&&s.pa){const X=span(s.pa,u,d);o+=drapeD(X,GY-735)}
 if(s.peelHead&&s.pa){const X=span(s.pa,u,d),q=cl((u-s.peelHead)/.5);if(q>0)o+=peelD(X,lerp(-100,GY-720,q*q),.8,q*200)}
 if(s.leafK&&s.k){const [x,y]=KH(s,t,u,'R');if(u>s.leafK)o+=smileLeaf(x,y-60,.55,-10)}
 if(s.kCake&&s.k){const [x,y]=KH(s,t,u,'R');o+=`<g transform="translate(${x} ${y-14})"><path d="M-40 0 L40 0 L0 -50 Z" fill="#FFC1D6" ${oo2(4)}/></g>`}
 if(s.crumbsShirt&&s.pa){const X=span(s.pa,u,d);for(let k=0;k<7;k++)o+=`<circle cx="${X-30+((k*37)%70)}" cy="${GY-400+((k*53)%120)}" r="7" fill="#E9B76A" ${oo2(2)}/>`}
 if(s.grab&&!s.grab.back)o+=grabD(s.grab,u);
 if(s.fly)o+=flyD(s.fly,u);
 if(s.bush)s.bush.forEach(([x,y,sc,sh,fl])=>{o+=bushD(x,y,sc,sh&&u>sh&&u<sh+1.2?u-sh:0,fl??1)});
 if(s.reeds)s.reeds.forEach(([x,y,sc,sh])=>{o+=reedsD(x,y,sc,sh&&u>sh&&u<sh+1.4?u-sh:0)});
 if(s.tailFlick){const [x,y,a]=s.tailFlick;if(u>a&&u<a+1.4){const q=Math.sin((u-a)/1.4*PI);o+=`<path d="M${x} ${y} q${-30*q} ${60*q} 0 ${110*q} q40 20 20 50" stroke="${CHT2}" stroke-width="18" fill="none" stroke-linecap="round"/>`}}
 if(s.giggle){const [x,y,a]=s.giggle;for(let k=0;k<3;k++){const q=cl((u-a-k*.25)/1.2);if(q>0&&q<1)o+=`<text x="${x+k*60}" y="${y-q*80}" font-family="Poppins, sans-serif" font-weight="800" font-size="56" fill="#fff" stroke="${ink2}" stroke-width="8" paint-order="stroke" opacity="${Math.sin(q*PI)}">hee</text>`}}
 if(s.butterfly){const B=s.butterfly,q=cl(u/d);o+=butterflyD(lerp(B[0],B[2],q)+Math.sin(u*3)*60,lerp(B[1],B[3],q)+Math.sin(u*5)*30,.9,t)}
 if(s.hearts){const [hx,hy]=s.hearts;for(let k=0;k<6;k++){const q=((u*.4+k/6)%1);o+=heartP(hx+k*34+Math.sin(u*3+k)*20,hy-q*300,.5+q*.3,'#FF5A6E',`opacity="${Math.sin(q*PI)}"`)}}
 if(s.sparkle)o+=sparkleAt(s.sparkle[0],s.sparkle[1],u,10,s.sparkle[2]||140);
 if(s.burst)o+=burst(u-s.burst[0],s.burst[1],s.burst[2],12,240);
 if(s.theEnd)o+=`<g opacity="${cl((u-.6)/.8)}"><text x="960" y="250" text-anchor="middle" font-family="Poppins, sans-serif" font-weight="800" font-size="130" fill="#FFF3C4" stroke="#2E3566" stroke-width="14" paint-order="stroke">The End</text></g>`;
 const c=s.cam,q=sm(u/s.d),z=lerp(c.z[0],c.z[1],q),cx=lerp(c.x[0],c.x[1],q),cy=lerp(c.y[0],c.y[1],q);
 const hw=960/z,hh=540/z,cxx=Math.max(hw-60,Math.min(1980-hw,cx)),cyy=Math.max(hh-60,Math.min(1110-hh,cy));
 let out=camL(cxx,cyy,z,o);
 if(s.titleCard)out+=titleCard(u,d);
 const nx=TL[i+1],e=s.d-u,kind=TRANS6[ACT(s)];if(nx&&e<.35&&ACT(nx)!==ACT(s))out+=trans6(TRANS6[ACT(nx)],(.35-e)/.35,t);else if(i&&u<.35&&ACT(TL[i-1])!==ACT(s))out+=trans6(kind,(.35-u)/.35,t);
 return out}
function subLF(c,t){const fs=48,L=wrap(c.text,46),q=cl((t-c.a)/.16);return `<g font-family="Poppins, sans-serif" font-weight="700" font-size="${fs}" text-anchor="middle" opacity="${q}">${L.map((l,k)=>`<text x="960" y="${1036-(L.length-1-k)*fs*1.15}" fill="${SPK2[c.who]||'#fff'}" stroke="#23343A" stroke-width="${fs*.22}" paint-order="stroke" stroke-linejoin="round">${l}</text>`).join('')}</g>`}
const SPK2={n:'#FFFFFF',k:'#FFE35A',p:'#9FDBFF',e:'#E2D4FF',c:'#FFC27A',m:'#A8F0E6',r:'#B9F5A8'};
const FILM={w:1920,h:1080,fps:24,subtitle:subLF,audio:{style:'sunny',bpm:104},shots,draw};
