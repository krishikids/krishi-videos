// NEW OUTFITS, 28 Dec 2026 run (KG-015, KG-016). Clothes only: Krishi's face, hair, skin and body never change.
const rdP=(x,y,s,c)=>`<path transform="translate(${x} ${y}) scale(${s})" d="M0 26 C-20 26 -24 6 -16 -8 L0 -36 L16 -8 C24 6 20 26 0 26 Z" fill="${c}"/>`;
const suP=(x,y,s)=>`<g transform="translate(${x} ${y}) scale(${s})">${[0,45,90,135,180,225,270,315].map(a=>`<path transform="rotate(${a})" d="M-7 -28 L0 -44 L7 -28 Z" fill="#FFD23F"/>`).join('')}<circle r="22" fill="#FFD23F"/></g>`;
Object.assign(FITS,{
 // drizzle: coral-red tee with white raindrops, deep navy shorts (KG-015, muddy pond)
 drizzle:{top:'#FF5F57',sleeve:'#FF5F57',collar:'#FFF6E3',bottom:'#2B3F87',print:[[400,680],[525,745],[655,672],[352,820],[475,868],[610,842],[728,880],[735,760]].map(([x,y])=>rdP(x,y,1,'#fff')).join(''),sprint:[[-40,-380],[70,-310],[-50,-225],[90,-180]].map(([x,y])=>rdP(x,y,.95,'#fff')).join('')},
 // sunny: sky-blue tee with little yellow suns, tangerine shorts (KG-016, balcony)
 sunny:{top:'#4FB4F2',sleeve:'#4FB4F2',collar:'#FFF6E3',bottom:'#FF8A2B',print:[[405,690],[535,760],[660,680],[355,830],[485,885],[620,850],[735,885],[742,765]].map(([x,y])=>suP(x,y,.95)).join(''),sprint:[[-40,-380],[72,-310],[-48,-225],[92,-180]].map(([x,y])=>suP(x,y,.85)).join('')}
});
