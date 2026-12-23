// ------------------------------------------------------------------ KR-LF-004 drawing: bedroom (day/night), park sandpit, river bank, Bip's workshop, home yard, picnic; props
// Honey the teddy bear (a toy: it never moves by itself). Origin = bottom centre when sitting. o: {mud, wet, clean, r, armL, armR}
function teddyD(x,y,s,o={}){const B='#C98A4B',C='#F6DDB4',st=oo2(5);let m='';
 if(o.mud)m=[[-30,-90,26],[34,-60,20],[-10,-200,16],[40,-170,14],[-44,-30,18]].map(([a,b,r])=>`<ellipse cx="${a}" cy="${b}" rx="${r}" ry="${r*.75}" fill="#7A5230" opacity=".85"/>`).join('');
 return `<g transform="translate(${x} ${y}) rotate(${o.r||0}) scale(${s})">
 <ellipse cx="-42" cy="-24" rx="36" ry="28" fill="${B}" ${st}/><ellipse cx="42" cy="-24" rx="36" ry="28" fill="${B}" ${st}/><ellipse cx="-46" cy="-22" rx="16" ry="14" fill="${C}"/><ellipse cx="46" cy="-22" rx="16" ry="14" fill="${C}"/>
 <ellipse cx="-64" cy="-98" rx="22" ry="40" fill="${B}" ${st} transform="rotate(${o.armL??28} -64 -120)"/><ellipse cx="64" cy="-98" rx="22" ry="40" fill="${B}" ${st} transform="rotate(${o.armR??-28} 64 -120)"/>
 <ellipse cx="0" cy="-82" rx="62" ry="70" fill="${B}" ${st}/><ellipse cx="0" cy="-72" rx="36" ry="40" fill="${C}"/>
 <circle cx="-48" cy="-236" r="25" fill="${B}" ${st}/><circle cx="48" cy="-236" r="25" fill="${B}" ${st}/><circle cx="-48" cy="-236" r="12" fill="${C}"/><circle cx="48" cy="-236" r="12" fill="${C}"/>
 <circle cx="0" cy="-186" r="64" fill="${B}" ${st}/><ellipse cx="0" cy="-166" rx="28" ry="21" fill="${C}" ${oo2(3)}/><ellipse cx="0" cy="-176" rx="10" ry="7" fill="${ink2}"/><path d="M-10 -160 Q0 -150 10 -160" stroke="${ink2}" stroke-width="4" fill="none" stroke-linecap="round"/>
 <circle cx="-23" cy="-200" r="8" fill="${ink2}"/><circle cx="23" cy="-200" r="8" fill="${ink2}"/><circle cx="-20" cy="-203" r="2.6" fill="#fff"/><circle cx="26" cy="-203" r="2.6" fill="#fff"/>
 <path d="M0 -128 L-34 -146 L-34 -110 Z" fill="#3D8BFF" ${oo2(4)}/><path d="M0 -128 L34 -146 L34 -110 Z" fill="#3D8BFF" ${oo2(4)}/><circle cx="0" cy="-128" r="9" fill="#2C6CD6" ${oo2(3)}/>
 ${m}${o.wet?`<path d="M-30 -10 q-6 14 0 22 q6 -8 0 -22" fill="#8FD8FF"/><path d="M36 -6 q-6 14 0 22 q6 -8 0 -22" fill="#8FD8FF"/>`:''}${o.clean?[[-70,-230],[78,-150],[-80,-60]].map(([a,b],k)=>star(a,b,14,k*30,'#FFF6B0')).join(''):''}</g>`}
// small props
const sockD=(x,y,s,c='#FF5A6E',r=0)=>`<g transform="translate(${x} ${y}) rotate(${r}) scale(${s})"><path d="M-20 -60 H20 V10 Q20 40 50 40 Q70 40 70 60 Q70 76 50 76 H-6 Q-20 76 -20 50 Z" fill="${c}" ${oo2(5)}/><rect x="-20" y="-60" width="40" height="16" fill="#fff" ${oo2(4)}/></g>`;
const ballD=(x,y,s,r=0)=>`<g transform="translate(${x} ${y}) rotate(${r}) scale(${s})"><circle r="46" fill="#FFD23F" ${oo2(5)}/><path d="M-46 0 Q0 -26 46 0" stroke="#FF5A6E" stroke-width="12" fill="none"/><path d="M-40 22 Q0 0 40 22" stroke="#4FA8F0" stroke-width="12" fill="none"/></g>`;
const blockD=(x,y,s,r=0,c='#4FA8F0',L='A')=>`<g transform="translate(${x} ${y}) rotate(${r}) scale(${s})"><rect x="-40" y="-40" width="80" height="80" rx="10" fill="${c}" ${oo2(5)}/><text y="22" text-anchor="middle" font-family="Poppins, sans-serif" font-weight="700" font-size="60" fill="#fff">${L}</text></g>`;
const drumD=(x,y,s,r=0)=>`<g transform="translate(${x} ${y}) rotate(${r}) scale(${s})"><rect x="-50" y="-34" width="100" height="70" fill="#FF5A6E" ${oo2(5)}/><ellipse cy="-34" rx="50" ry="16" fill="#FFF4E0" ${oo2(5)}/><path d="M-50 -20 L-25 30 L0 -20 L25 30 L50 -20" stroke="#FFD23F" stroke-width="6" fill="none"/></g>`;
const duckD=(x,y,s,r=0)=>`<g transform="translate(${x} ${y}) rotate(${r}) scale(${s})"><ellipse cx="0" cy="10" rx="52" ry="34" fill="#FFD23F" ${oo2(5)}/><circle cx="-26" cy="-30" r="28" fill="#FFD23F" ${oo2(5)}/><path d="M-52 -30 L-74 -22 L-52 -16 Z" fill="#FF9F45" ${oo2(4)}/><circle cx="-32" cy="-36" r="5" fill="${ink2}"/></g>`;
const bucketD=(x,y,s,r=0)=>`<g transform="translate(${x} ${y}) rotate(${r}) scale(${s})"><path d="M-46 -50 L46 -50 L36 40 L-36 40 Z" fill="#FF5A6E" ${oo2(5)}/><path d="M-44 -50 Q0 -110 44 -50" stroke="${ink2}" stroke-width="5" fill="none"/></g>`;
const spadeD=(x,y,s,r=0)=>`<g transform="translate(${x} ${y}) rotate(${r}) scale(${s})"><rect x="-7" y="-90" width="14" height="80" rx="6" fill="#4FA8F0" ${oo2(4)}/><path d="M-30 -14 H30 V20 Q0 50 -30 20 Z" fill="#4FA8F0" ${oo2(5)}/></g>`;
const shellD=(x,y,s,r=0)=>`<g transform="translate(${x} ${y}) rotate(${r}) scale(${s})"><path d="M0 30 L-44 -10 Q0 -60 44 -10 Z" fill="#FFB3C1" ${oo2(5)}/>${[-24,-8,8,24].map(a=>`<path d="M0 30 L${a} -28" stroke="#E07A93" stroke-width="4"/>`).join('')}</g>`;
const gloveD=(x,y,s,r=0)=>`<g transform="translate(${x} ${y}) rotate(${r}) scale(${s})"><path d="M-40 60 L-40 -10 Q-60 -30 -50 -44 Q-40 -50 -30 -34 L-30 -70 Q-30 -84 -18 -84 Q-6 -84 -6 -70 L-6 -80 Q-6 -94 6 -94 Q18 -94 18 -80 L18 -72 Q18 -86 30 -86 Q42 -86 42 -72 L42 60 Z" fill="#B57A45" ${oo2(5)}/><rect x="-44" y="40" width="90" height="24" rx="6" fill="#8C5A3C" ${oo2(4)}/></g>`;
const cocoD=(x,y,s,r=0)=>`<g transform="translate(${x} ${y}) rotate(${r}) scale(${s})"><ellipse rx="54" ry="48" fill="#8C5A3C" ${oo2(5)}/>${[...Array(14).keys()].map(k=>`<path d="M${Math.cos(k)*44} ${Math.sin(k*1.7)*38} l${8+rnd(k)*8} ${-6+rnd(k+2)*12}" stroke="#5E3A22" stroke-width="4"/>`).join('')}<circle cx="-14" cy="-10" r="6" fill="#4A2D20"/><circle cx="8" cy="-16" r="6" fill="#4A2D20"/><circle cx="-2" cy="6" r="6" fill="#4A2D20"/></g>`;
const brushD=(x,y,s,r=0)=>`<g transform="translate(${x} ${y}) rotate(${r}) scale(${s})"><rect x="-9" y="-130" width="18" height="110" rx="8" fill="#FFB326" ${oo2(4)}/><path d="M-60 -20 Q0 -40 60 -20 L54 50 Q0 66 -54 50 Z" fill="#9A6A3C" ${oo2(5)}/>${[-40,-20,0,20,40].map(a=>`<path d="M${a} -10 L${a*1.1} 50" stroke="#6E4524" stroke-width="5"/>`).join('')}</g>`;
const bananaD=(x,y,s,r=0)=>`<g transform="translate(${x} ${y}) rotate(${r}) scale(${s})"><path d="M-50 -20 Q-20 40 50 10 Q20 20 -30 -24 Z" fill="#FFD23F" ${oo2(5)}/><path d="M-50 -20 l-8 -8" ${oo2(6)}/></g>`;
const appleD=(x,y,s,r=0)=>`<g transform="translate(${x} ${y}) rotate(${r}) scale(${s})"><path d="M0 -24 C-40 -50 -64 0 -40 30 C-24 50 -8 40 0 36 C8 40 24 50 40 30 C64 0 40 -50 0 -24 Z" fill="#E8344E" ${oo2(5)}/><path d="M0 -24 q2 -20 10 -30" ${oo2(5)}/><path d="M6 -40 q20 -16 34 -4 q-18 12 -34 4" fill="#58B957" ${oo2(3)}/></g>`;
const stickerD=(x,y,s)=>`<g transform="translate(${x} ${y}) scale(${s})">${star(0,0,38,0,'#FFD23F')}</g>`;
const cupT=(x,y,s)=>`<g transform="translate(${x} ${y}) scale(${s})"><path d="M-30 -30 H30 L24 10 Q0 22 -24 10 Z" fill="#fff" ${oo2(4)}/><path d="M30 -20 q20 0 18 14 q-2 12 -22 10" stroke="${ink2}" stroke-width="5" fill="none"/>${heartP(0,-10,.3,'#FF8FB8')}</g>`;
const pegD=(x,y,c='#5BCB7A')=>`<rect x="${x-7}" y="${y-22}" width="14" height="40" rx="5" fill="${c}" ${oo2(3)}/>`;
const breadBag=(x,y,s)=>`<g transform="translate(${x} ${y}) scale(${s})"><path d="M-40 -30 L40 -30 L34 50 L-34 50 Z" fill="#E9C27A" ${oo2(5)}/><ellipse cx="0" cy="-40" rx="24" ry="34" fill="#D98E3B" ${oo2(5)}/><path d="M-12 -60 l14 10 M-14 -40 l14 10" stroke="#B36B26" stroke-width="5"/></g>`;
const fruitBowl=(x,y,s)=>`<g transform="translate(${x} ${y}) scale(${s})">${appleD(-34,-46,.6)}${bananaD(20,-50,.7,-10)}${appleD(36,-30,.5)}<path d="M-80 -24 Q0 70 80 -24 Z" fill="#4FA8F0" ${oo2(6)}/></g>`;
// ---------- backgrounds
function bedroomBG(s,t,u,night=0){let o=`<defs>${skyG('bw4',night?'#0F1A4A':'#8ED2FF',night?'#23306E':'#C9ECFF',night?'#3B3E86':'#FFF1D6')}</defs><rect x="-300" y="-300" width="2600" height="1700" fill="${night?'#3D3874':'#E9DDFB'}"/>`;
 for(let k=0;k<26;k++)o+=star(-240+(k%13)*180,-40+Math.floor(k/13)*360+((k%2)*180),14,0,night?'#4A4588':'#DCCDF7');
 o+=`<rect x="760" y="150" width="400" height="360" rx="20" fill="url(#bw4)" ${oo2(9)}/>`;
 if(night){o+=`<circle cx="1060" cy="240" r="42" fill="#FFF3C4"/><circle cx="1080" cy="226" r="38" fill="#23306E"/>`+[[820,220],[900,320],[980,420],[1110,380],[860,450],[1000,200]].map(([x,y],i)=>star(x,y,7+3*Math.abs(Math.sin(t*2+i)),0,'#FFF3C4')).join('')}
 else o+=cloudL(780+((t*12)%340),300,.4)+`<circle cx="1080" cy="230" r="40" fill="#FFE066"/><path d="M766 470 Q900 400 1154 450 V504 H766 Z" fill="#7CC36E"/>`;
 o+=`<path d="M960 150 V510 M760 330 H1160" ${oo2(8)}/><path d="M720 120 Q800 330 750 560 L690 560 Q720 330 650 120 Z" fill="${night?'#7E6BC4':'#FF9FB8'}" ${oo2(6)}/><path d="M1200 120 Q1120 330 1170 560 L1230 560 Q1200 330 1270 120 Z" fill="${night?'#7E6BC4':'#FF9FB8'}" ${oo2(6)}/><rect x="620" y="104" width="680" height="20" rx="10" fill="#8C5A3C"/>`;
 o+=`<rect x="150" y="330" width="380" height="18" rx="6" fill="#B9774A" ${oo2(5)}/>`+['#FF5A6E','#4FA8F0','#FFD23F','#5BCB7A','#B68CFF'].map((c,k)=>`<rect x="${180+k*44}" y="${250+(k%2)*12}" width="36" height="${80-(k%2)*12}" rx="4" fill="${c}" ${oo2(4)}/>`).join('')+`<circle cx="450" cy="300" r="28" fill="#FFB326" ${oo2(4)}/>`;
 o+=`<rect x="-300" y="${GY-110}" width="2600" height="20" fill="${night?'#2E2A5E':'#D7C6F5'}"/><rect x="-300" y="${GY-90}" width="2600" height="600" fill="${night?'#5A4A6E':'#E8B98A'}"/>`+[...Array(12).keys()].map(k=>`<path d="M${-300+k*220} ${GY-90} V${GY+400}" stroke="${night?'#4E405E':'#D9A877'}" stroke-width="6"/>`).join('');
 o+=`<ellipse cx="900" cy="${GY+40}" rx="420" ry="54" fill="${night?'#8E6BB8':'#FF9FB8'}" ${oo2(6)}/>`;
 o+=`<path d="M370 ${GY-216} L690 ${GY-216} L700 ${GY-280} L360 ${GY-280} Z" fill="#7FC3F5" ${oo2(6)} transform="rotate(-14 380 ${GY-216})"/><rect x="380" y="${GY-210}" width="300" height="200" rx="16" fill="#4FA8F0" ${oo2(7)}/>${star(530,GY-110,40,0,'#FFD23F')}`;
 o+=`<rect x="1290" y="${GY-560}" width="60" height="560" rx="20" fill="#B9774A" ${oo2(7)}/><path d="M1300 ${GY-480} Q1560 ${GY-640} 1860 ${GY-480} V${GY-260} H1300 Z" fill="#C98A5B" ${oo2(7)}/><rect x="1810" y="${GY-480}" width="60" height="480" rx="20" fill="#B9774A" ${oo2(7)}/>`;
 o+=`<rect x="1300" y="${GY-300}" width="580" height="140" rx="22" fill="#FFF4E0" ${oo2(7)}/><rect x="1300" y="${GY-170}" width="580" height="40" fill="#B9774A" ${oo2(6)}/><rect x="1330" y="${GY-130}" width="30" height="130" fill="#B9774A" ${oo2(5)}/><rect x="1820" y="${GY-130}" width="30" height="130" fill="#B9774A" ${oo2(5)}/>`;
 o+=`<ellipse cx="1660" cy="${GY-330}" rx="120" ry="50" fill="#fff" ${oo2(6)}/>`;
 if(!night)o+=`<rect x="1300" y="${GY-300}" width="300" height="130" rx="20" fill="#FFB3C1" ${oo2(6)}/>`+[0,1,2].map(k=>heartP(1360+k*90,GY-240,.6,'#FF5A6E')).join('');
 return o}
function bedFront(s,t){return `<path d="M1290 ${GY-330} Q1560 ${GY-380} 1880 ${GY-330} L1880 ${GY-150} L1290 ${GY-150} Z" fill="#B68CFF" ${oo2(7)}/>`+[0,1,2,3].map(k=>star(1360+k*140,GY-215,22,0,'#FFE066')).join('')}
function parkBG(s,t,u){let o=`<defs>${skyG('pk4','#58BDF7','#A6E0FF','#F3FBFF')}</defs><rect x="-300" y="-300" width="2600" height="1700" fill="url(#pk4)"/><circle cx="1700" cy="150" r="80" fill="#FFE066"/>`;
 for(let k=0;k<4;k++)o+=cloudL(wrapX(k*640+t*16),120+k*36,.55,'#fff',.95);
 o+=`<path d="M-300 700 Q300 560 900 680 T2300 640 V1200 H-300 Z" fill="#9AD47A"/><path d="M-300 780 Q600 700 1300 780 T2300 760 V1200 H-300 Z" fill="#7CC36E"/>`;
 o+=`<path d="M120 ${GY-140} L160 480 M260 ${GY-140} L220 480" ${oo2(9)}/><rect x="140" y="470" width="110" height="24" rx="8" fill="#FF5A6E" ${oo2(6)}/><path d="M240 490 Q420 560 520 ${GY-150} L470 ${GY-150} Q380 590 220 520 Z" fill="#FFD23F" ${oo2(6)}/>`;
 for(let k=0;k<5;k++)o+=`<path d="M${150+k*4} ${520+k*70} H${235-k*3}" stroke="${ink2}" stroke-width="6"/>`;
 const w=Math.sin(t*1.2)*3;o+=`<path d="M1500 ${GY-80} C1490 700 1520 520 1510 380 L1600 380 C1590 520 1620 700 1610 ${GY-80} Z" fill="#8C5A3C" ${oo2(8)}/><path d="M1540 430 C1460 400 1400 390 1300 380" stroke="#8C5A3C" stroke-width="34" fill="none" stroke-linecap="round"/><g transform="rotate(${w} 1550 380)">${[[1330,300,150],[1540,220,190],[1720,290,150],[1440,150,130],[1640,130,130]].map(([x,y,r])=>`<circle cx="${x}" cy="${y}" r="${r}" fill="#4FAF5B" ${oo2(7)}/>`).join('')}<circle cx="1500" cy="190" r="100" fill="#66C46F"/></g>`;
 o+=`<rect x="-300" y="${GY-120}" width="2600" height="500" fill="#7CC36E"/>`;
 o+=`<path d="M560 ${GY-70} Q1000 ${GY-120} 1460 ${GY-70} L1520 ${GY+70} Q1000 ${GY+110} 500 ${GY+70} Z" fill="#B9774A" ${oo2(7)}/><path d="M590 ${GY-50} Q1000 ${GY-94} 1430 ${GY-50} L1480 ${GY+50} Q1000 ${GY+88} 540 ${GY+50} Z" fill="#F7D98C"/>`;
 for(let k=0;k<26;k++)o+=`<circle cx="${620+rnd(k)*820}" cy="${GY-40+rnd(k+4)*80}" r="4" fill="#E2BC63"/>`;
 return o}
function riverBG(s,t,u){let o=`<defs>${skyG('rv4','#5FC4F2','#A8E4FF','#E8FAFF')}<linearGradient id="wt4" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#4FB6E8"/><stop offset="1" stop-color="#2E8FCF"/></linearGradient></defs><rect x="-300" y="-300" width="2600" height="1700" fill="url(#rv4)"/>`;
 for(let k=0;k<3;k++)o+=cloudL(wrapX(k*800+t*10),140+k*50,.5,'#fff',.9);
 o+=`<path d="M-300 520 Q200 440 700 500 T1700 470 T2300 500 V640 H-300 Z" fill="#6FBF73"/>`;
 [[-100,430],[160,400],[1640,410],[1900,440]].forEach(([x,y],i)=>o+=`<path d="M${x} 560 V${y+60}" stroke="#8C5A3C" stroke-width="26"/><circle cx="${x}" cy="${y}" r="90" fill="${i%2?'#4FAF5B':'#3E9C4D'}" ${oo2(6)}/>`);
 o+=`<path d="M-300 600 Q600 570 1200 600 T2300 590 V820 Q1300 850 -300 820 Z" fill="url(#wt4)" ${oo2(6)}/>`;
 for(let k=0;k<14;k++){const x=wrapX(k*180+t*40,2600),y=640+(k%4)*44;o+=`<path d="M${x} ${y} q30 -12 60 0 q30 12 60 0" stroke="#BFEAFF" stroke-width="6" fill="none" stroke-linecap="round" opacity=".8"/>`}
 o+=`<path d="M1600 690 Q1640 620 1720 630 Q1790 640 1800 690 Z" fill="#9AA5B1" ${oo2(6)}/>`;
 if(s.rockCoco)o+=cocoD(1700,615,.6);
 for(let k=0;k<9;k++){const x=20+k*55+(k>4?1500:0);o+=`<path d="M${x} 840 q${Math.sin(t*1.5+k)*10} -80 ${-6+k%3*6} -150" stroke="#3C9A4B" stroke-width="8" fill="none"/><rect x="${x-8+(k%3)*3}" y="${700-(k%3)*10}" width="16" height="44" rx="8" fill="#8C5A3C"/>`}
 return o}
function riverFront(s,t){let o=`<path d="M-300 790 Q600 770 1200 800 T2300 790 V830 Q1300 860 -300 830 Z" fill="#2E8FCF" opacity=".95"/>`;for(let k=0;k<8;k++){const x=1150+k*60;o+=`<path d="M${x} ${800+Math.sin(t*3+k)*4} q15 -8 30 0" stroke="#BFEAFF" stroke-width="5" fill="none"/>`}
 return o+`<path d="M-300 830 Q500 800 1100 830 T2300 820 V1400 H-300 Z" fill="#7CC36E" ${oo2(6)}/>`+[...Array(14).keys()].map(k=>`<path d="M${-100+k*170} ${GY-20} l10 -26 l10 26" stroke="#5DA85A" stroke-width="5" fill="none"/>`).join('')}
const gearD=(x,y,r,c,a)=>{let p='';for(let k=0;k<10;k++)p+=`<rect x="-${r*.16}" y="${-r-r*.22}" width="${r*.32}" height="${r*.4}" rx="4" fill="${c}" ${oo2(4)} transform="rotate(${k*36})"/>`;return `<g transform="translate(${x} ${y}) rotate(${a})">${p}<circle r="${r}" fill="${c}" ${oo2(6)}/><circle r="${r*.35}" fill="#2F8F95" ${oo2(5)}/></g>`};
function shopBG(s,t,u){let o=`<rect x="-300" y="-300" width="2600" height="1700" fill="#2F8F95"/>`;for(let k=0;k<14;k++)o+=`<rect x="${-300+k*200}" y="-300" width="100" height="1700" fill="#2A858B"/>`;
 o+=gearD(260,220,110,'#FFB326',t*30)+gearD(420,340,70,'#FF7A59',-t*47)+gearD(1640,200,90,'#FFD23F',-t*36)+gearD(1780,330,60,'#FF7A59',t*54);
 o+=`<rect x="640" y="150" width="640" height="380" rx="24" fill="#E8F7F6" ${oo2(8)}/>`;
 if(!s.proj)o+=`<path d="M720 470 L860 300 L960 420 L1040 340 L1200 470 Z" fill="#9ED9D4"/><circle cx="1100" cy="260" r="40" fill="#FFE066"/>`;
 o+=`<rect x="1380" y="${GY-420}" width="420" height="420" rx="14" fill="#FF9F45" ${oo2(7)}/>`+[0,1,2].map(k=>`<rect x="1400" y="${GY-400+k*132}" width="380" height="112" rx="10" fill="#FFC47A" ${oo2(5)}/><circle cx="1590" cy="${GY-344+k*132}" r="14" fill="#fff" ${oo2(4)}/>`).join('');
 o+=`<rect x="1360" y="${GY-560}" width="460" height="20" rx="8" fill="#B9774A" ${oo2(5)}/>`+['#8FD8FF','#B6F0A0','#FFB3C1'].map((c,k)=>`<rect x="${1400+k*130}" y="${GY-660}" width="80" height="100" rx="18" fill="${c}" ${oo2(5)}/>`).join('');
 o+=`<rect x="40" y="${GY-300}" width="480" height="36" rx="10" fill="#B9774A" ${oo2(6)}/><rect x="70" y="${GY-264}" width="30" height="264" fill="#8C5A3C" ${oo2(5)}/><rect x="460" y="${GY-264}" width="30" height="264" fill="#8C5A3C" ${oo2(5)}/>`;
 for(let k=0;k<3;k++)o+=`<path d="M${120+k*120} ${GY-300} ${[...Array(6).keys()].map(i=>`q14 -8 0 -16`).join(' ')}" stroke="#C5CED6" stroke-width="8" fill="none"/>`;
 o+=`<rect x="-300" y="${GY-20}" width="2600" height="500" fill="#5C6B73"/>`+[...Array(14).keys()].map(k=>`<rect x="${-300+k*200}" y="${GY-20}" width="196" height="500" fill="${k%2?'#66767F':'#5C6B73'}"/>`).join('');
 return o}
function scanD(u,a,b,bx){if(u<a||u>b)return'';const q=(u-a)/(b-a),x=lerp(500,1760,(Math.sin(q*PI*2.2-PI/2)+1)/2);return `<path d="M${bx} ${GY-150} L${x-90} ${GY-700} L${x+90} ${GY-700} Z" fill="#7CFF9A" opacity=".22"/><rect x="${x-90}" y="${GY-720}" width="180" height="${700}" fill="#7CFF9A" opacity=".16"/>`+[0,1,2,3,4].map(k=>`<path d="M${x-90} ${GY-700+k*140} H${x+90}" stroke="#B8FFC6" stroke-width="4" opacity=".7"/>`).join('')}
// Bip's memory picture: a little drawing of yesterday (Krishi walking home with muddy Honey)
function projD(s,t,u,a,bx){const q=cl((u-a)/.6);if(q<=0)return'';let o=`<g opacity="${q}"><path d="M${bx} ${GY-170} L1270 520 L1270 160 Z" fill="#7CFF9A" opacity=".14"/><rect x="660" y="170" width="600" height="340" rx="18" fill="#FFF6D6"/>`;
 o+=`<rect x="660" y="420" width="600" height="90" fill="#9AD47A"/><rect x="1080" y="260" width="150" height="160" fill="#FFD9A8" ${oo2(5)}/><path d="M1060 270 L1155 200 L1250 270 Z" fill="#C8553D" ${oo2(5)}/><rect x="1130" y="340" width="50" height="80" fill="#8C5A3C"/>`;
 const kx=lerp(720,1010,cl((u-a)/(s.d-a-1)));const kq={X:kx,Y:480,S:.12,aL:30,bL:-55,aR:30,bR:-55,hL:0,hR:0,...walkPose(u*1.4),closed:false};o+=krishi2(kq)+teddyD(kx,480-62,.17,{mud:1});
 o+=`<text x="690" y="218" font-family="Poppins, sans-serif" font-weight="700" font-size="36" fill="#2F8F95">Yesterday</text></g>`;return o}
function yardBG(s,t,u){const ss=s.sunset?1:0,pic=s.bg==='picnic'?1:0;let o=`<defs>${skyG('yd4',ss?'#FF8E6E':pic?'#FFB65C':'#74CBFF',ss?'#FFC07A':pic?'#FFD98A':'#B9E6FF',ss?'#FFE3A8':'#FFF4D6')}</defs><rect x="-300" y="-300" width="2600" height="1700" fill="url(#yd4)"/>`;
 o+=`<circle cx="1180" cy="${ss?560:pic?260:140}" r="${ss?110:80}" fill="${ss?'#FFE7A0':'#FFE066'}"/>`;
 for(let k=0;k<3;k++)o+=cloudL(wrapX(k*760+t*12),150+k*44,.5,ss?'#FFD6C2':'#fff',.9);
 o+=`<path d="M-300 720 Q400 640 1000 700 T2300 680 V1200 H-300 Z" fill="${ss?'#8FBF6A':'#9AD47A'}"/>`;
 o+=`<rect x="-300" y="260" width="520" height="${GY-260}" fill="#FFD9A8" ${oo2(8)}/><rect x="20" y="560" width="160" height="${GY-560}" rx="10" fill="#6A9BD8" ${oo2(7)}/><circle cx="160" cy="780" r="10" fill="#FFD447"/><path d="M-320 270 L240 270 L270 230 L-320 230 Z" fill="#C8553D" ${oo2(7)}/><rect x="-200" y="380" width="160" height="140" rx="8" fill="#BFE6FF" ${oo2(6)}/>`;
 for(let x=260;x<2100;x+=70)o+=`<path d="M${x} ${GY-120} V${GY-250} L${x+22} ${GY-275} L${x+44} ${GY-250} V${GY-120} Z" fill="#FFF4E0" ${oo2(5)}/>`;o+=`<rect x="250" y="${GY-220}" width="1860" height="18" fill="#FFF4E0" ${oo2(5)}/>`;
 o+=`<path d="M880 ${GY-100} C875 600 890 480 885 360 L955 360 C950 480 965 600 960 ${GY-100} Z" fill="#8C5A3C" ${oo2(7)}/>`+[[820,300,110],[930,230,140],[1040,300,110]].map(([x,y,r])=>`<circle cx="${x}" cy="${y}" r="${r}" fill="${ss?'#5AA35A':'#4FAF5B'}" ${oo2(7)}/>`).join('');
 o+=`<rect x="-300" y="${GY-120}" width="2600" height="500" fill="${ss?'#74B061':'#7CC36E'}"/>`;
 o+=`<rect x="1222" y="300" width="20" height="${GY-300}" fill="#8C5A3C" ${oo2(5)}/><rect x="1880" y="300" width="20" height="${GY-300}" fill="#8C5A3C" ${oo2(5)}/><path d="M1232 320 Q1560 410 1890 320" stroke="${ink2}" stroke-width="4" fill="none"/>`;
 const sw=Math.sin(t*1.6)*4;
 o+=`<g transform="rotate(${sw} 1300 340)">${sockD(1300,400,.9,'#FF5A6E')}</g>${pegD(1300,345)}`;
 o+=`<g transform="rotate(${-sw} 1420 360)"><rect x="1370" y="360" width="110" height="150" rx="8" fill="#FFD23F" ${oo2(5)}/><path d="M1370 470 H1480" stroke="#FF9F45" stroke-width="10"/></g>${pegD(1385,362,'#FF8FB8')}${pegD(1465,365,'#FF8FB8')}`;
 o+=`<g transform="rotate(${sw} 1800 345)">${sockD(1800,400,.9,'#4FA8F0')}</g>${pegD(1800,345,'#FFD23F')}`;
 return o}
function lineTeddy(s,t,u){const up=s.unpeg;const off1=up&&u>up[0],off2=up&&u>up[1];if(up&&u>up[2])return '';
 const sw=off1?Math.sin(u*6)*10:Math.sin(t*1.6)*5;return `<g transform="rotate(${sw} 1600 380)">${teddyD(1600,640,.9,{clean:1,armL:10,armR:-10})}</g>`+(off1?'':pegD(1556,384,'#FF8FB8'))+(off2?'':pegD(1644,384,'#FF8FB8'))}
function blanketD(){let o=`<path d="M560 ${GY-50} L1360 ${GY-50} L1460 ${GY+70} L460 ${GY+70} Z" fill="#fff" ${oo2(6)}/>`;for(let k=0;k<8;k++)o+=`<path d="M${610+k*100} ${GY-50} L${522+k*125} ${GY+70}" stroke="#FF5A6E" stroke-width="30" opacity=".7"/>`;o+=`<path d="M515 ${GY+10} H1410" stroke="#FF5A6E" stroke-width="30" opacity=".7"/>`;return o}
function transition4(kind,q,t){if(q<=0)return'';const a=sm(q);
 if(kind==='fade')return `<rect x="0" y="0" width="1920" height="1080" fill="#0B1030" opacity="${a*.85}"/>`;
 if(kind==='star'){let o='';for(let k=0;k<40;k++)o+=star(rnd(k)*1920,rnd(k+3)*1080,lerp(0,150,a)*(.6+rnd(k+5)*.6),t*60+k*30,['#FFD23F','#fff','#B68CFF','#8FD8FF'][k%4]);return o}
 if(kind==='sand'){let o='';for(let k=0;k<70;k++){const r=lerp(0,150,a)*(.6+rnd(k+2)*.7);o+=`<circle cx="${rnd(k)*2000-40}" cy="${rnd(k+7)*1160-40}" r="${r}" fill="${['#F7D98C','#EFC66E','#FFE7A8'][k%3]}"/>`}return o}
 if(kind==='ripple'){let o='';for(let k=0;k<8;k++){const r=a*1400-k*130;if(r>0)o+=`<circle cx="960" cy="540" r="${r}" fill="none" stroke="${k%2?'#BFEAFF':'#4FB6E8'}" stroke-width="${130*a+4}"/>`}return o}
 if(kind==='gear'){let o='';for(let k=0;k<12;k++){const x=(k%4)*560+80,y=Math.floor(k/4)*470+60,r=lerp(0,300,a),c=['#FFB326','#FF7A59','#FFD23F'][k%3];let p='';for(let i=0;i<10;i++)p+=`<rect x="${-r*.16}" y="${-r*1.2}" width="${r*.32}" height="${r*.4}" fill="${c}" transform="rotate(${i*36})"/>`;o+=`<g transform="translate(${x} ${y}) rotate(${t*120*(k%2?1:-1)})">${p}<circle r="${r}" fill="${c}"/></g>`}return o}
 if(kind==='sock'){let o='';for(let k=0;k<16;k++){const x=lerp(-700,2600,a)-(k%4)*260+rnd(k)*200,y=rnd(k+4)*1200-60;o+=sockD(x,y,3.6,BCOL[k%6],k*40+t*90)}return o}
 if(kind==='heart')return `<g transform="translate(960 560) scale(${a*26})">${heartP(0,0,1,'#FF8FB8')}</g>`;
 return ''}
