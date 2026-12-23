// thumbnail for KR-LF-004 (render one still with the kit, then scale to 1280 x 720)
const thumbShots=[{bg:'yard',d:2,vo:[],sfx:[],act:5,cam:{z:[1,1],x:[960,960],y:[540,540]}}];
function drawThumb(t,s,u){let o=yardBG(s,t,u);
 o+=`<g transform="translate(1600 380) scale(1.25) translate(-1600 -380)">${teddyD(1600,640,.9,{clean:1,armL:10,armR:-10})}${pegD(1556,384,'#FF8FB8')}${pegD(1644,384,'#FF8FB8')}</g>`;
 for(let k=0;k<12;k++)o+=star(1600+Math.cos(k*.52)*300,520+Math.sin(k*.52)*260,18+(k%3)*6,k*20,['#FFD23F','#fff','#FF8FB8'][k%3]);
 o+=krishi2({X:620,Y:GY+300,S:.66,aL:150,bL:200,aR:120,bR:120,hL:6,hR:6,laugh:true,gx:14,gy:-8,tilt:-6});
 o+=`<text x="1180" y="165" text-anchor="middle" font-family="Poppins, sans-serif" font-weight="800" font-size="150" fill="#FFE35A" stroke="#2E3566" stroke-width="26" paint-order="stroke" stroke-linejoin="round">Lost Teddy!</text>`;
 return o}
