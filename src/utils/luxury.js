// Priced luxury options. Each adds real items or a finish, so priceHome() bills them.
import {CATALOG} from '../catalog/items.js'
import {footprint,openingPoint} from './geometry.js'
import {inside} from './furnish.js'

const SETS={Kitchen:[/kitchen/i,['auto_cupboard','hotcold_sink','built_oven','purifier']],
 Media:[/living|hall/i,['smart_tv']],Games:[/bed|study|game/i,['pool_table']]}
export const PRICED={Marble:'Marble floors',Kitchen:'Cupboards, sink, oven, purifier',Fridge:'IoT fridge',Media:'Smart TV and sound bar',Games:'Game room',CentralAC:'Central AC, false ceiling'}
const hit=(a,b)=>a.x1<b.x2&&a.x2>b.x1&&a.z1<b.z2&&a.z2>b.z1
const rooms=(home,re)=>(home.rooms||[]).filter(r=>!r.level&&re.test(r.name))

// Backs an item to a wall, clear of doors and floor items. Returns null if it does not fit.
export function place(home,items,room,type){
 const walls=home.walls.filter(w=>!w.level), r=inside(walls,room);if(!r)return null
 const c=CATALOG[type]
 if(c.layer)return {x:+((r.x1+r.x2)/2).toFixed(2),z:r.z1+c.d/2,rot:0}
 const doors=home.openings.flatMap(o=>{const w=o.kind==='door'&&walls.find(w=>w.id===o.wall);if(!w)return[];const p=openingPoint(o,w);return[{x1:p.x-.6,x2:p.x+.6,z1:p.z-.6,z2:p.z+.6}]})
 for(const rot of [0,180,90,270])for(const t of [0,.25,.5,.75,1]){
  const side=rot%180, W=side?c.d:c.w, D=side?c.w:c.d
  const x=side?(rot===90?r.x1+W/2:r.x2-W/2):r.x1+W/2+t*(r.x2-r.x1-W), z=side?r.z1+D/2+t*(r.z2-r.z1-D):(rot?r.z2-D/2:r.z1+D/2)
  const box={x1:x-W/2,x2:x+W/2,z1:z-D/2,z2:z+D/2}
  if(W<=r.x2-r.x1&&D<=r.z2-r.z1&&!doors.some(o=>hit(box,o))&&!items.some(i=>!i.level&&!CATALOG[i.type].layer&&hit(box,footprint(i))))return {x:+x.toFixed(2),z:+z.toFixed(2),rot}
 }
 return null
}
// Returns {home,missed}: missed lists item types that had no room, which are not charged.
export function luxury(home,key,on){
 const pack='lux-'+key, missed=[]
 let items=home.items.filter(i=>i.pack!==pack)
 const add=(room,type,n=0)=>{const at=room&&place(home,items,room,type);if(at)items=[...items,{id:`${pack}-${type}-${n}`,type,...at,pack}];else missed.push(type)}
 if(key==='Marble'){
  const before=home.floor==='makrana_white'?home.beforeMarble||'kota':home.floor
  return {home:{...home,beforeMarble:before,floor:on?'makrana_white':before},missed}
 }
 if(key==='CentralAC'){if(on)rooms(home,/living|hall|bed|study/i).forEach((r,n)=>add(r,'cassette_ac',n));return {home:{...home,items,falseCeiling:on},missed}}
 if(key==='Fridge'){
  // One fridge only: the IoT model replaces any plain one.
  if(on){items=items.filter(i=>i.type!=='fridge');add(rooms(home,/kitchen/i)[0],'iot_fridge')}
  return {home:{...home,items},missed}
 }
 if(on){const [re,types]=SETS[key], found=rooms(home,re)
  // The game room takes the last spare bedroom, never the only one.
  const room=key==='Games'?(found.length>1?found.at(-1):null):found[0]
  if(key==='Games'&&room)items=items.filter(i=>!(i.pack==='furnish'&&i.id.startsWith(`f-${room.name}-`)))
  types.forEach(t=>add(room,t))}
 return {home:{...home,items},missed}
}
