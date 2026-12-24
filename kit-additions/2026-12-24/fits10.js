// NEW OUTFITS, 24 Dec 2026 run (KG-007, KG-008). Clothes only: Krishi's face, hair, skin and body never change.
const flake=(x,y,r,w=7)=>`<g transform="translate(${x} ${y})" stroke="#FFFFFF" stroke-width="${w}" stroke-linecap="round">${[0,60,120].map(a=>`<path transform="rotate(${a})" d="M0 ${-r} V${r} M-${r*.3} ${-r*.75} L0 ${-r*.5} L${r*.3} ${-r*.75} M-${r*.3} ${r*.75} L0 ${r*.5} L${r*.3} ${r*.75}"/>`).join('')}</g>`;
Object.assign(FITS,{
 // jumper: cranberry-red winter jumper with white snowflakes and a white collar, forest-green shorts (KG-007, Christmas living room)
 jumper:{top:'#C8283C',sleeve:'#C8283C',collar:'#FFFFFF',bottom:'#2F7A4B',
  print:[[380,680,30],[600,660,26],[700,800,32],[460,840,28],[330,930,22],[620,930,24]].map(([x,y,r])=>flake(x,y,r)).join('')+`<path d="M250 760 H850" stroke="#FFFFFF" stroke-width="14" stroke-dasharray="26 18"/>`,
  sprint:[[-40,-330,26],[70,-250,24],[-60,-180,22]].map(([x,y,r])=>flake(x,y,r,6)).join('')},
 // peach: peach tee with small sky-blue stars, teal shorts (KG-008, kitchen)
 peach:{top:'#FFB38A',sleeve:'#FFB38A',collar:'#FFFFFF',bottom:'#1F9A9A',
  print:[[390,680],[620,700],[520,820],[360,880],[700,880]].map(([x,y])=>`<path transform="translate(${x} ${y})" d="M0 -22 L6 -7 L22 -7 L9 3 L14 19 L0 9 L-14 19 L-9 3 L-22 -7 L-6 -7 Z" fill="#7CC8F2" stroke="#FFFFFF" stroke-width="4"/>`).join(''),
  sprint:[[-40,-320],[60,-240],[-50,-180]].map(([x,y])=>`<path transform="translate(${x} ${y})" d="M0 -20 L6 -6 L20 -6 L8 3 L13 18 L0 8 L-13 18 L-8 3 L-20 -6 L-6 -6 Z" fill="#7CC8F2" stroke="#FFFFFF" stroke-width="4"/>`).join('')}
});
