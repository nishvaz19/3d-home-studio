import {picture} from '../utils/image.js'
import {useState} from 'react'
import {useHome} from '../store/useHome.js'
import {CATALOG} from '../catalog/items.js'
import {roomAt,preset,outline,mirror} from '../utils/rooms.js'
import {onLevel,len,H} from '../utils/geometry.js'
const FT=10.764
export default function Rooms(){
 const {home,selected,level,edit}=useHome(), item=home.items.find(i=>i.id===selected), h=onLevel(home,level)
 const [r,setR]=useState({loading:25})
 const rooms=(home.rooms||[]).filter(x=>(x.level||0)===level).map(x=>({...x,fit:roomAt(h.walls,x.x,x.z)}))
 const carpet=rooms.reduce((n,x)=>n+(x.fit?.area||0),0), walls=h.walls.reduce((n,w)=>n+len(w)*(home.thickness||.2),0), built=carpet+walls
 const patch=p=>edit(x=>({...x,items:x.items.map(i=>i.id===selected?{...i,...p}:i)}))
 const load=v=>{if(!v||!confirm('Replace the current design with this layout?'))return
  const [a,b,c]=v.split('x'), layout=b?outline(+a,+b,c):preset(+a);edit(x=>({...x,...layout}))}
 const centre=()=>{const f=roomAt(h.walls,item.x,item.z);if(f)patch({x:+f.x.toFixed(2),z:+f.z.toFixed(2)})}
 const picture=()=>{const src=document.querySelector('canvas'),c=document.createElement('canvas');c.width=src.width;c.height=src.height
  const g=c.getContext('2d');g.drawImage(src,0,0);g.font=`${c.width/30}px sans-serif`;g.fillStyle='#fff';g.strokeStyle='#000';g.strokeText('3D Home Studio',20,c.height-24);g.fillText('3D Home Studio',20,c.height-24)
  Object.assign(document.createElement('a'),picture(c,'home-watermarked')).click()}
 const page=size=>{document.getElementById('page')?.remove();document.head.insertAdjacentHTML('beforeend',`<style id="page">@page{size:${size} landscape}</style>`);print()}
 const sum=f=>home.items.filter(f).reduce((n,i)=>{const c=CATALOG[i.type];return n+c.w*c.d*c.h},0)
 const input=(k,label)=><label>{label} <input type="number" min="0" style={{width:80}} value={r[k]} onChange={e=>setR({...r,[k]:e.target.value})}/></label>
 return <>
  <div className="bar">
   <label>Layout <select value="" onChange={e=>load(e.target.value)}><option value="">Choose</option>{[1,2,3,4].map(n=><option key={n} value={n}>{n} BHK</option>)}<option value="15.2x9.1">Plot 50 × 30 ft outline</option><option value="12x10xcourt">Courtyard house</option></select></label>
   <label>Ceiling <select value={home.height||3} onChange={e=>edit(x=>({...x,height:+e.target.value}))}>{[[2.44,'8 ft'],[2.9,'9.5 ft'],[3,'Standard'],[3.05,'10 ft'],[3.35,'11 ft']].map(([v,l])=><option key={l} value={v}>{l}</option>)}</select></label>
   <button onClick={()=>edit(mirror)}>Mirror plan</button>
   <button disabled={!item} onClick={()=>patch({locked:!item.locked})}>{item?.locked?'Unlock item':'Lock item'}</button>
   <label>Lift (m) <input type="number" step=".1" min="0" max="3" style={{width:60}} disabled={!item||item.locked} value={item?.lift||0} onChange={e=>patch({lift:+e.target.value})}/></label>
   <button disabled={!item||item.locked} onClick={centre}>Centre in room</button>
   <button onClick={picture}>Watermarked picture</button><button onClick={()=>page('A4')}>Print A4</button><button onClick={()=>page('A3')}>Print A3</button></div>
  <section><div><h2>Room areas</h2>
    {rooms.length?<table><tbody>{rooms.map(x=><tr key={x.id}><td>{x.name}</td><td>{x.fit?`${(x.fit.area*FT).toFixed(0)} sq ft`:'Not enclosed'}</td><td><button onClick={()=>edit(h=>({...h,rooms:h.rooms.filter(y=>y.id!==x.id)}))}>Remove</button></td></tr>)}</tbody></table>:<p>Choose the room tool and click inside a room on the plan.</p>}
    <p>Carpet {(carpet*FT).toFixed(0)}, built-up about {(built*FT).toFixed(0)}, super built-up {(built*FT*(1+r.loading/100)).toFixed(0)} sq ft. {input('loading','Loading %')}</p>
    <p>Storage volume {sum(i=>/wardrobe|closet|cabinet|storage|trunk|almirah|rack/.test(i.type)).toFixed(1)} m³. Ceiling {H} m.</p></div>
  </section></>
}
