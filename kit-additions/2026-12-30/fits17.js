// NEW OUTFITS, 30 Dec 2026 run (KG-019, KG-020). Clothes only: Krishi's face, hair, skin and body never change.
const kwP=(x,y,s=1)=>`<g transform="translate(${x} ${y}) scale(${s})"><circle r="30" fill="#fff"/><circle r="23" fill="#4FA83D"/><circle r="8" fill="#F3FFD9"/>${[0,1,2,3,4,5,6,7].map(k=>`<circle cx="${Math.cos(k*.785)*15}" cy="${Math.sin(k*.785)*15}" r="2.6" fill="#1d1013"/>`).join('')}</g>`;
const zgP=y=>`<path d="M230 ${y} ${[...Array(14).keys()].map(k=>`L${252+k*44} ${y+(k%2?26:-26)}`).join(' ')}" fill="none" stroke="#FFD23F" stroke-width="20" stroke-linejoin="round"/>`;
Object.assign(FITS,{
 // kiwi: lime tee with kiwi slices, cobalt collar and shorts (KG-019, kitchen)
 kiwi:{top:'#C3E650',sleeve:'#C3E650',collar:'#3456C8',bottom:'#3456C8',print:[[405,690],[540,742],[665,680],[352,822],[482,880],[615,836],[728,882],[742,760]].map(([x,y])=>kwP(x,y)).join(''),sprint:[[-40,-380],[70,-310],[-48,-225],[92,-180]].map(([x,y])=>kwP(x,y,.9)).join('')},
 // zigzag: navy tee with yellow zigzags, coral collar and shorts (KG-020, the shopping)
 zigzag:{top:'#2C4290',sleeve:'#2C4290',collar:'#FF6B57',bottom:'#FF6B57',print:[660,750,840,930].map(zgP).join(''),sprint:[-390,-300,-210].map(y=>`<path d="M-120 ${y} ${[...Array(8).keys()].map(k=>`L${-98+k*42} ${y+(k%2?22:-22)}`).join(' ')}" fill="none" stroke="#FFD23F" stroke-width="18" stroke-linejoin="round"/>`).join('')}
});
