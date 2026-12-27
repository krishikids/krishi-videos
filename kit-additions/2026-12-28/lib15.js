// 28 Dec 2026: small helpers. zz3 = sleeping letters, bk = blink, mamaReach = Mama's hand to a point on screen (like papaReach)
const bkk=(t,o=.4)=>((t*.43+o)%1)<.05;
const ztext=(u,x,y,n=3)=>{let o='';for(let k=0;k<n;k++){const q=((u*.55+k/n)%1);o+=`<text x="${x+q*100+Math.sin(q*9)*12}" y="${y-q*200}" font-family="Fredoka" font-weight="700" font-size="${42+q*46}" fill="#FFF9EA" stroke="#1d1013" stroke-width="13" paint-order="stroke" stroke-linejoin="round" opacity="${Math.min(1,(1-q)*2)}">Z</text>`}return o};
function mamaReach(p,side,tx,ty,bend=1){const s=p.s||.8,d=side==='R'?1:-1;let lx=(tx-p.x)/s*d,ly=(ty-(p.y-(p.jump||0)))/s;const sx=118,sy=-1015,A=185,B=165;let dx=lx-sx,dy=ly-sy,L=Math.hypot(dx,dy);const m=A+B-1;if(L>m){dx*=m/L;dy*=m/L;L=m}
 const base=Math.atan2(dx,dy),c=(A*A+L*L-B*B)/(2*A*L),off=Math.acos(Math.max(-1,Math.min(1,c)))*bend;const a=base+off,ex=sx+Math.sin(a)*A,ey=sy+Math.cos(a)*A,b=Math.atan2(sx+dx-ex,sy+dy-ey);
 return side==='R'?{aR:a*180/Math.PI,bR:b*180/Math.PI}:{aL:a*180/Math.PI,bL:b*180/Math.PI}}
