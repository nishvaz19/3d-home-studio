// Finds a free place for an item: along the walls first, then anywhere. Returns null when it does not fit.
import {CATALOG} from '../catalog/items.js'
import {bounds,footprint,wallBoxes,openingPoint} from './geometry.js'
const hit=(a,b)=>a.x1<b.x2-.01&&a.x2>b.x1+.01&&a.z1<b.z2-.01&&a.z2>b.z1+.01
export function spot(home,type,zone='in'){
 const walls=home.walls.filter(w=>!w.level), b=bounds(walls), c=CATALOG[type]; if(!b)return null
 const boxes=walls.flatMap(wallBoxes), wallItem=!!c.layer
 const taken=home.items.filter(i=>!i.level&&!!CATALOG[i.type].layer===wallItem).map(footprint)
 const doors=home.openings.filter(o=>o.kind==='door').map(o=>{const w=walls.find(w=>w.id===o.wall);if(!w)return null
  const p=openingPoint(o,w),r=o.width/2+.4;return {x1:p.x-r,x2:p.x+r,z1:p.z-r,z2:p.z+r}}).filter(Boolean)
 const free=i=>{const f=footprint(i);return !boxes.some(x=>hit(f,x))&&!taken.some(x=>hit(f,x))&&!doors.some(x=>hit(f,x))}
 const make=(x,z,rot)=>({type,x:+x.toFixed(2),z:+z.toFixed(2),rot,level:0})
 const edge=c.d/2+.12, list=[]
 if(zone==='out')for(let z=b.z2+c.d/2+.3;z<b.z2+6;z+=.3)for(let x=b.x1+c.w/2;x<=b.x2-c.w/2+.01;x+=.3)list.push(make(x,z,180))
 else{
  for(let x=b.x1+c.w/2+.15;x<=b.x2-c.w/2;x+=.3)list.push(make(x,b.z1+edge,0))
  for(let z=b.z1+c.w/2+.15;z<=b.z2-c.w/2;z+=.3)list.push(make(b.x2-edge,z,270),make(b.x1+edge,z,90))
  for(let z=b.z1+c.d;z<=b.z2-c.d/2;z+=.4)for(let x=b.x1+c.w;x<=b.x2-c.w/2;x+=.4)list.push(make(x,z,0))
 }
 return list.find(free)||null
}
