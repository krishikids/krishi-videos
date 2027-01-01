// NEW OUTFITS, 1 Jan 2027 run (KG-023, KG-024). Clothes only: Krishi's face, hair, skin and body never change.
const toP=(x,y,s=1,r=0)=>`<g transform="translate(${x} ${y}) rotate(${r}) scale(${s})"><path d="M-11 0 Q-14 22 -12 30 Q0 38 12 30 Q14 22 11 0 Z" fill="#fff" stroke="#E9B400" stroke-width="3"/><path d="M-32 4 C-32 -26 -14 -36 0 -36 C14 -36 32 -26 32 4 Q0 14 -32 4 Z" fill="#E8324A"/><circle cx="-13" cy="-10" r="6" fill="#fff"/><circle cx="12" cy="-16" r="7" fill="#fff"/><circle cx="8" cy="1" r="4.5" fill="#fff"/></g>`;
const buP=(x,y,r)=>`<circle cx="${x}" cy="${y}" r="${r}" fill="#D7FFE9" opacity=".92"/><path d="M${x-r*.55} ${y-r*.1} A${r*.56} ${r*.56} 0 0 1 ${x-r*.05} ${y-r*.56}" fill="none" stroke="#18A86B" stroke-width="${r*.2}" stroke-linecap="round"/>`;
Object.assign(FITS,{
 // toad: sunny yellow tee with red toadstools, cobalt collar and shorts (KG-023, the tent)
 toad:{top:'#FFD52E',sleeve:'#FFD52E',collar:'#2E5BD8',bottom:'#2E5BD8',print:[[405,700],[540,748],[668,692],[350,826],[482,876],[618,834],[732,882],[742,762]].map(([x,y],k)=>toP(x,y,1,k%2?12:-10)).join(''),sprint:[[-40,-380],[70,-310],[-48,-225],[92,-180]].map(([x,y])=>toP(x,y,.9)).join('')},
 // bubble: emerald tee with pale soap bubbles, tangerine collar and shorts (KG-024, the laundry)
 bubble:{top:'#18A86B',sleeve:'#18A86B',collar:'#FF8A2B',bottom:'#FF8A2B',print:[[400,690,24],[470,760,14],[560,720,28],[668,680,18],[350,820,18],[455,872,28],[580,840,16],[660,880,24],[736,800,20],[750,890,12]].map(([x,y,r])=>buP(x,y,r)).join(''),sprint:[[-40,-380,20],[70,-310,24],[-48,-225,16],[92,-180,22]].map(([x,y,r])=>buP(x,y,r)).join('')}
});
