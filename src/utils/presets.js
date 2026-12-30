import {bounds} from './geometry.js'
import {roomAt,outline} from './rooms.js'
import {ALL_STATE_PRESETS} from './statePresets2.js'
let n=0
const uid=p=>`${p}-${Date.now()}-${n++}`
const it=(type,x,z,rot=0,extra)=>({id:uid('p'),type,x:+x.toFixed(2),z:+z.toFixed(2),rot,level:0,...extra})
// IN-021: kitchen layouts inside the room labelled Kitchen, else the whole floor.
export function kitchen(home,kind){
 const walls=home.walls.filter(w=>!w.level), label=(home.rooms||[]).find(r=>/kitchen/i.test(r.name)), fit=label&&roomAt(walls,label.x,label.z), b=bounds(walls)
 if(!b)return home
 const x1=fit?fit.x-fit.w/2:b.x1+.1, z1=fit?fit.z-fit.d/2:b.z1+.1, w=fit?fit.w:b.x2-b.x1-.2, d=fit?fit.d:b.z2-b.z1-.2
 const run=[it('counter',x1+1.2,z1+.3),it('twin_tap_sink',x1+2.9,z1+.3),it('backsplash',x1+1.2,z1+.02)]
 const left=it('counter',x1+.3,z1+1.8,90)
 const extra={straight:[],l:[left],u:[left,it('counter',x1+w-.3,z1+1.8,270)],parallel:[it('counter',x1+1.2,z1+d-.3,180)]}[kind]||[]
 return {...home,items:[...home.items,...run,...extra]}
}
const house=(w,d,rooms,items,extra)=>({...outline(w,d),rooms:rooms.map(([name,x,z])=>({id:uid('r'),name,x,z,level:0})),items,...extra})
const door=(wall,t,width=1,style)=>({id:uid('o'),wall,t,kind:'door',width,height:2.1,sill:0,style})
export const PRESETS={
 ...ALL_STATE_PRESETS,
 // IN-071: wide door, no steps, clear floor, night light.
 'Elder bedroom':()=>house(4.5,4,[['Elder bedroom',2.2,2]],[it('single_bed',1,1.15),it('nightstand',2,.35),it('footlight',.15,2.5,90),it('armchair',3.8,.6)],{openings:[door('a2',.6)]}),
 // IN-141
 'Kothi':()=>house(14,11,[['Kothi hall',7,5]],[it('jhula_swing',3,8),it('diwan',8,9.5,180),it('tulsi_vrindavan',12.5,9.5),it('staircase',13,3)],{openings:[door('a2',.5,1.4,'carved')],roof:true,chhajja:true}),
 // IN-150
 'Servant quarter':()=>house(4,3.5,[['Servant quarter',2,1.7]],[it('single_bed',.7,1.2),it('steel_almirah',3.3,.4),it('counter',2.6,3.1,180)],{openings:[door('a2',.2,.9)]}),
 // IN-149
 'Basement theatre':()=>house(6,7,[['Theatre',3,3.5]],[it('theatre_screen',3,.15),...[0,1,2].map(i=>it('recliner',1.5+i*1.5,4,180)),...[0,1,2].map(i=>it('recliner',1.5+i*1.5,5.8,180)),it('footlight',.15,3,90)],{openings:[door('a2',.9)],floor:'wood',roof:false})
}
// IN-148: planters along the edge of the upper floor, or of the ground plan.
export function terrace(home){
 const up=home.walls.some(w=>w.level===1), b=bounds(home.walls.filter(w=>(w.level||0)===(up?1:0))); if(!b)return home
 const made=[]; for(let x=b.x1+.9;x<b.x2-.5;x+=1.6)made.push(it('planter',x,b.z2-.35,180,{level:up?1:0}))
 return {...home,items:[...home.items,...made],rooms:[...(home.rooms||[]),{id:uid('r'),name:'Terrace garden',x:(b.x1+b.x2)/2,z:(b.z1+b.z2)/2,level:up?1:0}]}
}
