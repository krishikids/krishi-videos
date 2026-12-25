// NEW OUTFITS, 25 Dec 2026 run (KG-009, KG-010). Clothes only: Krishi's face, hair, skin and body never change.
Object.assign(FITS,{
 // clementine: orange winter coat with cream collar, purple boots (KG-009, snowy garden). Built from the approved coat shapes.
 clementine:recol(FITS.snowcoat,{'#E8414F':'#FF8A2E','#C92F3D':'#E06F18','#2E3A6E':'#6A4FB8','#FFDD66':'#FFB36B'}),
 // cloudy: violet tee with small white clouds, lime shorts (KG-010, sunny living room)
 cloudy:{top:'#8A63D2',sleeve:'#8A63D2',collar:'#FFFFFF',bottom:'#A6D13C',
  print:[[390,690,1],[640,680,.9],[520,810,1.1],[350,890,.9],[700,880,1]].map(([x,y,s])=>`<g transform="translate(${x} ${y}) scale(${s})" fill="#fff"><ellipse rx="38" ry="14"/><circle cx="-12" cy="-10" r="15"/><circle cx="12" cy="-13" r="19"/></g>`).join(''),
  sprint:[[-40,-340],[70,-260],[-50,-180]].map(([x,y])=>`<g transform="translate(${x} ${y}) scale(.9)" fill="#fff"><ellipse rx="38" ry="14"/><circle cx="-12" cy="-10" r="15"/><circle cx="12" cy="-13" r="19"/></g>`).join('')}
});
FITS.clementine.collar='#FFF3DC';FITS.clementine.noShort=true;
// side view of the coat: plain hem and one pocket, to match the front view (no dots)
FITS.clementine.sover=FITS.clementine.sover.replace(/<circle[^>]*>/g,'').replace(/<path d="M-152 70[^>]*>/,`<path ${N} d="M-152 70 C-50 104 110 104 208 62"/><path ${L} fill="#FFB36B" d="M-20 -60 L84 -56 L88 22 C54 34 10 34 -20 26 Z"/>`);
FITS.clementine.sprint='';
