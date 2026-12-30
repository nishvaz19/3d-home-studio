import {CRIBS} from '../catalog/cribs.js'
import {bounds} from './geometry.js'
import {place} from './luxury.js'
// Rebuilds the whole pack: outdoor pieces in rows behind the house, indoor pieces in the first room with space.
export function cribs(home,keys){
 let items=home.items.filter(i=>i.pack!=='cribs'); const missed=[], b=bounds(home.walls.filter(w=>!w.level))
 let x=b?b.x1-4:0, z=b?b.z1-1.5:0, deep=0
 for(const [key,,,,out,w,d] of CRIBS){
  if(!keys.includes(key)||!b)continue
  const add=at=>items.push({id:'cribs-'+key,type:key,pack:'cribs',...at})
  if(out){
   if(x+w>b.x2+8){x=b.x1-4;z-=deep+1;deep=0}
   add({x:x+w/2,z:z-d/2,rot:0});x+=w+1;deep=Math.max(deep,d)
  }else{
   let at=null
   for(const r of home.rooms||[])if(!r.level&&(at=place(home,items,r,key)))break
   at?add(at):missed.push(key)
  }
 }
 return {...home,items,wizard:{...home.wizard,cribs:keys,cribsMissed:missed}}
}
