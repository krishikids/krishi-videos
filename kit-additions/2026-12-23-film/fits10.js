// NEW OUTFIT, 23 Dec 2026 film run (KR-LF-004). Clothes only: Krishi's face, hair, skin and body never change.
Object.assign(FITS,{
 // plum: plum-purple tee with small yellow stars, mustard shorts (KR-LF-004, Krishi and the Lost Teddy)
 plum:{top:'#8E4FB8',sleeve:'#8E4FB8',collar:'#FFD23F',bottom:'#E0A526',
  print:[[400,690],[640,700],[520,840],[360,880],[700,880],[520,980]].map(([x,y])=>`<path transform="translate(${x} ${y}) scale(.55)" d="M0 -40 L11 -12 L40 -12 L17 6 L26 36 L0 18 L-26 36 L-17 6 L-40 -12 L-11 -12 Z" fill="#FFD23F"/>`).join(''),
  sprint:[[-40,-330],[60,-250],[-50,-170]].map(([x,y])=>`<path transform="translate(${x} ${y}) scale(.45)" d="M0 -40 L11 -12 L40 -12 L17 6 L26 36 L0 18 L-26 36 L-17 6 L-40 -12 L-11 -12 Z" fill="#FFD23F"/>`).join('')}
});
