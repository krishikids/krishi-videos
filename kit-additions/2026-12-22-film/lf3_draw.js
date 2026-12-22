// ------------------------------------------------------------------ KR-LF-003 drawing: kitchen, craft room, garden, living room, props
const camL=(cx,cy,z,s)=>`<g transform="translate(960 540) scale(${z}) translate(${-cx} ${-cy})">${s}</g>`;
const oo2=w=>`stroke="${ink2}" stroke-width="${w}" stroke-linejoin="round" stroke-linecap="round"`;
const ACT=s=>s.act;
const span=(sp,u,d)=>{if(!sp||!sp.x)return 0;if(sp.x2!=null&&u>sp.t2[0])return lerp(sp.x[sp.x.length-1],sp.x2,sm((u-sp.t2[0])/(sp.t2[1]-sp.t2[0])));const x=sp.x;if(x.length<2||x[0]===x[1])return x[0];const t=sp.t||[0,d];return lerp(x[0],x[1],sm((u-t[0])/(t[1]-t[0])))};
const moving=(sp,u,d)=>{if(sp&&sp.x2!=null&&u>sp.t2[0]&&u<sp.t2[1])return true;if(!sp||!sp.x||sp.x[0]===sp.x[1])return false;const t=sp.t||[0,d];return u>t[0]&&u<t[1]};
function skyG(id,a,b,c){return `<linearGradient id="${id}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${a}"/><stop offset=".6" stop-color="${b}"/><stop offset="1" stop-color="${c}"/></linearGradient>`}
const cloudL=(x,y,s,c='#fff',op=1)=>`<g transform="translate(${x} ${y}) scale(${s})" opacity="${op}"><ellipse rx="150" ry="48" fill="${c}"/><circle cx="-60" cy="-30" r="58" fill="${c}"/><circle cx="40" cy="-52" r="74" fill="${c}"/><circle cx="110" cy="-14" r="44" fill="${c}"/></g>`;
const wrapX=(x,w=2400)=>((x%w)+w)%w-240;
const heartP=(x,y,s,c,st='')=>`<path transform="translate(${x} ${y}) scale(${s})" d="M0 30 C-60 -10 -40 -60 0 -30 C40 -60 60 -10 0 30 Z" fill="${c}" ${st}/>`;
function flowerD(x,y,s,c,r=0){return `<g transform="translate(${x} ${y}) rotate(${r}) scale(${s})"><path d="M0 0 V-90" stroke="#3C9A4B" stroke-width="9"/><path d="M0 -40 q-30 -10 -40 -34 q30 0 40 24" fill="#58B957"/>${[0,72,144,216,288].map(a=>`<ellipse cx="0" cy="-118" rx="17" ry="27" fill="${c}" transform="rotate(${a} 0 -96)" ${oo2(3)}/>`).join('')}<circle cx="0" cy="-96" r="14" fill="#FFE066" ${oo2(4)}/></g>`}
// --- balloons
const BCOL=['#FF5A6E','#4FA8F0','#FFD23F','#5BCB7A','#B68CFF','#FF9F45'];
function balloonD(x,y,s,c,t=0,str=1,len=140){const w=Math.sin(t*2+x)*4;return `<g transform="translate(${x} ${y}) rotate(${w}) scale(${s})">${str?`<path d="M0 66 q14 ${len*.4} -6 ${len*.7} q-14 ${len*.2} 4 ${len}" stroke="${ink2}" stroke-width="3" fill="none"/>`:''}<ellipse rx="52" ry="64" fill="${c}" ${oo2(5)}/><path d="M-8 64 L8 64 L0 76 Z" fill="${c}" ${oo2(4)}/><ellipse cx="-20" cy="-26" rx="12" ry="20" fill="#fff" opacity=".55" transform="rotate(25 -20 -26)"/></g>`}
// --- the surprise list: cake, card, flowers, balloons
function iconD(k,x,y,s){const g=c=>`<g transform="translate(${x} ${y}) scale(${s})">${c}</g>`;
 if(k===0)return g(`<rect x="-46" y="-10" width="92" height="46" rx="8" fill="#FFD9A8" ${oo2(5)}/><path d="M-46 4 q12 14 23 0 q12 14 23 0 q12 14 23 0 q12 14 23 0" fill="none" stroke="#FF8FB8" stroke-width="8"/><rect x="-5" y="-40" width="10" height="30" fill="#8FD8FF" ${oo2(3)}/><path d="M0 -42 q-8 -10 0 -20 q8 10 0 20" fill="#FFB326"/>`);
 if(k===1)return g(`<rect x="-44" y="-36" width="88" height="70" rx="6" fill="#fff" ${oo2(5)}/>${heartP(0,0,.6,'#E8344E')}`);
 if(k===2)return g(`${flowerD(-22,40,.42,'#FF5A6E',-12)}${flowerD(0,40,.46,'#FFD23F')}${flowerD(22,40,.42,'#FF8FB8',12)}`);
 return g(`${balloonD(-18,-6,.5,'#FF5A6E',0,1,60)}${balloonD(20,-14,.5,'#4FA8F0',0,1,70)}`)}
function listBoard(x,y,s,n,t,ta=-9,pops=null){let o=`<g transform="translate(${x} ${y}) scale(${s})"><rect x="-150" y="-210" width="300" height="420" rx="16" fill="#FFFBEA" ${oo2(7)}/><rect x="-40" y="-226" width="80" height="34" rx="8" fill="#FF8FB8" ${oo2(5)}/>`;
 for(let k=0;k<4;k++){const yy=-140+k*96;const pq=pops?backE(cl((t-pops[k])/.35)):1;o+=(pq>0?`<g transform="translate(-70 ${yy}) scale(${Math.max(.001,pq)}) translate(70 ${-yy})">${iconD(k,-70,yy,.8)}</g>`:'')+`<rect x="30" y="${yy-26}" width="52" height="52" rx="8" fill="#fff" ${oo2(5)}/>`;
  if(k<n){const q=k===n-1?cl((t-ta)/.5):1;if(q>0)o+=`<path d="M38 ${yy} L52 ${yy+16} L80 ${yy-22}" stroke="#2BB35A" stroke-width="12" fill="none" stroke-linecap="round" stroke-linejoin="round" stroke-dasharray="80" stroke-dashoffset="${80*(1-q)}"/>`}}
 return o+'</g>'}
// --- kitchen props
function fridgeD(s){return `<rect x="150" y="240" width="300" height="${GY-240}" rx="26" fill="#E9F4F7" ${oo2(8)}/><path d="M150 520 H450" ${oo2(6)}/><rect x="410" y="330" width="16" height="120" rx="8" fill="#B8C9D0" ${oo2(4)}/><rect x="410" y="580" width="16" height="160" rx="8" fill="#B8C9D0" ${oo2(4)}/>`}
function calendarD(t,beat=0){const k=1+beat*.12*Math.abs(Math.sin(t*5));let o=`<g transform="translate(300 380)"><rect x="-100" y="-110" width="200" height="200" rx="10" fill="#fff" ${oo2(6)}/><rect x="-100" y="-110" width="200" height="46" rx="10" fill="#5BB8F0" ${oo2(6)}/><circle cx="-50" cy="-112" r="8" fill="#555"/><circle cx="50" cy="-112" r="8" fill="#555"/>`;
 for(let r=0;r<3;r++)for(let c=0;c<4;c++)o+=`<rect x="${-80+c*42}" y="${-46+r*42}" width="30" height="30" rx="5" fill="#EAF1F5"/>`;
 return o+heartP(4,0,k*.95,'#E8344E',oo2(4))+'</g>'}
function ovenD(t,glow=0,open=0){let o=`<rect x="1540" y="${GY-330}" width="340" height="330" fill="#F2F2F2" ${oo2(8)}/>${[0,1,2,3].map(k=>`<circle cx="${1600+k*75}" cy="${GY-300}" r="13" fill="#555"/>`).join('')}`;
 if(open<.5)o+=`<rect x="1570" y="${GY-260}" width="280" height="210" rx="16" fill="#3B3B46" ${oo2(6)}/><rect x="1600" y="${GY-235}" width="220" height="140" rx="10" fill="${mix('#55525E','#FF9E3D',glow)}"/><rect x="1620" y="${GY-275}" width="180" height="16" rx="8" fill="#B8C9D0" ${oo2(4)}/>`;
 else o+=`<rect x="1570" y="${GY-250}" width="280" height="200" rx="10" fill="#4A2B22"/><rect x="1600" y="${GY-150}" width="220" height="10" fill="#B8C9D0"/><path d="M1570 ${GY-50} L1530 ${GY+20} L1890 ${GY+20} L1850 ${GY-50} Z" fill="#3B3B46" ${oo2(6)}/>`;
 return o}
function kitchenBG(s,t,u,pm=0){let o=`<defs>${skyG('kw',pm?'#FFC98A':'#BFE6FF',pm?'#FFE0A8':'#DDF3FF','#FFF6E0')}</defs><rect x="-300" y="-300" width="2600" height="1700" fill="${pm?'#FFE1B8':'#FFF1CF'}"/>`;
 for(let x=-300;x<2300;x+=80)for(let y=GY-460;y<GY-330;y+=80)o+=`<rect x="${x+4}" y="${y+4}" width="72" height="72" rx="6" fill="${((x+y)/80)%2?'#FFFFFF':'#DFF3EE'}" opacity=".9"/>`;
 o+=`<rect x="760" y="120" width="420" height="300" rx="20" fill="url(#kw)" ${oo2(9)}/><circle cx="${pm?1060:880}" cy="${pm?320:210}" r="44" fill="#FFE066"/>${cloudL(wrapX(900+t*8,600)+560,300,.35)}<path d="M970 120 V420 M760 270 H1180" ${oo2(7)}/><path d="M730 110 Q800 260 760 440 L720 440 Q750 260 690 110 Z M1210 110 Q1140 260 1180 440 L1220 440 Q1190 260 1250 110 Z" fill="#FF8FB8" ${oo2(6)}/>`;
 o+=`<rect x="1280" y="${GY-340}" width="900" height="24" fill="#E7B98A" ${oo2(7)}/><rect x="1280" y="${GY-316}" width="900" height="320" fill="#F7D6A8" ${oo2(7)}/>`+ovenD(t,s.ovenGlow?cl(u/1.5)*(.6+.4*Math.sin(t*3)):0,s.ovenOpen?1:0);
 o+=`<path d="M1340 ${GY-340} v-70 q0 -30 30 -30 h40" stroke="#B8C9D0" stroke-width="14" fill="none"/><rect x="1300" y="${GY-346}" width="160" height="12" rx="6" fill="#9FB1BA"/>`;
 // shelf with jars
 o+=`<rect x="1300" y="180" width="560" height="18" fill="#C98A4F" ${oo2(5)}/>`+[['#FFB326',1340],['#E8344E',1440],['#8FD8FF',1560],['#B68CFF',1680],['#5BCB7A',1780]].map(([c,x],i)=>`<rect x="${x}" y="${100+i%2*14}" width="70" height="${80-i%2*14}" rx="12" fill="${c}" opacity=".85" ${oo2(5)}/>`).join('');
 o+=fridgeD(s)+calendarD(t,s.calBeat?1:0)+(s.listOn!=null?listBoard(300,720,.55,s.listOn,u,s.tickAt??-9):'');
 o+=`<rect x="-300" y="${GY-6}" width="2600" height="400" fill="#D9A877"/>`;for(let x=-300;x<2300;x+=160)o+=`<path d="M${x} ${GY-6} V1400" stroke="#C99666" stroke-width="5"/>`;
 if(s.cool)o+=cakeD(1700,GY-340,.9,s.cool,t,u);
 return o}
// --- cake in its many states
function cakeD(x,y,s,st,t,u){const g=c=>`<g transform="translate(${x} ${y}) scale(${s})">${c}</g>`;
 const plate=`<ellipse cx="0" cy="0" rx="150" ry="30" fill="#fff" ${oo2(6)}/>`;
 if(st==='pan')return g(`<rect x="-130" y="-60" width="260" height="60" rx="10" fill="#9FB1BA" ${oo2(6)}/><rect x="-118" y="-76" width="236" height="22" rx="10" fill="#E9B76A"/>`);
 if(st==='whole'||st==='steam')return g(plate+`<path d="M-120 -10 V-110 Q0 -140 120 -110 V-10 Q0 20 -120 -10 Z" fill="#E9B76A" ${oo2(6)}/><path d="M-120 -110 Q0 -80 120 -110" fill="none" ${oo2(5)}/>`+(st==='steam'?[0,1,2].map(k=>{const q=(t*.5+k/3)%1;return `<path d="M${-50+k*50} ${-150-q*120} q-14 -20 0 -40 q14 -20 0 -40" stroke="#fff" stroke-width="8" fill="none" opacity="${Math.sin(q*PI)*.8}"/>`}).join(''):''));
 if(st==='broken'){const piece=(dx,dy,r,w)=>`<g transform="translate(${dx} ${dy}) rotate(${r})"><path d="M${-w} 0 V-70 Q0 -84 ${w} -70 V0 Z" fill="#E9B76A" ${oo2(6)}/><path d="M${-w+8} -40 h${w*1.6}" stroke="#D9963F" stroke-width="5" opacity=".5"/></g>`;return g(plate+piece(-120,10,-14,60)+piece(20,6,8,70)+piece(150,14,22,44)+`<circle cx="-40" cy="20" r="9" fill="#E9B76A" ${oo2(3)}/><circle cx="90" cy="26" r="7" fill="#E9B76A" ${oo2(3)}/>`)}
 // mountain: stacked pieces; cream q; face q2; candles c
 const m=st.cream??1,f=st.face??0,c=st.candles??0,lit=st.lit??0;let o=plate+`<path d="M-120 -8 L-110 -80 L-60 -86 L-80 -150 L-10 -160 L-30 -230 L40 -232 L50 -160 L110 -150 L96 -86 L120 -80 L126 -8 Z" fill="#E9B76A" ${oo2(6)}/>`;
 if(m>0)o+=`<path d="M-118 -78 Q-90 ${-70-m*40} -62 -86 Q-80 ${-130-m*30} -8 -158 Q-30 ${-210-m*20} 40 -230 Q70 ${-200} 50 -160 Q110 ${-150-m*20} 96 -86 Q130 ${-90} 120 -78 Q60 ${-40-m*20} 0 -60 Q-60 ${-40-m*20} -118 -78 Z" fill="#FFF3F6" opacity="${cl(m*1.5)}" ${oo2(5)}/>`;
 if(f>0){const a=cl(f*3),b=cl(f*3-1),cc=cl(f*3-2);o+=`<g opacity="${a}"><circle cx="-36" cy="-116" r="17" fill="#E8344E" ${oo2(4)}/><path d="M-40 -134 l4 -8 l4 8" fill="#3F9A4A"/></g><g opacity="${b}"><circle cx="40" cy="-116" r="17" fill="#E8344E" ${oo2(4)}/><path d="M36 -134 l4 -8 l4 8" fill="#3F9A4A"/></g><path d="M-60 -62 Q0 ${-20} 60 -62" stroke="#FFE066" stroke-width="22" fill="none" stroke-linecap="round" opacity="${cc}"/><path d="M-60 -62 Q0 ${-20} 60 -62" ${oo2(4)} fill="none" opacity="${cc}"/>`}
 for(let k=0;k<c;k++){const cx=-40+k*40,cy=-236+(k===1?-6:8);o+=`<rect x="${cx-7}" y="${cy-50}" width="14" height="50" rx="4" fill="${['#8FD8FF','#FF8FB8','#B68CFF'][k]}" ${oo2(3)}/>`;
  if(lit>0)o+=`<path d="M${cx} ${cy-56} q-12 -16 0 -38 q12 22 0 38" fill="#FFB326" opacity="${lit}" transform="rotate(${Math.sin(t*9+k)*6} ${cx} ${cy-56})"/><circle cx="${cx}" cy="${cy-68}" r="26" fill="#FFE59A" opacity="${lit*.35}"/>`;
  else if(st.smoke)o+=`<path d="M${cx} ${cy-56} q-14 -20 0 -40 q14 -20 0 -44" stroke="#ccc" stroke-width="6" fill="none" opacity="${.7*(1-cl(st.smoke))}" transform="translate(0 ${-cl(st.smoke)*40})"/>`}
 return g(o)}
function bowlD(x,y,s,fill=0,t=0,stir=0){return `<g transform="translate(${x} ${y}) scale(${s})"><path d="M-110 -60 Q-100 40 0 40 Q100 40 110 -60 Z" fill="#7FD3E8" ${oo2(6)}/><ellipse cx="0" cy="-60" rx="110" ry="24" fill="${fill>0?mix('#FFFFFF','#F3D28E',cl(fill-1)):'#5FB9CF'}" ${oo2(6)}/>${fill>0?`<path d="M${-60+Math.sin(stir)*20} -60 q60 ${12+Math.cos(stir)*8} 120 0" stroke="#E9C27A" stroke-width="6" fill="none" opacity=".7"/>`:''}<path d="M-80 -20 Q0 10 80 -20" stroke="#fff" stroke-width="6" fill="none" opacity=".5"/></g>`}
const spoonD=(x,y,r)=>`<g transform="translate(${x} ${y}) rotate(${r})"><rect x="-7" y="-10" width="14" height="110" rx="7" fill="#C98A4F" ${oo2(4)}/><ellipse cx="0" cy="110" rx="20" ry="28" fill="#C98A4F" ${oo2(4)}/></g>`;
const cupD=(x,y,r,s=1)=>`<g transform="translate(${x} ${y}) rotate(${r}) scale(${s})"><path d="M-34 -40 L-26 30 H26 L34 -40 Z" fill="#FF8FB8" ${oo2(5)}/><path d="M34 -24 q24 0 20 24 q-4 16 -22 14" stroke="${ink2}" stroke-width="6" fill="none"/></g>`;
const eggD=(x,y,r=0,cr=0)=>`<g transform="translate(${x} ${y}) rotate(${r})">${cr?`<path d="M-26 0 Q-26 -40 0 -40 L-6 -20 L6 -10 L-2 0 Z" fill="#FFF6E5" ${oo2(4)}/><path d="M26 0 Q26 -40 0 -40 L-6 -20 L6 -10 L-2 0 Z" fill="#FFF6E5" ${oo2(4)} transform="translate(${cr*30} ${cr*6}) rotate(${cr*30})"/>`:`<ellipse rx="26" ry="34" fill="#FFF6E5" ${oo2(4)}/>`}</g>`;
function flourPuff(u,x,y){if(u<0||u>1.2)return'';let o='';for(let k=0;k<9;k++){const a=k/9*PI*2,r=40+u*160;o+=`<circle cx="${x+Math.cos(a)*r*.9}" cy="${y-30-u*90+Math.sin(a)*r*.4}" r="${(46-k%3*10)*(1-u/1.3)}" fill="#fff" opacity="${.9*(1-u/1.2)}"/>`}return o}
function tableK(x,y,w,c='#D9A06B'){return `<rect x="${x-w/2}" y="${y}" width="${w}" height="36" rx="12" fill="${c}" ${oo2(7)}/><path d="M${x-w/2+40} ${y+36} V${GY} M${x+w/2-40} ${y+36} V${GY}" stroke="#8C5A3C" stroke-width="24"/>`}
const stoolD=(x)=>`<rect x="${x-110}" y="${GY-90}" width="220" height="26" rx="10" fill="#5BCB7A" ${oo2(6)}/><path d="M${x-80} ${GY-64} L${x-96} ${GY} M${x+80} ${GY-64} L${x+96} ${GY}" stroke="#3E9A57" stroke-width="20"/>`;
function bubbles(t,x,y){let o='';for(let k=0;k<9;k++){const q=(t*.6+k/9)%1;o+=`<circle cx="${x-40+rnd(k)*80-q*90+Math.sin(q*6+k)*14}" cy="${y-q*70}" r="${8+rnd(k+3)*10}" fill="#DFF6FF" stroke="#8FD8FF" stroke-width="3" opacity="${1-q}"/>`}return o}
// --- craft room
function craftBG(s,t,u){let o=`<rect x="-300" y="-300" width="2600" height="1700" fill="#BFF0E0"/>`;for(let k=0;k<70;k++)o+=`<circle cx="${-200+(k%14)*170+((k/14|0)%2)*85}" cy="${60+(k/14|0)*140}" r="14" fill="#9FE3CC"/>`;
 o+=`<rect x="1260" y="130" width="460" height="330" rx="22" fill="#CDEEFF" ${oo2(9)}/>${cloudL(1420,260,.4)}${cloudL(1600,350,.3)}<path d="M1490 130 V460 M1260 295 H1720" ${oo2(7)}/>`;
 o+=`<rect x="120" y="300" width="380" height="20" fill="#C98A4F" ${oo2(5)}/><rect x="120" y="520" width="380" height="20" fill="#C98A4F" ${oo2(5)}/>`+`<circle cx="190" cy="262" r="38" fill="#FF8FB8" ${oo2(5)}/><rect x="270" y="220" width="70" height="80" rx="8" fill="#FFD23F" ${oo2(5)}/><path d="M380 300 L420 220 L460 300 Z" fill="#4FA8F0" ${oo2(5)}/>`+[0,1,2,3,4].map(k=>`<rect x="${150+k*66}" y="${420+k%2*10}" width="48" height="${100-k%2*10}" rx="6" fill="${['#E8344E','#4FA8F0','#FFB326','#5BCB7A','#B68CFF'][k]}" ${oo2(4)}/>`).join('');
 o+=`<rect x="-300" y="${GY-10}" width="2600" height="400" fill="#F2D9B6"/><ellipse cx="960" cy="${GY+40}" rx="700" ry="70" fill="#FFB3C1" ${oo2(6)}/><ellipse cx="960" cy="${GY+40}" rx="560" ry="50" fill="none" stroke="#fff" stroke-width="8" stroke-dasharray="30 24"/>`;
 return o}
function cardD(x,y,s,st,t,u,flat=1){// st: {fold,draw,circles,sparkle,text}
 const F=st.fold??1,D=st.draw??0,C=st.circles??0;let o=`<g transform="translate(${x} ${y}) scale(${s}) scale(1 ${flat})">`;
 if(F<1)o+=`<rect x="-200" y="-140" width="400" height="280" rx="8" fill="#FFF6E5" ${oo2(6)}/><path d="M0 -140 V140" stroke="#ddd" stroke-width="4" stroke-dasharray="10 10"/><rect x="${-200+F*200}" y="-140" width="${200-F*200}" height="280" fill="#FFE9C7" ${oo2(5)} opacity="${F>0?1:0}"/>`;
 else{o+=`<rect x="-120" y="-150" width="240" height="300" rx="8" fill="#FFF6E5" ${oo2(6)}/>`;
  const fig=(fx,c,h,q)=>q<=0?'':`<g opacity="${cl(q*2)}"><circle cx="${fx}" cy="${70-h}" r="${h*.28}" fill="#FDBF7B" ${oo2(3)}/><path d="M${fx} ${70-h*.72} V${70-h*.25} M${fx} ${70-h*.25} l-14 ${h*.25} M${fx} ${70-h*.25} l14 ${h*.25}" ${oo2(4)} fill="none"/><path d="M${fx-12} ${70-h*.66} L${fx+12} ${70-h*.66} L${fx+16} ${70-h*.3} L${fx-16} ${70-h*.3} Z" fill="${c}" ${oo2(3)}/></g>`;
  o+=fig(-70,'#17A2A2',120,D*4)+fig(-20,'#6BB3EA',140,D*4-1)+fig(60,'#FFD23F',80,D*4-3)+(D*4-2>0?`<g opacity="${cl(D*4-2)}"><ellipse cx="22" cy="52" rx="22" ry="16" fill="#FFE9C7" ${oo2(3)}/><circle cx="12" cy="40" r="10" fill="#FFE9C7" ${oo2(3)}/></g>`:'');
  if(D>=1)o+=`<path d="M-90 82 H90" stroke="#5BCB7A" stroke-width="8"/>`;
  for(let k=0;k<3;k++)if(C*3>k)o+=`<circle cx="${-70+k*70}" cy="-96" r="${24*cl(C*3-k)}" fill="${BCOL[k]}" ${oo2(3)}/><path d="M${-70+k*70} -72 q6 20 -4 40" stroke="${ink2}" stroke-width="2" fill="none" opacity="${cl(C*3-k)}"/>`;
  if(st.text)o+=`<text x="0" y="128" text-anchor="middle" font-family="Poppins, sans-serif" font-weight="700" font-size="40" fill="#E8344E">MAMA</text>`;
  if(st.sparkle)for(let k=0;k<16;k++)o+=star(-100+rnd(k+40)*200,-130+rnd(k+50)*260,6+5*Math.abs(Math.sin(t*4+k)),t*40+k*20,['#FFD23F','#FF8FB8','#8FD8FF'][k%3])}
 return o+'</g>'}
function glitterD(u,x,y){if(u<0||u>2.4)return'';let o='';for(let k=0;k<60;k++){const a=rnd(k)*PI*2,sp=200+rnd(k+3)*500,q=Math.min(u,1.4);const px=x+Math.cos(a)*sp*q,py=y-120+Math.sin(a)*sp*.6*q+q*q*200;const r=9+rnd(k+5)*9;o+=`<path transform="translate(${px} ${py}) rotate(${u*200+k*30})" d="M0 ${-r} L${r*.35} 0 L0 ${r} L${-r*.35} 0 Z M${-r} 0 L0 ${r*.35} L${r} 0 L0 ${-r*.35} Z" fill="${['#FFD23F','#FF8FB8','#8FD8FF','#fff','#B68CFF'][k%5]}"/>`}return `<g opacity="${1-cl((u-1.8)/.6)}">${o}</g>`}
const crayonD=(x,y,r,c)=>`<g transform="translate(${x} ${y}) rotate(${r})"><rect x="-8" y="-60" width="16" height="70" rx="4" fill="${c}" ${oo2(3)}/><path d="M-8 10 L0 26 L8 10 Z" fill="${c}" ${oo2(3)}/></g>`;
// --- garden
function gardenBG(s,t,u){let o=`<defs>${skyG('gg3','#6EC6FF','#AEE2FF','#E6F7FF')}</defs><rect x="-300" y="-300" width="2600" height="1700" fill="url(#gg3)"/><circle cx="1650" cy="160" r="80" fill="#FFF3A0"/>`;
 for(let k=0;k<4;k++)o+=cloudL(wrapX(k*620+t*14),130+k*40,.6,'#fff',.95);
 o+=`<path d="M-300 760 Q400 680 1000 740 T2300 720 V1200 H-300 Z" fill="#A7DB86"/>`;
 // house wall with door at left
 o+=`<rect x="-300" y="260" width="560" height="${GY-260}" fill="#FFD9A8" ${oo2(8)}/><rect x="40" y="560" width="170" height="${GY-560}" rx="10" fill="#C8553D" ${oo2(7)}/><circle cx="185" cy="780" r="10" fill="#FFD447"/><path d="M-320 270 L260 270 L280 230 L-320 230 Z" fill="#C8553D" ${oo2(7)}/>`;
 // fence
 for(let x=300;x<2100;x+=70)o+=`<path d="M${x} ${GY-110} V${GY-250} L${x+22} ${GY-275} L${x+44} ${GY-250} V${GY-110} Z" fill="#FFF4E0" ${oo2(5)}/>`;o+=`<rect x="290" y="${GY-220}" width="1820" height="18" fill="#FFF4E0" ${oo2(5)}/>`;
 // tree (Chiku's)
 const w=Math.sin(t*1.2)*3;o+=`<path d="M1580 ${GY-60} C1570 700 1600 520 1590 380 L1690 380 C1680 520 1710 700 1700 ${GY-60} Z" fill="#8C5A3C" ${oo2(8)}/><path d="M1640 470 C1560 430 1500 400 1440 360" stroke="#8C5A3C" stroke-width="34" fill="none" stroke-linecap="round"/><g transform="rotate(${w} 1640 400)">${[[1460,300,150],[1640,230,190],[1820,300,150],[1560,150,130],[1740,140,130]].map(([x,y,r])=>`<circle cx="${x}" cy="${y}" r="${r}" fill="#4FAF5B" ${oo2(7)}/>`).join('')}<circle cx="1600" cy="190" r="100" fill="#66C46F"/></g>`;
 o+=`<rect x="-300" y="${GY-110}" width="2600" height="500" fill="#7CC36E"/>`;
 // flower beds (two rows of soil, flowers)
 o+=`<rect x="380" y="${GY-104}" width="1100" height="60" rx="26" fill="#8C5A3C" ${oo2(6)}/>`;const picked=s.picked||0;const FL=[['#E8344E',430],['#FFD23F',520],['#FF8FB8',610],['#E8344E',700],['#FFD23F',790],['#FF8FB8',880],['#B68CFF',970],['#E8344E',1060],['#FFD23F',1150],['#FF8FB8',1240],['#B68CFF',1330],['#FF9F45',1420]];
 FL.forEach(([c,x],i)=>{if(s.gone&&s.gone.includes(i))return;o+=flowerD(x,GY-90,.8,c,Math.sin(t*2+i)*5)});
 o+=`<path d="M-300 ${GY+6} H2300" stroke="#6AB45C" stroke-width="10"/>`;
 return o}
function sprayD(u,x0,y0,x1,y1,a=0,b=3){if(u<a||u>b)return'';let o='';for(let k=0;k<26;k++){const q=((u-a)*1.6+k/26)%1,px=lerp(x0,x1,q)+Math.sin(k*3)*20*q,py=lerp(y0,y1,q)-Math.sin(q*PI)*140;o+=`<circle cx="${px}" cy="${py}" r="${8+q*8}" fill="#8FD8FF" opacity="${.9*(1-q*.4)}" stroke="#4FA8F0" stroke-width="2"/>`}return o}
function bouquetD(x,y,s,n=6,bow=1){let o=`<g transform="translate(${x} ${y}) scale(${s})">`;const C=['#E8344E','#FFD23F','#FF8FB8','#E8344E','#FFD23F','#FF8FB8','#B68CFF','#FF9F45','#E8344E'];
 for(let k=0;k<n;k++){const a=(k-(n-1)/2)*10;o+=flowerD(Math.sin(rad(a))*20,40,.7+((k*7)%3)*.06,C[k],a)}
 if(bow)o+=`<path d="M-26 10 L26 10 L18 44 L-18 44 Z" fill="#B68CFF" ${oo2(4)}/><path d="M0 24 l-36 -18 l0 30 Z M0 24 l36 -18 l0 30 Z" fill="#FF8FB8" ${oo2(4)}/>`;
 return o+'</g>'}
const basketD=(x,y,s=1)=>`<g transform="translate(${x} ${y}) scale(${s})"><path d="M-70 -50 L70 -50 L56 20 L-56 20 Z" fill="#E0A65A" ${oo2(5)}/><path d="M-60 -50 Q0 -150 60 -50" stroke="#C98A4F" stroke-width="12" fill="none"/><path d="M-66 -26 H66 M-62 -4 H62" stroke="#C98A4F" stroke-width="5"/></g>`;
// --- living room
function livingBG(s,t,u){const ev=s.eve||0,dark=s.dark||0;let o=`<defs>${skyG('lw',ev?'#1E2A5E':'#8ED2FF',ev?'#3B3E86':'#C9ECFF',ev?'#6A5AA8':'#EAF8FF')}</defs><rect x="-300" y="-300" width="2600" height="1700" fill="#E6D9FF"/>`;
 for(let k=0;k<20;k++)o+=`<path d="M${-300+k*140} -300 V${GY}" stroke="#DCCCFA" stroke-width="44"/>`;
 o+=`<rect x="-300" y="${GY-110}" width="2600" height="20" fill="#C9B4F0"/>`;
 // window + curtains
 o+=`<rect x="260" y="160" width="480" height="420" rx="20" fill="url(#lw)" ${oo2(9)}/>`+(ev?`<circle cx="620" cy="260" r="44" fill="#FFF3C4"/><circle cx="642" cy="246" r="40" fill="#2A3470"/>${[[330,230],[420,330],[560,440],[690,400],[360,480]].map(([x,y],i)=>`<circle cx="${x}" cy="${y}" r="${4+2*Math.sin(t*2+i)}" fill="#fff"/>`).join('')}`:`${cloudL(wrapX(400+t*9,500)+160,300,.4)}<circle cx="660" cy="240" r="40" fill="#FFE066"/>`)+`<path d="M500 160 V580 M260 370 H740" ${oo2(7)}/>`;
 o+=`<path d="M220 120 Q300 340 250 620 L190 620 Q220 360 150 120 Z" fill="#FF9F45" ${oo2(6)}/><path d="M780 120 Q700 340 750 620 L810 620 Q780 360 850 120 Z" fill="#FF9F45" ${oo2(6)}/><rect x="120" y="104" width="760" height="20" rx="10" fill="#8C5A3C"/>`;
 // door at right + switch
 const dO=s.doorOpen?cl(u/(s.doorT||.6)):0;o+=`<rect x="1700" y="${GY-620}" width="260" height="620" fill="${dark?'#FFE9A8':'#FFF4D6'}"/><g transform="translate(1700 0) scale(${1-dO*.75} 1) translate(-1700 0)"><rect x="1700" y="${GY-620}" width="260" height="620" fill="#B9774A" ${oo2(7)}/><circle cx="1930" cy="${GY-300}" r="12" fill="#FFD447"/></g>`;
 o+=`<rect x="1610" y="530" width="44" height="66" rx="8" fill="#fff" ${oo2(4)}/><rect x="1624" y="${s.lightsOn!=null&&u>s.lightsOn?546:566}" width="16" height="22" rx="4" fill="#9FB1BA"/>`;
 // lamp and picture
 o+=`<path d="M1480 ${GY} V${GY-380}" stroke="#8C5A3C" stroke-width="14"/><path d="M1400 ${GY-380} L1560 ${GY-380} L1520 ${GY-500} L1440 ${GY-500} Z" fill="#FFE59A" ${oo2(6)}/><ellipse cx="1480" cy="${GY}" rx="70" ry="14" fill="#8C5A3C"/>`;
 o+=`<rect x="1000" y="170" width="220" height="170" rx="8" fill="#fff" ${oo2(7)}/><path d="M1020 320 L1080 240 L1130 300 L1160 260 L1200 320 Z" fill="#5BCB7A"/><circle cx="1160" cy="220" r="20" fill="#FFB326"/>`;
 // decorations
 const dc=s.deco||0;if(dc>=2){let p='';for(let k=0;k<7;k++){const x0=880+k*100;p+=`<path d="M${x0} 110 Q${x0+50} ${150+Math.sin(t*2+k)*6} ${x0+100} 110" stroke="${BCOL[k%6]}" stroke-width="14" fill="none"/>`}o+=p}
 if(dc>=3){const L='HAPPY BIRTHDAY';let p=`<path d="M900 380 Q1240 450 1580 380" stroke="${ink2}" stroke-width="4" fill="none"/>`;for(let k=0;k<L.length;k++){if(L[k]===' ')continue;const q=k/(L.length-1),x=900+q*680,y=380+Math.sin(q*PI)*68*1.04-4*0;p+=`<g transform="translate(${x} ${y}) rotate(${(q-.5)*-14})"><path d="M-22 0 H22 L0 52 Z" fill="${BCOL[k%6]}" ${oo2(3)}/><text y="26" text-anchor="middle" font-family="Poppins, sans-serif" font-weight="700" font-size="26" fill="#fff">${L[k]}</text></g>`}o+=p}
 if(dc>=1){[[880,560,0],[960,520,1],[1600,620,2],[1670,580,3],[820,600,4]].forEach(([x,y,c],i)=>o+=balloonD(x,y+Math.sin(t*1.5+i)*8,.8,BCOL[c],t,1,200))}
 o+=`<rect x="-300" y="${GY-6}" width="2600" height="400" fill="#B48A6A"/><ellipse cx="1000" cy="${GY+50}" rx="760" ry="60" fill="#7FD3E8" ${oo2(6)}/>`;
 o+=sofaBack(s);if(!s.sofaOver)o+=sofaFront(s);
 if(s.listOn!=null)o+=listBoard(1600,300,.42,s.listOn,u,-9);
 return o}
const SOFA={x0:620,x1:1340,seat:GY-300};
function sofaBack(s){return `<rect x="${SOFA.x0}" y="${GY-520}" width="${SOFA.x1-SOFA.x0}" height="260" rx="60" fill="#FF7A8A" ${oo2(8)}/>`}
function sofaFront(s){return `<rect x="${SOFA.x0-40}" y="${SOFA.seat}" width="${SOFA.x1-SOFA.x0+80}" height="${GY-SOFA.seat-40}" rx="30" fill="#FF8F9C" ${oo2(8)}/><rect x="${SOFA.x0-80}" y="${GY-400}" width="110" height="${370}" rx="40" fill="#FF7A8A" ${oo2(8)}/><rect x="${SOFA.x1-30}" y="${GY-400}" width="110" height="370" rx="40" fill="#FF7A8A" ${oo2(8)}/><path d="M${SOFA.x0+20} ${GY-40} v40 M${SOFA.x1-20} ${GY-40} v40" stroke="#8C5A3C" stroke-width="22"/>`}
function curtainFront(s,t){return `<path d="M-80 110 L300 110 Q250 300 280 520 Q330 760 300 ${GY+20} L-80 ${GY+20} Z" fill="#FF9F45" ${oo2(6)}/><path d="M60 140 Q40 560 80 ${GY} M180 140 Q160 560 200 ${GY}" stroke="#E8862F" stroke-width="10" fill="none"/>`}
function pumpD(x,y,q){return `<g transform="translate(${x} ${y})"><rect x="-60" y="-14" width="120" height="14" rx="6" fill="#2E7FC9" ${oo2(4)}/><rect x="-24" y="-250" width="48" height="240" rx="10" fill="#4FA8F0" ${oo2(5)}/><rect x="-6" y="${-330+q*60}" width="12" height="90" fill="#9FB1BA"/><rect x="-90" y="${-338+q*60}" width="180" height="20" rx="10" fill="#FFB326" ${oo2(4)}/><path d="M24 -40 q120 0 140 -120" stroke="#555" stroke-width="8" fill="none"/></g>`}
const darkL=(a,beam=0)=>a>0?`<rect x="-300" y="-300" width="2600" height="1700" fill="#0B1236" opacity="${a*.72}"/>${beam>0?`<path d="M1700 ${GY-620} L1960 ${GY-620} L1980 ${GY} L1100 ${GY+60} Z" fill="#FFE9A8" opacity="${beam*.35*a}"/>`:''}`:'';
// --- evening ending, with the list on the wall shown in close-up
