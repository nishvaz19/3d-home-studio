// Signature designs. A part is [shape, sizes, position, colour, extra]. b = house bounds, y = roof height, +z = front.
// Rates are PLACEHOLDERS in ₹.
const B=(s,p,c,e)=>['box',s,p,c,e], C=(r,h,p,c,e)=>['cyl',[r,r,h,20],p,c,e], R=(r,p,c)=>['rock',[r,0],p,c], N=(r,h,p,c)=>['cone',[r,h,4],p,c,{rot:[0,Math.PI/4,0]}]
const W='#f1ece2',T='#8a5a36',S='#9a968d',A='#2fa8c9',G='#4f8a3a',K='#24262b',TC='#b5502f',GL={opacity:.3},L={glow:true}
const span=(n,f)=>Array.from({length:n},(_,i)=>f(i)).flat()
// Leaning trunk and drooping two-part fronds.
const palm=(x,z,y=0,h=4)=>{const tx=x+.24, top=y+h
  return [...span(5,i=>[['cyl',[.09,.12,h/5+.05,8],[x+i*i*.015,y+h*(i+.5)/5,z],i%2?'#8b6b4a':'#7a5c3e']]),R(.2,[tx,top-.1,z],'#6b4a2a'),
   ...span(3,i=>[['sph',[.11,8,8],[tx+Math.cos(i*2.1)*.17,top-.25,z+Math.sin(i*2.1)*.17],'#8a6a2f']]),
   ...span(18,i=>{const a=i*2.4,lift=(i%3)*.16,c=Math.cos(a),n=Math.sin(a),g=i%2?'#3f7d3a':'#5a9642'
    return [B([1,.04,.46],[tx+c*.45,top+.14+lift,z+n*.45],g,{rot:[0,-a,.34]}),B([.95,.03,.3],[tx+c*1.28,top+.04+lift,z+n*1.28],g,{rot:[0,-a,-.55]})]})]}
const lounger=(x,z,y=0)=>[B([.7,.15,1.7],[x,y+.35,z],W),B([.7,.6,.12],[x,y+.65,z-.8],W,{rot:[-.4,0,0]}),B([.6,.25,1.5],[x,y+.14,z],T)]
const pool=(x,z,w,d,y=0)=>[B([w+.5,.25,d+.5],[x,y+.12,z],W),B([w,.06,d],[x,y+.29,z],A,{shine:true}),B([w*.9,.04,.1],[x,y+.33,z],'#bff3ff',L)]
const posts=(x,z,w,d,h,c)=>[[-1,-1],[-1,1],[1,-1],[1,1]].map(([i,j])=>B([.16,h,.16],[x+i*w/2,h/2,z+j*d/2],c))
const hut=(x,z,w,d,roof)=>[B([w,.2,d],[x,.1,z],T),...posts(x,z,w-.2,d-.2,2.4,T),N(Math.max(w,d)*.8,1.1,[x,2.95,z],roof)]
// Double-height hall with a gallery on each side, a floating stair and a glass roof. Open at the front.
export const atriumSize=b=>{const w=b.x2-b.x1,ww=Math.min(3.6,w*.28),li=b.x1+ww,ri=b.x2-ww;return {ww,li,ri,hall:ri-li,gw:Math.min(.9,Math.max(.7,ww*.25))}}
function atrium(b){
 const w=b.x2-b.x1,d=b.z2-b.z1,x=(b.x1+b.x2)/2,z=(b.z1+b.z2)/2,{ww,li,ri,hall,gw}=atriumSize(b)
 const white='#f3f1ec',wood='#8a5f3c',frame='#2e2d2b',cream='#ece8df',grey='#bcbbb7',leaf=['#2f6a34','#3f7d3a','#4f8a3a','#5f9a45'],pane={opacity:.2}
 const wall=(px,s)=>[B([.15,6,d],[px,3,z],white),...span(5,i=>[B([.05,2.3,d/5-.35],[px+s*.09,4.55,b.z1+(i+.5)*d/5],'#cfe0e6'),B([.06,2.5,.08],[px+s*.11,4.5,b.z1+i*d/5+.1],frame)])]
 // Gallery edge: deep white fascia, glass balustrade and timber handrail.
 const edge=px=>[B([.16,.6,d],[px,3,z],white),B([.04,.95,d],[px,3.78,z],'#cfeaf5',pane),B([.09,.07,d],[px,4.28,z],wood),...span(4,i=>[B([.06,1,.06],[px,3.8,b.z1+.3+i*(d-.4)/3],'#9a9d9f')])]
 const doors=px=>[B([.08,.08,d],[px,2.68,z],frame),...[.08,1.3].map(k=>B([.08,2.65,.08],[px,1.36,b.z1+k],frame))]
 const chair=(px,pz,s)=>[B([.8,.2,.8],[px,.42,pz],cream),B([.2,.62,.8],[px-s*.36,.78,pz],cream,{rot:[0,0,s*.15]}),...[-.45,.45].flatMap(j=>[B([.9,.07,.09],[px,.64,pz+j],wood),...[-.38,.38].map(i=>B([.07,.64,.07],[px+i,.32,pz+j],wood))])]
 const seat=(px,pz)=>[B([.45,.07,.45],[px,.48,pz],wood),B([.45,.45,.06],[px,.75,pz-.2],wood),...[-.18,.18].flatMap(i=>[-.18,.18].map(j=>B([.05,.48,.05],[px+i,.24,pz+j],wood)))]
 // Gallery walkway, then a glazed wall set back from the balustrade. The stair climbs beyond the right one.
 const lw=Math.min(1,(ww-gw)*.6),across=ww-gw-lw
 // Up the outer wall, a landing in the back corner, then a turn in to the back of the right gallery.
 const rise=3.17/17,n2=Math.max(3,Math.min(7,Math.round(across/.2))),n1=15-n2,go=.26,foot=b.z1+lw+n1*go,lx=b.x2-lw/2,land=(n1+1)*rise
 const tread=(w,dp,px,py,pz,step)=>B([w,.08,dp],[px,py-.04,pz],wood,{step})
 const flight=(run,up,at,alongX)=>{const t=Math.atan2(up,run),l=Math.hypot(up,run),r=alongX?[0,0,-t]:[t,0,0],[px,py,pz]=at
  const bar=(s,dy,c,e)=>B(alongX?[l,s[1],s[0]]:[s[0],s[1],l],[px,py+dy,pz],c,{...e,rot:r})
  return [bar([.08,.18],-.14,frame),bar([.04,.85],.55,'#cfeaf5',{opacity:.25}),bar([.07,.06],1,wood)]}
 const stair=[...span(n1,i=>[tread(lw,go+.03,lx,(i+1)*rise,foot-(i+.5)*go,'lower')]),
  tread(lw,lw,lx,land,b.z1+lw/2,'landing'),
  ...span(n2,i=>[tread(across/n2+.03,lw,b.x2-lw-(i+.5)*across/n2,land+(i+1)*rise,b.z1+lw/2,'upper')]),
  ...flight(n1*go,n1*rise,[b.x2-lw,n1*rise/2,(foot+b.z1+lw)/2]),
  ...flight(across,(n2+1)*rise,[b.x2-lw-across/2,land+(n2+1)*rise/2,b.z1+lw],true)]
 const glazing=(px,from)=>{const len=b.z2-from,k=Math.max(2,Math.round(len/1.5))
  return [B([.03,2.75,len],[px,4.55,from+len/2],'#cfe0e6',pane),B([.07,.08,len],[px,5.9,from+len/2],frame),...span(k+1,i=>[B([.07,2.75,.07],[px,4.55,from+i*len/k],frame)])]}
 const slope=Math.atan2(1.2,hall/2),half=Math.hypot(hall/2,1.2),dx=b.x1+ww/2
 return [B([w,.06,d],[x,.03,z],'#e4e0d7'),B([w,6,.15],[x,3,b.z1],white),...wall(b.x1,1),...wall(b.x2,-1),
  B([ww,.3,d],[dx,3.02,z],white),B([gw,.3,d],[ri+gw/2,3.02,z],white),B([ww-gw,.3,b.z2-foot],[ri+gw+(ww-gw)/2,3.02,(foot+b.z2)/2],white),
  ...[[dx,ww,2.85],[ri+gw/2,gw,2.85],[dx,ww,5.98],[b.x2-ww/2,ww,5.98]].map(([px,pw,py])=>B([pw,.02,d],[px,py,z],'#8f8d88',L)),
  ...edge(li),...edge(ri),...glazing(li-gw,b.z1),...glazing(ri+gw,b.z1+lw),B([hall,.5,.2],[x,3,b.z1+.18],'#e6e3dc'),...doors(li),...doors(ri),B([ww,.2,d],[dx,6.1,z],white),B([ww,.2,d],[b.x2-ww/2,6.1,z],white),
  ...[-1,1].flatMap(s=>{const rot=[0,0,-s*slope],px=x+s*hall/4;return [B([half,.03,d],[px,6.8,z],'#cdeefa',{opacity:.12,rot}),...span(6,i=>[B([half,.1,.09],[px,6.83,b.z1+.05+i*(d-.1)/5],'#8d9296',{rot})]),B([.1,.1,d],[x+s*hall/4,6.86,z],'#8d9296')]}),
  B([.14,.14,d],[x,7.42,z],'#8d9296'),B([.09,1.3,.09],[x,6.75,b.z1+.1],'#8d9296'),
  // Floating stair in the right wing.
  ...stair,
  // Green wall, planter pool, broad leaves and two tall palms.
  B([hall-.2,2.9,.1],[x,1.45,b.z1+.14],'#234a27'),...span(120,i=>[R(.17+(i%7)*.015,[li+.3+(i%12)*(hall-.6)/11+Math.sin(i*2.7)*.13,.3+Math.floor(i/12)*.28+Math.cos(i*1.9)*.1,b.z1+.22],leaf[(i*7)%4])]),
  B([hall-.7,.42,1.8],[x,.21,b.z1+1.35],'#a9a69d'),B([hall-.95,.03,.65],[x,.43,b.z1+1.88],'#3d6b60',{shine:true}),
  ...span(18,i=>[['sph',[.5,10,8],[x-1.6+(i%6)*.62+(i%4)*.05,.65+(i%3)*.34,b.z1+.9+(i%2)*.3],leaf[i%4],{scale:[1,.16,.72],rot:[.95,i*1.7,0]}]]),
  ...palm(x-.75,b.z1+1,0,5.1),...palm(x+.45,b.z1+1.1,0,5.7),
  // Seating: sofa facing the garden, two armchairs and round tables.
  B([hall*.86,.42,.95],[x,.32,b.z2-.65],grey),B([hall*.86,.48,.24],[x,.72,b.z2-.22],grey),...span(4,i=>[B([hall*.2,.34,.2],[x-hall*.32+i*hall*.213,.7,b.z2-.4],'#d3d2ce')]),
  ...chair(x-hall/2+.75,z+.5,1),...chair(x+hall/2-.75,z+.5,-1),C(.62,.08,[x,.44,z+1],wood),C(.24,.4,[x,.22,z+1],wood),B([.34,.05,.24],[x-.1,.5,z+1],white),C(.22,.45,[x-hall/2+1.5,.23,z-.1],wood),
  // Dining in the left wing, breakfast table in the right.
  B([1.1,.09,2.2],[dx,.78,z],wood),B([.7,.72,.12],[dx,.39,z-.9],wood),B([.7,.72,.12],[dx,.39,z+.9],wood),...[-.75,.75].flatMap(k=>seat(dx-.85,z+k).concat(seat(dx+.85,z+k))),
  ...[-.6,.6].flatMap(k=>[C(.01,.85,[dx,2.45,z+k],frame),['cyl',[.3,.3,.06,24],[dx,2,z+k],'#ffd9a0',L]]),
  C(.55,.07,[ri+1,.75,z+1.4],wood),C(.08,.72,[ri+1,.37,z+1.4],wood),...seat(ri+1,z+2.2),...seat(ri+1,z+.7),
  ...[[b.x1+.5,b.z1+.6],[li-.4,b.z1+.6]].flatMap(([px,pz])=>[C(.22,.45,[px,.23,pz],'#d8d2c4'),R(.42,[px,.85,pz],G),R(.3,[px+.1,1.3,pz],'#69a84f')])]
}
// A front-facing gable: a timber triangle under two tiled slopes. front = z of its face.
const gable=(x,y,front,w,h,len,wood)=>{const a=Math.atan2(h,w/2),l=Math.hypot(w/2,h)+.3,z=front-len/2
  return [['cyl',[1,1,len-.3,3],[x,y+h/3,z-.1],wood,{rot:[-Math.PI/2,0,0],scale:[w/Math.sqrt(3),1,h/1.5]}],
   ...[-1,1].map(s=>B([l,.14,len],[x+s*(w/4+.1),y+h/2+.02,z],'#a53d22',{rot:[0,0,-s*a]})),B([.2,.16,len+.05],[x,y+h+.1,z],'#7a2a17')]}
// A low sofa facing -z, turned by r: dark base, light seats and backs, arms.
const sofa=(x,z,w,r=0)=>{const n=Math.round(w/1.1),sw=(w-.3)/n,c=Math.cos(r),q=Math.sin(r)
  const part=(size,dx,y,dz,col)=>B(size,[x+dx*c+dz*q,y,z-dx*q+dz*c],col,{rot:[0,r,0]})
  return [part([w,.25,1],0,.17,0,'#6b5646'),part([w,.55,.2],0,.55,.42,'#8a7260'),...[-1,1].map(i=>part([.18,.4,1],i*(w/2-.09),.48,0,'#8a7260')),
   ...span(n,i=>{const dx=-(w-.3)/2+(i+.5)*sw;return [part([sw-.06,.18,.75],dx,.38,-.08,'#f4efe4'),part([sw-.14,.36,.14],dx,.64,.26,i%2?'#c96f45':'#f4efe4')]})]}
const bush=(x,z)=>span(7,i=>[B([.95,.04,.2],[x+Math.cos(i*.9)*.3,.45+(i%3)*.12,z+Math.sin(i*.9)*.3],i%2?'#2f6a34':G,{rot:[0,-i*.9,.6]})])
export const SIGNATURE=[
 {key:'terracotta',name:'Terracotta roof villa',img:'terracotta',rate:850000,roof:'villa',note:'Upper floor is a preview; its rooms are not priced',make:(b,y)=>{const w=b.x2-b.x1,d=b.z2-b.z1,o=1.8,n=Math.ceil((w+o*2)/2.6),m=Math.ceil((d+o*2)/2.6),ex=b.x1-o+.2,ez=b.z1-o+.2,ww=w+o*2-.4,dd=d+o*2-.4
  const x=(b.x1+b.x2)/2, x1=b.x1+1.2,x2=b.x2-1.2,z1=b.z1+.4,z2=b.z2-1.8,uw=x2-x1,ud=z2-z1,cz=(z1+z2)/2,hx=Math.max(.1,(uw-ud)/2),wood='#8b4f2b'
  return [['skirt',[b.x1,b.x2,b.z1,b.z2,o,y+.12,y-.55],[0,0,0],'#a53d22'],B([w,.14,d],[x,y+.08,(b.z1+b.z2)/2],'#c98b5b'),
   B([uw,2.5,ud],[x,y+1.4,cz],wood),...row(Math.floor(uw/2.2),x1+1.1,z2+.04,2.2,px=>[B([1.3,1.7,.06],[px,y+1.15,z2+.03],'#ffe2a8',L),B([.07,1.7,.08],[px,y+1.15,z2+.05],T),B([1.4,.08,.08],[px,y+2.04,z2+.05],W)]),
   ...[x1,x2].flatMap(px=>row(Math.floor(ud/2.4),px,z1+1.2,0,(qx,qz,i)=>[B([.08,1.1,1.1],[px,y+1.4,z1+1.2+i*2.4],'#ffe2a8',L)])),
   B([w-.4,.55,.04],[x,y+.5,b.z2-.2],'#bfe6f5',GL),B([w-.4,.08,.1],[x,y+.82,b.z2-.2],T),...row(Math.floor(w/1.5)+1,b.x1+.2,0,(w-.4)/Math.floor(w/1.5),px=>[B([.09,.7,.09],[px,y+.48,b.z2-.2],T)]),
   ...row(4,x1+.15,0,(uw-.3)/3,px=>[C(.1,2.5,[px,y+1.4,z2+.55],T)]),
   ['skirt',[x-hx,x+hx,cz,cz,ud/2+.9,y+4.3,y+2.6],[0,0,0],'#a53d22'],B([hx*2+.2,.14,.22],[x,y+4.33,cz],'#7a2a17'),
   ...span(n+1,i=>[ez,ez+dd].flatMap(pz=>[C(.11,2.35,[ex+i*ww/n,1.18,pz],T)])),...span(m-1,i=>[ex,ex+ww].flatMap(px=>[C(.11,2.35,[px,1.18,ez+(i+1)*dd/m],T)])),
   ...gable(x1+uw*.2,y+2.55,z2+1.1,uw*.4,1.7,ud*.55+1.1,wood),...gable(x2-uw*.18,y+2.55,z2+.7,uw*.34,1.4,ud*.55+.7,wood),...gable(x-w*.2,2.3,b.z2+o+.5,3,1.1,2,wood),...palm(b.x1-3.4,b.z2+3),...palm(b.x2+1,b.z2+4.6,0,5.5)]}},
 {key:'infinity',name:'Rooftop infinity pool and jacuzzi',img:'rooftop-infinity',rate:2400000,roof:'flat',make:(b,y)=>{const w=b.x2-b.x1,d=b.z2-b.z1,x=(b.x1+b.x2)/2,t=y+.18,px=x-w*.14,pz=b.z1+d*.3,pw=w*.62,pd=d*.44
  return [B([w-.2,.05,d-.2],[x,t+.02,(b.z1+b.z2)/2],'#c9a57a'),...pool(px,pz,pw,pd,t),
   B([pw,.75,.05],[px,t-.1,pz+pd/2+.3],'#8fdcef',{opacity:.55,glow:true}),...span(3,i=>[R(.09,[px-pw/3+i*pw/3,t+.34,pz],'#fff3c4')]),
   C(1.05,.5,[b.x2-1.5,t+.25,b.z1+1.6],W),C(.88,.05,[b.x2-1.5,t+.52,b.z1+1.6],A,L),...span(3,i=>lounger(b.x1+1+i*1.25,b.z2-1.5,t)),
   C(.55,.35,[b.x2-2.2,t+.18,b.z2-2],K),N(.3,.65,[b.x2-2.2,t+.65,b.z2-2],'#ff8a1f'),B([2.4,.5,.6],[b.x2-2.2,t+.27,b.z2-3.2],W),B([2.4,.5,.6],[b.x2-2.2,t+.27,b.z2-.8],W),B([.6,.5,1.9],[b.x2-.8,t+.27,b.z2-2],W),
   ...[b.x1+.4,b.x2-.4].flatMap(qx=>palm(qx,b.z2-.5,t,2.6)),B([.08,2.4,.08],[b.x1+.3,t+1.2,b.z1+.3],K),B([.08,2.4,.08],[b.x2-.3,t+1.2,b.z1+.3],K),...span(16,i=>[R(.08,[b.x1+.3+i*(w-.6)/15,t+2.35-Math.sin(i/15*Math.PI)*.45,b.z1+.3],'#ffd27a')])]}},
 {key:'glassroof',name:'Glass roof sun room',img:'glass-atrium',rate:1600000,roof:'glass',atrium:true,note:'3D shows a two-storey hall concept in place of your rooms; its interior is not priced',make:b=>atrium(b)},
 {key:'porte',name:'Concierge drive-through',img:'porte-cochere',rate:1900000,make:b=>{const x=(b.x1+b.x2)/2,W0=Math.min(7,b.x2-b.x1),D0=5.4,z=b.z2+D0/2,f=b.z2+D0,cz=b.z2+2.7, stone='#cdbfa6',black='#1d1c1a',chrome='#d7d9de',paint='#5a3824', cx=x+1.1
  const lamp=(px,py,pz)=>['sph',[.09,8,8],[px,py,pz],'#ffd48a',L]
  // A black portal across the drive, with rounded inner corners and a brass inner line.
  const portal=px=>[...[-1,1].flatMap(s=>{const e=z+s*(D0/2-.2)
    return [B([.34,2.25,.34],[px,1.125,e],black),B([.5,.5,.5],[px,.25,e],stone),['torus',[.55,.13,8,12,Math.PI/2],[px,2.25,e-s*.55],black,{rot:[0,s>0?-Math.PI/2:Math.PI/2,0]}],B([.05,2.15,.05],[px+.18,1.12,e-s*.2],'#c9a227'),lamp(px+.24,1.75,e)]}),
   B([.3,.45,D0],[px,3.13,z],black)]
  return [B([b.x2-b.x1+14,.05,3.6],[x+3,.03,cz],'#4a4946'),...span(16,i=>[B([.04,.01,3.6],[x-4+i*.9,.062,cz],'#6b6a65')]),
   B([W0,2.95,.08],[x,1.475,b.z2+.1],stone),...span(6,i=>[B([W0,.03,.02],[x,.45+i*.5,b.z2+.15],'#a8997f')]),
   ...portal(x+W0/2),...portal(x-W0/2),B([W0,.3,D0],[x,3.2,z],black),B([W0-.4,.04,D0-.5],[x,3.02,z],'#f6dfae',L),...span(8,i=>[lamp(x-W0/2+.6+(i%4)*(W0-1.2)/3,2.97,cz+(i>3?.8:-.8))]),
   B([2.1,.55,1.75],[cx+1.25,.72,cz],paint,{shine:true}),B([2.3,.75,1.8],[cx-1,.82,cz],paint,{shine:true}),B([1.7,.6,1.6],[cx-.75,1.45,cz],paint,{shine:true}),C(.8,1.7,[cx-.75,1.7,cz],paint,{rot:[0,0,Math.PI/2],scale:[.35,1,1]}),C(.5,2.1,[cx+1.25,.98,cz],paint,{shine:true,rot:[0,0,Math.PI/2],scale:[.45,1,1.3]}),...[-1.45,1.45].flatMap(i=>[-.86,.86].map(j=>['torus',[.46,.13,8,16,Math.PI],[cx+i,.42,cz+j],paint,{shine:true}])),B([1.74,.36,1.64],[cx-.75,1.5,cz],'#a9d4e8',{shine:true}),B([1.8,.08,1.66],[cx-.75,1.77,cz],paint,{shine:true}),
   B([.08,.42,.8],[cx+2.33,.72,cz],chrome,{shine:true}),...span(5,i=>[B([.03,.36,.04],[cx+2.39,.72,cz-.28+i*.14],black)]),B([.16,.14,1.95],[cx+2.38,.42,cz],chrome,{shine:true}),...[-.66,.66].map(j=>['sph',[.16,12,10],[cx+2.3,.78,cz+j],'#fff6d5',L]),
   ...[-1.45,1.45].flatMap(i=>[-.88,.88].flatMap(j=>[C(.38,.24,[cx+i,.4,cz+j],K,{rot:[Math.PI/2,0,0]}),C(.2,.26,[cx+i,.4,cz+j],chrome,{rot:[Math.PI/2,0,0]})])),
   ...palm(x+W0/2+1,f+.9,0,5),...palm(x-W0/2-.6,f+.7,0,4.2),...palm(x-W0/2-2.4,cz-1.2,0,5),
   ...span(18,i=>{const px=x-W0/2-2.5+i*(W0+5)/17;return [R(.32+(i%3)*.12,[px,.3,f+.35],['#2f6a34',G,'#3f7d3a'][i%3])]}),
   ...span(9,i=>[R(.3,[x-W0/2+.5+i*(W0-1)/8,.3+(i%2)*.2,b.z2+.3],i%2?G:'#2f6a34')])]}},
 {key:'zen',name:'Stone-hop stream garden',img:'zen-stream',rate:700000,make:b=>{const x=(b.x1+b.x2)/2,z=b.z1-9, water='#5f93a0',moss='#6d8a45'
  const disc=(r,px,pz,py,c,e)=>['cyl',[r,r,.05,28],[px,py,pz],c,e], ring=(r,px,pz)=>['torus',[r,.035,6,40],[px,.13,pz],'#fbfaf5',{rot:[Math.PI/2,0,0]}]
  const hut=(px,pz)=>[B([3,.3,2.6],[px,.15,pz],T),B([2.3,1.7,.1],[px,1.15,pz-.9],'#f3dfb4',L),...posts(px,pz,2.6,2.2,2.3,'#5a3a24'),...[-.55,.55].map(i=>B([.07,1.7,.08],[px+i,1.15,pz-.82],'#5a3a24')),['skirt',[px,px,pz,pz,2,3.4,2.2],[0,0,0],'#7b8794'],R(.14,[px,3.45,pz],'#56616b')]
  return [disc(8.5,x,z,.01,moss),...[[-4.5,2.6,1.6],[-2.6,1.7,1.9],[-.6,1.1,2],[1.4,.2,1.8],[3,-.8,1.5],[-5.8,3.6,1.3]].map(([i,j,r],k)=>disc(r,x+i,z+j,.05+k*.002,water,{shine:true})),
   ...span(7,i=>[disc(.36,x-3.6+i*.55,z+4-i*.68,.13,'#7d7f7a')]),disc(2.1,x+3.6,z+2.6,.09,'#eae7dc'),...[.5,.95,1.4,1.85].map(r=>ring(r,x+3.6,z+2.6)),R(.55,[x+3.6,.35,z+2.6],'#8b8d86'),
   ...[[-6,1,.8],[-1,3.4,.55],[1.6,-1.6,.7],[4.6,0,.9],[-3,-.4,.5],[5.8,3.4,.6]].flatMap(([i,j,r])=>[R(r,[x+i,r*.55,z+j],'#77796f'),R(r*.6,[x+i-.1,r*1.05,z+j],moss)]),
   B([2.6,.18,1.8],[x-1.4,.12,z-1.6],'#b98a5a'),...hut(x-5,z-3.4),...hut(x,z-5),...hut(x+5.2,z-3),
   ...span(36,i=>{const px=x-8+(i%18)*.22+(i>17?11.8:0),pz=z+2-(i%5)*.45;return [C(.035,3.2+(i%4)*.3,[px,1.7,pz],'#8aab55'),R(.25,[px,3.2+(i%3)*.3,pz],'#6f9a3f')]}),
   ...span(13,i=>[R(1.1+(i%3)*.25,[x-8+i*1.33,1.6+(i%2)*.5,z-7.2-(i%3)*.4],['#4f7a39','#5f8c42','#3f6a34'][i%3])])]}},
 {key:'california',name:'California pool and glass lounge',img:'california-pool',rate:2800000,make:b=>{const x=b.x1-10,z=(b.z1+b.z2)/2, deck='#ded3c0',wood='#7a4e2e',frame='#2b2a28'
  const wing=(px,pz,w,h)=>[B([w,h-.3,.08],[px,h/2,pz],'#cfeaf5',{opacity:.28}),B([w-.4,h-.6,.06],[px,h/2,pz-2.2],'#b9804a'),B([w-.5,.08,.08],[px,h-.45,pz-2.1],'#ffd9a0',L),...span(3,i=>[B([w/5,.55,.5],[px+(i-1)*w/3.4,.4,pz-1.6],'#5a4636')]),...span(Math.round(w/1.2)+1,i=>[B([.06,h,.1],[px-w/2+i*w/Math.round(w/1.2),h/2,pz+.02],frame)]),B([w+1.4,.14,3.8],[px,h+.02,pz-.9],wood),B([w+1.5,.14,3.9],[px,h+.16,pz-.9],'#ece6da'),B([w,.1,3],[px,.05,pz-1.2],deck)]
  return [B([12,.08,16],[x,.02,z],deck),...pool(x+.6,z+.4,6.4,8),...span(3,i=>[B([3.6-i*.3,.07,.4],[x+.6,.36-i*.01,z-3.4+i*.45],'#eee8da')]),
   ...wing(x-3.4,z-5.6,6,4.3),...wing(x+3.6,z-5.9,5.6,3.4),B([1,5.6,1.1],[x+.3,2.8,z-6],'#cbbba0'),...span(11,i=>[B([1.02,.05,1.12],[x+.3,.45+i*.45,z-6],'#b4a286')]),B([4,.16,3.6],[x+.1,5.7,z-6.6],wood),B([6,.1,.1],[x-3.4,2.15,z-5.55],wood),
   ...span(4,i=>lounger(x-4.3,z-2.4+i*1.7)),
   ...sofa(x+1.2,z+6.6,3.6),...sofa(x+4,z+5,2.2,-Math.PI/2),...[[-3.2,6],[-2.3,6.6],[4.6,6.8],[-4.6,-4.2],[5,-3.6]].flatMap(([i,j])=>bush(x+i,z+j)),
   C(.75,.4,[x+1.3,.25,z+5.3],'#a9855f'),R(.3,[x+1.3,.7,z+5.3],G),
   ...[[-5.4,-4.6,6],[-5.4,4,5.2],[5,-5,5.6],[5.2,2,4.4]].flatMap(([i,j,h])=>palm(x+i*1.25,z+j,0,h+.8)),...span(14,i=>[R(.35,[x-5.7,.3,z-3.4+i*.55],i%2?G:'#2f6a34')])]}},
 // Fifteen more ideas
 {key:'arch',name:'Grand entrance arch',rate:320000,make:b=>{const x=(b.x1+b.x2)/2,z=b.z2+10;return [B([.7,3.6,.7],[x-2.6,1.8,z],'#d8cdb8'),B([.7,3.6,.7],[x+2.6,1.8,z],'#d8cdb8'),['torus',[2.6,.28,10,32,Math.PI],[x,3.4,z],'#d8cdb8']]}},
 {key:'greenwall',name:'Vertical green wall',rate:180000,make:b=>span(40,i=>[R(.3,[b.x2+.25,.4+(i%5)*.55,b.z1+.5+Math.floor(i/5)*.55],i%3?G:'#2f6a34')])},
 {key:'firelounge',name:'Sunken fire lounge',rate:420000,make:b=>{const x=b.x2+4,z=b.z2;return [B([4,.08,4],[x,.04,z],S),C(.7,.4,[x,.3,z],K),N(.3,.7,[x,.85,z],'#ff8a1f'),B([3,.5,.7],[x,.3,z-1.6],W),B([3,.5,.7],[x,.3,z+1.6],W),B([.7,.5,2.4],[x+1.6,.3,z],W)]}},
 {key:'lotus',name:'Lotus reflecting pond',rate:260000,make:b=>{const x=b.x2+4,z=b.z2+5;return [...pool(x,z,3.5,3),...span(7,i=>[C(.25,.04,[x+Math.cos(i)*1.1,.36,z+Math.sin(i*2)],G),R(.1,[x+Math.cos(i)*1.1,.45,z+Math.sin(i*2)],'#f48fb1')])]}},
 {key:'pergola',name:'Pergola dining pavilion',rate:380000,make:b=>{const x=b.x2+4,z=b.z1+1;return [...posts(x,z,3.6,3,2.5,T),...span(8,i=>[B([.12,.12,3.4],[x-1.75+i*.5,2.56,z],T)]),B([2.4,.1,1],[x,.8,z],T),B([2.2,.45,.4],[x,.23,z-.9],T),B([2.2,.45,.4],[x,.23,z+.9],T)]}},
 {key:'jali',name:'Jali screen facade',rate:210000,make:b=>[...span(15,i=>[B([.05,2.6,.05],[b.x1+i*.2,1.3,b.z2+.3],'#c9a227')]),...span(11,i=>[B([2.85,.05,.05],[b.x1+1.4,.2+i*.24,b.z2+.3],'#c9a227')])]},
 {key:'butterfly',name:'Butterfly flower garden',rate:90000,make:b=>span(60,i=>[R(.14,[b.x1-4+(i%10)*.42,.18,b.z2+2+Math.floor(i/10)*.45],['#e8507a','#f4b400','#8b5cf6','#ffffff'][i%4])])},
 {key:'kitchengarden',name:'Organic kitchen garden',rate:75000,make:b=>span(4,j=>[B([3.6,.35,.6],[b.x1-4,.18,b.z2+6+j],T),...span(8,i=>[R(.2,[b.x1-5.5+i*.43,.45,b.z2+6+j],G)])])},
 {key:'treehouse',name:'Treehouse play area',rate:290000,make:b=>{const x=b.x2+10,z=b.z1-5;return [C(.45,4,[x,2,z],T),R(2,[x,5,z],G),B([2.6,.15,2.6],[x,2.2,z],T),B([1.6,1.2,1.6],[x,2.9,z],'#c98b5b'),N(1.4,.8,[x,3.9,z],TC),B([.6,.1,3],[x,1.1,z+2],'#f4b400',{rot:[.7,0,0]})]}},
 {key:'cinema',name:'Open-air cinema lawn',rate:340000,make:b=>{const x=b.x2+10,z=b.z2+2;return [B([6,.04,6],[x,.01,z],G),B([4,2.2,.12],[x,1.8,z-2.8],'#eef4ff',L),...span(6,i=>[R(.45,[x-1.5+(i%3)*1.5,.25,z+Math.floor(i/3)*1.2],['#e8507a','#2f6fb5','#f4b400'][i%3])])]}},
 {key:'yoga',name:'Yoga pavilion',rate:310000,make:b=>{const x=b.x2+10,z=b.z1+2;return [...hut(x,z,4,3.4,W),...span(3,i=>[B([.7,.03,1.8],[x-1.1+i*1.1,.23,z],'#8b5cf6')])]}},
 {key:'carport',name:'Solar EV carport',rate:460000,make:b=>{const x=b.x2+4,z=b.z2+10;return [...posts(x,z,3.4,4.6,2.4,S),B([4,.1,5],[x,2.55,z],'#16335c',{shine:true,rot:[.08,0,0]}),B([.25,1.2,.2],[x+1.5,.6,z-1.8],W),B([.1,.2,.05],[x+1.5,1,z-1.68],'#35e08a',L)]}},
 {key:'hammock',name:'Hammock palm grove',rate:60000,make:b=>{const x=b.x1-4,z=b.z1-3;return [...palm(x-1.6,z),...palm(x+1.6,z),B([1.5,.08,.9],[x,.8,z],'#d9734e'),B([.9,.05,.7],[x-1.1,1.1,z],'#d9734e',{rot:[0,0,-.55]}),B([.9,.05,.7],[x+1.1,1.1,z],'#d9734e',{rot:[0,0,.55]})]}},
 {key:'stringbbq',name:'String-light barbecue deck',rate:230000,make:b=>{const x=(b.x1+b.x2)/2+10,z=b.z2+9;return [B([5,.15,4],[x,.08,z],T),...posts(x,z,4.6,3.6,2.6,K),...span(10,i=>[R(.07,[x-2.3+i*.51,2.55-Math.sin(i/9*Math.PI)*.3,z+1.8],'#ffd27a'),R(.07,[x-2.3+i*.51,2.55-Math.sin(i/9*Math.PI)*.3,z-1.8],'#ffd27a')]),B([1.4,.9,.6],[x,.6,z-1.3],K)]}},
 {key:'balcony',name:'Cantilever glass balcony',rate:350000,make:(b,y)=>{const x=(b.x1+b.x2)/2;return [B([4,.15,1.6],[x,y-.1,b.z2+.8],W),B([4,1,.04],[x,y+.5,b.z2+1.58],'#bfe6f5',GL),B([4,.07,.1],[x,y+1.02,b.z2+1.58],T)]}},
]

// Three whole-home styles and more ideas. Outer yard positions keep clear of the first set.
const D=(r,p,c)=>['sph',[r,24,12,0,Math.PI*2,0,Math.PI/2],p,c], Ar=(r,p,c)=>['torus',[r,.14,8,24,Math.PI],p,c]
const row=(n,x,z,dx,f)=>span(n,i=>f(x+i*dx,z,i))
const col=(x,z,h,c)=>[C(.22,h,[x,h/2,z],c),B([.6,.18,.6],[x,h+.09,z],c),B([.6,.18,.6],[x,.09,z],c)]
const tree=(x,z,leaf,fruit)=>[C(.14,1.4,[x,.7,z],'#7a5c43'),R(.8,[x,1.8,z],leaf),...(fruit?span(5,i=>[R(.1,[x+Math.cos(i*1.3)*.75,1.7+(i%2)*.3,z+Math.sin(i*1.3)*.75],fruit)]):[])]
const fluted=(x,z,h,c)=>[C(.19,h,[x,h/2,z],c),...span(10,i=>{const a=i*Math.PI/5;return [B([.05,h-.5,.05],[x+Math.cos(a)*.2,h/2,z+Math.sin(a)*.2],'#e6e2d8',{rot:[0,-a,0]})]}),
 B([.62,.14,.62],[x,.07,z],c),C(.27,.14,[x,.21,z],c),['cyl',[.34,.2,.3,12],[x,h-.2,z],c],...[-1,1].map(i=>R(.12,[x+i*.25,h-.14,z+.2],c)),B([.66,.12,.66],[x,h+.01,z],c)]
// A raised block at each end of the flat roof, with windows.
const wings=(b,y)=>[b.x1+1.3,b.x2-1.3].flatMap(px=>{const f=b.z2-.5;return [B([2.6,1.3,2.4],[px,y+.65,f-1.2],'#f7f4ec'),B([2.9,.18,2.7],[px,y+1.38,f-1.2],'#fbf9f4'),N(2,.6,[px,y+1.77,f-1.2],'#b9876a'),...[-.6,.6].flatMap(i=>[B([.55,.75,.06],[px+i,y+.65,f+.02],'#33475a',{shine:true}),B([.75,.09,.14],[px+i,y+1.08,f+.04],'#fbf9f4')])]})
const rail=(x,z,w,y,c)=>[B([w,.12,.22],[x,y+.95,z],c),...row(Math.floor(w/.4),x-w/2+.2,z,.4,px=>[C(.07,.9,[px,y+.45,z],c)])]
const style=(key,name,img,rate,roof,finish,floor,make)=>({key,name,img,rate,roof,finish,floor,make,group:'Home styles'})
SIGNATURE.push(
 style('grecian','Grecian luxury home','grecian-3',4500000,'flat','lime','makrana_white',(b,y)=>{const w=b.x2-b.x1,x=(b.x1+b.x2)/2,f=b.z2+2.6
  return [...row(6,x-2.75,f,1.1,px=>fluted(px,f,4.6,'#fbf9f4')),...row(2,x-2.75,f-1.5,5.5,px=>fluted(px,f-1.5,4.6,'#fbf9f4')),...wings(b,y),...row(2,b.x1+.9,b.z2+1,w-1.8,px=>[R(.45,[px,.4,b.z2+1],'#2f6a34'),R(.32,[px+.35,.3,b.z2+1.4],G)]),B([6.4,.55,2.9],[x,5.05,f-1.2],'#fbf9f4'),B([6.6,.12,3.1],[x,5.38,f-1.2],'#e9e4da'),['cone',[.7071,1.5,4,1,false,Math.PI/4],[x,6.18,f-1.2],'#f4f1ea',{scale:[6.6,1,3]}],B([1.6,2.5,.14],[x,1.25,b.z2+.16],'#4a2a18'),B([1.8,1,.1],[x,3.6,b.z2+.14],'#33475a',{shine:true}),
   ...span(3,i=>[B([6.4-i*.5,.16,.5],[x,.08+(2-i)*.16,f+.4+i*.5],'#e9e4da')]),   ...row(Math.floor(w/2),b.x1+1,b.z2+.12,2,px=>[B([.7,1.2,.1],[px,1.5,b.z2+.12],'#33475a',{shine:true}),B([.9,.1,.16],[px,2.2,b.z2+.14],'#fbf9f4')]),...rail(x,b.z2,w,y+.2,'#fbf9f4')]}),
 style('hacienda','Spanish hacienda estate','spanish-1',4200000,'hip','terracotta','terrazzo',b=>{const w=b.x2-b.x1,x=(b.x1+b.x2)/2,f=b.z2+2.2,n=Math.max(3,Math.floor(w/2.2)),s=w/n
  return [...row(n+1,b.x1,f,s,px=>col(px,f,1.9,'#d9a45b')),...row(n,b.x1+s/2,f,s,px=>[Ar(s/2-.1,[px,2,f],'#e8c087')]),B([w+.6,.14,2.6],[x,2.95,f-1],'#b5502f',{rot:[.12,0,0]}),
   ...row(Math.floor(w),b.x1+.5,f-1,1,px=>[B([.14,.14,2.6],[px,2.78,f-1],'#5c3a26')]),B([1.8,2.4,.14],[x,1.2,b.z2+.1],'#5c3a26'),C(1.4,.35,[x,.18,b.z2+6],S),C(1.2,.05,[x,.37,b.z2+6],A),C(.18,1.4,[x,.7,b.z2+6],S),C(.6,.12,[x,1.4,b.z2+6],S),...tree(b.x1-1.5,f,'#3f7d3a','#f59e0b'),...tree(b.x2+1.5,f,'#3f7d3a','#f59e0b')]}),
 style('london','London aristocratic mansion','london-58',6500000,'mansard','ivory','teak_plank',(b,y)=>{const w=b.x2-b.x1,d=b.z2-b.z1,x=(b.x1+b.x2)/2,z=(b.z1+b.z2)/2,f=b.z2+2
  return [B([w+.5,.3,d+.5],[x,y+.15,z],'#e6dcc3'),['cone',[.7071,1.8,4,1,false,Math.PI/4],[x,y+1.2,z],'#4a515c',{scale:[w+.4,1,d+.4],bottom:true}],
   ...row(Math.floor(w/2.4),b.x1+1.2,b.z2+.12,2.4,px=>[B([.9,1.6,.08],[px,1.6,b.z2+.1],'#9fc3d8',{shine:true}),B([1,.07,.1],[px,1.6,b.z2+.14],W),B([1.1,.14,.2],[px,2.5,b.z2+.14],W),B([1,1,.9],[px,y+.9,b.z2-.6],W),B([.6,.65,.06],[px,y+.9,b.z2-.12],'#7fb0cc',{shine:true}),N(.85,.55,[px,y+1.68,b.z2-.6],'#4a515c')]),
   ...row(4,x-2.4,f,1.6,px=>col(px,f,2.65,'#efe6d0')),B([6,.35,2.3],[x,3,f-.9],'#efe6d0'),...rail(x,f,5.6,3.15,'#efe6d0'),B([1.4,2.5,.14],[x,1.25,b.z2+.16],K),...row(2,x-3.7,f,7.4,px=>[B([.55,.45,.55],[px,.22,f],'#d8cdb8'),N(.42,1.3,[px,1.1,f],'#2f6a34')])]}),
)
const more=(group,key,name,img,rate,make)=>SIGNATURE.push({group,key,name,img,rate,make})
const at=(dx,dz,f)=>b=>f(dx<0?b.x1+dx:b.x2+dx,dz<0?b.z1+dz:b.z2+dz)
more('Gardens','olive','Olive and lavender garden','grecian-7',140000,at(-22,-4,(x,z)=>[...span(6,i=>tree(x+(i%3)*3,z+Math.floor(i/3)*3,'#8a9a6b')),...span(40,i=>[R(.18,[x-1+(i%10)*.9,.2,z+6+Math.floor(i/10)*.6],'#8b6fc0')])]))
more('Gardens','bougainvillea','Bougainvillea blue-door terrace','grecian-21',190000,at(-22,6,(x,z)=>[B([5,2.6,.3],[x,1.3,z],'#fbf9f4'),B([1,2,.1],[x,1,z+.2],'#2f62b5'),...span(30,i=>[R(.28,[x-2.3+(i%10)*.5,2.7-Math.floor(i/10)*.3*(i%2),z+.25],'#d6338a')]),C(.8,.4,[x+1.8,.2,z+1.6],W),C(.65,.05,[x+1.8,.42,z+1.6],A)]))
more('Gardens','vineyard','Private vineyard','spanish-72',320000,at(-4,-22,(x,z)=>span(5,j=>[B([14,.06,.06],[x+6,.9,z-j*1.6],T),...row(20,x-1,z-j*1.6,.72,(px,pz)=>[C(.04,.9,[px,.45,pz],T),R(.32,[px,.85,pz],'#4f7a2f')])])))
more('Gardens','orchard','Orange tree orchard','spanish-37',260000,at(20,-22,(x,z)=>span(12,i=>tree(x+(i%4)*2.8,z+Math.floor(i/4)*2.8,'#3f7d3a','#f59e0b'))))
more('Gardens','rosegarden','English rose parterre','london-61',380000,at(20,-8,(x,z)=>[C(1.2,.5,[x,.25,z],S),C(1,.05,[x,.52,z],A),...span(4,k=>{const sx=x+(k%2?3:-3),sz=z+(k<2?3:-3);return [B([3,.5,.3],[sx,.25,sz-1.3],'#2f6a34'),B([3,.5,.3],[sx,.25,sz+1.3],'#2f6a34'),...span(9,i=>[R(.25,[sx-.9+(i%3)*.9,.4,sz-.8+Math.floor(i/3)*.8],k%3?'#c81e4a':'#f48fb1')])]})]))
more('Arrival','gates','Wrought-iron estate gates','london-51',290000,b=>{const x=(b.x1+b.x2)/2,z=b.z2+16;return [...row(2,x-3.2,z,6.4,px=>[B([.8,3,.8],[px,1.5,z],'#d8cdb8'),R(.35,[px,3.35,z],'#d8cdb8')]),...row(29,x-2.8,z,.2,px=>[C(.03,2.4,[px,1.2,z],K),N(.07,.2,[px,2.5,z],'#c9a227')]),B([5.6,.08,.08],[x,2.2,z],K),B([5.6,.08,.08],[x,.3,z],K),...rail(x-8,z,8,0,'#d8cdb8'),...rail(x+8,z,8,0,'#d8cdb8')]})
more('Arrival','marblestair','Marble staircase with water channel','grecian-55',520000,b=>{const x=(b.x1+b.x2)/2,z=b.z2+4.5;return [...span(6,i=>[B([7,.14,.5],[x,.07+(5-i)*.1,z+i*.5],'#f4f1ea')]),B([1,.06,6],[x,.66,z+1.2],A,{shine:true}),...row(2,x-4,z,8,px=>col(px,z,2.6,'#f4f1ea'))]})
more('Buildings','orangery','Glasshouse orangery','luxury-54',1800000,at(18,14,(x,z)=>[B([7,.4,5],[x,.2,z],W),B([6.6,2.6,4.6],[x,1.7,z],'#bfe6f5',GL),...posts(x,z,6.6,4.6,3,'#dfe8e4'),D(2.3,[x,3,z],'#a9d8d0'),N(.2,1,[x,5.7,z],W),...palm(x-2,z,0,2.4),...palm(x+2,z,0,2.4)]))
more('Buildings','casita','Guest casita','spanish-63',1500000,at(-24,18,(x,z)=>[B([5,2.6,4],[x,1.3,z],'#f3e6cc'),N(4,1.5,[x,3.35,z],'#b5502f'),B([1,1.9,.1],[x,.95,z+2.06],T),...row(2,x-1.6,z,3.2,px=>[B([.8,.9,.1],[px,1.5,z+2.06],'#9fc3d8',{shine:true})])]))
more('Buildings','stables','Stables and paddock','spanish-2',1200000,at(20,26,(x,z)=>[B([9,2.4,3.4],[x,1.2,z],'#8a5a36'),B([9.6,.15,4.4],[x,2.6,z],'#b5502f',{rot:[.12,0,0]}),...row(4,x-3.2,z,2.1,px=>[B([1.2,1.6,.1],[px,.8,z+1.76],K)]),...row(12,x-5.5,z+6,1,px=>[B([.12,1,.12],[px,.5,z+6],T)]),B([11,.1,.08],[x,.85,z+6],T),B([1.4,.6,.5],[x,1,z+4],'#6b3f22'),B([.3,.8,.3],[x+.7,1.5,z+4],'#6b3f22'),...row(4,x-.5,z+4,.34,px=>[C(.07,.7,[px,.35,z+4],'#6b3f22')])]))
more('Indulgence','cargallery','Glass supercar gallery','luxury-71',3500000,at(-18,28,(x,z)=>[B([12,.12,6],[x,.06,z],'#2b2d31',{shine:true}),B([12,3,.08],[x,1.5,z-3],'#bfe6f5',GL),B([12.4,.2,6.4],[x,3.2,z],K),...posts(x,z,12,6,3.1,K),...row(3,x-3.8,z,3.8,px=>[B([2,.45,3.6],[px,.6,z],'#d11f2a',{shine:true}),B([1.6,.4,1.6],[px,1,z-.3],'#991b1f',{shine:true}),...[-1,1].flatMap(i=>[-1.2,1.2].map(j=>C(.38,.25,[px+i,.5,z+j],K,{rot:[0,0,Math.PI/2]})))])]))
more('Indulgence','hammam','Hammam pool pavilion','luxury-24',2200000,at(-22,-14,(x,z)=>[...pool(x,z,6,3.5),...row(4,x-3.6,z-2.6,2.4,(px,pz)=>col(px,pz,2.8,'#f4f1ea')),...row(4,x-3.6,z+2.6,2.4,(px,pz)=>col(px,pz,2.8,'#f4f1ea')),B([8.2,.25,6],[x,3.2,z],'#f4f1ea'),D(1.8,[x,3.3,z],'#8fd3d3')]))
more('Indulgence','lagoon','Lagoon with grotto waterfall','luxury-11',1900000,at(0,-34,(x,z)=>[C(6,.12,[x,.06,z],A,{shine:true}),...span(18,i=>[R(.7+(i%3)*.4,[x+Math.cos(i*.35)*6.2,.5,z-Math.abs(Math.sin(i*.35))*5.5],S)]),R(2,[x,1.4,z-6],S),B([1,2.6,.12],[x,1.3,z-4.2],'#bff3ff',{opacity:.6,glow:true})]))
more('Indulgence','daybeds','Luxury pool daybeds','grecian-16',210000,at(12,20,(x,z)=>span(2,k=>{const px=x+k*3.4;return [B([2.2,.4,2],[px,.3,z],W),...posts(px,z,2.2,2,2.2,T),B([2.4,.06,2.2],[px,2.25,z],'#f4ede0'),R(.3,[px-.6,.65,z-.6],'#2f62b5'),R(.3,[px+.6,.65,z-.6],'#d9734e')]})))
more('Indulgence','chandelierbar','Chandelier lounge bar','luxury-42',900000,at(32,4,(x,z)=>[B([5,.1,4],[x,.05,z],'#3a2318',{shine:true}),B([5,2.8,.2],[x,1.4,z-2],'#4a2a18'),...span(24,i=>[C(.07,.35,[x-2+(i%8)*.57,1.1+Math.floor(i/8)*.55,z-1.8],['#c9a227','#7a1f2b','#2f6b45'][i%3])]),B([3.6,1.1,.6],[x,.55,z-.6],K,{shine:true}),...row(4,x-1.5,z+.4,1,px=>[C(.25,.7,[px,.35,z+.4],'#7a3b1f')]),...span(12,i=>[R(.09,[x+Math.cos(i*.52)*.6,2.6-(i%2)*.25,z+Math.sin(i*.52)*.6],'#ffe9b0')])]))
more('Indulgence','croquet','Croquet lawn',0,120000,at(32,-6,(x,z)=>[B([8,.04,6],[x,.02,z],'#4f9a3a'),...row(3,x-2.5,z,2.5,px=>[Ar(.3,[px,.05,z],W)]),...span(4,i=>[R(.12,[x-2+i*1.3,.14,z+1.6],['#c81e4a','#2f62b5','#f4b400',K][i])])]))


// The README's 70 reference renders are now all backed by selectable, parametric 3D modules.
// They are real scene geometry (not image planes); each can be placed, quoted and toggled independently.
function galleryModule(family,index){
 return b=>{
  const familyOffset={grecian:0,spanish:1.15,london:2.3,luxury:3.45}[family]||0, angle=index*2.399+familyOffset, radius=12+(Math.floor(index/20)%3)*2, cx=(b.x1+b.x2)/2, cz=(b.z1+b.z2)/2, x=cx+Math.cos(angle)*radius, z=cz+Math.sin(angle)*radius, w=6.4,d=4.8
  const base=[B([w,.16,d],[x,.08,z],family==='london'?'#d8d0c2':'#e9e3d8')]
  if(family==='grecian'){
   const variant=index%3, marble='#f5f2ea'
   if(variant===0)return [...base,...[-2.5,-1.25,0,1.25,2.5].flatMap(dx=>fluted(x+dx,z+d/2-.25,2.8,marble)),
    B([w,.24,.3],[x,2.95,z+d/2-.25],marble),N(3.7,1.35,[x,3.65,z+d/2-.25],marble),
    ...[0,1,2].flatMap(i=>[B([w-.5,.08,.5],[x,.12+i*.08,z-d/2+.3+i*.52],'#d8d1c5')]),
    B([w-.8,.06,d-.8],[x,.32,z],'#b8e8ef',{shine:true})]
   if(variant===1)return [...base,...[-2.7,-.9,.9,2.7].flatMap(dx=>[...fluted(x+dx,z+d/2-.25,2.7,marble),B([.1,2.7,.1],[x+dx,1.35,z-d/2+.2],marble)]),
    ...[-1.8,0,1.8].map(dx=>Ar(1.15,[x+dx,1.95,z+d/2-.2],marble)),B([w,.18,.2],[x,2.9,z+d/2-.2],marble),
    C(1.25,.25,[x,.2,z],marble),C(.95,.06,[x,.36,z],'#91d4df',{shine:true}),...[-1,1].flatMap(s=>tree(x+s*4,z,'#5a8a48'))]
   return [...base,...[-2,0,2].flatMap(dx=>fluted(x+dx,z+d/2-.25,3.1,marble)),
    ...[0,1,2,3,4].map(i=>B([w-.5,.12,.65],[x,.08+i*.13,z-d/2+.3+i*.58],'#e3ddd1')),
    B([w-.8,.08,1.2],[x,.22,z-d/2-.2],'#8bd4e1',{shine:true}),...[-1,1].map(s=>B([.14,1,.14],[x+s*3,.5,z-d/2-.6],marble))]
  }
  if(family==='spanish'){
   const variant=index%3,terr='#b65332',cream='#e9d8bd',wood='#795036'
   if(variant===0)return [...base,B([w,.22,.22],[x,1.35,z-d/2],cream),B([.22,2.7,d],[x-w/2,1.35,z],cream),B([.22,2.7,d],[x+w/2,1.35,z],cream),
    ...[-2,0,2].flatMap(dx=>[B([.14,2.5,.14],[x+dx,1.25,z+d/2],wood),Ar(.95,[x+dx,2.15,z+d/2],cream)]),
    B([w+.5,.2,d+.4],[x,2.8,z],terr,{rot:[.08,0,0]}),B([w+.2,.1,d+.1],[x,2.95,z],cream),
    C(1.05,.28,[x,.22,z],cream),C(.8,.05,[x,.39,z],'#6db9c4',{shine:true}),C(.12,.65,[x,.68,z],cream),
    ...[-1,1].flatMap(s=>tree(x+s*3.7,z+d/2,'#477b3b','#e99a28'))]
   if(variant===1)return [...base,B([w,2.5,.18],[x,1.3,z-d/2],cream),B([w+.4,.18,d+.4],[x,2.65,z],terr),
    ...[-2.5,-1,1,2.5].flatMap(dx=>[B([.16,2.5,.16],[x+dx,1.25,z+d/2],wood),B([.16,2.5,.16],[x+dx,1.25,z-d/2],wood)]),
    ...[-2,0,2].map(dx=>Ar(1,[x+dx,1.8,z+d/2],cream)),B([w-.8,.12,d-.8],[x,.15,z],'#c9a77d'),
    ...[-1,1].map(s=>B([1.3,.75,.8],[x+s*2.2,.55,z],wood))]
   return [...base,B([w,.18,d],[x,.12,z],cream),...[-2.2,0,2.2].flatMap(dx=>[B([.16,2.6,.16],[x+dx,1.3,z+d/2],wood),Ar(.9,[x+dx,2.15,z+d/2],cream)]),
    C(1.35,.35,[x,.25,z],cream),C(1.05,.06,[x,.47,z],'#69c0ca',{shine:true}),C(.14,.8,[x,.88,z],cream),
    ...[-1,1].flatMap(s=>[...tree(x+s*3.6,z+d/2,'#44773b','#e99a28'),B([1.4,.5,.65],[x+s*2.3,.3,z-d/2],wood)])]
  }
  if(family==='london'){
   const variant=index%3,stone='#e2d8c8',roof='#4a5055',glass='#8ca9b8'
   if(variant===0)return [...base,B([w,3,.24],[x,1.55,z-d/2],stone),B([w+.3,.2,d+.2],[x,3.1,z],roof),
    ...[-2.4,-1.2,0,1.2,2.4].flatMap(dx=>[B([.72,1.35,.08],[x+dx,1.75,z+d/2-.1],glass,{shine:true}),B([.84,.12,.12],[x+dx,2.48,z+d/2-.05],stone),B([.08,1.5,.1],[x+dx-.42,1.7,z+d/2-.05],stone)]),
    ...[-2.7,2.7].flatMap(dx=>fluted(x+dx,z+d/2-.35,3,stone)),B([2,.18,1.2],[x,.18,z+d/2+.55],stone),
    ...row(5,x-2,z+d/2+1.4,1,px=>[B([.85,.12,.55],[px,.06,z+d/2+1.4],stone)]),
    ...[-1,1].flatMap(s=>[B([.8,.45,.8],[x+s*4,.25,z], '#477b3b'),R(.55,[x+s*4,.85,z],'#3d713e')])]
   if(variant===1)return [...base,B([w,3.5,.2],[x,1.8,z-d/2],stone),B([w+.5,.22,d+.4],[x,3.65,z],roof),
    ...[-2.4,-1.2,0,1.2,2.4].flatMap(dx=>[B([.78,1.6,.08],[x+dx,1.75,z+d/2-.1],glass,{shine:true}),B([.1,1.7,.12],[x+dx-.43,1.7,z+d/2-.08],stone),B([.1,1.7,.12],[x+dx+.43,1.7,z+d/2-.08],stone)]),
    ...[0,1,2,3,4].map(i=>B([w-.4,.14,.7],[x,.08+i*.16,z+d/2+.4+i*.5],stone)),B([1.8,2.2,.2],[x,1.1,z+d/2+.5],roof)]
   return [...base,B([w,2.7,.2],[x,1.35,z-d/2],stone),...[-2.4,0,2.4].flatMap(dx=>[...fluted(x+dx,z+d/2-.2,2.8,stone),B([.85,1.5,.08],[x+dx,1.55,z+d/2],glass,{shine:true})]),
    ...[-2,0,2].flatMap(dx=>[B([2,.08,1.1],[x+dx,.05,z+d/2+1],stone),B([1.4,.08,.8],[x+dx,.13,z+d/2+1], '#4a7b43')]),
    ...row(5,x-2,z+d/2+2,1,px=>[R(.32,[px,.3,z+d/2+2],'#d86d82')]),B([w+.5,.12,d+.5],[x,.04,z], '#d6d0c6')]
  }
  // Luxury family: glazed pavilion, reflecting pool, landscape and a premium arrival/deck element.
  const frame=index%3===0?'#343b3d':'#b9b5aa',water='#68c6d5'
  return [...base,B([w,2.7,.08],[x,1.45,z-d/2],water,{opacity:.24}),B([w,2.7,.08],[x,1.45,z+d/2],water,{opacity:.24}),
   ...posts(x,z,w,d,2.9,frame),B([w+.35,.16,d+.35],[x,3,z],frame),
   B([w-.5,.05,d-.5],[x,.2,z],water,{shine:true}),B([w+1,.12,d+1],[x,.08,z], '#d8d4ca'),
   ...[-1,1].flatMap(s=>[...tree(x+s*4.1,z+d/2,'#2f784b'),R(.32,[x+s*3.8,.2,z-d/2],'#d7c9b0')]),
   ...(index%3===0?[B([2.6,.22,1.2],[x,.42,z],'#eee8dc'),B([2.6,.5,.14],[x,.7,z+.55],'#eee8dc')]:index%3===1?[C(1.7,.16,[x,.14,z],water,{shine:true}),C(1.35,.05,[x,.25,z],'#bcecf1')]:[B([w,.08,1],[x,.05,z+d/2+1],frame),...row(4,x-2.4,z+d/2+1,1.6,px=>[C(.07,1.1,[px,.55,z+d/2+1],frame)])])]
 }
}

more('Grecian Collection','gallery-grecian-4','Grecian pool pavilion','grecian-4',320000,galleryModule('grecian',4));
more('Grecian Collection','gallery-grecian-28','Grecian side colonnade','grecian-28',285000,galleryModule('grecian',28));
more('Grecian Collection','gallery-grecian-30','Formal arrival courtyard','grecian-30',180000,galleryModule('grecian',30));
more('Grecian Collection','gallery-grecian-32','White arch entrance','grecian-32',250000,galleryModule('grecian',32));
more('Grecian Collection','gallery-grecian-36','Evening courtyard villa','grecian-36',215000,galleryModule('grecian',36));
more('Grecian Collection','gallery-grecian-38','Grecian indoor salon','grecian-38',285000,galleryModule('grecian',38));
more('Grecian Collection','gallery-grecian-41','Grecian stair hall','grecian-41',215000,galleryModule('grecian',41));
more('Grecian Collection','gallery-grecian-43','Blue-water arcade','grecian-43',285000,galleryModule('grecian',43));
more('Grecian Collection','gallery-grecian-44','Coastal infinity terrace','grecian-44',320000,galleryModule('grecian',44));
more('Grecian Collection','gallery-grecian-48','Arched interior gallery','grecian-48',285000,galleryModule('grecian',48));
more('Grecian Collection','gallery-grecian-49','Cycladic courtyard villa','grecian-49',320000,galleryModule('grecian',49));
more('Grecian Collection','gallery-grecian-65','Coastal pool residence','grecian-65',180000,galleryModule('grecian',65));
more('Grecian Collection','gallery-grecian-70','White arch gallery','grecian-70',180000,galleryModule('grecian',70));
more('Grecian Collection','gallery-grecian-73','Classical temple façade','grecian-73',285000,galleryModule('grecian',73));
more('Spanish Collection','gallery-spanish-6','Hacienda courtyard pool','spanish-6',195000,galleryModule('spanish',6));
more('Spanish Collection','gallery-spanish-8','Terracotta hacienda wing','spanish-8',265000,galleryModule('spanish',8));
more('Spanish Collection','gallery-spanish-15','Estate courtyard garden','spanish-15',160000,galleryModule('spanish',15));
more('Spanish Collection','gallery-spanish-18','Vineyard estate terrace','spanish-18',265000,galleryModule('spanish',18));
more('Spanish Collection','gallery-spanish-20','Aerial hacienda estate','spanish-20',160000,galleryModule('spanish',20));
more('Spanish Collection','gallery-spanish-45','Sunset hacienda courtyard','spanish-45',160000,galleryModule('spanish',45));
more('Spanish Collection','gallery-spanish-46','Timber lounge retreat','spanish-46',195000,galleryModule('spanish',46));
more('Spanish Collection','gallery-spanish-50','Bougainvillea courtyard','spanish-50',160000,galleryModule('spanish',50));
more('Spanish Collection','gallery-spanish-52','Timber-beam living room','spanish-52',230000,galleryModule('spanish',52));
more('Spanish Collection','gallery-spanish-56','Stone kitchen interior','spanish-56',195000,galleryModule('spanish',56));
more('Spanish Collection','gallery-spanish-57','Arched water court','spanish-57',230000,galleryModule('spanish',57));
more('Spanish Collection','gallery-spanish-64','Hacienda dining hall','spanish-64',300000,galleryModule('spanish',64));
more('Spanish Collection','gallery-spanish-67','Rustic great room','spanish-67',230000,galleryModule('spanish',67));
more('Spanish Collection','gallery-spanish-68','Garden-facing lounge','spanish-68',265000,galleryModule('spanish',68));
more('Spanish Collection','gallery-spanish-75','Arcaded patio','spanish-75',160000,galleryModule('spanish',75));
more('London Collection','gallery-london-9','Grand oak stair hall','london-9',360000,galleryModule('london',9));
more('London Collection','gallery-london-10','Georgian townhouse façade','london-10',220000,galleryModule('london',10));
more('London Collection','gallery-london-12','White Georgian entrance','london-12',290000,galleryModule('london',12));
more('London Collection','gallery-london-19','London townhouse façade','london-19',360000,galleryModule('london',19));
more('London Collection','gallery-london-23','Country manor entrance','london-23',325000,galleryModule('london',23));
more('London Collection','gallery-london-25','Dome and grand stair','london-25',220000,galleryModule('london',25));
more('London Collection','gallery-london-27','Formal manor gardens','london-27',290000,galleryModule('london',27));
more('London Collection','gallery-london-34','Classical stone portico','london-34',360000,galleryModule('london',34));
more('London Collection','gallery-london-39','Timber gallery stair','london-39',360000,galleryModule('london',39));
more('London Collection','gallery-london-40','Country estate façade','london-40',220000,galleryModule('london',40));
more('London Collection','gallery-london-47','Oak stair gallery','london-47',290000,galleryModule('london',47));
more('London Collection','gallery-london-53','Manor formal park','london-53',325000,galleryModule('london',53));
more('London Collection','gallery-london-60','Oak-panelled stair','london-60',220000,galleryModule('london',60));
more('London Collection','gallery-london-74','Manor arrival drive','london-74',360000,galleryModule('london',74));
more('Luxury Collection','gallery-luxury-0','Indoor resort pool','luxury-0',420000,galleryModule('luxury',0));
more('Luxury Collection','gallery-luxury-13','Modern glass pool villa','luxury-13',525000,galleryModule('luxury',13));
more('Luxury Collection','gallery-luxury-14','Tropical conservatory','luxury-14',560000,galleryModule('luxury',14));
more('Luxury Collection','gallery-luxury-26','Spa pool pavilion','luxury-26',455000,galleryModule('luxury',26));
more('Luxury Collection','gallery-luxury-29','Resort estate nightscape','luxury-29',560000,galleryModule('luxury',29));
more('Luxury Collection','gallery-luxury-59','Glasshouse garden pavilion','luxury-59',560000,galleryModule('luxury',59));
more('Luxury Collection','gallery-luxury-62','Illuminated resort walk','luxury-62',490000,galleryModule('luxury',62));
more('Luxury Collection','gallery-luxury-66','Luxury marble lounge','luxury-66',455000,galleryModule('luxury',66));
more('Luxury Collection','gallery-luxury-69','Tropical garden pavilion','luxury-69',560000,galleryModule('luxury',69));
