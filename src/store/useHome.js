import {create} from 'zustand'
import {snapToWall,onLevel} from '../utils/geometry.js'
import {useView} from './useView.js'
import {sample} from '../catalog/sample.js'
export const useHome=create((set,get)=>({
 home:sample, past:[], future:[], selected:null, part:null, level:0, baseline:null, hidden:{},
 edit:fn=>set(s=>({past:[...s.past.slice(-49),s.home],future:[],part:null,home:fn(s.home)})),
 undo:()=>set(s=>s.past.length?{home:s.past.at(-1),past:s.past.slice(0,-1),future:[s.home,...s.future]}:{}),
 redo:()=>set(s=>s.future.length?{home:s.future[0],future:s.future.slice(1),past:[...s.past,s.home]}:{}),
 select:selected=>{const g=useView.getState().grouping;if(g&&selected&&!g.includes(selected))useView.setState({grouping:[...g,selected]});set({selected,part:null})},
 // A floor, roof or design feature: components that have no id of their own.
 pick:part=>set({selected:null,part}),
 place:item=>{if(get().home.items.find(i=>i.id===item.id)?.locked)return;const level=item.level??get().level;get().edit(h=>{const old=h.items.find(i=>i.id===item.id), next=snapToWall({...item,level},onLevel(h,level).walls)
   const dx=old?next.x-old.x:0, dz=old?next.z-old.z:0 // grouped items move together
   return {...h,items:[...h.items.filter(i=>i.id!==item.id).map(i=>next.group&&i.group===next.group&&!i.locked?{...i,x:i.x+dx,z:i.z+dz}:i),next]}})},
 remove:()=>get().edit(h=>{const id=get().selected,f=a=>a.filter(x=>x.id!==id)
  return {...h,items:f(h.items),walls:f(h.walls),openings:f(h.openings).filter(o=>o.wall!==id)}})
}))
if(import.meta.env?.DEV)window.__s=useHome
