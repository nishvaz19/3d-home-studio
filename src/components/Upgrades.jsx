import {extOf} from '../utils/image.js'
import {useState,useEffect} from 'react'
import {arMode,quickLook,webxr} from '../utils/ar.js'
import * as THREE from 'three'
import {GLTFExporter} from 'three/examples/jsm/exporters/GLTFExporter.js'
import {USDZExporter} from 'three/examples/jsm/exporters/USDZExporter.js'
import {useHome} from '../store/useHome.js'
import {CATALOG,FINISHES} from '../catalog/items.js'
import {SPECS,PRESETS,layoutChecks} from '../utils/upgrades.js'
import {priceHome,inr} from '../utils/pricing.js'

const save=(data,name,type)=>{const a=document.createElement('a');a.href=URL.createObjectURL(new Blob([data],{type}));a.download=name;a.click();setTimeout(()=>URL.revokeObjectURL(a.href),5000)}
function model(home){
 const scene=new THREE.Scene()
 const add=(w,h,d,color,x,y,z,r=0)=>{const m=new THREE.Mesh(new THREE.BoxGeometry(w,h,d),new THREE.MeshStandardMaterial({color}));m.position.set(x,y,z);m.rotation.y=r;scene.add(m)}
 for(const w of home.walls){const h=w.double?6:3;add(Math.hypot(w.x2-w.x1,w.z2-w.z1),h,.15,FINISHES[home.finish]||'#ddd',(w.x1+w.x2)/2,(w.level||0)*3+h/2,(w.z1+w.z2)/2,-Math.atan2(w.z2-w.z1,w.x2-w.x1))}
 for(const i of home.items){const c=CATALOG[i.type];if(c)add(c.w,c.h,c.d,c.color,i.x,(i.level||0)*3+(c.y||0)+c.h/2,i.z,i.rot||0)}
 scene.updateMatrixWorld(true);return scene
}
function card(home){
 const c=document.createElement('canvas');c.width=1080;c.height=1080;const g=c.getContext('2d')
 g.fillStyle='#fff8ec';g.fillRect(0,0,1080,1080);g.fillStyle='#3a2a1a'
 const p=priceHome(home);g.font='bold 60px sans-serif';g.fillText('3D Home Studio',80,160);g.font='44px sans-serif'
 ;[`Built-up area: ${p.area.toFixed(0)} m²`,`Rooms: ${(home.rooms||[]).length}`,`Items: ${home.items.length}`,`Estimate: ${inr(p.total)}`,'Placeholder rates, not a quotation.'].forEach((t,i)=>g.fillText(t,80,320+i*110))
 c.toBlob(b=>save(b,`home-summary.${extOf(b.type)}`,b.type),'image/webp',.9)
}
export default function Upgrades(){
 const s=useHome(),home=s.home,[open,setOpen]=useState(false),[ar,setAr]=useState(''),[arNote,setNote]=useState('')
 useEffect(()=>{if(open)arMode().then(setAr)},[open])
 const inRoom=async()=>{setNote('');try{ar==='quicklook'?quickLook(await new USDZExporter().parseAsync(model(home))):await webxr(THREE,model(home))}catch(e){setNote('AR did not start: '+e.message)}}
 if(!open)return <button onClick={()=>setOpen(true)}>Upgrades and AR</button>
 const wall=home.walls.find(w=>w.id===s.selected),item=home.items.find(i=>i.id===s.selected),specs=home.specs||{}
 return <section className="prereno" aria-label="Upgrades and AR">
  <header><b>Upgrades and AR</b> <button onClick={()=>setOpen(false)}>Close</button></header>
  <h3>Priced specifications</h3>{Object.entries(SPECS).map(([k,x])=><label key={k} style={{display:'block'}}>{x.name} ({x.unit}) <input type="number" min="0" value={specs[k]||''} onChange={e=>s.edit(h=>({...h,specs:{...h.specs,[k]:Math.max(0,+e.target.value)}}))}/></label>)}
  <h3>Layouts</h3>{Object.entries(PRESETS).map(([n,f])=><button key={n} onClick={()=>confirm(`Apply ${n}? It changes the current plan.`)&&s.edit(f)}>{n}</button>)}
  <h3>Selected wall or item</h3>{!wall&&!item&&<p>Select a wall or item in the plan first.</p>}
  {wall&&<><button onClick={()=>s.edit(h=>({...h,walls:h.walls.map(w=>w.id===wall.id?{...w,double:!w.double}:w)}))}>Toggle double height</button><button onClick={()=>confirm('Has a structural engineer confirmed this wall is not load-bearing?')&&s.remove()}>Remove wall for open plan</button></>}
  {item&&<button onClick={()=>s.edit(h=>({...h,items:h.items.map(i=>i.type===item.type?{...i,mat:item.mat}:i)}))}>Apply this material to all of this type</button>}
  <h3>Checks</h3><ul>{layoutChecks(home).map((t,i)=><li key={i}>{t}</li>)}</ul>
  <h3>Share and AR</h3>
  <button onClick={()=>card(home)}>Download summary card</button>
  {(ar==='quicklook'||ar==='webxr')&&<button onClick={inRoom}>View in your room</button>}
  {ar==='none'&&<p>Camera view needs an AR-capable phone or tablet. You can still download the files.</p>}{arNote&&<p role="alert">{arNote}</p>}
  <button onClick={async()=>save(await new USDZExporter().parseAsync(model(home)),'home.usdz','model/vnd.usdz+zip')}>AR file for iPhone (USDZ)</button>
  <button onClick={async()=>save(await new GLTFExporter().parseAsync(model(home),{binary:true}),'home.glb','model/gltf-binary')}>3D file for Android (GLB)</button>
 </section>
}
