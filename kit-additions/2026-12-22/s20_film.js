// KG-002 The Puppy's Water Bowl. Narrated moral story: responsibility (remembering the job you promised to do).
// Pigtails Krishi, new 'berry' outfit (fits7.js). Mama (recurring, no lines), Bip (recurring), puppy (recurring); narrator.
// Look: rainy-morning living room, soft mint walls with lilac stripes, round window with rain that turns into a rainbow, warm lamp, lilac rug.
// Camera: gentle storybook push-ins, an over-the-bowl close-up, a dancing wide shot, a close-up for "Oh no!"; raindrop-ripple transitions.
// Music: new 'raindrop' (felt piano + music box), 80 bpm, gentle rain bed until the rainbow.
const G=1740,KS=.5;FIT='berry';HAIR='pig';BPM=80;
const shots=[
{d:5.4,title:'Rainy morning',music:'soft',vo:[[.3,'One rainy morning, Mama gave Krishi an important job.','n',.92]],sfx:[[3.6,'pop'],[4.4,'twinkle']]},
{d:4.6,title:'Promise',music:'play',vo:[[.3,'I will fill the puppy\'s water bowl!','k',1.0]],sfx:[[.2,'bark'],[2.9,'hop'],[3.4,'chim']]},
{d:5.4,title:'Bip arrives',music:'play',vo:[[.3,'Let us play!','r',.9],[1.9,'Bip wanted to play right away.','n',.92]],sfx:[[.1,'boing'],[.8,'beep1'],[1.2,'beep2'],[3.6,'hop'],[4.2,'hop']]},
{d:6.2,title:'Play',music:'full',vo:[[.3,'They danced and played, and Krishi forgot all about her job.','n',.92]],sfx:[[.5,'bounce'],[1.3,'bounce'],[2.1,'boing'],[3.0,'whirl'],[4.2,'bounce']]},
{d:5.4,title:'Thirsty',music:'soft',vo:[[.3,'The puppy was thirsty. His bowl was empty.','n',.92]],sfx:[[.8,'click'],[1.6,'click'],[3.6,'whine']]},
{d:4.4,title:'Oh no',music:'sneak',vo:[[.6,'Oh no! I forgot the water!','k',.95]],sfx:[[.2,'slidedown'],[.5,'pop']]},
{d:6.0,title:'Fill it',music:'play',vo:[[.3,'Krishi stopped playing and filled the bowl right away.','n',.92]],sfx:[[.3,'step'],[.6,'step'],[.9,'step'],[3.1,'pour'],[4.6,'plop']]},
{d:5.2,title:'Slurp',music:'play',vo:[[2.0,'Here you go, puppy. I am sorry.','k',.98]],sfx:[[.2,'slurp'],[1.0,'slurp'],[1.5,'bark'],[4.2,'twinkle']]},
{d:5.4,title:'Count on her',music:'full',vo:[[.3,'Mama smiled. Everyone could count on Krishi.','n',.92]],sfx:[[.4,'chim'],[2.6,'beep3'],[3.0,'hop']]},
{d:6.8,title:'Moral',music:'full',vo:[[.4,'When we remember our jobs, the ones we love can count on us.','n',.9]],sfx:[[.2,'twinkle'],[3.4,'bark'],[5.6,'tada']]}];
const C={wall:'#BFE8DA',wall2:'#A9DCCB',lil:'#C9B6F2',floor:'#E7C9A0',floor2:'#D7B48A',rug:'#B79CF2',rug2:'#9E82E6',rain:'#7FA6C9',sky:'#8FA9C4',ink:'#1d1013',bowl:'#E84A5F',jug:'#3F8FE0',water:'#8FD8FF'};
// rain fades out and a rainbow appears from shot 9 on
function room(t,clear=0,lamp=1){let o=`<defs><radialGradient id="lg" cx=".5" cy=".5" r=".5"><stop offset="0" stop-color="#FFE7A0" stop-opacity=".7"/><stop offset="1" stop-color="#FFE7A0" stop-opacity="0"/></radialGradient><clipPath id="win"><circle cx="560" cy="700" r="230"/></clipPath></defs><rect x="-500" y="-500" width="2100" height="2900" fill="${C.wall}"/>`;
 for(let k=0;k<10;k++)o+=`<rect x="${-460+k*200}" y="-500" width="60" height="1830" fill="${C.wall2}"/>`;
 o+=`<g clip-path="url(#win)"><rect x="300" y="440" width="520" height="520" fill="${mix(C.sky,'#9FDBFF',clear)}"/>`;
 if(clear>0)o+=['#FF5A5F','#FFA43B','#FFD23F','#4DD599','#5BA8FF','#9B6BE8'].map((c,k)=>`<path d="M300 ${960} A${300-k*22} ${300-k*22} 0 0 1 ${900-k*44+20} 960" transform="translate(${k*22-20} 0)" fill="none" stroke="${c}" stroke-width="22" opacity="${clear}"/>`).join('')+`<circle cx="740" cy="560" r="${50*clear}" fill="#FFE066"/>`;
 if(clear<1){o+=`<g opacity="${1-clear}">`+[...Array(5)].map((_,k)=>`<ellipse cx="${380+k*110}" cy="${520+Math.sin(k)*20}" rx="90" ry="44" fill="#E9EEF5"/>`).join('');for(let k=0;k<22;k++){const x=320+rnd(k)*480,y=440+((t*700+rnd(k+3)*520)%560);o+=`<path d="M${x} ${y} l-10 34" stroke="#E8F4FF" stroke-width="6" stroke-linecap="round"/>`}o+='</g>'}
 o+=`</g><circle cx="560" cy="700" r="230" fill="none" stroke="#fff" stroke-width="26"/><circle cx="560" cy="700" r="230" fill="none" stroke="${C.ink}" stroke-width="8"/><path d="M560 470 V930 M330 700 H790" stroke="#fff" stroke-width="16"/>`;
 // curtains
 o+=`<path d="M250 430 Q300 700 270 960 L190 960 Q230 700 190 430 Z M870 430 Q820 700 850 960 L930 960 Q890 700 930 430 Z" fill="${C.lil}" stroke="${C.ink}" stroke-width="7"/>`;
 // lamp and a shelf with toys
 o+=`<ellipse cx="960" cy="1060" rx="${380*lamp}" ry="${380*lamp}" fill="url(#lg)"/><path d="M960 1340 V980" stroke="${C.ink}" stroke-width="14"/><path d="M890 980 L1030 980 L1000 870 L920 870 Z" fill="#FFE7A8" stroke="${C.ink}" stroke-width="8"/><ellipse cx="960" cy="1340" rx="70" ry="16" fill="${C.ink}"/>`;
 o+=`<rect x="20" y="1040" width="220" height="24" rx="8" fill="#C98A5A" stroke="${C.ink}" stroke-width="6"/><circle cx="70" cy="1004" r="34" fill="#FFD23F" stroke="${C.ink}" stroke-width="6"/><rect x="120" y="976" width="60" height="64" rx="10" fill="#4DD599" stroke="${C.ink}" stroke-width="6"/><path d="M196 1040 L222 980 L248 1040 Z" fill="#FF7FB5" stroke="${C.ink}" stroke-width="6"/>`;
 o+=`<rect x="-500" y="1330" width="2100" height="1100" fill="${C.floor}"/>`;for(let k=0;k<8;k++)o+=`<path d="M-500 ${1370+k*85} H1600" stroke="${C.floor2}" stroke-width="5"/>`;
 o+=`<ellipse cx="540" cy="1660" rx="600" ry="150" fill="${C.rug}" opacity=".75"/><ellipse cx="540" cy="1660" rx="470" ry="108" fill="none" stroke="${C.rug2}" stroke-width="12" stroke-dasharray="30 20"/>`;return o}
const bowl=(x,y,fill=0,s=1,r=0)=>`<g transform="translate(${x} ${y}) rotate(${r}) scale(${s})"><path d="M-90 -40 L-70 10 Q0 24 70 10 L90 -40 Z" fill="${C.bowl}" stroke="${C.ink}" stroke-width="8"/><ellipse cx="0" cy="-40" rx="90" ry="20" fill="${fill>0?C.water:'#9E2E3E'}" stroke="${C.ink}" stroke-width="7"/>${fill>0?`<ellipse cx="-24" cy="-42" rx="${26*fill}" ry="5" fill="#fff" opacity=".8"/>`:''}<path d="M-50 -14 h22 M-10 -12 h20 M30 -14 h20" stroke="#fff" stroke-width="6" stroke-linecap="round" opacity=".7"/></g>`;
const jug=(x,y,r=0,s=1)=>`<g transform="translate(${x} ${y}) rotate(${r}) scale(${s})"><path d="M-40 -90 L-46 30 Q0 44 46 30 L40 -90 Z" fill="${C.jug}" stroke="${C.ink}" stroke-width="7"/><path d="M40 -60 q40 10 30 50 q-6 20 -30 22" fill="none" stroke="${C.ink}" stroke-width="16"/><path d="M40 -60 q40 10 30 50 q-6 20 -30 22" fill="none" stroke="${C.jug}" stroke-width="7"/><path d="M-40 -90 L-62 -104 L-36 -84" fill="${C.jug}" stroke="${C.ink}" stroke-width="6"/><rect x="-36" y="-50" width="72" height="44" fill="${C.water}" opacity=".7"/></g>`;
const K=(p,t)=>krishi2({S:KS,Y:G,talk:talk('k',t),swL:Math.sin(t*6)*9-(p.jump||0)*.1,swR:-Math.sin(t*6+1)*9+(p.jump||0)*.1,...p,closed:p.closed||(!p.oh&&!p.happyEyes&&!p.laugh&&!p.sad&&((t*.43)%1)<.05)});
const D=p=>puppy({y:G+20,s:.5,...p});
const B=(p,t,s=.62)=>{const x=p.x,y=p.y||G;return `<g transform="translate(${x} ${y}) scale(${s}) translate(${-x} ${-y})">${bip({y:G,t,face:{on:1,mouth:talk('r',t)*1.2+.2,...(p.face||{})},...p})}</g>`};
const M=p=>mama({y:G,s:.62,...p});
const hearts=(u,x,y)=>[0,1,2].map(k=>{const q=(u*.6+k/3)%1;return `<path transform="translate(${x+Math.sin(k*2+u)*80} ${y-q*260}) scale(${.6+q*.5})" d="M0 20 C-40 -10 -30 -40 0 -24 C30 -40 40 -10 0 20 Z" fill="#FF7FB5" stroke="${C.ink}" stroke-width="4" opacity="${1-q}"/>`}).join('');
function draw(t,s,u){const i=TL.indexOf(s);let o='',z=1,cx=540,cy=960,r=0;
 if(i===0){// rain at the window; Mama taps the empty red bowl and points to it; Krishi hops and nods yes
  o+=room(t)+bowl(505,1765,0);o+=D({x:880,blink:((t*.4)%1)<.05,ear:-6,tail:Math.sin(u*5)*10});
  o+=M({x:700,...keys(u,[[0,{aL:12,bL:6,aR:40,bR:100}],[1.0,{aL:60,bL:150,aR:12,bR:6,tilt:-6,gx:-10,gy:10}],[2.6,{aL:60,bL:40,aR:20,bR:20,tilt:-8,gx:-14,gy:12}],[4.0,{aL:20,bL:20,aR:20,bR:30,laugh:true,tilt:4}]]),jump:hops(u,[4.0],30,.4)});
  o+=K({X:280,...keys(u,[[0,{aL:20,bL:30,aR:20,bR:30,hL:4,hR:4,gx:14,gy:-10,tilt:-4}],[1.2,{aL:60,bL:140,aR:20,bR:30,hL:4,hR:4,gx:14,gy:8,oh:true}],[3.4,{aL:150,bL:200,aR:150,bR:200,hL:16,kL:-20,hR:16,kR:-20,happyEyes:true}],[4.4,{aL:110,bL:40,aR:40,bR:60,hL:4,hR:4,gx:14,tilt:8}]]),jump:hops(u,[3.4],60,.45)+bob(u,1.2)*(u<1?6:0)},t);
  z=lerp(1.12,1.02,sm(u/5.4));cy=lerp(1180,1100,sm(u/5.4))}
 else if(i===1){// close: Krishi promises, hand on chest, then a little salute-hop; the puppy barks and wags
  o+=room(t)+bowl(620,1745,0,1.1);o+=D({x:860,ear:u<.6?12:-4,mouth:u<.6?.6:0,tail:Math.sin(u*14)*26,jump:hops(u,[.1],30,.35)});
  o+=K({X:360,...keys(u,[[0,{aL:20,bL:30,aR:92,bR:95,hL:4,hR:4,gx:10}],[1.6,{aL:60,bL:150,aR:92,bR:95,hL:4,hR:4,gx:12,tilt:-6,happyEyes:false}],[2.9,{aL:20,bL:20,aR:150,bR:200,hL:18,kL:-30,hR:4,happyEyes:true,tilt:6}]]),jump:hops(u,[2.9],60,.45)},t);
  z=1.32;cx=lerp(560,600,sm(u/4.6));cy=1360}
 else if(i===2){// Bip springs in from the right, arms waving; Krishi spins to him, jumps with joy
  o+=room(t)+bowl(560,1740,0);const bx=lerp(1350,760,sm(u/1.0));
  o+=B({x:bx,jump:u<1?bob(u,3)*60:hops(u,[3.6,4.2],50,.4),aL:120+Math.sin(u*10)*40,aR:120-Math.sin(u*10)*40,hL:Math.sin(u*10)*20,hR:-Math.sin(u*10)*20,hat:u<1.4?bob(u,4)*30:0,head:Math.sin(u*6)*10},t);
  o+=D({x:150,y:G+30,ear:10,tail:Math.sin(u*10)*20});
  o+=K({X:380,...keys(u,[[0,{aL:20,bL:30,aR:20,bR:30,hL:4,hR:4,gx:-12,back:false,oh:true}],[.9,{aL:40,bL:60,aR:110,bR:150,hL:4,hR:8,gx:16,oh:true}],[2.2,{...dance(u,0,.5),gx:14}],[3.6,{aL:150,bL:200,aR:150,bR:200,hL:18,kL:-30,hR:18,kR:-30,laugh:true}]]),jump:hops(u,[2.2,2.8,3.6,4.2],60,.45)},t);
  z=lerp(1.0,1.08,sm(u/5.4));cy=1080}
 else if(i===3){// play: a bouncing ball, dancing and spinning; the red bowl sits forgotten in the corner
  o+=room(t)+bowl(150,1700,0,.8);const ph=u%2.0;
  const bx=lerp(380,700,(Math.sin(u*2.2)+1)/2),by=1640-Math.abs(Math.sin(u*PI/.8))*330;o+=`<g transform="translate(${bx} ${by}) rotate(${u*200})"><circle r="44" fill="#FFD23F" stroke="${C.ink}" stroke-width="7"/><path d="M-42 -8 Q0 24 42 -8" stroke="#FF5A5F" stroke-width="10" fill="none"/></g>`;
  o+=B({x:780,jump:bob(u,1.25)*40,aL:150+Math.sin(u*8)*20,aR:150-Math.sin(u*8)*20,hL:Math.sin(u*8)*16,hR:-Math.sin(u*8)*16,rot:Math.sin(u*4)*8,head:Math.sin(u*8)*14,spin:u>3&&u<3.8?(u-3)*450:0,hat:u>3&&u<3.8?60:0},t);
  const k={X:320,...dance(u,u<2.4?0:u<4?2:1,.5),gx:16};o+=u>2.9&&u<3.7?spinAt(k,Math.sin((u-2.9)/.8*PI)*14,K(k,t)):K(k,t);
  o+=D({x:560,y:G+40,s:.42,jump:bob(u,1.6)*30,tail:Math.sin(u*12)*24,ear:8});
  z=1;cy=980}
 else if(i===4){// close on the puppy: he nudges the empty bowl with his nose, licks it, then sits with droopy ears
  o+=room(t,0,.8)+B({x:880,jump:bob(u,1.25)*30,aL:150,aR:150},t);const nud=u<2.6?Math.abs(Math.sin(u*PI/.8)):0;
  o+=D({x:500,y:G-10,s:.56,tilt:u<2.6?-14-nud*8:-6,gx:u<2.6?14:0,gy:u<2.6?20:10,ear:u<3?-4:-24,mouth:u<2.6?.3:0,tail:u<3?Math.sin(u*4)*8:0,sy:u>3?.96:1});
  o+=bowl(690+nud*14,1770,0,1.15,nud*4);if(u>3.4)o+=`<path transform="translate(${420} ${1380})" d="M0 0 q-10 20 0 30 q10 -10 0 -30" fill="${C.water}" stroke="${C.ink}" stroke-width="4" opacity="${cl((u-3.4)/.3)}"/>`;
  z=1.4;cx=580;cy=1440}
 else if(i===5){// Krishi stops mid-dance, freezes, turns, sees the bowl, hands to cheeks
  o+=room(t,0,.8)+bowl(220,1740,0,1)+D({x:150,y:G+20,ear:-24,sy:.96})+B({x:850,aL:110,aR:110,face:{oh:1}},t);
  o+=K({X:520,...keys(u,[[0,{...dance(u,0,.5)}],[.25,{aL:150,bL:180,aR:150,bR:180,hL:20,kL:-30,hR:4,oh:true,gx:-14}],[1.0,{aL:150,bL:225,aR:150,bR:225,hL:4,hR:4,oh:true,gx:-16,gy:6,mood:'worry'}],[2.6,{aL:150,bL:228,aR:150,bR:228,hL:4,hR:4,sad:true,mood:'worry',gx:-16,tilt:-8}]]),jump:u<.25?bob(u,2)*30:0},t);
  z=lerp(1.2,1.45,sm(u/1.2));cx=lerp(470,500,sm(u/1.2));cy=lerp(1270,1180,sm(u/1.2))}
 else if(i===6){// she walks to the low stool, picks up the little jug, and pours into the bowl
  o+=room(t,0,.9)+`<rect x="760" y="1590" width="200" height="40" rx="10" fill="#C98A5A" stroke="${C.ink}" stroke-width="6"/><path d="M780 1630 v110 M940 1630 v110" stroke="${C.ink}" stroke-width="14"/>`;
  const fill=cl((u-3.1)/1.6);o+=bowl(440,1745,fill,1.1);o+=D({x:200,y:G+20,ear:lerp(-24,6,fill),tail:Math.sin(u*6)*fill*20,tilt:fill>0?6:0});
  const walk=u<1.4;const X=walk?lerp(420,760,sm(u/1.4)):u<2.4?760:lerp(760,600,sm((u-2.4)/.6));
  const k={X,...(walk?{...walkPose(u),aL:20,bL:20,aR:20,bR:20,gx:14}:keys(u,[[1.4,{aL:20,bL:30,aR:40,bR:60,hL:4,hR:4,gx:10,gy:10,lean:4}],[2.0,{aL:20,bL:30,aR:70,bR:110,hL:4,hR:4,gx:-8,gy:6}],[3.0,{aL:30,bL:40,aR:60,bR:120,hL:4,hR:4,gx:-16,gy:12,lean:-6,tilt:-6}]])),...(u>2.4&&u<3.0?walkPose(u):{})};
  o+=K(k,t);const holding=u>1.8;if(!holding)o+=jug(860,1580);else{const [px,py]=palm(k,'R');const tip=u>3.0?lerp(0,-70,cl((u-3.0)/.4)):0;o+=jug(px-10,py+40,tip);
   if(u>3.2&&u<4.8){const sx=px-10-62,sy=py-20;o+=`<path d="M${sx} ${sy} Q${sx-30} ${(sy+1700)/2} 450 1705" stroke="${C.water}" stroke-width="18" fill="none" stroke-linecap="round"/>`}}
  z=lerp(1.05,1.2,sm((u-2.4)/1.2));cx=lerp(560,560,sm(u/6));cy=lerp(1100,1300,sm((u-2.4)/1.2))}
 else if(i===7){// the puppy laps the water, wags hard, jumps and licks Krishi's hand; she giggles and pats him
  o+=room(t,.1,1);const lap=Math.abs(Math.sin(u*PI/.35));
  o+=D({x:520,y:G-10,s:.56,tilt:u<1.4?-16-lap*6:-4,gx:u<1.4?14:0,gy:u<1.4?20:-6,ear:u<1.4?0:12,tail:Math.sin(u*16)*30,jump:hops(u,[1.5],70,.45),mouth:u>1.4?.4:0});
  o+=K({X:280,...keys(u,[[0,{aL:20,bL:40,aR:40,bR:70,hL:4,hR:4,gx:16,gy:12,happyEyes:true}],[1.6,{aL:20,bL:30,aR:100,bR:120,hL:4,hR:4,gx:16,gy:6,laugh:true,lean:4}],[2.0,{aL:20,bL:30,aR:80,bR:110,hL:4,hR:4,gx:16,gy:6,lean:6,tilt:-6}],[4.0,{aL:60,bL:150,aR:100,bR:120,hL:4,hR:4,gx:12,happyEyes:true,tilt:6}]]),jump:u>1.5&&u<1.9?bob(u,2)*20:0},t);
  o+=bowl(700,1775,.7-cl(u/4)*.3,1.15);if(u>1.6)o+=hearts(u-1.6,520,1300);
  z=lerp(1.3,1.18,sm(u/5.2));cx=500;cy=1380}
 else if(i===8){// Mama comes in, kneels open-armed; Krishi runs to a hug; Bip spins his hat
  o+=room(t,.3,1.1)+bowl(160,1745,.5,.9)+D({x:300,y:G+30,s:.44,tail:Math.sin(u*14)*24,ear:10});
  const run=u<1.2;o+=M({x:lerp(1200,720,sm(u/1.0)),...keys(u,[[0,{aL:20,bL:20,aR:20,bR:20}],[1.0,{aL:120,bL:80,aR:120,bR:80,laugh:true,gx:-10}],[1.8,{aL:110,bL:40,aR:110,bR:40,closed:true,laugh:true,tilt:-6}]])});
  o+=K({X:run?lerp(380,520,sm(u/1.2)):lerp(520,580,sm((u-1.2)/.6)),...(run?runPose(u,1):keys(u,[[1.2,{aL:110,bL:60,aR:110,bR:60,hL:4,hR:4,happyEyes:true,gx:16,lean:4}],[1.8,{aL:120,bL:40,aR:120,bR:40,hL:20,kL:-30,hR:4,happyEyes:true,tilt:8,lean:6}]]))},t);
  o+=B({x:930,y:G-10,spin:u>2.4?(u-2.4)*400:0,hat:u>2.4&&u<3.6?50:0,jump:hops(u,[3.0],50,.45),aL:150,aR:150},t,.5);
  if(u>1.8)o+=hearts(u-1.8,640,1150);
  z=lerp(1.05,1.15,sm(u/5.4));cx=600;cy=1180}
 else{// moral: the rain stops, a rainbow fills the window; everyone dances in a row and waves
  const cl_=sm(u/2.0);o+=room(t,cl_,1.15)+bowl(160,1745,.5,.9);
  o+=M({x:770,...keys(u,[[0,{aL:150,bL:170,aR:150,bR:170,laugh:true}],[3.0,{aL:20,bL:20,aR:150,bR:170+Math.sin(u*12)*25,laugh:true,tilt:-6}]]),jump:bob(u,1)*20});
  o+=K({X:420,...keys(u,[[0,{...dance(u,1,.5)}],[3.0,{aL:20,bL:-20,aR:150,bR:170+Math.sin(u*12)*25,hL:4,hR:6,happyEyes:true,tilt:-6}],[5.0,{aL:150,bL:200,aR:150,bR:200,hL:16,hR:16,kL:-20,kR:-20,laugh:true}]]),jump:u<3?bob(u,2)*34:hops(u,[5.0],60,.45)},t);
  o+=D({x:230,y:G+40,s:.44,jump:bob(u,2)*30,tail:Math.sin(u*14)*30,mouth:.3})+B({x:950,jump:bob(u,1)*20,aL:150+Math.sin(u*8)*20,aR:150-Math.sin(u*8)*20},t,.46);
  z=lerp(1.08,1,sm(u/6.8));cy=1050}
 const st=z!==1||r?cam(cx,cy,z,r,o):o;
 // transition: a raindrop ripple washes across (under half a second)
 let w='';const e=s.d-u,q=e<.22?1-e/.22:u<.22&&i?1-u/.22:0;if(q>0){const R=q*1300;w=`<circle cx="540" cy="960" r="${R}" fill="#7FB8D9" opacity="${q}"/><circle cx="540" cy="960" r="${R*.75}" fill="none" stroke="#fff" stroke-width="26" opacity="${q}"/><circle cx="540" cy="960" r="${R*.45}" fill="none" stroke="#fff" stroke-width="18" opacity="${q}"/>`}
 return st+w}
const FILM={w:1080,h:1920,fps:30,capY:t=>360,subStroke:C.ink,subSize:62,subWrap:24,audio:{style:'raindrop',bpm:80,rain:47},shots,draw};
