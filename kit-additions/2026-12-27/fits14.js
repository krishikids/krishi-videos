// NEW OUTFITS, 27 Dec 2026 run (KG-013, KG-014). Clothes only: Krishi's face, hair, skin and body never change.
const strP=(ys,c,w)=>ys.map(y=>`<path d="M250 ${y} Q525 ${y+62} 830 ${y}" fill="none" stroke="${c}" stroke-width="${w}"/>`).join('');
Object.assign(FITS,{
 // sailor: white tee with navy stripes, sunny yellow shorts (KG-013, seaside)
 sailor:{top:'#FFFFFF',sleeve:'#FFFFFF',collar:'#24407F',bottom:'#FFC22E',print:strP([640,712,784,856],'#24407F',26),sprint:[-420,-345,-270,-195].map(y=>`<path d="M-130 ${y} Q30 ${y+34} 190 ${y+10}" fill="none" stroke="#24407F" stroke-width="25"/>`).join('')},
 // confetti: cream tee with big bright spots, violet shorts (KG-014, yellow living room)
 confetti:{top:'#FFF6E3',sleeve:'#FFF6E3',collar:'#FF5A8A',bottom:'#7A4FD0',
  print:[[400,670,'#FF5A8A'],[525,745,'#22B8C9'],[655,668,'#FF9A2E'],[352,812,'#4CB963'],[475,880,'#FF9A2E'],[615,838,'#FF5A8A'],[728,884,'#22B8C9'],[738,752,'#4CB963']].map(([x,y,c])=>`<circle cx="${x}" cy="${y}" r="30" fill="${c}"/>`).join(''),
  sprint:[[-40,-380,'#FF5A8A'],[70,-310,'#22B8C9'],[-50,-230,'#FF9A2E'],[90,-180,'#4CB963']].map(([x,y,c])=>`<circle cx="${x}" cy="${y}" r="28" fill="${c}"/>`).join('')}
});
