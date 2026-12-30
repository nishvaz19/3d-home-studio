import {CATALOG} from '../catalog/items.js'
import {bounds,onLevel,openingPoint} from './geometry.js'
const D=['N','NE','E','SE','S','SW','W','NW']
// north = compass bearing of the top of the plan
export const bearing=(dx,dz,north=0)=>D[Math.round(((Math.atan2(dx,-dz)*180/Math.PI+north+360)%360)/45)%8]
export function vastu(home){
 const h=onLevel(home,0), b=bounds(h.walls), out=[]; if(!b)return {score:null,checks:out}
 const n=home.north||0, cx=(b.x1+b.x2)/2, cz=(b.z1+b.z2)/2
 const zone=p=>Math.abs(p.x-cx)<(b.x2-b.x1)/6&&Math.abs(p.z-cz)<(b.z2-b.z1)/6?'centre':bearing(p.x-cx,p.z-cz,n)
 const add=(ok,text)=>out.push({ok,text})
 for(const i of h.items){
  const name=CATALOG[i.type].name, z=zone(i)
  if(i.type==='mandir')add(z==='NE',`${name} is in ${z}; preferred NE.`)
  if(['counter','kitchen_island'].includes(i.type))add(z==='SE',`${name} is in ${z}; preferred SE.`)
  if(['wc','indian_wc'].includes(i.type))add(!['NE','SW'].includes(z),`${name} is in ${z}; avoid NE and SW.`)
  if(i.type.includes('bed')){
   if(i.type!=='single_bed')add(z==='SW',`${name} is in ${z}; master bed preferred SW.`)
   const a=i.rot*Math.PI/180, head=bearing(-Math.sin(a),-Math.cos(a),n)
   add(['S','E'].includes(head),`${name} headboard faces ${head}; preferred S or E.`)}
 }
 for(const o of h.openings.filter(o=>o.kind==='door')){
  const w=h.walls.find(w=>w.id===o.wall), p=openingPoint(o,w), flat=w.z1===w.z2
  const edge=flat?(w.z1===b.z1?[0,-1]:w.z1===b.z2?[0,1]:null):(w.x1===b.x1?[-1,0]:w.x1===b.x2?[1,0]:null)
  if(edge){const d=bearing(...edge,n);add(['N','E','NE'].includes(d),`Outer door at ${p.x.toFixed(1)}, ${p.z.toFixed(1)} faces ${d}; preferred N, E or NE.`)}
 }
 return {score:out.length?Math.round(out.filter(c=>c.ok).length/out.length*100):null,checks:out}
}
