// Papa arm IK: params so his hand reaches screen point (tx,ty). side 'R' (screen right) or 'L'. bend 1/-1 = elbow out/in.
function papaReach(p,side,tx,ty,bend=1){const s=p.s||.8,d=side==='R'?1:-1;let lx=(tx-p.x)/s*d,ly=(ty-(p.y-(p.jump||0)))/s;const sx=138,sy=-1010,A=190,B=170;let dx=lx-sx,dy=ly-sy,L=Math.hypot(dx,dy);const m=A+B-1;if(L>m){dx*=m/L;dy*=m/L;L=m}
 const base=Math.atan2(dx,dy),c=(A*A+L*L-B*B)/(2*A*L),off=Math.acos(Math.max(-1,Math.min(1,c)))*bend;const a=base+off,ex=sx+Math.sin(a)*A,ey=sy+Math.cos(a)*A,b=Math.atan2(sx+dx-ex,sy+dy-ey);
 return side==='R'?{aR:a*180/PI,bR:b*180/PI}:{aL:a*180/PI,bL:b*180/PI}}
function papaHand(p,side){const s=p.s||.8,d=side==='R'?1:-1,a=rad(p['a'+side]??12),b=rad(p['b'+side]??6);return [p.x+d*(138+Math.sin(a)*190+Math.sin(b)*170)*s,p.y-(p.jump||0)+(-1010+Math.cos(a)*190+Math.cos(b)*170)*s]}
