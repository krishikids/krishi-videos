// thumbnail for KR-LF-003 (render one still with the kit, then scale to 1280 x 720)
const thumbShots=[{bg:'living',deco:3,d:2,vo:[],sfx:[],act:7,cam:{z:[1,1],x:[960,960],y:[540,540]}}];
function drawThumb(t,s,u){let o=livingBG(s,t,u);
 o+=mama({x:1640,y:GY+330,s:.75,aL:150,bL:230,aR:150,bR:230,oh:true,gx:-14});
 o+=krishi2({X:640,Y:GY+250,S:.62,aL:130,bL:165,aR:130,bR:165,happyEyes:true,laugh:true,hL:6,hR:6,tilt:-6});
 o+=tableK(1200,GY-60,560,'#B68CFF')+cakeD(1200,GY-62,1.3,{cream:1,face:1,candles:3,lit:1},t,u);
 o+=confetti(.9,960,-80);
 o+=`<text x="960" y="170" text-anchor="middle" font-family="Poppins, sans-serif" font-weight="800" font-size="150" fill="#FFE35A" stroke="#2E3566" stroke-width="26" paint-order="stroke" stroke-linejoin="round">Surprise for Mama!</text>`;
 return o}
