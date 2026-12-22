// NEW OUTFIT, 22 Dec 2026 film run (KR-LF-003). Clothes only: Krishi's face, hair, skin and body never change.
Object.assign(FITS,{
 // party: sunny-yellow tee with small coral hearts, teal shorts (KR-LF-003, Mama's birthday surprise)
 party:{top:'#FFD23F',sleeve:'#FFD23F',collar:'#FF7A59',bottom:'#20A99A',
  print:[[400,690],[640,700],[520,840],[360,880],[700,880],[520,980]].map(([x,y])=>`<path transform="translate(${x} ${y}) scale(.7)" d="M0 30 C-60 -10 -40 -60 0 -30 C40 -60 60 -10 0 30 Z" fill="#FF7A59"/>`).join(''),
  sprint:[[-40,-330],[60,-250],[-50,-170]].map(([x,y])=>`<path transform="translate(${x} ${y}) scale(.6)" d="M0 30 C-60 -10 -40 -60 0 -30 C40 -60 60 -10 0 30 Z" fill="#FF7A59"/>`).join('')}
});
