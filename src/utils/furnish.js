// Puts sensible furniture in each labelled room: backed to a wall, clear of doors and other items.
import {CATALOG} from '../catalog/items.js'
import {footprint,openingPoint} from './geometry.js'
const NEEDS=[[/living|hall/i,['sofa','tv_unit','table','areca_corner','samai_lamp']],[/bed/i,['bed','wardrobe','plant_stand']],[/bath|toilet/i,['wc','basin']],[/kitchen/i,['fridge']]]
const hit=(a,b)=>a.x1<b.x2&&a.x2>b.x1&&a.z1<b.z2&&a.z2>b.z1
export function inside(walls,{x,z}){
 const edge=(k,o,at,cross)=>walls.filter(w=>w[k+1]===w[k+2]&&Math.min(w[o+1],w[o+2])<=cross&&Math.max(w[o+1],w[o+2])>=cross).map(w=>w[k+1]).filter(v=>at>0?v>(k==='x'?x:z):v<(k==='x'?x:z))
 const r={x1:Math.max(...edge('x','z',-1,z))+.15,x2:Math.min(...edge('x','z',1,z))-.15,z1:Math.max(...edge('z','x',-1,x))+.15,z2:Math.min(...edge('z','x',1,x))-.15}
 return Object.values(r).every(Number.isFinite)?r:null
}
export function furnish(home){
 const walls=home.walls.filter(w=>!w.level), items=home.items.filter(i=>i.pack!=='furnish')
 const doors=home.openings.filter(o=>o.kind==='door').flatMap(o=>{const w=walls.find(w=>w.id===o.wall);if(!w)return[];const p=openingPoint(o,w);return[{x1:p.x-.6,x2:p.x+.6,z1:p.z-.6,z2:p.z+.6}]})
 for(const room of home.rooms||[]){
  const r=!room.level&&inside(walls,room), need=r&&NEEDS.find(n=>n[0].test(room.name));if(!need)continue
  // Soft touches: a rug and hanging light in the middle of living rooms, a light in bedrooms.
  const soft=/living|hall/i.test(room.name)?['dhurrie_carpet','chandelier']:/bed/i.test(room.name)?['pendant']:[]
  for(const type of soft)items.push({type,x:+((r.x1+r.x2)/2).toFixed(2),z:+((r.z1+r.z2)/2).toFixed(2),rot:0,id:`f-${room.name}-${type}`,pack:'furnish'})
  for(const type of need[1]){
   const {w,d}=CATALOG[type]
   const spots=[0,180,90,270].flatMap(rot=>[.5,0,1].map(t=>{const side=rot%180, W=side?d:w, D=side?w:d
    const x=side?(rot===90?r.x1+W/2:r.x2-W/2):r.x1+W/2+t*(r.x2-r.x1-W), z=side?r.z1+D/2+t*(r.z2-r.z1-D):(rot?r.z2-D/2:r.z1+D/2)
    return {type,x:+x.toFixed(2),z:+z.toFixed(2),rot,W,D}}))
   const at=spots.find(s=>{const box={x1:s.x-s.W/2,x2:s.x+s.W/2,z1:s.z-s.D/2,z2:s.z+s.D/2}
    return s.W<=r.x2-r.x1&&s.D<=r.z2-r.z1&&!doors.some(o=>hit(box,o))&&!items.filter(i=>!i.level&&!CATALOG[i.type].layer).some(i=>hit(box,footprint(i)))})
   if(at){const {W,D,...item}=at;items.push({...item,id:`f-${room.name}-${type}-${items.length}`,pack:'furnish'})}
  }
 }
 return {...home,items}
}
export const unfurnish=home=>({...home,items:home.items.filter(i=>i.pack!=='furnish')})
