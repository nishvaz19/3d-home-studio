import {SIGNATURE} from '../../catalog/signature.js'
import {atriumWalker} from '../../utils/atriumWalk.js'
import {isOn} from '../../utils/signature.js'
import Signature from './Signature.jsx'
import {Sky} from '@react-three/drei'
import {Gable,Flat,Terrace,RoofEngineeringEdges} from './Roofs.jsx'
import {roofZones} from '../../utils/roof.js'
import {spiralStairLayout} from '../../utils/staircase.js'
import Extras3D from './Extras3D.jsx'
import Motion from './Motion.jsx'
import Living from './Living.jsx'
import {useState,useEffect,useMemo,useRef,Suspense} from 'react'
import {Openings,Spread,Rig,Compass,Floor,Grills,Flap,WallFinish,BathTiles} from './Details.jsx'
import {litBy} from '../../utils/pick.js'
import {useView,camera} from '../../store/useView.js'
import {sunPosition} from '../../utils/sun.js'
import {Canvas,useFrame,useThree} from '@react-three/fiber'
import {OrbitControls,PointerLockControls,useGLTF} from '@react-three/drei'
import {Geometry,Base,Subtraction} from '@react-three/csg'
import * as THREE from 'three'
import {useHome} from '../../store/useHome.js'
import {len,T,H,onLevel,bounds,blocked} from '../../utils/geometry.js'
import {CATALOG,FINISHES,FLOORS,MATERIALS} from '../../catalog/items.js'
import {wallCanvas} from '../../utils/wallTexture.js'
// NX-181 lighting scenes: [sky, light colour, ambient, sun]
const MOODS={'Morning sun':['#ffe9c9','#fff1d0',.9,2.4],'Warm evening':['#f0b98a','#ffdcb4',1.7,1.3],'Diwali festival':['#241a3a','#ffb060',.35,.3],'Night mood':['#10162a','#8aa0ff',.25,.25]}
function tiles(){
 const c=document.createElement('canvas');c.width=c.height=64;const g=c.getContext('2d')
 g.fillStyle='#a94f32';g.fillRect(0,0,64,64);g.fillStyle='#7c3522';for(let x=0;x<64;x+=16)g.fillRect(x,0,3,64);g.fillRect(0,58,64,6)
 const t=new THREE.CanvasTexture(c);t.wrapS=t.wrapT=THREE.RepeatWrapping;t.colorSpace=THREE.SRGBColorSpace;return t
}
// hip roof with 0.6 m eaves; UVs in metres so tiles keep their size
function Roof({b,y,map,slope=30}){
 const geo=useMemo(()=>{
  const x1=b.x1-.6,x2=b.x2+.6,z1=b.z1-.6,z2=b.z2+.6,run=Math.min(3,Math.min(x2-x1,z2-z1)/2*Math.tan(Math.max(0,Math.min(60,slope))*Math.PI/180)),r=run*.55,cx=(x1+x2)/2,cz=(z1+z2)/2
  const hx=Math.max(0,(x2-x1)/2-run),hz=Math.max(0,(z2-z1)/2-run),A=[x1,0,z1],B=[x2,0,z1],C=[x2,0,z2],D=[x1,0,z2],P=[cx-hx,r,cz-hz],Q=[cx+hx,r,cz+hz]
  const wide=x2-x1>=z2-z1
  const tri=wide?[D,C,Q,D,Q,P,B,A,P,B,P,Q,A,D,P,C,B,Q]:[D,C,Q,B,A,P,A,D,Q,A,Q,P,C,B,P,C,P,Q]
  const g=new THREE.BufferGeometry();g.setAttribute('position',new THREE.Float32BufferAttribute(tri.flat(),3))
  g.setAttribute('uv',new THREE.Float32BufferAttribute(tri.flatMap(p=>[p[0]+p[2],p[1]*2+p[2]-p[0]]),2));g.computeVertexNormals();return g
 },[b.x1,b.x2,b.z1,b.z2,slope])
 return <mesh geometry={geo} position-y={y} castShadow><meshStandardMaterial map={map} side={THREE.DoubleSide}/></mesh>
}
// An open courtyard is left uncovered: roof the four wings around it instead of the whole plan.
const roofParts=(b,c)=>c?[{x1:b.x1,x2:b.x2,z1:b.z1,z2:c.z1},{x1:b.x1,x2:b.x2,z1:c.z2,z2:b.z2},{x1:b.x1,x2:c.x1,z1:c.z1,z2:c.z2},{x1:c.x2,x2:b.x2,z1:c.z1,z2:c.z2}]:[b]
function Verandah({b,map}){
 const w=b.x2-b.x1,n=Math.ceil(w/3)
 return <group><mesh position={[b.x1+w/2,2.65,b.z2+1]} rotation-x={.25} castShadow><boxGeometry args={[w+.6,.08,2.2]}/><meshStandardMaterial map={map}/></mesh>
  {Array.from({length:n+1},(_,i)=><mesh key={i} position={[b.x1+i*w/n,1.2,b.z2+1.8]} castShadow><cylinderGeometry args={[.08,.1,2.4]}/><meshStandardMaterial color="#5c3a26"/></mesh>)}</group>
}
// R47: white grain or weave map, tinted by the material colour; metals and glass stay smooth.
const GRAIN={}
function grain(mat){
 const m=MATERIALS[mat]
 if(m.metalness>.3||m.transparent)return null
 if(!GRAIN[mat]){const t=new THREE.CanvasTexture(wallCanvas(mat,'#ffffff'));t.wrapS=t.wrapT=THREE.RepeatWrapping;t.colorSpace=THREE.SRGBColorSpace;GRAIN[mat]=t}
 return GRAIN[mat]
}
function Model({type,mat}){const {scene}=useGLTF(`/models/${type}.glb`,'/draco/');const copy=useMemo(()=>{const c=scene.clone();c.traverse(o=>{o.castShadow=true;if(o.isMesh&&MATERIALS[mat]){o.material=o.material.clone();const {color,...look}=MATERIALS[mat];Object.assign(o.material,look);o.material.map=grain(mat);if(color)o.material.color.set(color)}});return c},[scene,mat]);return <primitive object={copy}/>}
// Bespoke spiral stair: individually modelled stone treads, a continuous centre
// column, forged balusters and a smooth helical handrail (not a generic box GLB).
function SpiralStaircase({height=3}){
 const layout=spiralStairLayout({height}),count=layout.steps,outer=layout.radius,inner=layout.innerRadius,rise=layout.height,stepH=layout.rise
 const treads=useMemo(()=>Array.from({length:count},(_,i)=>{
  const a0=-Math.PI/2+i*Math.PI*2/count,a1=a0+Math.PI*2/count-.035,shape=new THREE.Shape()
  shape.moveTo(inner*Math.cos(a0),inner*Math.sin(a0));shape.lineTo(outer*Math.cos(a0),outer*Math.sin(a0));shape.absarc(0,0,outer,a0,a1,false);shape.lineTo(inner*Math.cos(a1),inner*Math.sin(a1));shape.absarc(0,0,inner,a1,a0,true)
  const g=new THREE.ExtrudeGeometry(shape,{depth:.105,bevelEnabled:true,bevelSegments:1,steps:1,bevelSize:.012,bevelThickness:.012,curveSegments:12});g.rotateX(-Math.PI/2);g.computeVertexNormals();return g
 }),[])
 const rail=useMemo(()=>{
  const pts=Array.from({length:count*8+1},(_,i)=>{const t=i/(count*8),a=-Math.PI/2+t*Math.PI*2;return new THREE.Vector3((outer-.08)*Math.cos(a),.22+t*rise,(outer-.08)*Math.sin(a))})
  return new THREE.TubeGeometry(new THREE.CatmullRomCurve3(pts),count*8, .035,10,false)
 },[rise])
 const innerRail=useMemo(()=>{
  const pts=Array.from({length:count*8+1},(_,i)=>{const t=i/(count*8),a=-Math.PI/2+t*Math.PI*2;return new THREE.Vector3((inner+.12)*Math.cos(a),.22+t*rise,(inner+.12)*Math.sin(a))})
  return new THREE.TubeGeometry(new THREE.CatmullRomCurve3(pts),count*8,.025,8,false)
 },[rise])
 useEffect(()=>()=>{treads.forEach(g=>g.dispose());rail.dispose();innerRail.dispose()},[treads,rail,innerRail])
 return <group>
  <mesh position={[0,rise/2,0]} castShadow><cylinderGeometry args={[.105,.13,rise+.12,32]}/><meshStandardMaterial color="#4a4a4a" metalness={.7} roughness={.28}/></mesh>
  {treads.map((g,i)=><group key={i} position={[0,i*stepH,0]}><mesh geometry={g} castShadow receiveShadow><meshStandardMaterial color={i%3===0?'#e7e2d8':'#f5f2eb'} roughness={.34} metalness={.04}/></mesh>
   <mesh position={[(outer-.08)*Math.cos(-Math.PI/2+i*Math.PI*2/count),.12,(outer-.08)*Math.sin(-Math.PI/2+i*Math.PI*2/count)]}><cylinderGeometry args={[.018,.018,.24,8]}/><meshStandardMaterial color="#3c3935" metalness={.72} roughness={.3}/></mesh>
   <mesh position={[(inner+.12)*Math.cos(-Math.PI/2+i*Math.PI*2/count),.12,(inner+.12)*Math.sin(-Math.PI/2+i*Math.PI*2/count)]}><cylinderGeometry args={[.014,.014,.24,8]}/><meshStandardMaterial color="#b18a4c" metalness={.78} roughness={.28}/></mesh>
  </group>)}
  <mesh geometry={rail} castShadow><meshStandardMaterial color="#3b3834" metalness={.78} roughness={.24}/></mesh>
  <mesh geometry={innerRail}><meshStandardMaterial color="#c69a4a" metalness={.8} roughness={.25}/></mesh>
  <mesh position={[0,rise+.02,0]}><cylinderGeometry args={[outer*.48,outer*.48,.12,48]}/><meshStandardMaterial color="#e8e3d9" roughness={.4}/></mesh>
 </group>
}
function Walk({home}){
 const keys=useRef({}),camera=useThree(s=>s.camera)
 const b=bounds(home.walls.filter(w=>!w.level)), hallOn=!!b&&SIGNATURE.some(s=>s.atrium&&isOn(home,s))
 const hallKey=hallOn?[b.x1,b.x2,b.z1,b.z2].join():''
 const hall=useMemo(()=>hallKey?atriumWalker(b):null,[hallKey]), feet=useRef(0)
 useEffect(()=>{const [px,pz]=hall?hall.start:[8,8];feet.current=0;camera.position.set(px,1.6,pz);camera.lookAt(px,1.6,0)
  const k=e=>keys.current[e.code]=e.type==='keydown';addEventListener('keydown',k);addEventListener('keyup',k)
  return()=>{removeEventListener('keydown',k);removeEventListener('keyup',k)}},[camera,hall])
 useFrame((_,dt)=>{const k=keys.current,f=!!(k.KeyW||k.ArrowUp)-!!(k.KeyS||k.ArrowDown),r=!!(k.KeyD||k.ArrowRight)-!!(k.KeyA||k.ArrowLeft)
  if(!f&&!r)return
  const d=camera.getWorldDirection(new THREE.Vector3()).setY(0).normalize(),s=2.5*Math.min(dt,.05)
  const x=camera.position.x+(d.x*f-d.z*r)*s,z=camera.position.z+(d.z*f+d.x*r)*s
  if(hall){const y=hall.move(x,z,feet.current);if(y!==null){feet.current=y;camera.position.set(x,y+1.6,z)}}
  else if(!blocked(onLevel(home,0),x,z))camera.position.set(x,1.6,z)})
 return <PointerLockControls/>
}
// Nearest visible, solid hit. Guides and selection wireframes are see-through to clicks.
function pickAt({raycaster,camera,scene,gl},x,y){
 const r=gl.domElement.getBoundingClientRect()
 raycaster.setFromCamera(new THREE.Vector2((x-r.left)/r.width*2-1,1-(y-r.top)/r.height*2),camera)
 for(const {object} of raycaster.intersectObjects(scene.children,true)){
  const m=object.material;if(!object.isMesh||m.wireframe||(m.transparent&&m.opacity<.5))continue
  let found,shown=true
  for(let o=object;o;o=o.parent){shown&&=o.visible;found||=o.userData.pick&&{...o.userData.pick,object:o}}
  if(!shown)continue
  if(!found)return null
  const {object:target,...pick}=found
  if(pick.roof||pick.sig){const b=new THREE.Box3().setFromObject(target);pick.box=[b.min.toArray(),b.max.toArray()]}
  return pick}
 return null
}
function Outline({part}){
 const box=useMemo(()=>part?.box&&new THREE.Box3(new THREE.Vector3(...part.box[0]),new THREE.Vector3(...part.box[1])),[part])
 return box?<box3Helper args={[box,'#c62828']} raycast={()=>null}/>:null
}
// A stable array: a new one on each render would undo panning and the photo angles.
const AIM=[6,2,4.5]
export default function Scene({sun,cutaway,walk,before,roofVisible=true}){
 const down=useRef(), s=useHome(),home=before&&s.baseline||s.home,{level,selected,select,place}=s,[three,setThree]=useState(),[drag,setDrag]=useState(null)
 const v3=useView(), box=useRef(), [shown,setShown]=useState(true)
 // Truck studio technique: hidden or scrolled-away views stop rendering.
 useEffect(()=>{let seen=true;const sync=()=>setShown(seen&&!document.hidden),io=new IntersectionObserver(([e])=>{seen=e.isIntersecting;sync()})
  io.observe(box.current);document.addEventListener('visibilitychange',sync);return()=>{io.disconnect();document.removeEventListener('visibilitychange',sync)}},[])
 const sunAt=v3.city?sunPosition(v3.city,v3.month,sun,home.north||0):null
 const mood=MOODS[v3.scene], map=useMemo(tiles,[]),a=(sun-6)/12*Math.PI,ground=new THREE.Plane(new THREE.Vector3(0,1,0),-level*H)
 const top=Math.max(0,...home.walls.map(w=>w.level||0)),open=cutaway&&!walk&&!v3.inside
 // An atrium design stands in for the drawn rooms, except inside one. It can be walked.
 // A clicked quotation line marks everything it prices, and lifts roofs and atriums out of the way.
 const lit=litBy(home,s.part), reveal=!!lit&&open
 const ids=new Set(lit?[...lit.items,...lit.walls,...lit.openings].map(x=>x.id):[]), on=id=>selected===id||ids.has(id)
 const atrium=!reveal&&(walk||!v3.inside)&&SIGNATURE.some(s=>s.atrium&&isOn(home,s))
 const drop=e=>{e.preventDefault();const type=e.dataTransfer.getData('type');if(!CATALOG[type])return
  const r=three.gl.domElement.getBoundingClientRect(),p=new THREE.Vector3()
  three.raycaster.setFromCamera(new THREE.Vector2((e.clientX-r.left)/r.width*2-1,-(e.clientY-r.top)/r.height*2+1),three.camera)
  if(three.raycaster.ray.intersectPlane(ground,p))place({id:crypto.randomUUID(),type,x:p.x,z:p.z,rot:0})}
 const move=e=>{const p=new THREE.Vector3();if(drag&&e.ray.intersectPlane(ground,p))setDrag({...drag,x:p.x,z:p.z,moved:true})}
 const up=()=>{if(drag?.moved){const {moved,...i}=drag;place(i)}setDrag(null)}
 // Truck studio technique: a click (not an orbit drag) raycasts to the nearest solid component.
 const click=e=>{const d=down.current;down.current=null
  if(walk||before||!d||!three||e.target!==three.gl.domElement||Math.hypot(e.clientX-d[0],e.clientY-d[1])>5)return
  const found=pickAt(three,e.clientX,e.clientY);if(found?.id)select(found.id);else if(found)s.pick(found);else select(null)}
 return <div ref={box} className="view" onDragOver={e=>e.preventDefault()} onDrop={drop} onPointerDown={e=>{down.current=e.button?null:[e.clientX,e.clientY]}} onPointerUp={e=>{up();click(e)}}>
  {!walk&&<div className="roompad">{(home.rooms||[]).filter(r=>!r.level).map(r=><button key={r.id||r.name} aria-pressed={v3.inside===r.name} onClick={()=>{useView.setState({inside:r.name});camera('room')}}>{r.name}</button>)}
    {v3.inside&&<button onClick={()=>camera('reset')}>Whole house</button>}
    <button aria-pressed={v3.scene==='Warm evening'} onClick={()=>useView.setState({scene:v3.scene==='Warm evening'?'':'Warm evening'})}>Evening light</button>
    <span className="switches">
    <button aria-pressed={v3.scene==='Night mood'} onClick={()=>useView.setState({scene:v3.scene==='Night mood'?'':'Night mood'})}>Night</button>
    {(()=>{const names=v3.inside?[v3.inside]:(home.rooms||[]).filter(r=>!r.level).map(r=>r.name), on=names.length>0&&names.every(n=>v3.lights[n])
      return <button aria-pressed={on} onClick={()=>useView.setState({lights:{...v3.lights,...Object.fromEntries(names.map(n=>[n,!on]))}})}>{v3.inside?'Room light':'All lights'}: {on?'on':'off'}</button>})()}
    {!v3.inside&&['gate','garage'].map(k=><button key={k} aria-pressed={v3[k]} onClick={()=>useView.setState({[k]:!v3[k]})}>{v3[k]?'Close':'Open'} {k}</button>)}
    </span></div>}
  {!walk&&<div className="viewpad">{[['in','+','Zoom closer'],['out','−','Zoom farther'],['left','⟲','Rotate view left'],['right','⟳','Rotate view right'],['top','Top','Look from above'],['reset','Fit','Fit house in view']].map(([k,t,l])=><button key={k} title={l} aria-label={l} onClick={()=>camera(k)}>{t}</button>)}</div>}
  <Canvas key={(walk?'walk':'orbit')+v3.low} shadows={!v3.low} dpr={v3.low?1:[1,1.5]} frameloop={shown?'always':'never'} camera={{position:[17,12,19],fov:walk?70:45}} gl={{preserveDrawingBuffer:true,antialias:!v3.low}} onCreated={t=>{if(import.meta.env.DEV)window.__t=t;setThree(t)}}>
   <Living home={home} outdoor={!walk&&!v3.inside}/>
   {sun>=7&&sun<=17&&!mood&&<Sky distance={4000} sunPosition={[60,40,30]}/>}
   <color attach="background" key={v3.scene} args={[mood?.[0]||(sun<7||sun>17?'#8a86a8':'#dbe7ea')]}/>
   <hemisphereLight key={'h'+v3.scene} args={[mood?.[1]||'#fff','#b7a58c',mood?.[2]??.9]}/>
   <directionalLight castShadow position={sunAt||[6+Math.cos(a)*15,Math.sin(a)*15+1,12]} intensity={mood?.[3]??2} color={mood?.[1]||'#fff'} shadow-mapSize={[2048,2048]} shadow-camera-left={-15} shadow-camera-right={15} shadow-camera-top={15} shadow-camera-bottom={-15}/>
   <mesh userData={{helper:true}} receiveShadow rotation-x={-Math.PI/2} position={[6,-.06,4.5]} onPointerMove={move}><planeGeometry args={[240,240]}/><meshStandardMaterial color="#8fac6a"/></mesh>
   {Array.from({length:top+1},(_,n)=>n).filter(n=>!atrium&&(!open||n<=level)).map(n=>{const h=onLevel(home,n),b=bounds(h.walls);if(!b)return null
    return <Spread key={n} y={n*H+(v3.explode&&!walk?n*2.5:0)}>
     <mesh userData={{pick:{floor:n}}} receiveShadow rotation-x={-Math.PI/2} position={[(b.x1+b.x2)/2,0,(b.z1+b.z2)/2]} onPointerMove={move}><planeGeometry args={[b.x2-b.x1,b.z2-b.z1]}/><Floor name={home.floor} color={FLOORS[home.floor]||'#c9c0b4'} w={b.x2-b.x1} d={b.z2-b.z1}/></mesh>
     {(s.part?.floor===n||lit?.floor)&&<mesh userData={{helper:true}} rotation-x={-Math.PI/2} position={[(b.x1+b.x2)/2,.012,(b.z1+b.z2)/2]}><planeGeometry args={[b.x2-b.x1,b.z2-b.z1]}/><meshBasicMaterial color="#c62828" transparent opacity={.3} depthWrite={false}/></mesh>}
     {h.walls.map(w=>{const L=len(w),wh=open&&n===level?1.2:w.double&&!n?H*2:H,cuts=h.openings.filter(o=>o.wall===w.id)
      return <mesh key={w.id+wh+T+cuts.map(o=>[o.id,o.width,o.height,o.sill])} userData={{pick:{id:w.id}}} castShadow receiveShadow position={[(w.x1+w.x2)/2,wh/2,(w.z1+w.z2)/2]} rotation-y={-Math.atan2(w.z2-w.z1,w.x2-w.x1)}>
       <Geometry><Base><boxGeometry args={[L+T,wh,T]}/></Base>
        {cuts.map(o=><Subtraction key={o.id} position={[(o.t-.5)*L,o.sill+o.height/2-wh/2,0]}><boxGeometry args={[o.width,o.height,T*2]}/></Subtraction>)}
       </Geometry><WallFinish finish={home.finish} color={FINISHES[home.finish]} w={L+T} h={wh} lit={on(w.id)}/></mesh>})}
     <BathTiles home={home} level={n} max={open&&n===level?1.2:H}/>
     <Openings h={h} b={b} chhajja={home.chhajja} cut={open&&n===level} on={on}/>
     {h.items.filter(i=>!s.hidden[CATALOG[i.type].layer]).map(i=>{const v=drag?.id===i.id?drag:i,c=CATALOG[i.type]
      return <group key={i.id} userData={{pick:{id:i.id}}} position={[v.x,v.lift||0,v.z]} rotation-y={v.rot*Math.PI/180} onPointerDown={e=>{if(walk||before)return;e.stopPropagation();select(i.id);setDrag(i)}}>
       {i.type==='spiral_staircase'?<SpiralStaircase height={c.h}/>:<Suspense fallback={<mesh position-y={c.y??c.h/2}><boxGeometry args={[c.w,c.h,c.d]}/><meshStandardMaterial color={c.color}/></mesh>}><Motion type={i.type} open={selected===i.id}><Model type={i.type} mat={i.mat}/></Motion></Suspense>}{i.type==='gas_lift_shutter'&&<Flap c={c} open={selected===i.id}/>}
       {selected===i.id&&v3.guides&&!c.layer&&<mesh userData={{helper:true}} position={[0,.015,c.d/2+Math.max(.6,c.clear)/2]} rotation-x={-Math.PI/2}><planeGeometry args={[c.w,Math.max(.6,c.clear)]}/><meshBasicMaterial color="#2f9d55" transparent opacity={.35}/></mesh>}
       {on(i.id)&&<mesh userData={{helper:true}} position-y={c.y??c.h/2}><boxGeometry args={[c.w+.05,c.h+.05,c.d+.05]}/><meshBasicMaterial wireframe color="#c62828"/></mesh>}</group>})}
     {!open&&roofVisible&&n===0&&home.roof&&!SIGNATURE.some(s=>(s.roof||s.key==='porte')&&isOn(home,s))&&<group userData={{pick:{roof:true}}}><Verandah b={b} map={map}/></group>}
     {!open&&roofVisible&&n===0&&home.roof&&v3.grills&&<Grills b={b}/>}
     {!open&&roofVisible&&!v3.inside&&n===top&&home.roof&&<Spread y={v3.explode?2.5:0}><group userData={{pick:{roof:true}}}>{roofZones(home).length?<>{roofZones(home).map((zone,k)=>{const Kind=zone.type==='flat'?Flat:zone.type==='gable'?Gable:Roof;return <group key={zone.id} userData={{pick:{roof:true}}}><Kind b={zone} y={H+(zone.level||0)*3.2} map={map} slope={zone.slope||30}/>{zone.type==='flat'&&home.terrace&&<Terrace b={zone} y={H+(zone.level||0)*3.2} has={home.terrace}/>}</group>})}<RoofEngineeringEdges home={home} y={H}/></>:!['glass','mansard','villa'].includes(home.roofStyle)&&roofParts(b,home.court).map((r,k)=>{const Kind=home.roofStyle==='flat'?Flat:home.roofStyle==='gable'?Gable:Roof;return <Kind key={k} b={r} y={H} map={map}/>})}{!roofZones(home).length&&home.roofStyle==='flat'&&home.terrace&&roofParts(b,home.court).map((r,k)=><Terrace key={'terrace-'+k} b={r} y={H} has={home.terrace}/>)}</group></Spread>}
    </Spread>})}
   {v3.scene==='Diwali festival'&&[[1,1],[11,1],[1,8],[11,8],[6,10]].map(([x,z])=><pointLight key={x+'-'+z} position={[x,1.4,z]} color="#ffb020" intensity={6} distance={6}/>)}
   <Extras3D/>
   <Signature home={home} inside={v3.inside||reveal}/>
   <Compass north={home.north}/>
   <Outline part={s.part} home={home}/>
   <Rig/>
   {walk?<Walk home={home}/>:<OrbitControls autoRotate={!!home.wizard?.drone} autoRotateSpeed={.8} makeDefault enabled={!drag} target={AIM} maxPolarAngle={1.5}/>}
  </Canvas></div>
}
