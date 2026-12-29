// NEW OUTFITS, 29 Dec 2026 run (KG-017, KG-018). Clothes only: Krishi's face, hair, skin and body never change.
const moP=(x,y,s,r=0)=>`<path transform="translate(${x} ${y}) rotate(${r}) scale(${s})" d="M8 -32 A32 32 0 1 0 26 22 A26 26 0 1 1 8 -32 Z" fill="#4C6FD8"/>`;
const sdP=(x,y,r=0,s=1)=>`<path transform="translate(${x} ${y}) rotate(${r}) scale(${s})" d="M0 -22 C16 -4 14 18 0 20 C-14 18 -16 -4 0 -22 Z" fill="#2B1B22"/>`;
Object.assign(FITS,{
 // moonpj: butter-cream pyjama tee with blue moons, coral collar and coral shorts (KG-017, nap time)
 moonpj:{top:'#FFF1C9',sleeve:'#FFF1C9',collar:'#FF7F73',bottom:'#FF7F73',print:[[405,690,0],[535,752,20],[660,680,-10],[355,826,10],[482,884,-15],[612,846,12],[730,884,0],[740,762,25]].map(([x,y,r])=>moP(x,y,.95,r)).join(''),sprint:[[-40,-380],[70,-310],[-48,-225],[92,-180]].map(([x,y])=>moP(x,y,.85)).join('')},
 // melon: watermelon-pink tee with dark seeds, green collar and leaf-green shorts (KG-018, living room)
 melon:{top:'#FF4F78',sleeve:'#FF4F78',collar:'#3FAE5A',bottom:'#3FAE5A',print:[[400,680,12],[525,745,-8],[655,672,10],[352,812,-12],[470,868,8],[605,832,-6],[728,880,10],[740,756,-14]].map(([x,y,r])=>sdP(x,y,r,1.15)).join(''),sprint:[[-40,-380,10],[70,-310,-10],[-50,-228,8],[92,-180,-8]].map(([x,y,r])=>sdP(x,y,r,1)).join('')}
});
