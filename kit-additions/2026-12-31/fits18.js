// NEW OUTFITS, 31 Dec 2026 run (KG-021, KG-022). Clothes only: Krishi's face, hair, skin and body never change.
const chP=(x,y,s=1)=>`<g transform="translate(${x} ${y}) scale(${s})"><path d="M-14 8 Q-8 -24 8 -32 Q18 -14 18 10" fill="none" stroke="#2E8B47" stroke-width="6" stroke-linecap="round"/><path d="M8 -32 q22 -10 30 6 q-18 10 -30 -6 Z" fill="#3FAE5A"/><circle cx="-15" cy="15" r="15" fill="#E8324A"/><circle cx="18" cy="17" r="15" fill="#E8324A"/><circle cx="-20" cy="10" r="4.5" fill="#FFB3BE"/><circle cx="13" cy="12" r="4.5" fill="#FFB3BE"/></g>`;
const caP=(x,y,s=1,r=18)=>`<g transform="translate(${x} ${y}) rotate(${r}) scale(${s})"><path d="M0 -20 C-20 -44 -22 -30 -12 -18 M0 -20 C0 -52 6 -46 4 -20 M2 -20 C22 -44 24 -28 12 -18" fill="none" stroke="#2E8B47" stroke-width="7" stroke-linecap="round"/><path d="M-17 -16 Q0 -28 17 -16 Q14 18 0 36 Q-14 18 -17 -16 Z" fill="#FF8A2B"/><path d="M-10 -4 h10 M0 10 h8" stroke="#D9651A" stroke-width="4" stroke-linecap="round"/></g>`;
Object.assign(FITS,{
 // cherry: white tee with red cherries, emerald collar and shorts (KG-021, the concert)
 cherry:{top:'#FFFDF6',sleeve:'#FFFDF6',collar:'#17936A',bottom:'#17936A',print:[[405,695],[540,742],[668,690],[352,822],[482,870],[618,832],[730,880],[738,762]].map(([x,y])=>chP(x,y)).join(''),sprint:[[-40,-380],[70,-310],[-48,-225],[92,-180]].map(([x,y])=>chP(x,y,.9)).join('')},
 // carrot: lavender tee with carrots, leaf-green collar and shorts (KG-022, the sleeping foot)
 carrot:{top:'#CDB8FA',sleeve:'#CDB8FA',collar:'#4FA83D',bottom:'#4FA83D',print:[[405,690],[540,742],[665,680],[352,822],[482,880],[615,836],[728,882],[742,760]].map(([x,y],k)=>caP(x,y,1,k%2?-20:18)).join(''),sprint:[[-40,-380],[70,-310],[-48,-225],[92,-180]].map(([x,y])=>caP(x,y,.9)).join('')}
});
