import {useView} from '../../store/useView.js'
import {useState,useRef} from 'react'
import {useHome} from '../../store/useHome.js'
import {litBy} from '../../utils/pick.js'
import {bounds,footprint,openingPoint,snap,len,T,onLevel} from '../../utils/geometry.js'
import {roomAt} from '../../utils/rooms.js'
import {CATALOG,FLOORS} from '../../catalog/items.js'

// Trace the largest closed wall loop so the 2D finish follows the actual
// architectural footprint rather than painting a rectangular bounding box.
function exteriorLoop(walls){
 const key=(x,z)=>`${x.toFixed(3)},${z.toFixed(3)}`, points=new Map(), adj=new Map(), edges=[]
 for(const w of walls){const a=key(w.x1,w.z1),b=key(w.x2,w.z2);if(a===b)continue
  points.set(a,{x:w.x1,z:w.z1});points.set(b,{x:w.x2,z:w.z2});edges.push([a,b])}
 for(const k of points.keys())adj.set(k,[])
 for(const [a,b] of edges){adj.get(a).push(b);adj.get(b).push(a)}
 for(const [k,ns] of adj)ns.sort((a,b)=>Math.atan2(points.get(a).z-points.get(k).z,points.get(a).x-points.get(k).x)-Math.atan2(points.get(b).z-points.get(k).z,points.get(b).x-points.get(k).x))
 const visited=new Set();let best=null,bestArea=0
 for(const [a,ns] of adj)for(const b of ns){const first=`${a}>${b}`;if(visited.has(first))continue
  const face=[],startA=a,startB=b;let u=a,v=b,guard=0
  while(guard++<edges.length*2+2){const directed=`${u}>${v}`;if(visited.has(directed))break;visited.add(directed);face.push(points.get(u))
   const around=adj.get(v)||[],back=around.indexOf(u);if(back<0||!around.length)break
   const next=around[(back-1+around.length)%around.length];u=v;v=next
   if(u===startA&&v===startB)break
  }
  if(face.length>=3&&u===startA&&v===startB){let area=0
   for(let i=0;i<face.length;i++){const p=face[i],q=face[(i+1)%face.length];area+=p.x*q.z-q.x*p.z}
   if(Math.abs(area)>bestArea){bestArea=Math.abs(area);best=face}}
 }
 return best
}
function floorPattern(name,color){
 const wood=/plank|bamboo|wood|sheesham|teak/i.test(name), stone=/marble|granite|kota|terrazzo/i.test(name)
 return wood?{width:1.2,height:.3,background:color,lines:<><path d="M0 .02H1.2M0 .28H1.2M.3 .02V.28M.9 .02V.28"/></>}:stone?{width:1.2,height:1.2,background:color,lines:<><path d="M0 0H1.2V1.2H0Z M.6 0V1.2 M0 .6H1.2"/><path d="M.08 .08L.52 .52M.68 .68L1.12 1.12" opacity=".22"/></>}:{width:.6,height:.6,background:color,lines:<><path d="M0 0H.6V.6H0Z M.3 0V.6 M0 .3H.6"/></>}
}

export default function Plan({tool,zoom=1,feet,floorVisible=true}){
 const {home:all,level,selected,select,edit,place}=useHome(), home=onLevel(all,level)
 const part=useHome(s=>s.part)
 const lit=litBy(home,part), on=id=>selected===id||!!lit&&[...lit.items,...lit.walls,...lit.openings].some(x=>x.id===id)
 const guides=useView(v=>v.guides), planStyle=useView(v=>v.planStyle)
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
  if(before){const ratio=spread()/before;setDrag(null);setPinch(v=>Math.min(4,Math.max(.4,v*ratio)))}} // measure now: a finger may lift before the updater runs
 const lift=e=>touches.current.delete(e.pointerId)
 const outline=exteriorLoop(home.walls), finish=FLOORS[all.floor]||FLOORS.tile, pattern=floorPattern(all.floor||'tile',finish)
 const floorPath=outline?.length?`M ${outline.map(p=>`${p.x} ${p.z}`).join(' L ')} Z`:null
 return <svg ref={svg} className={`architectural-plan plan-${planStyle}`} viewBox={`-1 -1 ${16/z} ${12/z}`} onPointerDownCapture={track} onPointerMoveCapture={track} onPointerUpCapture={lift} onPointerCancel={lift} onPointerDown={down} onDoubleClick={()=>setStart(null)}
  onPointerMove={e=>drag&&setDrag({...drag,...at(e),moved:true})}
  onPointerUp={()=>{if(drag?.moved){const {moved,...i}=drag;place(i)}setDrag(null)}}
  onDragOver={e=>e.preventDefault()} onDrop={e=>{const type=e.dataTransfer.getData('type');if(CATALOG[type])place({id:crypto.randomUUID(),type,rot:0,...at(e)})}}>
  <defs>
   <pattern id="g" width="1" height="1" patternUnits="userSpaceOnUse"><path d="M.1 0V1M.2 0V1M.3 0V1M.4 0V1M.5 0V1M.6 0V1M.7 0V1M.8 0V1M.9 0V1M0 .1H1M0 .2H1M0 .3H1M0 .4H1M0 .5H1M0 .6H1M0 .7H1M0 .8H1M0 .9H1" fill="none" stroke="#c5cec3" strokeWidth=".005"/><path d="M1 0H0V1" fill="none" stroke="#aab8a8" strokeWidth=".02"/></pattern>
   <pattern id="architectural-floor" width={pattern.width} height={pattern.height} patternUnits="userSpaceOnUse"><rect width={pattern.width} height={pattern.height} fill={pattern.background}/><g fill="none" stroke="#574b40" strokeWidth=".018" opacity={/plank|bamboo|wood|sheesham|teak/i.test(all.floor||'')?'.32':'.22'}>{pattern.lines}</g></pattern>
   {floorPath&&<clipPath id="architectural-footprint"><path d={floorPath}/></clipPath>}
  </defs>
  <rect x="-1" y="-1" width="16" height="12" className="plan-canvas" fill="url(#g)"/>
  {floorVisible&&floorPath&&<g clipPath="url(#architectural-footprint)" pointerEvents="none"><path d={floorPath} fill="url(#architectural-floor)" stroke="#75675b" strokeWidth=".035"/></g>}
  {(part?.floor===level||lit?.floor)&&home.walls.length>0&&(b=><rect x={b.x1} y={b.z1} width={b.x2-b.x1} height={b.z2-b.z1} fill="#c62828" opacity=".22"/>)(bounds(home.walls))}
  {/* Architectural walls: dark perimeter edges with a lighter core. */}
  {home.walls.map(w=><g key={w.id} onPointerDown={e=>onWall(e,w)}>
   <line x1={w.x1} y1={w.z1} x2={w.x2} y2={w.z2} stroke={on(w.id)?'#c62828':planStyle==='blueprint'?'#172b46':planStyle==='luxury'?'#4b3023':'#49372b'} strokeWidth={T} strokeLinecap="square"/>
   <line x1={w.x1} y1={w.z1} x2={w.x2} y2={w.z2} stroke={on(w.id)?'#f7d7d2':planStyle==='blueprint'?'#d9e7f4':planStyle==='luxury'?'#d8c5a0':'#e7d6b9'} strokeWidth={T*.72} strokeLinecap="square" pointerEvents="none"/>
   <text className="wall-dimension" x={(w.x1+w.x2)/2+.15} y={(w.z1+w.z2)/2-.2}>{feet?`${Math.floor(Math.round(len(w)*39.37)/12)}' ${Math.round(len(w)*39.37)%12}\"`:`${len(w).toFixed(2)} m`}</text></g>)}
  {home.openings.map(o=>{const w=home.walls.find(w=>w.id===o.wall);if(!w)return null;const p=openingPoint(o,w),L=len(w),dx=(w.x2-w.x1)/L,dz=(w.z2-w.z1)/L,nx=-dz,nz=dx
   const a={x:p.x-dx*o.width/2,y:p.z-dz*o.width/2},b={x:p.x+dx*o.width/2,y:p.z+dz*o.width/2}
   const hinge=a,leaf={x:hinge.x+nx*o.width,y:hinge.y+nz*o.width},sweep=dx*nz-dz*nx>0?1:0
   return <g key={o.id} onPointerDown={e=>{e.stopPropagation();select(o.id)}}>
    <line x1={a.x} y1={a.y} x2={b.x} y2={b.y} stroke="#fff" strokeWidth={T*1.22} strokeLinecap="butt"/>
    {o.kind==='door'?<g fill="none" stroke={on(o.id)?'#c62828':'#46504e'} strokeWidth=".035">
      <line x1={hinge.x} y1={hinge.y} x2={leaf.x} y2={leaf.y}/>
      <path d={`M ${b.x} ${b.y} A ${o.width} ${o.width} 0 0 ${sweep} ${leaf.x} ${leaf.y}`}/>
     </g>:<g stroke={on(o.id)?'#c62828':'#347f9b'} strokeWidth=".045" fill="none">
      <line x1={a.x+nx*T*.24} y1={a.y+nz*T*.24} x2={b.x+nx*T*.24} y2={b.y+nz*T*.24}/>
      <line x1={a.x-nx*T*.24} y1={a.y-nz*T*.24} x2={b.x-nx*T*.24} y2={b.y-nz*T*.24}/>
     </g>}
    <text className="opening-size" x={p.x+nx*.28} y={p.z+nz*.28} textAnchor="middle">{o.kind==='door'?'D':'W'} {Math.round(o.width*1000)}×{Math.round(o.height*1000)}</text>
   </g>})}
  {home.items.filter(i=>!useHome.getState().hidden[CATALOG[i.type].layer]).map(i=>{const v=drag?.id===i.id?drag:i,f=footprint(v)
   return <g key={i.id} onPointerDown={e=>{if(tool!=='select')return;e.stopPropagation();select(i.id);if(!i.locked)setDrag(i)}}>
    <rect x={f.x1} y={f.z1} width={f.x2-f.x1} height={f.z2-f.z1} fill={CATALOG[i.type].color} opacity=".85" stroke={on(i.id)?'#c62828':'none'} strokeWidth=".1"/>
    <text x={f.x1+.05} y={v.z}>{CATALOG[i.type].name}</text></g>})}
  {(all.rooms||[]).filter(r=>(r.level||0)===useHome.getState().level).map(r=>{const fit=roomAt(home.walls,r.x,r.z);return <g key={r.id} pointerEvents="none">
   <text className="room-name" x={fit?.x??r.x} y={fit?.z??r.z} textAnchor="middle">{r.name.toUpperCase()}</text>
   {fit&&<text className="room-area" x={fit.x} y={fit.z+.28} textAnchor="middle">{fit.area.toFixed(1)} m²</text>}
  </g>})}
  {guides&&home.items.filter(i=>i.id===selected&&!CATALOG[i.type].layer).map(i=>{const c=CATALOG[i.type],need=Math.max(.6,c.clear)
   return <rect key="clear" aria-label="Clearance guide" x={-c.w/2} y={c.d/2} width={c.w} height={need} fill="#2f9d55" opacity=".25" transform={`translate(${i.x} ${i.z}) rotate(${-i.rot})`} pointerEvents="none"/>})}
  <g aria-label="Compass" transform={`translate(-.4 -.4) rotate(${-(all.north||0)})`}><circle r=".45" fill="#fff" stroke="#8b4a32" strokeWidth=".03"/><path d="M0 -.4L.12 0H-.12Z" fill="#c0392b"/><text y="-.45" textAnchor="middle" style={{fontSize:'.25px'}}>N</text></g>
  {(()=>{const b=bounds(home.walls);if(!b)return null;const w=b.x2-b.x1,d=b.z2-b.z1,yy=b.z1-.65,xx=b.x1-.65;return <g className="overall-dimensions" pointerEvents="none" fill="none" stroke="currentColor" strokeWidth=".018"><path d={`M ${b.x1} ${yy+.12}V${yy-.12} M ${b.x2} ${yy+.12}V${yy-.12} M ${b.x1} ${yy}H${b.x2} M ${xx-.12} ${b.z1}H${xx+.12} M ${xx-.12} ${b.z2}H${xx+.12} M ${xx} ${b.z1}V${b.z2}`} /><g fill="currentColor" stroke="none"><text x={(b.x1+b.x2)/2} y={yy-.12} textAnchor="middle">{feet?`${(w*3.28084).toFixed(1)} ft`:`${w.toFixed(2)} m`}</text><text x={xx-.12} y={(b.z1+b.z2)/2} textAnchor="middle" transform={`rotate(-90 ${xx-.12} ${(b.z1+b.z2)/2})`}>{feet?`${(d*3.28084).toFixed(1)} ft`:`${d.toFixed(2)} m`}</text></g></g>})()}
  <g className="plan-grid" pointerEvents="none"><rect x="-1" y="-1" width="16" height="12" fill="url(#g)" opacity=".35"/>
   {Array.from({length:15},(_,i)=><text key={'x'+i} x={i} y="-.7" fontSize=".2" textAnchor="middle">{i} m</text>)}
   {Array.from({length:10},(_,i)=><text key={'y'+i} x="-.65" y={i+.07} fontSize=".2" textAnchor="middle">{i+1>1?i:''}</text>)}</g>
  <g className="plan-scale" transform="translate(10.5 10.2)" pointerEvents="none"><path d="M0 0H2 M0 -.08V.08 M1 -.08V.08 M2 -.08V.08" strokeWidth=".035"/><text x="1" y="-.16" textAnchor="middle">2 m</text></g>
  {start&&<circle cx={start.x} cy={start.z} r=".12" fill="#d9a441"/>}
 </svg>
}
