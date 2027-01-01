// R47: procedural wall texture maps (no image downloads). One texture tile covers 1 m.
export const wallPattern=(finish='')=>/brick|laterite/.test(finish)?'brick':/stone|sandstone/.test(finish)?'stone':/wood|teak|hpl|sheesham|bamboo|cane|ply|walnut|oak/.test(finish)?'wood':/shingle/.test(finish)?'shingle':'plaster'
export function wallCanvas(finish,color){
 const S=256,c=document.createElement('canvas');c.width=c.height=S;const g=c.getContext('2d'),kind=wallPattern(finish)
 let seed=7;const rnd=()=>(seed=(seed*16807)%2147483647)/2147483647 // same look on every load
 g.fillStyle=color;g.fillRect(0,0,S,S)
 const shade=(x,y,w,h,a)=>{g.fillStyle=a<0?`rgba(0,0,0,${-a})`:`rgba(255,255,255,${a})`;g.fillRect(x,y,w,h)}
 if(kind==='brick'||kind==='stone'||kind==='shingle'){
  const rows=kind==='stone'?5:kind==='shingle'?8:12,h=S/rows,w=kind==='stone'?S/3:S/4
  for(let r=0;r<rows;r++){for(let x=r%2?-w/2:0;x<S;x+=w){shade(x,r*h,w,h,(rnd()-.5)*.25);shade(x,r*h,2,h,-.3)}shade(0,r*h,S,2,-.3)}
 }else if(kind==='wood'){
  for(let x=0;x<S;x+=4)shade(x,0,2+rnd()*3,S,(rnd()-.5)*.22)
  for(let x=0;x<S;x+=S/4)shade(x,0,2,S,-.35)
 }else for(let i=0;i<2500;i++)shade(rnd()*S,rnd()*S,2,2,(rnd()-.5)*.12)
 return c
}
