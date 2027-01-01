import {useMemo} from 'react'
import * as THREE from 'three'
import {roofAssemblyGeometry} from '../../utils/roofEngineering.js'
const Box=({s,p,c,r,map})=><mesh position={p} rotation={r} castShadow receiveShadow><boxGeometry args={s}/><meshStandardMaterial color={map?'#fff':c} map={map||null}/></mesh>

export function Gable({b,y,map,slope=30}){
 const geo=useMemo(()=>{
  const x1=b.x1-.6,x2=b.x2+.6,z1=b.z1-.6,z2=b.z2+.6,m=(z1+z2)/2,r=Math.min(3,Math.max(.05,(z2-z1)*.5*Math.tan(Math.max(0,Math.min(60,slope))*Math.PI/180)))
  const A=[x1,0,z1],B=[x2,0,z1],C=[x2,0,z2],D=[x1,0,z2],P=[x1,r,m],Q=[x2,r,m]
  const tri=[D,C,Q,D,Q,P,B,A,P,B,P,Q,A,D,P,C,B,Q]
  const g=new THREE.BufferGeometry();g.setAttribute('position',new THREE.Float32BufferAttribute(tri.flat(),3))
  g.setAttribute('uv',new THREE.Float32BufferAttribute(tri.flatMap(p=>[p[0],p[2]+p[1]]),2));g.computeVertexNormals();return g
 },[b.x1,b.x2,b.z1,b.z2,slope])
 return <mesh geometry={geo} position-y={y} castShadow><meshStandardMaterial map={map} side={THREE.DoubleSide}/></mesh>
}
// Flat slab with a 1.1 m parapet and railing cap.
export function Flat({b,y}){
 const w=b.x2-b.x1,d=b.z2-b.z1,x=(b.x1+b.x2)/2,z=(b.z1+b.z2)/2
 return <group position-y={y}><Box s={[w+.3,.18,d+.3]} p={[x,.09,z]} c="#d8d2c6"/>
  {[[w+.3,.15,x,b.z1],[w+.3,.15,x,b.z2],[.15,d,b.x1,z],[.15,d,b.x2,z]].map(([sx,sz,px,pz],i)=><group key={i}><Box s={[sx,.9,sz]} p={[px,.63,pz]} c="#e9e2d3"/><Box s={[sx+.05,.08,sz+.05]} p={[px,1.14,pz]} c="#7a4a32"/></group>)}</group>
}
export function Terrace({b,y,has}){
 const w=b.x2-b.x1,d=b.z2-b.z1,x=(b.x1+b.x2)/2,z=(b.z1+b.z2)/2, top=y+.19
 const bushes=Array.from({length:Math.max(2,Math.floor(w/1.2))},(_,i)=>b.x1+.7+i*1.2).filter(px=>px<b.x2-.5)
 return <group>
  {has.garden&&<><Box s={[w*.5,.04,d*.7]} p={[b.x1+w*.27,top,z]} c="#5f9140"/>
   {bushes.map(px=><group key={px} position={[px,top,b.z2-.5]}><Box s={[.8,.35,.4]} p={[0,.18,0]} c="#8a5a36"/><mesh position={[0,.6,0]} castShadow><icosahedronGeometry args={[.32,1]}/><meshStandardMaterial color="#3f7d3a" flatShading/></mesh></group>)}
   <Box s={[1.4,.4,.5]} p={[b.x1+w*.25,top+.2,z]} c="#a8714a"/></>}
  {has.pergola&&<group position={[b.x1+w*.27,top,b.z1+d*.3]}>{[[-1,-1],[-1,1],[1,-1],[1,1]].map(([i,j])=><Box key={i+','+j} s={[.1,2.3,.1]} p={[i*1.2,1.15,j*.9]} c="#6e4428"/>)}
   {[-1.2,-.8,-.4,0,.4,.8,1.2].map(px=><Box key={px} s={[.1,.1,2.2]} p={[px,2.35,0]} c="#8a5a36"/>)}</group>}
  {has.solar&&[0,1,2].map(i=><Box key={i} s={[w*.12,.06,1.6]} p={[x+w*.08+i*w*.14,top+.55,z-d*.15]} r={[.35,0,0]} c="#16335c"/>)}
  {has.tank&&<group position={[b.x2-.9,top,b.z1+.9]}><Box s={[1.1,.5,1.1]} p={[0,.25,0]} c="#8d8a84"/><mesh position={[0,1.1,0]} castShadow><cylinderGeometry args={[.55,.55,1.2,20]}/><meshStandardMaterial color="#2b2d31"/></mesh></group>}
 </group>
}

/** Visible coordination members for ridge, hip, eave, valley and flashing review. */
function RoofMember({a,b,color='#8b3f2b',radius=.025}) {
 const geometry=useMemo(()=>new THREE.CylinderGeometry(radius,radius,Math.hypot(b.x-a.x,b.y-a.y,b.z-a.z),6),[a.x,a.y,a.z,b.x,b.y,b.z,radius])
 const position=useMemo(()=>[(a.x+b.x)/2,(a.y+b.y)/2,(a.z+b.z)/2],[a.x,a.y,a.z,b.x,b.y,b.z])
 const quaternion=useMemo(()=>new THREE.Quaternion().setFromUnitVectors(new THREE.Vector3(0,1,0),new THREE.Vector3(b.x-a.x,b.y-a.y,b.z-a.z).normalize()),[a.x,a.y,a.z,b.x,b.y,b.z])
 return <mesh geometry={geometry} position={position} quaternion={quaternion} castShadow><meshStandardMaterial color={color} metalness={.28} roughness={.62}/></mesh>
}
export function RoofEngineeringEdges({home,y=0}) {
 const assemblies=useMemo(()=>roofAssemblyGeometry(home),[home.roofZones,home.roofDrainage])
 return <group>{assemblies.map(g=>{const zone=(home.roofZones||[]).find(z=>z.id===g.zoneId),offset=y+(Number(zone?.level)||0)*3.2;return <group key={g.zoneId}>
  {g.ridge.slice(1).map((p,i)=>Math.hypot(p.x-g.ridge[i].x,p.y-g.ridge[i].y,p.z-g.ridge[i].z)>.01?<RoofMember key={`ridge-${i}`} a={{...g.ridge[i],y:g.ridge[i].y+offset}} b={{...p,y:p.y+offset}} color="#8b3f2b" radius={.035}/>:null)}
  {g.hips.filter(h=>Math.hypot(h.b.x-h.a.x,h.b.y-h.a.y,h.b.z-h.a.z)>.01).map(h=><RoofMember key={h.id} a={{...h.a,y:h.a.y+offset}} b={{...h.b,y:h.b.y+offset}} color="#8b3f2b" radius={.03}/>)}
  {g.eaves.map(e=><RoofMember key={e.id} a={{...e.a,y:e.a.y+offset}} b={{...e.b,y:e.b.y+offset}} color="#5f7180" radius={.022}/>)}
  {g.eaves.map(e=><RoofGutter key={`gutter-${e.id}`} a={{...e.a,y:e.a.y+offset-.05}} b={{...e.b,y:e.b.y+offset-.05}}/>)}{g.valleys.filter(v=>v.owner===g.zoneId&&v.length>.01).map(v=><RoofMember key={v.id} a={{...v.a,y:v.a.y+offset}} b={{...v.b,y:v.b.y+offset}} color="#2474b8" radius={.04}/>)}
  {g.flashings.filter(f=>f.owner===g.zoneId&&f.lengthM>.01).map(f=>f.geometry?.length===2?<RoofFlashing key={f.id} a={f.geometry[0]} b={f.geometry[1]} yOffset={offset+.015} width={f.widthM}/>:null)}
 </group>})}{(home.roofDrainage?.downpipes||[]).map(p=><mesh key={p.id} position={[p.x,Math.max(.1,y/2),p.z]}><cylinderGeometry args={[Math.max(.025,(Number(p.diameter)||.1)/2),Math.max(.025,(Number(p.diameter)||.1)/2),Math.max(.2,y),10]}/><meshStandardMaterial color="#667986" metalness={.35} roughness={.5}/></mesh>)}</group>
}

function RoofFlashing({a,b,yOffset=0,width=.3}) {
 const length=Math.hypot(b.x-a.x,b.z-a.z),position=[(a.x+b.x)/2,(a.y+b.y)/2+yOffset,(a.z+b.z)/2]
 const quaternion=useMemo(()=>new THREE.Quaternion().setFromUnitVectors(new THREE.Vector3(1,0,0),new THREE.Vector3(b.x-a.x,0,b.z-a.z).normalize()),[a.x,a.z,b.x,b.z])
 return <mesh position={position} quaternion={quaternion} castShadow><boxGeometry args={[length,.025,width]}/><meshStandardMaterial color="#9b835a" metalness={.72} roughness={.3} side={THREE.DoubleSide}/></mesh>
}

function RoofGutter({a,b}) {
 const geometry=useMemo(()=>new THREE.CylinderGeometry(.065,.065,Math.hypot(b.x-a.x,b.y-a.y,b.z-a.z),12,1,true,0,Math.PI),[a.x,a.y,a.z,b.x,b.y,b.z])
 const position=[(a.x+b.x)/2,(a.y+b.y)/2,(a.z+b.z)/2]
 const quaternion=useMemo(()=>new THREE.Quaternion().setFromUnitVectors(new THREE.Vector3(0,1,0),new THREE.Vector3(b.x-a.x,b.y-a.y,b.z-a.z).normalize()),[a.x,a.y,a.z,b.x,b.y,b.z])
 return <mesh geometry={geometry} position={position} quaternion={quaternion}><meshStandardMaterial color="#667986" metalness={.45} roughness={.45} side={THREE.DoubleSide}/></mesh>
}
