// Wall tiles for one labelled bathroom. The same panels drive the 3D view and the price.
import {roomAt} from './rooms.js'
import {onLevel,openingPoint,T} from './geometry.js'
export const isBath=name=>/bath|toilet|wash|powder|shower/i.test(name||'')
export function tilePanels(home,room,height){
 const h=onLevel(home,room.level||0), fit=roomAt(h.walls,room.x,room.z); if(!fit)return []
 const out=[], x1=fit.x-fit.w/2, x2=fit.x+fit.w/2, z1=fit.z-fit.d/2, z2=fit.z+fit.d/2
 for(const [alongX,line,from,to,face] of [[true,z1,x1,x2,1],[true,z2,x1,x2,-1],[false,x1,z1,z2,1],[false,x2,z1,z2,-1]]){
  const cuts=h.openings.flatMap(o=>{const w=h.walls.find(w=>w.id===o.wall);if(!w||(alongX?w.z1!==w.z2:w.x1!==w.x2))return []
   const p=openingPoint(o,w); if(Math.abs((alongX?p.z:p.x)-line)>T)return []
   const c=alongX?p.x:p.z; return [{a:c-o.width/2,b:c+o.width/2,low:o.sill||0,high:(o.sill||0)+o.height}]})
  const marks=[...new Set([from,to,...cuts.flatMap(c=>[c.a,c.b]).filter(v=>v>from&&v<to)])].sort((a,b)=>a-b)
  for(let i=1;i<marks.length;i++){
   const a=marks[i-1], b=marks[i], cut=cuts.find(c=>c.a<(a+b)/2&&c.b>(a+b)/2)
   for(const [low,high] of cut?[[0,Math.min(cut.low,height)],[cut.high,height]]:[[0,height]]){
    if(high-low<.01)continue
    const mid=(a+b)/2, off=line+face*.006
    out.push({x:alongX?mid:off,z:alongX?off:mid,y:(low+high)/2,low,w:b-a,h:high-low,rot:alongX?(face>0?0:Math.PI):(face>0?Math.PI/2:-Math.PI/2)})
   }
  }
 }
 return out
}
export const tiledRooms=home=>(home.rooms||[]).filter(r=>isBath(r.name)&&home.bathTiles?.[r.id])
export const tileArea=panels=>panels.reduce((n,p)=>n+p.w*p.h,0)
