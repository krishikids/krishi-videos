// NEW OUTFIT, 24 Dec 2026 film run (KR-LF-006). Clothes only: Krishi's face, hair, skin and body never change.
Object.assign(FITS,{
 // cherry: cream tee with small red cherries, denim-blue shorts (KR-LF-006, The Great Picnic Mystery)
 cherry:{top:'#FFF3DC',sleeve:'#FFF3DC',collar:'#E8394D',bottom:'#3D6FB6',
  print:[[400,690],[640,700],[520,830],[360,890],[700,880]].map(([x,y])=>`<g transform="translate(${x} ${y}) scale(.6)"><path d="M-14 -10 Q0 -50 20 -56 M14 -6 Q10 -40 20 -56" stroke="#3C9A4B" stroke-width="6" fill="none"/><circle cx="-16" cy="4" r="17" fill="#E8394D"/><circle cx="16" cy="8" r="17" fill="#E8394D"/><path d="M20 -56 q16 -6 24 4 q-14 6 -24 -4" fill="#58B957"/></g>`).join(''),
  sprint:[[-40,-320],[60,-240],[-50,-170]].map(([x,y])=>`<g transform="translate(${x} ${y}) scale(.5)"><circle cx="-14" cy="4" r="16" fill="#E8394D"/><circle cx="14" cy="8" r="16" fill="#E8394D"/><path d="M-12 -10 Q0 -44 16 -48 M12 -6 Q10 -36 16 -48" stroke="#3C9A4B" stroke-width="6" fill="none"/></g>`).join('')}
});
