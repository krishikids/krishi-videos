// 26 Dec 2026: CAPTIONS (section 5B). Fredoka Bold (SIL OFL), cream with thick dark outline, one fixed place, word by word with one small pop.
// FILM.subtitle:(c,t)=>capSub(c,t)   c comes from voice13.py: {a,b,words:[[word,time,highlight]]}
const CAPF='700 88px Fredoka';let CTXm;const tw=s=>{if(!CTXm){CTXm=document.createElement('canvas').getContext('2d')}CTXm.font=CAPF;return CTXm.measureText(s).width};
function capSub(c,t,y=352,x=490){const fs=88,sp=24,max=800;const W=c.words.map(w=>({s:w[0],t:w[1],h:w[2],w:tw(w[0])}));
 // split into 1 or 2 balanced lines
 const len=a=>a.reduce((m,w)=>m+w.w,0)+sp*Math.max(0,a.length-1);let L=[W];if(len(W)>max||W.length>5){let best=1e9,k0=1;for(let k=1;k<W.length;k++){const m=Math.max(len(W.slice(0,k)),len(W.slice(k)));if(m<best){best=m;k0=k}}L=[W.slice(0,k0),W.slice(k0)]}
 let o='';L.forEach((l,i)=>{let X=x-len(l)/2;const Y=y+(i-(L.length-1)/2)*fs*1.08+fs*.33;for(const w of l){const q=cl((t-w.t+.03)/.11);if(q>0){const k=.82+.18*sm(q);o+=`<text transform="translate(${X+w.w/2} ${Y-fs*.3}) scale(${k}) translate(0 ${fs*.3})" text-anchor="middle" opacity="${q}" fill="${w.h?'#FFD91F':'#FFF9EA'}" stroke="#1d1013" stroke-width="22" paint-order="stroke" stroke-linejoin="round">${w.s}</text>`}X+=w.w+sp}});
 return `<g font-family="Fredoka" font-weight="700" font-size="${fs}">${o}</g>`}
