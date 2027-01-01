import {CATALOG} from '../catalog/items.js'
export let T=.2
export const setT=v=>T=v
export let H=3
export const setH=v=>H=v
export const snap=v=>Math.round(v*20)/20
export const len=w=>Math.hypot(w.x2-w.x1,w.z2-w.z1)
const box=(x,z,w,d)=>({x1:x-w/2,x2:x+w/2,z1:z-d/2,z2:z+d/2})
const hit=(a,b)=>a.x1<b.x2-.01&&a.x2>b.x1+.01&&a.z1<b.z2-.01&&a.z2>b.z1+.01
export const footprint=i=>{const c=CATALOG[i.type],s=i.rot%180!==0;return box(i.x,i.z,s?c.d:c.w,s?c.w:c.d)}
export const wallBox=w=>({x1:Math.min(w.x1,w.x2)-T/2,x2:Math.max(w.x1,w.x2)+T/2,z1:Math.min(w.z1,w.z2)-T/2,z2:Math.max(w.z1,w.z2)+T/2})
export const axis=w=>w.x1===w.x2||w.z1===w.z2
// a diagonal wall is covered by small squares so collision checks stay accurate
export const wallBoxes=w=>{if(axis(w))return [wallBox(w)];const n=Math.ceil(len(w)/.1);return Array.from({length:n+1},(_,i)=>box(w.x1+(w.x2-w.x1)*i/n,w.z1+(w.z2-w.z1)*i/n,T,T))}
export const openingPoint=(o,w)=>({x:w.x1+(w.x2-w.x1)*o.t,z:w.z1+(w.z2-w.z1)*o.t})
/** Change an opening's width or its centre distance from the wall start. Returns {home}, or {error} and leaves the model alone. */
export function editOpening(home,id,change) {
 const o=home.openings.find(o=>o.id===id),w=o&&home.walls.find(w=>w.id===o.wall)
 if(!w)return {error:'That opening has no host wall.'}
 const L=len(w),width=Number(change.width??o.width),at=Number(change.at??o.t*L),min=o.kind==='door'?.6:.3,name=`The ${o.kind} on wall ${w.id}`
 if(!Number.isFinite(width)||width<min)return {error:`${name} needs a width of at least ${min} m.`}
 if(!Number.isFinite(at)||at-width/2<T/2-1e-9||at+width/2>L-T/2+1e-9)return {error:`${name} would run past the end of the ${L.toFixed(2)} m wall. Reduce the width or move it inwards.`}
 const clash=home.openings.find(p=>p.id!==id&&p.wall===o.wall&&Math.abs(p.t*L-at)<(p.width+width)/2-1e-9)
 if(clash)return {error:`${name} would overlap the ${clash.kind} next to it. Move it or make it narrower.`}
 return {home:{...home,openings:home.openings.map(p=>p.id===id?{...p,width,t:at/L}:p)}}
}
export function snapToWall(item,walls){
 const c=CATALOG[item.type]; let best
 for(const w of walls){
  if(!axis(w))continue
  const flat=w.z1===w.z2, p=flat?'x':'z', q=flat?'z':'x'
  if(item[p]<Math.min(w[p+1],w[p+2])||item[p]>Math.max(w[p+1],w[p+2]))continue
  const off=item[q]-w[q+1], gap=Math.abs(off)-c.d/2
  if(gap<.45&&(!best||gap<best.gap)){const s=off<0?-1:1
   best={gap,pos:{[q]:w[q+1]+s*(T/2+c.d/2),rot:flat?(s>0?0:180):(s>0?90:270)}}}
 }
 return {...item,x:snap(item.x),z:snap(item.z),...best?.pos}
}
export function assess({walls,items,openings},wheelchair){
 const out=[], add=(level,id,text)=>out.push({level,id,text})
 items=items.filter(i=>!CATALOG[i.type].layer)
 for(const i of items){
  const c=CATALOG[i.type], f=footprint(i), need=wheelchair?Math.max(1.5,c.clear):c.clear
  if(items.some(o=>o.id!==i.id&&hit(f,footprint(o))))add('BLOCKED',i.id,`${c.name} overlaps another item. Move one of them.`)
  if(walls.flatMap(wallBoxes).some(b=>hit(f,b)))add('BLOCKED',i.id,`${c.name} runs into a wall.`)
  // Keep one door width clear on both sides, as the swing side is not modelled. Angled walls are skipped.
  for(const o of openings.filter(o=>o.kind==='door')){
   const w=walls.find(w=>w.id===o.wall); if(!w||!axis(w))continue
   const x=w.x1+(w.x2-w.x1)*o.t, z=w.z1+(w.z2-w.z1)*o.t, flat=w.z1===w.z2, deep=2*o.width+T
   if(hit(f,box(x,z,flat?o.width:deep,flat?deep:o.width)))add('WARNING',i.id,`${c.name} blocks the door on wall ${w.id}. Keep ${o.width} m clear.`)
  }
  const a=i.rot*Math.PI/180, dx=Math.round(Math.sin(a)), dz=Math.round(Math.cos(a))
  const reach=c.d/2+need/2, zone=box(i.x+dx*reach,i.z+dz*reach,dx?need:c.w,dx?c.w:need)
  if([...items.filter(o=>o.id!==i.id).map(footprint),...walls.flatMap(wallBoxes)].some(b=>hit(zone,b)))
   add('WARNING',i.id,`${c.name} needs ${need} m clear in front.`)
 }
 for(const o of openings.filter(o=>o.kind==='door')){
  const w=walls.find(w=>w.id===o.wall); if(!w)continue
  const p=openingPoint(o,w)
  if(o.width<(wheelchair?.9:.75))add('WARNING',o.id,`Door is ${o.width} m wide; widen it for this occupant.`)
  if(items.some(i=>hit(box(p.x,p.z,o.width,o.width),footprint(i))))add('BLOCKED',o.id,'Furniture blocks a doorway.')
 }
 return out
}
export function bom({walls,items,openings,finish,floor},rates){
 const area=walls.reduce((s,w)=>s+len(w)*H,0)-openings.reduce((s,o)=>s+o.width*o.height,0)
 const area_=n=>{const b=bounds(walls.filter(w=>(w.level||0)===n));return b?(b.x2-b.x1)*(b.z2-b.z1):0}
 const levels=[...new Set(walls.map(w=>w.level||0))],slab=levels.reduce((s,n)=>s+area_(n),0),top=Math.max(0,...levels)
 const count=(list,key)=>list.reduce((m,x)=>(m[x[key]]=(m[x[key]]||0)+1,m),{})
 const rows=[...(arguments[0].roof?[['roof','Tiled roof, approx. (plan area x 1.3)','m²',area_(top)*1.3]]:[]),['masonry','Wall masonry (net)','m²',area],[`paint-${finish}`,`${finish} finish, both faces (+5%)`,'m²',area*2.1],
  [`floor-${floor}`,`${floor} flooring, bounding area (+10%)`,'m²',slab*1.1],
  ...[
    ['skirting','Skirting','m',Math.max(0,walls.reduce((s,w)=>s+len(w)*2,0)-openings.filter(o=>o.kind==='door').reduce((s,o)=>s+o.width*2,0))],
  ['door_hardware','Door hardware set','nos',openings.filter(o=>o.kind==='door').length],
  ['window_grill','Window grill','m²',openings.filter(o=>o.kind==='window').reduce((s,o)=>s+o.width*o.height,0)],
  ['wiring_point','Electrical wiring points','nos',items.filter(i=>CATALOG[i.type].layer==='Electrical').length],
  ['plumbing_point','Plumbing points','nos',items.filter(i=>CATALOG[i.type].layer==='Plumbing').length]].filter(r=>r[3]>0),
  ...Object.entries(count(openings,'kind')).map(([k,n])=>[k,k,'nos',n]),
  ...Object.entries(count(items,'type')).map(([k,n])=>[k,CATALOG[k].name,'nos',n])]
 return rows.map(([key,name,unit,q])=>{const qty=+q.toFixed(2),rate=rates[key]>0?+rates[key]:null
  return {key,name,unit,qty,rate,amount:rate&&+(qty*rate).toFixed(2)}})
}
const csv=v=>{const s=String(v);return /[",\n]/.test(s)?`"${s.replaceAll('"','""')}"`:s}
export const toCSV=rows=>['Item,Unit,Quantity,Rate,Amount',...rows.map(r=>[r.name,r.unit,r.qty,r.rate??'Not priced',r.amount??'Not priced'].map(csv).join(','))].join('\n')

export const onLevel=(h,n)=>{const on=x=>(x.level||0)===n,walls=h.walls.filter(on),ids=new Set(walls.map(w=>w.id))
 return {...h,walls,items:h.items.filter(on),openings:h.openings.filter(o=>ids.has(o.wall))}}
export const bounds=walls=>walls.length?{x1:Math.min(...walls.flatMap(w=>[w.x1,w.x2])),x2:Math.max(...walls.flatMap(w=>[w.x1,w.x2])),z1:Math.min(...walls.flatMap(w=>[w.z1,w.z2])),z2:Math.max(...walls.flatMap(w=>[w.z1,w.z2]))}:null
export const blocked=({walls,openings},x,z)=>walls.some(w=>wallBoxes(w).some(b=>{
 if(x<b.x1-.15||x>b.x2+.15||z<b.z1-.15||z>b.z2+.15)return false
 return !openings.some(o=>{const p=openingPoint(o,w);return o.wall===w.id&&o.kind==='door'&&Math.hypot(x-p.x,z-p.z)<o.width/2})}))
