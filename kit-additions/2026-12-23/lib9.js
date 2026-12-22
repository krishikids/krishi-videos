// 23 Dec 2026: palmS(q, 'N'|'F') = screen position of Krishi's near/far palm in side view (same maths as krishiS), so props can follow her hand.
function palmS(p,side='N'){const q={...SREST,...p},{X,Y,S,dir,ta,hN,kN,hF,kF,jump}=q;const K=1.062,THI=175,SHN=170,UA=150,FA=125;const si=a=>Math.sin(rad(a)),co=a=>Math.cos(rad(a));
 const sh=[-8*co(ta)+425*si(ta),-425*co(ta)-8*si(ta)];const foot=(h,k,f)=>{const a=h-k,ky=co(h)*THI,ay=ky+co(a)*SHN,fr=f;return {ky:ky+58,ay,low:ay+Math.max(co(fr)*78,co(fr)*78+si(fr)*110,si(-fr)*60+co(fr)*70)}};
 const A=foot(hN,kN,q.fN),B=foot(hF,kF,q.fF);let low=Math.max(A.low,B.low,A.ky,B.ky,102);const k1=S*K,ox=X,oy=Y-low*k1-jump;
 const a=q['a'+side],b=q['b'+side];const fx=sh[0]+si(a)*UA+si(b)*FA,fy=sh[1]+co(a)*UA+co(b)*FA;
 const r=q.rot||0,c=Math.cos(rad(r)),s=Math.sin(rad(r)),lx=fx*k1*dir,ly=fy*k1;return [ox+lx*c-ly*s,oy+lx*s+ly*c]}
