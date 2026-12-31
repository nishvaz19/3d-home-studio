import {CanvasTexture,RepeatWrapping,SRGBColorSpace} from 'three'
import {SIGNATURE} from '../../catalog/signature.js'
import {isOn} from '../../utils/signature.js'
import {bounds} from '../../utils/geometry.js'
const GEO={box:'boxGeometry',cyl:'cylinderGeometry',cone:'coneGeometry',rock:'icosahedronGeometry',torus:'torusGeometry',sph:'sphereGeometry'}
// Roof tiles drawn once: courses run along the eaves, ribs run down the slope.
let tileMap
function tiles(){
 if(tileMap||typeof document==='undefined')return tileMap
 const c=document.createElement('canvas');c.width=c.height=64;const g=c.getContext('2d');if(!g)return
 g.fillStyle='#fff';g.fillRect(0,0,64,64);g.fillStyle='#c9c9c9';for(let x=0;x<64;x+=16)g.fillRect(x,0,4,64);g.fillStyle='#9a9a9a';g.fillRect(0,0,64,5);g.fillRect(0,32,64,5)
 tileMap=new CanvasTexture(c);tileMap.wrapS=tileMap.wrapT=RepeatWrapping;tileMap.colorSpace=SRGBColorSpace;return tileMap
}
// A hipped ring of roof from the walls (top) out to the eaves (lower), mitred at the corners.
function Skirt({args:[x1,x2,z1,z2,o,top,low],color}){
 const ring=(g,y)=>[[x1-g,y,z1-g],[x1-g,y,z2+g],[x2+g,y,z2+g],[x2+g,y,z1-g]], a=ring(0,top), b=ring(o,low)
 const pts=new Float32Array([0,1,2,3].flatMap(i=>{const j=(i+1)%4;return [a[i],b[i],b[j],a[i],b[j],a[j]]}).flat())
 // Faces 0 and 2 run along z, faces 1 and 3 along x.
 const uv=new Float32Array(pts.length/3*2);for(let v=0;v<pts.length/3;v++){const alongZ=Math.floor(v/6)%2===0;uv[v*2]=pts[v*3+(alongZ?2:0)];uv[v*2+1]=pts[v*3+(alongZ?0:2)]}
 return <mesh castShadow receiveShadow><bufferGeometry key={pts.join()} onUpdate={g=>g.computeVertexNormals()}><bufferAttribute attach="attributes-position" args={[pts,3]}/><bufferAttribute attach="attributes-uv" args={[uv,2]}/></bufferGeometry><meshStandardMaterial color={color} map={tiles()} side={2} flatShading/></mesh>
}
function Part({part:[shape,size,pos,color,e={}]}){
 if(shape==='skirt')return <Skirt args={size} color={color}/>
 const Geo=GEO[shape]
 return <mesh position={pos} rotation={e.rot||[0,0,0]} scale={e.scale||1} castShadow={!e.opacity} receiveShadow><Geo args={size}/>
  <meshStandardMaterial color={color} transparent={!!e.opacity} opacity={e.opacity||1} depthWrite={!e.opacity} metalness={e.shine?.35:0} roughness={e.shine?.12:.8} emissive={e.glow?color:'#000'} emissiveIntensity={e.glow?.8:0} flatShading={shape==='rock'}/></mesh>
}
export default function Signature({home,inside}){
 const b=bounds(home.walls.filter(w=>!w.level));if(!b)return null
 const y=(Math.max(0,...home.walls.map(w=>w.level||0))+1)*3
  return <group>{SIGNATURE.filter(s=>isOn(home,s)&&!(inside&&s.roof)).map(s=><group key={s.key} userData={{pick:{sig:s.key}}}>{s.make(b,y).map((p,i)=><Part key={i} part={p}/>)}</group>)}</group>
}
