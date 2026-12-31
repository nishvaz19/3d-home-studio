import {useView} from '../../store/useView.js'
import {useState,useRef} from 'react'
import {useHome} from '../../store/useHome.js'
import {usedBy} from '../../utils/pick.js'
import {bounds,footprint,openingPoint,snap,len,T,onLevel} from '../../utils/geometry.js'
import {CATALOG} from '../../catalog/items.js'
export default function Plan({tool,zoom=1,feet}){
 const {home:all,level,selected,select,edit,place}=useHome(), home=onLevel(all,level)
 const part=useHome(s=>s.part)
 const lit=part?.row?usedBy(home,part.row):null, on=id=>selected===id||!!lit&&[...lit.items,...lit.walls,...lit.openings].some(x=>x.id===id)
 const guides=useView(v=>v.guides)
 const [start,setStart]=useState(null), [drag,setDrag]=useState(null), svg=useRef()
 const at=e=>{const p=new DOMPoint(e.clientX,e.clientY).matrixTransform(svg.current.getScreenCTM().inverse());return {x:snap(p.x),z:snap(p.y)}}
 const down=e=>{
  if(tool==='room'){const p=at(e),name=prompt('Room name','Bedroom');if(name)edit(h=>({...h,rooms:[...(h.rooms||[]),{...p,id:crypto.randomUUID(),name:name.slice(0,30),level:useHome.getState().level}]}));return}
  if(tool!=='wall'){const p=at(e),b=bounds(home.walls);select(null);if(tool==='select'&&b&&p.x>b.x1&&p.x<b.x2&&p.z>b.z1&&p.z<b.z2)useHome.getState().pick({floor:level});return}
  let p=at(e); if(!start)return setStart(p)
  if(useView.getState().diagonal){const a=Math.round(Math.atan2(p.z-start.z,p.x-start.x)/(Math.PI/4))*Math.PI/4, r=Math.hypot(p.x-start.x,p.z-start.z);p={x:+(start.x+Math.cos(a)*r).toFixed(2),z:+(start.z+Math.sin(a)*r).toFixed(2)}}
  else p=Math.abs(p.x-start.x)>Math.abs(p.z-start.z)?{x:p.x,z:start.z}:{x:start.x,z:p.z}
  // snap to a nearby wall end, keeping the chosen direction
  for(const w of home.walls)for(const [x,z] of [[w.x1,w.z1],[w.x2,w.z2]])if(Math.hypot(x-p.x,z-p.z)<.2)p={x,z}
  if(len({x1:start.x,z1:start.z,x2:p.x,z2:p.z})>.3)edit(h=>({...h,walls:[...h.walls,{level,id:crypto.randomUUID(),x1:start.x,z1:start.z,x2:p.x,z2:p.z}]}))
  setStart(p)
 }
 const onWall=(e,w)=>{
  if(tool==='wall'||tool==='room')return
  e.stopPropagation()
  if(tool==='select')return select(w.id)
  const p=at(e), L=len(w), width=tool==='door'?1:1.5
  if(L<width+T)return
  const raw=Math.hypot(p.x-w.x1,p.z-w.z1)/L, m=(width+T)/2/L, t=Math.min(1-m,Math.max(m,raw))
  edit(h=>({...h,openings:[...h.openings,{id:crypto.randomUUID(),wall:w.id,t,kind:tool,width,height:tool==='door'?2.1:1.2,sill:tool==='door'?0:.9}]}))
 }
 const touches=useRef(new Map()), [pinch,setPinch]=useState(1), z=zoom*pinch
 const spread=()=>{const [a,b]=[...touches.current.values()];return Math.hypot(a.x-b.x,a.y-b.y)}
 const track=e=>{if(e.pointerType!=='touch')return;const before=touches.current.size===2?spread():0;touches.current.set(e.pointerId,{x:e.clientX,y:e.clientY})
  if(before){setDrag(null);setPinch(v=>Math.min(4,Math.max(.4,v*spread()/before)))}}
 const lift=e=>touches.current.delete(e.pointerId)
 return <svg ref={svg} viewBox={`-1 -1 ${16/z} ${12/z}`} onPointerDownCapture={track} onPointerMoveCapture={track} onPointerUpCapture={lift} onPointerCancel={lift} onPointerDown={down} onDoubleClick={()=>setStart(null)}
  onPointerMove={e=>drag&&setDrag({...drag,...at(e),moved:true})}
  onPointerUp={()=>{if(drag?.moved){const {moved,...i}=drag;place(i)}setDrag(null)}}
  onDragOver={e=>e.preventDefault()} onDrop={e=>{const type=e.dataTransfer.getData('type');if(CATALOG[type])place({id:crypto.randomUUID(),type,rot:0,...at(e)})}}>
  <defs><pattern id="g" width="1" height="1" patternUnits="userSpaceOnUse"><path d="M1 0H0V1" fill="none" stroke="#c5cec3" strokeWidth=".02"/></pattern></defs>
  <rect x="-1" y="-1" width="16" height="12" fill="url(#g)"/>
  {(part?.floor===level||lit?.floor)&&home.walls.length>0&&(b=><rect x={b.x1} y={b.z1} width={b.x2-b.x1} height={b.z2-b.z1} fill="#d9a441" opacity=".22"/>)(bounds(home.walls))}
  {home.walls.map(w=><g key={w.id} onPointerDown={e=>onWall(e,w)}>
   <line x1={w.x1} y1={w.z1} x2={w.x2} y2={w.z2} stroke={on(w.id)?'#d9a441':'#8b4a32'} strokeWidth={T} strokeLinecap="square"/>
   <text x={(w.x1+w.x2)/2+.15} y={(w.z1+w.z2)/2-.2}>{feet?`${Math.floor(Math.round(len(w)*39.37)/12)}' ${Math.round(len(w)*39.37)%12}"`:`${len(w).toFixed(2)} m`}</text></g>)}
  {home.openings.map(o=>{const w=home.walls.find(w=>w.id===o.wall),p=openingPoint(o,w),flat=w.z1===w.z2
   return <rect key={o.id} x={p.x-(flat?o.width:T)/2} y={p.z-(flat?T:o.width)/2} width={flat?o.width:T} height={flat?T:o.width} transform={w.x1!==w.x2&&w.z1!==w.z2?`rotate(${Math.atan2(w.z2-w.z1,w.x2-w.x1)*180/Math.PI-90} ${p.x} ${p.z})`:undefined}
    fill={o.kind==='door'?'#fff':'#8fc3d4'} stroke={on(o.id)?'#d9a441':'#333'} strokeWidth=".04" onPointerDown={e=>{e.stopPropagation();select(o.id)}}/>})}
  {home.openings.map(o=>{const w=home.walls.find(w=>w.id===o.wall),p=openingPoint(o,w);return <text key={'s'+o.id} className="opening-size" x={p.x} y={p.z+.3} textAnchor="middle">{o.kind==='door'?'D':'W'} {Math.round(o.width*1000)} x {Math.round(o.height*1000)}</text>})}
  {home.items.filter(i=>!useHome.getState().hidden[CATALOG[i.type].layer]).map(i=>{const v=drag?.id===i.id?drag:i,f=footprint(v)
   return <g key={i.id} onPointerDown={e=>{if(tool!=='select')return;e.stopPropagation();select(i.id);if(!i.locked)setDrag(i)}}>
    <rect x={f.x1} y={f.z1} width={f.x2-f.x1} height={f.z2-f.z1} fill={CATALOG[i.type].color} opacity=".85" stroke={on(i.id)?'#d9a441':'none'} strokeWidth=".1"/>
    <text x={f.x1+.05} y={v.z}>{CATALOG[i.type].name}</text></g>})}
  {(all.rooms||[]).filter(r=>(r.level||0)===useHome.getState().level).map(r=><text key={r.id} x={r.x} y={r.z} textAnchor="middle" style={{fontSize:'.3px'}}>{r.name}</text>)}
  {guides&&home.items.filter(i=>i.id===selected&&!CATALOG[i.type].layer).map(i=>{const c=CATALOG[i.type],need=Math.max(.6,c.clear)
   return <rect key="clear" aria-label="Clearance guide" x={-c.w/2} y={c.d/2} width={c.w} height={need} fill="#2f9d55" opacity=".25" transform={`translate(${i.x} ${i.z}) rotate(${-i.rot})`} pointerEvents="none"/>})}
  <g aria-label="Compass" transform={`translate(-.4 -.4) rotate(${-(all.north||0)})`}><circle r=".45" fill="#fff" stroke="#8b4a32" strokeWidth=".03"/><path d="M0 -.4L.12 0H-.12Z" fill="#c0392b"/><text y="-.45" textAnchor="middle" style={{fontSize:'.25px'}}>N</text></g>
  {start&&<circle cx={start.x} cy={start.z} r=".12" fill="#d9a441"/>}
 </svg>
}
