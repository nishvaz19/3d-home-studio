import {SIGNATURE} from '../../catalog/signature.js'
import {isOn} from '../../utils/signature.js'
import {useRef} from 'react'
import {useFrame} from '@react-three/fiber'
import {bounds} from '../../utils/geometry.js'
import {useView} from '../../store/useView.js'
// Room lights, a front gate and a garage. A visual preview only: none of this is priced.
function Swing({open,to,axis,children,...p}){
 const g=useRef()
 useFrame((_,dt)=>{const a=g.current[axis[0]], k=Math.min(1,dt*4);a[axis[1]]+=((open?to:0)-a[axis[1]])*k})
 return <group {...p}><group ref={g}>{children}</group></group>
}
const Box=({at,size,color})=><mesh position={at} castShadow receiveShadow><boxGeometry args={size}/><meshStandardMaterial color={color}/></mesh>
// Four colour lights circling the house.
function Party({x,z}){
 const g=useRef()
 useFrame(({clock})=>{g.current.rotation.y=clock.elapsedTime})
 return <group ref={g} position={[x,3.5,z]}>{['#ff2bd6','#18e0ff','#7cff3a','#ffb000'].map((c,i)=><pointLight key={c} color={c} intensity={40} distance={14} position={[Math.cos(i*1.57)*5,0,Math.sin(i*1.57)*5]}/>)}</group>
}
export default function Living({home,outdoor}){
 const {lights,gate,garage}=useView(), b=bounds(home.walls.filter(w=>!w.level)), has=home.wizard?.chosen||{}
 if(!b)return null
 const mid=(b.x1+b.x2)/2, styled=SIGNATURE.some(s=>(s.roof||s.key==='porte')&&isOn(home,s)),
   // The compound wall steps back so porticos and the drive-through stand inside it.
   front=b.z2+(home.signature?.includes('porte')?9:styled?8:3.5), gx=b.x2+(home.signature?.includes('terracotta')&&home.roofStyle==='villa'?3.9:2.2), gz=b.z2-2.5
 const leaf=side=><Swing open={gate} to={side*1.6} axis={['rotation','y']} position={[mid-side*1.6,0,front]}>
  <Box at={[side*.8,1.15,0]} size={[1.55,.08,.06]} color="#2b211d"/><Box at={[side*.8,.2,0]} size={[1.55,.08,.06]} color="#2b211d"/>
  {[.1,.35,.6,.85,1.1,1.35,1.55].map(x=><Box key={x} at={[side*x,.68,0]} size={[.05,1.1,.05]} color="#2b211d"/>)}</Swing>
 return <>
  {(home.rooms||[]).filter(r=>!r.level).map(r=><group key={r.name} position={[r.x,2.35,r.z]}>
   <pointLight color="#ffc978" intensity={lights[r.name]?14:0} distance={6.5} decay={1.6}/>
   {lights[r.name]&&<mesh userData={{helper:true}}><sphereGeometry args={[.11,16,12]}/><meshBasicMaterial color="#fff1c4"/></mesh>}</group>)}
  {home.wizard?.party&&<Party x={mid} z={(b.z1+b.z2)/2}/>}
  {outdoor&&<group userData={{helper:true}}>
   {has.Porch&&<>
    <Box at={[gx,.02,(gz+2.2+front+1.5)/2]} size={[3.2,.04,front+1.5-gz-2.2]} color="#8d8a84"/>
    <Box at={[mid,.03,(b.z2+front)/2]} size={[1.5,.05,front-b.z2]} color="#d9cbb4"/>
    {!styled&&<Box at={[mid,2.75,b.z2+.85]} size={[3.4,.14,1.8]} color="#8b4a32"/>}
    {!styled&&[-1.55,1.55].map(x=><Box key={x} at={[mid+x,1.35,b.z2+1.6]} size={[.18,2.7,.18]} color="#f1ead8"/>)}</>}
   {has.GateLights&&[-1.7,1.7].map(x=><group key={x} position={[mid+x,1.68,front]}>
    <mesh><sphereGeometry args={[.16,16,12]}/><meshBasicMaterial color="#ffe6a3"/></mesh><pointLight color="#ffc978" intensity={6} distance={5} decay={1.6}/></group>)}
   {has.Garden&&<>
    <Box at={[(b.x1-.6+mid-1)/2,.015,(b.z2+front)/2]} size={[mid-1-b.x1+.6,.03,front-b.z2-.5]} color="#5d8c3e"/>
    {[b.x1,b.x1+1.3,mid-1.8].map(x=><group key={x} position={[x,0,front-.7]}><Box at={[0,.4,0]} size={[.12,.8,.12]} color="#6b4a2e"/>
     <mesh position={[0,1.05,0]} castShadow><icosahedronGeometry args={[.5,1]}/><meshStandardMaterial color="#3f7a34" flatShading/></mesh></group>)}</>}
   {[[b.x1-1,mid-1.7],[mid+1.7,gx+2]].map(([a,c],i)=>c>a&&<Box key={i} at={[(a+c)/2,.6,front]} size={[c-a,1.2,.18]} color="#c9a98f"/>)}
   {[-1.7,1.7].map(x=><Box key={x} at={[mid+x,.75,front]} size={[.25,1.5,.25]} color="#8b4a32"/>)}
   {leaf(1)}{leaf(-1)}
   {[-1.6,1.6].map(x=><Box key={x} at={[gx+x,1.25,gz]} size={[.12,2.5,4.4]} color="#d8d2c4"/>)}
   <Box at={[gx,1.25,gz-2.2]} size={[3.32,2.5,.12]} color="#d8d2c4"/><Box at={[gx,2.56,gz]} size={[3.5,.14,4.7]} color="#8b4a32"/>
   <Box at={[gx,.45,gz]} size={[1.7,.5,3.4]} color="#2f5d7c"/><Box at={[gx,.9,gz-.2]} size={[1.55,.45,1.8]} color="#9fc1d6"/>
   <Shutter open={garage} position={[gx,2.48,gz+2.15]}/></group>}
 </>
}
// The shutter rolls up into its box: shrink it from the top edge.
function Shutter({open,position}){
 const g=useRef()
 useFrame((_,dt)=>{g.current.scale.y+=((open?.08:1)-g.current.scale.y)*Math.min(1,dt*4)})
 return <group ref={g} position={position}>{[0,1,2,3,4,5,6,7].map(n=><Box key={n} at={[0,-.15-n*.3,0]} size={[3.08,.28,.08]} color="#6f786f"/>)}</group>
}
