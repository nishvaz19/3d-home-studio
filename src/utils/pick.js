// Which quotation lines belong to the component that was clicked (in the plan or in 3D).
import {CATALOG} from '../catalog/items.js'
import {SIGNATURE} from '../catalog/signature.js'
import {len} from './geometry.js'

// Returns {name, keys, own}. own[key] is this component's share of a line's quantity.
export function partOf(home,selected,part){
 if(part?.row)return {name:part.name,keys:[part.row],own:{}}
 if(part?.ids)return {name:part.name,keys:part.keys||[],own:{}}
 const item=home.items.find(i=>i.id===selected)
 if(item){const c=CATALOG[item.type],point={Electrical:'wiring_point',Plumbing:'plumbing_point'}[c.layer]
  const own={[item.type]:1,...(point&&{[point]:1})};return {name:c.name,keys:Object.keys(own),own}}
 const wall=home.walls.find(w=>w.id===selected)
 if(wall){const L=len(wall),h=home.height||3,area=L*h-home.openings.filter(o=>o.wall===wall.id).reduce((n,o)=>n+o.width*o.height,0)
  const own={masonry:area,[`paint-${home.finish}`]:area*2.1,skirting:L*2}
  return {name:`Wall, ${L.toFixed(2)} m`,keys:[...Object.keys(own),...(wall.double?['double_height']:[])],own}}
 const o=home.openings.find(o=>o.id===selected)
 if(o){const door=o.kind==='door',own={[o.kind]:1,...(door?{door_hardware:1,...(o.style&&{['door_'+o.style]:1}),...(o.brass&&{brass_strip:1}),...(o.step&&{threshold_step:1})}:{window_grill:o.width*o.height})}
  return {name:`${door?'Door':'Window'}, ${Math.round(o.width*1000)} x ${Math.round(o.height*1000)} mm`,keys:Object.keys(own),own}}
 if(part?.floor!=null)return {name:'Floor',keys:[`floor-${home.floor}`],own:{}}
 if(part?.roof)return {name:'Roof',keys:['roof','parapet','terrace_garden','terrace_pergola','terrace_solar','terrace_tank',...SIGNATURE.filter(s=>s.roof).map(s=>'sig_'+s.key)],own:{}}
 if(part?.sig)return {name:SIGNATURE.find(s=>s.key===part.sig)?.name||'Design feature',keys:['sig_'+part.sig],own:{}}
 return null
}

// The components a quotation line stands for.
export function usedBy(home,key){
 const door=/^door|^(brass_strip|threshold_step)$/.test(key), style=key.match(/^door_(teak|carved|jaali|panelled|mesh|grill)$/)?.[1]
 return {
  items:home.items.filter(i=>i.type===key||(key==='wiring_point'&&CATALOG[i.type].layer==='Electrical')||(key==='plumbing_point'&&CATALOG[i.type].layer==='Plumbing')),
  walls:home.walls.filter(w=>/^paint-|^(masonry|skirting)$/.test(key)||(key==='double_height'&&w.double)),
  openings:home.openings.filter(o=>door?o.kind==='door'&&(!style||o.style===style)&&(key!=='brass_strip'||o.brass)&&(key!=='threshold_step'||o.step):/^window/.test(key)&&o.kind==='window'),
  floor:/^floor-|^false_ceiling$/.test(key)}
}
// true: open the house up to see it. false: it is the roof. null: nothing to show in 3D.
export function reveals(home,key){
 if(/^(roof|parapet)$|^terrace_/.test(key)||SIGNATURE.some(s=>s.roof&&key==='sig_'+s.key))return false
 const u=usedBy(home,key);return u.items.length||u.walls.length||u.openings.length||u.floor?true:null
}

export const litBy=(home,part)=>part?.row?usedBy(home,part.row):part?.ids?{items:home.items.filter(i=>part.ids.includes(i.id)),walls:[],openings:[],floor:false}:null
