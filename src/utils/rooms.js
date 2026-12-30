import {bounds,wallBoxes} from './geometry.js'
// flood fill on a 10 cm grid; null when the point is not enclosed by walls
export function roomAt(walls,x,z){
 const b=bounds(walls); if(!b)return null
 const s=.1, boxes=walls.flatMap(wallBoxes), seen=new Set(), todo=[[Math.floor(x/s),Math.floor(z/s)]]
 let x1=1e9,x2=-1e9,z1=1e9,z2=-1e9
 while(todo.length){
  const [i,j]=todo.pop(), k=i+','+j, px=(i+.5)*s, pz=(j+.5)*s
  if(seen.has(k)||boxes.some(w=>px>w.x1&&px<w.x2&&pz>w.z1&&pz<w.z2))continue
  if(px<b.x1||px>b.x2||pz<b.z1||pz>b.z2)return null
  seen.add(k);x1=Math.min(x1,px);x2=Math.max(x2,px);z1=Math.min(z1,pz);z2=Math.max(z2,pz)
  todo.push([i+1,j],[i-1,j],[i,j+1],[i,j-1])
 }
 return seen.size?{area:seen.size*s*s,x:(x1+x2)/2,z:(z1+z2)/2,w:x2-x1+s,d:z2-z1+s}:null
}
export function preset(bedrooms){
 const W=Math.max(9,bedrooms*3.5), walls=[], openings=[], rooms=[]
 const wall=(x1,z1,x2,z2)=>{const id='w'+walls.length;walls.push({id,x1,z1,x2,z2});return id}
 const open=(w,t,kind='door')=>openings.push({id:'o'+openings.length,wall:w,t,kind,width:kind==='door'?.9:1.5,height:kind==='door'?2.1:1.2,sill:kind==='door'?0:.9})
 const room=(name,x,z)=>rooms.push({id:'r'+rooms.length,name,x,z,level:0})
 const top=wall(0,0,W,0);wall(W,0,W,8.5);const front=wall(0,8.5,W,8.5);wall(0,0,0,8.5)
 const each=W/bedrooms
 for(let i=0;i<bedrooms;i++){open(wall(i*each,3.5,(i+1)*each,3.5),.5);open(top,(i+.5)/bedrooms,'window');room('Bedroom '+(i+1),(i+.5)*each,1.8);if(i)wall(i*each,0,i*each,3.5)}
 open(wall(W-5,4.7,W-2,4.7),.5);open(wall(W-2,4.7,W,4.7),.5);wall(W-5,4.7,W-5,8.5);wall(W-2,4.7,W-2,8.5)
 open(front,(W-5)/2/W);room('Living',(W-5)/2,6.5);room('Kitchen',W-3.5,6.5);room('Bath',W-1,6.5)
 return {walls,openings,rooms,items:[]}
}
export function outline(w,d,court){
 const rect=(p,x,z,w,d)=>[[x,z,x+w,z],[x+w,z,x+w,z+d],[x,z+d,x+w,z+d],[x,z,x,z+d]].map(([x1,z1,x2,z2],i)=>({id:p+i,x1,z1,x2,z2}))
 return {walls:[...rect('a',0,0,w,d),...(court?rect('c',w/2-2,d/2-2,4,4):[])],openings:[],rooms:[],items:[]}
}
export function mirror(h){
 const b=bounds(h.walls); if(!b)return h
 const f=x=>+(b.x1+b.x2-x).toFixed(2)
 const flat=new Set(h.walls.filter(w=>w.z1===w.z2).map(w=>w.id))
 return {...h,court:h.court&&{...h.court,x1:f(h.court.x2),x2:f(h.court.x1)},walls:h.walls.map(w=>({...w,x1:f(w.x1),x2:f(w.x2)})),openings:h.openings,
  items:h.items.map(i=>({...i,x:f(i.x),rot:(360-i.rot)%360})),rooms:h.rooms?.map(r=>({...r,x:f(r.x)}))}
}
