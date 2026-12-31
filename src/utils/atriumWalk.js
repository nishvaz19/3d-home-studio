// Walking the glass roof hall: ground floor, the turning stair and the right-hand gallery.
import {atriumSize,SIGNATURE} from '../catalog/signature.js'
const STEP=.42, HEAD=1.7
export function atriumWalker(b){
 const {li,ri,hall,gw}=atriumSize(b), top=3.17
 const rect=(x1,x2,z1,z2,y)=>({x1,x2,z1,z2,y})
 const treads=SIGNATURE.find(s=>s.key==='glassroof').make(b,3).filter(p=>p[4]?.step)
  .map(([,[w,,d],[x,y,z]])=>rect(x-w/2,x+w/2,z-d/2,z+d/2,y+.04))
 const floor=rect(b.x1+.2,b.x2-.2,b.z1+.2,b.z2+3,0)
 const planter=rect(li+.2,ri-.2,b.z1,b.z1+2.4)
 const high=[...treads,rect(ri+.1,ri+gw,b.z1+.1,b.z2-.1,top)]
 const on=(r,x,z)=>x>=r.x1-.02&&x<=r.x2+.02&&z>=r.z1-.02&&z<=r.z2+.02
 // The new floor height under a step to (x,z), or null when something is in the way.
 const move=(x,z,feet)=>{
  const here=[floor,...high].filter(r=>on(r,x,z))
  const near=here.filter(r=>Math.abs(r.y-feet)<=STEP).map(r=>r.y)
  if(!near.length)return null
  const y=Math.max(...near)
  if(here.some(r=>r.y>y+STEP&&r.y<y+HEAD))return null
  if(y<.1&&on(planter,x,z))return null
  return y
 }
 return {move,start:[b.x1+b.x2>0?li+hall/2:0,b.z2-1.6]}
}
