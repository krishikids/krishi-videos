// NEW OUTFITS, 26 Dec 2026 run (KG-011, KG-012). Clothes only: Krishi's face, hair, skin and body never change.
const dotP=(l,c,r)=>l.map(([x,y])=>`<circle cx="${x}" cy="${y}" r="${r}" fill="${c}"/>`).join('');
Object.assign(FITS,{
 // poppy: poppy-orange tee with cream daisies-dots, royal blue shorts (KG-011, hedge garden)
 poppy:{top:'#FF5B3D',sleeve:'#FF5B3D',collar:'#FFF3DC',bottom:'#2F62C9',
  print:dotP([[390,660],[520,730],[650,660],[350,800],[480,870],[610,810],[730,870],[330,910],[700,740]],'#FFF3DC',19)+dotP([[390,660],[520,730],[650,660],[350,800],[480,870],[610,810],[730,870],[330,910],[700,740]],'#FFC23D',8),
  sprint:dotP([[-40,-350],[60,-290],[-50,-220],[80,-180]],'#FFF3DC',17)+dotP([[-40,-350],[60,-290],[-50,-220],[80,-180]],'#FFC23D',7)},
 // glow: lemon tee with purple stars, magenta shorts (KG-012, roof terrace at dusk)
 glow:{top:'#FFDB3A',sleeve:'#FFDB3A',collar:'#FFFFFF',bottom:'#D43A84',
  print:[[400,690],[630,680],[520,810],[360,870],[690,860]].map(([x,y])=>star5(x,y,30,'#7A4FD0',3)).join(''),
  sprint:[[-40,-330],[70,-260],[-50,-180]].map(([x,y])=>star5(x,y,27,'#7A4FD0',3)).join('')}
});
