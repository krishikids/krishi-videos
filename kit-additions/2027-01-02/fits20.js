// NEW OUTFITS, 2 Jan 2027 run (KG-025, KG-026). Clothes only: Krishi's face, hair, skin and body never change.
const baP=(x,y,s=1,r=0)=>`<g transform="translate(${x} ${y}) rotate(${r}) scale(${s})"><path d="M-30 -18 C-24 18 10 32 34 14 C38 10 34 2 28 4 C8 8 -10 -2 -18 -24 C-22 -30 -32 -26 -30 -18 Z" fill="#FFE03A" stroke="#C98A00" stroke-width="3.5" stroke-linejoin="round"/><path d="M-30 -20 L-34 -32 L-22 -28 Z" fill="#8A5A1F"/></g>`;
const plP=(x,y,s=1,c='#FFD23F',r=-18)=>`<g transform="translate(${x} ${y}) rotate(${r}) scale(${s})"><ellipse rx="38" ry="11" fill="none" stroke="#fff" stroke-width="7"/><circle r="21" fill="${c}"/><path d="M-37 2 Q0 20 37 2" fill="none" stroke="#fff" stroke-width="7"/></g>`;
Object.assign(FITS,{
 // banana: raspberry tee with little bananas, white collar, violet shorts (KG-025, hide and seek)
 banana:{top:'#E8357F',sleeve:'#E8357F',collar:'#FFFDF6',bottom:'#6B4BE0',print:[[405,700],[540,748],[668,692],[350,826],[482,876],[618,836],[732,882],[742,762]].map(([x,y],k)=>baP(x,y,1,k%2?24:-14)).join(''),sprint:[[-40,-380],[70,-310],[-48,-225],[92,-180]].map(([x,y])=>baP(x,y,.9)).join('')},
 // planet: deep violet tee with ringed planets, aqua collar and shorts (KG-026, the boxes)
 planet:{top:'#6A45D8',sleeve:'#6A45D8',collar:'#18BDB4',bottom:'#18BDB4',print:[[405,695],[545,748],[668,690],[352,822],[482,876],[618,834],[730,884],[742,762]].map(([x,y],k)=>plP(x,y,1,['#FFD23F','#FF8A5C','#7CE0F5'][k%3])).join(''),sprint:[[-40,-380],[70,-310],[-48,-225],[92,-180]].map(([x,y],k)=>plP(x,y,.9,['#FFD23F','#FF8A5C'][k%2])).join('')}
});
