import {bounds,onLevel,openingPoint} from './geometry.js'
import {bearing} from './vastu.js'
// id|name|unit|placeholder rate ₹
export const SPECS=Object.fromEntries(`037|Reflective ceiling paint|m²|60
055|Auspicious door motif carving|nos|6500
068|Door undercut 12-15 mm|nos|250
147|Coastal rust-proof coating|m²|240
161|BWP marine plywood upgrade|m²|650
164|Anti-termite joinery treatment|m²|60
166|Cool roof tiles|m²|140
178|Countertop sealant|m|90
179|Flexible expansion joint grout|m|120`.split('\n').map(l=>{const [n,name,unit,rate]=l.split('|');return ['spec-'+n,{name,unit,rate:+rate}]}))
export const doubleArea=h=>h.walls.filter(w=>w.double&&!(w.level||0)).reduce((n,w)=>n+Math.hypot(w.x2-w.x1,w.z2-w.z1)*3,0)
const item=(type,x,z,level=0)=>({id:crypto.randomUUID(),type,x,z,rot:0,level})
const box=h=>bounds(onLevel(h,0).walls)||{x1:-4,x2:4,z1:-3,z2:3}
export const PRESETS={
 'Assam stilt house':h=>{const b=box(h),up=x=>(x.level||0)===0?{...x,level:1}:x
  return {...h,roof:true,walls:h.walls.map(up),openings:h.openings,items:[...h.items.map(up),...[[b.x1,b.z1],[b.x2,b.z1],[b.x1,b.z2],[b.x2,b.z2]].map(([x,z])=>item('stilt_bay',x,z))]}},
 'Metro 2BHK flat':h=>{const w=(x1,z1,x2,z2)=>({id:crypto.randomUUID(),x1,z1,x2,z2,level:0})
  return {...h,roof:false,court:null,openings:[],items:[],rooms:[['Living',-2,0],['Bedroom',2,-1.75],['Bedroom 2',2,1.75]].map(([name,x,z])=>({id:crypto.randomUUID(),name,x,z,level:0})),
   walls:[w(-4.5,-3.5,4.5,-3.5),w(4.5,-3.5,4.5,3.5),w(4.5,3.5,-4.5,3.5),w(-4.5,3.5,-4.5,-3.5),w(0,-3.5,0,3.5),w(0,0,4.5,0)]}},
 'Delhi winter sun':h=>{const b=box(h);return {...h,items:[...h.items,item('nx036',(b.x1+b.x2)/2,b.z2)]}},
 'Bengaluru open balcony':h=>{const b=box(h);return {...h,items:[...h.items,item('nx087',(b.x1+b.x2)/2,b.z2+1.2)]}},
 'Kolkata heritage':h=>{const b=box(h);return {...h,finish:'lime',floor:'athangudi_tile',items:[...h.items,item('nx150',(b.x1+b.x2)/2,b.z1)]}}}
export function layoutChecks(h){
 const g=onLevel(h,0),b=bounds(g.walls),out=[];if(!b)return out
 for(const m of g.items.filter(i=>/mandir/.test(i.type))){
  const zone=bearing(m.x-(b.x1+b.x2)/2,m.z-(b.z1+b.z2)/2,h.north||0)
  if(zone!=='NE')out.push(`NX-061 Mandir is in the ${zone} zone; Ishanya is NE.`)
  if(g.items.some(i=>/stair/.test(i.type)&&Math.hypot(i.x-m.x,i.z-m.z)<1.5))out.push('NX-075 Mandir is under or beside stairs.')
  if(g.openings.some(o=>{const w=g.walls.find(w=>w.id===o.wall);if(!w||o.kind!=='window')return false;const p=openingPoint(o,w);return Math.hypot(p.x-m.x,p.z-m.z)<.8}))out.push('NX-076 Idol backs onto a window; use a solid wall.')
 }
 return out
}
