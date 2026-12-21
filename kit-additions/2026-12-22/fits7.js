// NEW OUTFITS, 22 Dec 2026 run (KG-001, KG-002). Clothes only: Krishi's face, hair, skin and body never change.
Object.assign(FITS,{
 // tropic: aqua tee with white leaf prints, coral-red shorts (KG-001, hot day with Gullu)
 tropic:{top:'#2EC4D6',sleeve:'#2EC4D6',collar:'#FFFFFF',bottom:'#F25F5C',
  print:[[400,680,-30],[640,720,25],[520,860,-10],[340,880,40],[720,880,-35]].map(([x,y,r])=>`<g transform="translate(${x} ${y}) rotate(${r})"><path d="M0 -44 C34 -20 34 20 0 44 C-34 20 -34 -20 0 -44 Z" fill="#FFFFFF" opacity=".92"/><path d="M0 -38 V38" stroke="#2EC4D6" stroke-width="5"/></g>`).join(''),
  sprint:[[-40,-330,-30],[70,-250,25],[-60,-180,10]].map(([x,y,r])=>`<g transform="translate(${x} ${y}) rotate(${r})"><path d="M0 -36 C28 -16 28 16 0 36 C-28 16 -28 -16 0 -36 Z" fill="#FFFFFF" opacity=".92"/></g>`).join('')},
 // berry: raspberry dress with white dots and a butter-yellow band (KG-002, rainy-day story)
 berry:recol(FITS.dress,{'#9B6BE8':'#D94A86','#FFD447':'#FFE08A'})
});
