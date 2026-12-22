// NEW OUTFITS, 23 Dec 2026 run (KG-003, KG-004). Clothes only: Krishi's face, hair, skin and body never change.
Object.assign(FITS,{
 // sprout: leaf-green tee with small white daisies, denim-navy shorts (KG-003, hand washing)
 sprout:{top:'#6CC24A',sleeve:'#6CC24A',collar:'#FFFFFF',bottom:'#34557A',
  print:[[400,690],[630,710],[520,850],[350,880],[720,870]].map(([x,y])=>`<g transform="translate(${x} ${y})">${[0,72,144,216,288].map(a=>`<ellipse transform="rotate(${a})" cx="0" cy="-17" rx="10" ry="15" fill="#FFFFFF"/>`).join('')}<circle r="9" fill="#FFD23F"/></g>`).join(''),
  sprint:[[-40,-330],[70,-250],[-60,-180]].map(([x,y])=>`<g transform="translate(${x} ${y})">${[0,72,144,216,288].map(a=>`<ellipse transform="rotate(${a})" cx="0" cy="-15" rx="9" ry="13" fill="#FFFFFF"/>`).join('')}<circle r="8" fill="#FFD23F"/></g>`).join('')},
 // pumpkin: pumpkin-orange tee with cream dots, olive shorts (KG-004, autumn park story)
 pumpkin:{top:'#F07D2E',sleeve:'#F07D2E',collar:'#FFF3D6',bottom:'#6E8B3D',
  print:[[380,660],[470,740],[600,680],[690,770],[420,860],[560,840],[700,900],[350,930]].map(([x,y])=>`<circle cx="${x}" cy="${y}" r="16" fill="#FFF3D6"/>`).join(''),
  sprint:[[-40,-330],[50,-280],[-20,-220],[60,-170]].map(([x,y])=>`<circle cx="${x}" cy="${y}" r="14" fill="#FFF3D6"/>`).join('')}
});
