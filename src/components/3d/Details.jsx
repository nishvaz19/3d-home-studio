import {VIEWS,photoPick} from '../../catalog/views.js'
import {picture} from '../../utils/image.js'
import {inside as roomRect} from '../../utils/furnish.js'
import {useHome} from '../../store/useHome.js'
import {bounds} from '../../utils/geometry.js'
// Door designs, thresholds, chhajja, camera buttons, exploded floors and exports.
import {useEffect,useMemo,useRef} from 'react'
import {useFrame,useThree} from '@react-three/fiber'
import * as THREE from 'three'
import {GLTFExporter} from 'three/examples/jsm/exporters/GLTFExporter.js'
import {len,T} from '../../utils/geometry.js'
import {wallCanvas} from '../../utils/wallTexture.js'
import {BATH_TILES} from '../../catalog/bath.js'
import {tiledRooms,tilePanels} from '../../utils/bathTiles.js'
import {useView} from '../../store/useView.js'

const save=(name,href)=>Object.assign(document.createElement('a'),{download:name,href}).click()
// IN-031 door designs and IN-040 motifs, drawn on a canvas.
function doorTexture(style,motif){
 const c=document.createElement('canvas');c.width=128;c.height=256;const g=c.getContext('2d')
 g.fillStyle=style==='mesh'?'#777f84':'#7a4a28';g.fillRect(0,0,128,256);g.strokeStyle=style==='mesh'?'#c9d0d4':'#3f2413';g.lineWidth=4
 if(style==='teak'){g.strokeStyle='#4e2a14';for(let x=16;x<128;x+=16){g.beginPath();g.moveTo(x,0);g.lineTo(x,256);g.stroke()}
  g.fillStyle='#d9b24a';for(let y=20;y<256;y+=54)for(let x=16;x<128;x+=32){g.beginPath();g.arc(x,y,4,0,7);g.fill()}}
 if(style==='panelled')for(const y of [14,134])for(const x of [14,70])g.strokeRect(x,y,44,108)
 if(style==='carved')for(let y=8;y<256;y+=30)for(let x=8;x<128;x+=28){g.beginPath();g.arc(x+10,y+10,10,0,7);g.stroke()}
 if(style==='jaali'||style==='mesh'){g.lineWidth=style==='mesh'?1:5;for(let i=-256;i<256;i+=style==='mesh'?7:24){g.beginPath();g.moveTo(i,0);g.lineTo(i+256,256);g.moveTo(i+256,0);g.lineTo(i,256);g.stroke()}}
 if(motif){g.fillStyle='#e0b54a';g.font='64px serif';g.textAlign='center';g.fillText({om:'ॐ',swastik:'卐',lotus:'✿',sun:'☀'}[motif],64,95)}
 const t=new THREE.CanvasTexture(c);t.colorSpace=THREE.SRGBColorSpace;return t
}
function Door({o:door,w,cut}){
 const o=cut?{...door,height:Math.min(door.height,1.2)}:door
 const L=len(w), map=useMemo(()=>o.style||o.motif?doorTexture(o.style||'panelled',o.motif):null,[o.style,o.motif])
 const mesh=o.style==='mesh',frame='#49372a',leaf=o.style==='teak'?'#80502d':o.style==='carved'?'#70452b':'#a17a53'
 return <group position={[w.x1+(w.x2-w.x1)*o.t,0,w.z1+(w.z2-w.z1)*o.t]} rotation-y={-Math.atan2(w.z2-w.z1,w.x2-w.x1)}>
  {/* Complete opening assembly: jambs, head, sill/threshold, leaf, hinges and hardware. */}
  {[-1,1].map(side=><mesh key={side} position={[side*(o.width/2-.035),o.height/2,T/2+.025]} castShadow><boxGeometry args={[.07,o.height+.035,.09]}/><meshStandardMaterial color={frame} roughness={.55}/></mesh>)}
  <mesh position={[0,o.height+.015,T/2+.025]} castShadow><boxGeometry args={[o.width+.07,.07,.09]}/><meshStandardMaterial color={frame}/></mesh>
  {mesh?<mesh position={[0,o.height/2,T/2+.04]}><boxGeometry args={[o.width-.05,o.height-.04,.025]}/><meshStandardMaterial map={map||undefined} color="#9ba4a7" transparent opacity={.72}/></mesh>
   :<group position={[-o.width/2+.045,0,T/2+.07]} rotation-y={-1.12}>
    <mesh position={[o.width/2-.045,o.height/2,0]} castShadow><boxGeometry args={[Math.max(.05,o.width-.09),o.height-.08,.055]}/><meshStandardMaterial map={map||undefined} color={leaf} roughness={.7}/></mesh>
    <mesh position={[o.width-.14,o.height*.48,.045]}><sphereGeometry args={[.035,12,10]}/><meshStandardMaterial color={o.brass?'#d6ad52':'#343434'} metalness={.75}/></mesh>
    {[.18,.5,.82].map(y=><mesh key={y} position={[.045,o.height*y,.045]}><boxGeometry args={[.035,.11,.025]}/><meshStandardMaterial color="#c49b58" metalness={.7}/></mesh>)}
    {[.2,.5,.8].map(y=><mesh key={'hinge'+y} position={[.035,o.height*y,-.005]}><boxGeometry args={[.07,.1,.035]}/><meshStandardMaterial color="#b6a47f" metalness={.7}/></mesh>)}
   </group>}
  {o.brass&&<mesh position-y={.012}><boxGeometry args={[Math.min(o.width,L),.015,T+.02]}/><meshStandardMaterial color="#c9a227" metalness={.9} roughness={.3}/></mesh>}
  {o.step&&<mesh position-y={.05} receiveShadow><boxGeometry args={[o.width+.2,.1,T+.2]}/><meshStandardMaterial color="#8d877c"/></mesh>}
 </group>
}
function WindowAssembly({o,w,cut}){
 const sill=Number(o.sill)||0,h=cut?Math.max(0,Math.min(o.height,1.2-sill)):o.height
 if(!h)return null
 const mullions=Math.max(1,Math.min(4,Math.round(o.width/0.8)))
 return <group position={[w.x1+(w.x2-w.x1)*o.t,sill,w.z1+(w.z2-w.z1)*o.t]} rotation-y={-Math.atan2(w.z2-w.z1,w.x2-w.x1)}>
  <mesh position={[0,h/2,0]}><boxGeometry args={[o.width-.08,h-.08,.025]}/><meshPhysicalMaterial color="#a9d9e8" transparent opacity={.32} roughness={.12} metalness={.08}/></mesh>
  {[-1,1].map(side=><mesh key={side} position={[side*(o.width/2-.035),h/2,T/2+.025]} castShadow><boxGeometry args={[.07,h,.09]}/><meshStandardMaterial color="#e7e2d8" metalness={.15}/></mesh>)}
  {[0,1].map(side=><mesh key={side} position={[0,side?h-.035:.035,T/2+.025]} castShadow><boxGeometry args={[o.width,.07,.09]}/><meshStandardMaterial color="#e7e2d8"/></mesh>)}
  {Array.from({length:mullions-1},(_,i)=><mesh key={i} position={[-o.width/2+(i+1)*o.width/mullions,h/2,T/2+.035]}><boxGeometry args={[.035,h-.1,.07]}/><meshStandardMaterial color="#d9d4c9"/></mesh>)}
  <mesh position={[0,.015,T/2+.08]}><boxGeometry args={[o.width+.12,.07,.18]}/><meshStandardMaterial color="#d9d4c9"/></mesh>
  <mesh position={[0,h/2,T/2+.075]}><boxGeometry args={[o.width+.12,.025,.035]}/><meshStandardMaterial color="#c6c0b5"/></mesh>
 </group>
}
// IN-145: sunshade on the outer face of each window.
function Chhajja({o,w,b}){
 const x=w.x1+(w.x2-w.x1)*o.t, z=w.z1+(w.z2-w.z1)*o.t, flat=w.z1===w.z2, out=(flat?z-(b.z1+b.z2)/2:x-(b.x1+b.x2)/2)<0?-1:1
 return <mesh position={[x+(flat?0:out*.35),o.sill+o.height+.12,z+(flat?out*.35:0)]} castShadow><boxGeometry args={flat?[o.width+.4,.08,.6]:[.6,.08,o.width+.4]}/><meshStandardMaterial color="#b9b2a6"/></mesh>
}
// Clickable area of a door or window (a window is only a hole in the wall), tinted when selected.
function Target({o,w,cut,on}){
 const height=cut?Math.max(0,Math.min(o.height,1.2-o.sill)):o.height
 if(!height)return null
 return <mesh position={[w.x1+(w.x2-w.x1)*o.t,o.sill+height/2,w.z1+(w.z2-w.z1)*o.t]} rotation-y={-Math.atan2(w.z2-w.z1,w.x2-w.x1)}>
  <boxGeometry args={[o.width,height,T+.14]}/><meshBasicMaterial visible={on} color="#d9a441" transparent opacity={.55} depthWrite={false}/></mesh>
}
export function Openings({h,b,chhajja,cut,on}){
 return h.openings.map(o=>{const w=h.walls.find(w=>w.id===o.wall);if(!w)return null
  return <group key={o.id} userData={{pick:{id:o.id}}}>{o.kind==='door'?<Door o={o} w={w} cut={cut}/>:<><WindowAssembly o={o} w={w} cut={cut}/>{chhajja&&!cut&&<Chhajja o={o} w={w} b={b}/>}</>}<Target o={o} w={w} cut={cut} on={on(o.id)}/></group>})
}
// Exploded view, eased the same way the truck studio spreads its modules.
export function Spread({y,children}){
 const ref=useRef()
 useFrame(()=>{const p=ref.current.position;p.y+=(y-p.y)*.12})
 return <group ref={ref}>{children}</group>
}
export function Compass({north=0}){
 return <group userData={{helper:true}} position={[-2,.01,-2]} rotation-y={north*Math.PI/180}>
  <mesh rotation-x={-Math.PI/2}><ringGeometry args={[.7,.8,32]}/><meshBasicMaterial color="#f1efe6"/></mesh>
  <mesh position-z={-.4} rotation-x={-Math.PI/2}><coneGeometry args={[.22,.8,3]}/><meshBasicMaterial color="#c0392b"/></mesh></group>
}
// Procedural floor textures: speckle (granite), veins (marble), joints (tile), planks (wood).
export function floorMap(key,color,w,d){
 const c=document.createElement('canvas');c.width=c.height=256;const g=c.getContext('2d')
 g.fillStyle=color;g.fillRect(0,0,256,256)
 let s=7;const r=()=>(s=(s*48271)%2147483647)/2147483647
 if(/granite|terrazzo/.test(key))for(let i=0;i<2500;i++){g.fillStyle=r()<.5?'rgba(255,255,255,.22)':'rgba(0,0,0,.25)';g.fillRect(r()*256,r()*256,2,2)}
 else if(/marble|makrana/.test(key)){g.strokeStyle='rgba(90,90,100,.3)';for(let i=0;i<9;i++){let x=r()*256,y=0;g.beginPath();g.moveTo(x,y);while(y<256){x+=r()*40-20;y+=24;g.lineTo(x,y)}g.stroke()}}
 else{const planks=/wood|plank/.test(key);g.strokeStyle='rgba(0,0,0,.3)';g.lineWidth=2;const step=planks?32:128
  for(let y=0;y<256;y+=step){g.strokeRect(0,y,256,step);if(planks)g.strokeRect(r()*200,y,256,step)}
  if(!planks)g.strokeRect(128,0,128,256)
  if(/athangudi|chettinad/.test(key)){g.fillStyle='#efe2c4';for(const [x,y] of [[64,64],[192,64],[64,192],[192,192]]){g.beginPath();g.arc(x,y,26,0,7);g.fill()}}}
 const t=new THREE.CanvasTexture(c);t.wrapS=t.wrapT=THREE.RepeatWrapping;t.repeat.set(w/1.2,d/1.2);t.colorSpace=THREE.SRGBColorSpace;return t
}
export function Floor({name,color,w,d}){
 const map=useMemo(()=>floorMap(name,color,w,d),[name,color,w,d])
 useEffect(()=>()=>map.dispose(),[map])
 return <meshStandardMaterial key={map.uuid} map={map} roughness={/granite|marble/.test(name)?.2:.7}/>
}
export function WallFinish({finish,color,w,h,lit}){
 const map=useMemo(()=>{const t=new THREE.CanvasTexture(wallCanvas(finish,color||'#f1efe6'));t.wrapS=t.wrapT=THREE.RepeatWrapping;t.colorSpace=THREE.SRGBColorSpace;t.repeat.set(w,h);return t},[finish,color,w,h])
 useEffect(()=>()=>map.dispose(),[map])
 return <meshStandardMaterial key={map.uuid} map={map} roughness={.85} emissive={lit?'#8a5a00':'#000'}/>
}
// Ceramic wall tiles in labelled bathrooms
function TilePanel({p,spec}){
 const map=useMemo(()=>{const c=document.createElement('canvas');c.width=c.height=128;const g=c.getContext('2d')
  g.fillStyle=spec.color;g.fillRect(0,0,128,128);g.fillStyle=spec.grout;g.fillRect(0,0,128,2);g.fillRect(0,0,2,128)
  const t=new THREE.CanvasTexture(c);t.wrapS=t.wrapT=THREE.RepeatWrapping;t.colorSpace=THREE.SRGBColorSpace;t.repeat.set(p.w/spec.tw,p.h/spec.th);t.offset.set(0,p.low/spec.th);return t},[spec,p.w,p.h,p.low])
 useEffect(()=>()=>map.dispose(),[map])
 return <mesh position={[p.x,p.y,p.z]} rotation-y={p.rot} receiveShadow><planeGeometry args={[p.w,p.h]}/><meshStandardMaterial key={map.uuid} map={map} roughness={.2}/></mesh>
}
export function BathTiles({home,level,max}){
 return tiledRooms(home).filter(r=>(r.level||0)===level).map(r=>{const {tile,height}=home.bathTiles[r.id],spec=BATH_TILES[tile]
  return spec&&<group key={r.id}>{tilePanels(home,r,Math.min(height,max)).map((p,i)=><TilePanel key={i} p={p} spec={spec}/>)}</group>})
}
// IN-146 verandah grills
export function Grills({b}){
 const n=Math.floor((b.x2-b.x1)/.18)
 return <group position={[b.x1,0,b.z2+1.8]}>{Array.from({length:n+1},(_,i)=><mesh key={i} position={[i*(b.x2-b.x1)/n,.5,0]}><boxGeometry args={[.025,1,.025]}/><meshStandardMaterial color="#2b2b2e"/></mesh>)}
  <mesh position={[(b.x2-b.x1)/2,1,0]}><boxGeometry args={[b.x2-b.x1,.05,.05]}/><meshStandardMaterial color="#2b2b2e"/></mesh></group>
}
// IN-110 gas lift shutter swings up while the item is selected
export function Flap({c,open}){
 const ref=useRef()
 useFrame(()=>{ref.current.rotation.x+=((open?-1.9:0)-ref.current.rotation.x)*.12})
 return <group ref={ref} position={[0,c.y+c.h/2,c.d/2+.02]}><mesh position-y={-c.h/2}><boxGeometry args={[c.w,c.h,.02]}/><meshStandardMaterial color={c.color}/></mesh></group>
}
// Stills for the quotation: two corners and a top view, drawn off the live scene with its own camera.
function stills(gl,scene){
 const b=bounds(useHome.getState().home.walls);if(!b)return []
 const w=1400,h=900, old=gl.getSize(new THREE.Vector2()), ratio=gl.getPixelRatio(), cam=new THREE.PerspectiveCamera(40,w/h,.1,500)
 const hidden=[];scene.traverse(o=>{if(o.userData.helper&&o.visible&&!o.geometry?.parameters?.width){o.visible=false;hidden.push(o)}})
 const at=new THREE.Vector3((b.x1+b.x2)/2,1,(b.z1+b.z2)/2), far=(Math.hypot(b.x2-b.x1,b.z2-b.z1)/2+1.5)/Math.sin(cam.fov*Math.PI/360)*.78
 try{gl.setPixelRatio(1);gl.setSize(w,h,false)
  return [['Front view',[.55,.5,1]],['Rear corner view',[-.8,.65,-.9]],['View from above',[0,1,.02]]].map(([label,dir])=>{
   cam.position.copy(at).add(new THREE.Vector3(...dir).setLength(far));cam.lookAt(at);gl.render(scene,cam)
   return {label,w,h,src:gl.domElement.toDataURL('image/jpeg',.86)}})
 }finally{hidden.forEach(o=>o.visible=true);gl.setPixelRatio(ratio);gl.setSize(old.x,old.y,false);}
}
export function Rig(){
 const cmd=useView(v=>v.cmd), {camera,controls,gl,scene}=useThree()
 const size=useThree(t=>t.size), box=useHome(h=>{const b=bounds(h.home.walls);return b?[b.x1,b.x2,b.z1,b.z2].join():''})
 // Frame the whole house: on a new size, a resized view (maximize) or Reset view.
 const seen=useRef(box)
 const pick=useHome(h=>photoPick(h.home))
 // Stand where the reference picture was taken; back off on narrow screens.
 const photo=()=>{const b=bounds(useHome.getState().home.walls.filter(w=>!w.level));if(!controls||!b)return
  const [eye,at]=VIEWS[pick](b);camera.fov=45;camera.updateProjectionMatrix();controls.target.set(...at)
  camera.position.set(...eye).sub(controls.target).multiplyScalar(Math.max(1,1.5*size.height/size.width)).add(controls.target);controls.update()}
 // Step inside: stand near one corner of the room at eye height and look across it.
 const enter=()=>{const s=useHome.getState().home, name=useView.getState().inside, room=s.rooms?.find(r=>r.name===name&&!r.level), r=room&&roomRect(s.walls.filter(w=>!w.level),room);if(!r||!controls)return false
  const cx=(r.x1+r.x2)/2, cz=(r.z1+r.z2)/2
  camera.fov=75;camera.updateProjectionMatrix();controls.target.set(cx,.9,cz);camera.position.set(r.x1+.25,1.7,r.z2-.25);controls.update();return true}
 const fit=dir=>{if(!controls||!box)return
  if(!dir&&useView.getState().inside&&enter())return
  useView.setState({inside:''});camera.fov=45;camera.updateProjectionMatrix()
  const [x1,x2,z1,z2]=box.split(',').map(Number), v=camera.fov*Math.PI/360, across=Math.atan(Math.tan(v)*size.width/size.height)
  const off=dir||camera.position.clone().sub(controls.target)
  controls.target.set((x1+x2)/2,1,(z1+z2)/2+1.3)
  camera.position.copy(controls.target).add(off.setLength((Math.hypot(x2-x1,z2-z1)/2+2.6)/Math.sin(Math.min(v,across))*.9));controls.update()}
 useEffect(()=>{if(box!==seen.current){seen.current=box;useView.setState({inside:''})}if(pick&&!useView.getState().inside)photo();else fit()},[box,controls,size.width,size.height,pick])
 useEffect(()=>{
  if(!cmd)return
  if(cmd.type==='shots'){cmd.done(stills(gl,scene));gl.render(scene,camera);return}
  if(cmd.type==='glb'){const hidden=[];scene.traverse(o=>{if(o.userData.helper&&o.visible){o.visible=false;hidden.push(o)}});const restore=()=>hidden.forEach(o=>o.visible=true)
   new GLTFExporter().parse(scene,out=>{restore();save('home.glb',URL.createObjectURL(new Blob([out])))},e=>{restore();alert('Export failed: '+e.message)},{binary:true,onlyVisible:true});return}
  if(cmd.type==='panorama')return void panorama(gl,scene) // IN-183
  if(!controls)return
  const t=controls.target, off=camera.position.clone().sub(t)
  if(cmd.type==='in'||cmd.type==='out')off.setLength(THREE.MathUtils.clamp(off.length()*(cmd.type==='in'?.8:1.25),3,60))
  if(cmd.type==='left'||cmd.type==='right')off.applyAxisAngle(new THREE.Vector3(0,1,0),cmd.type==='left'?-Math.PI/8:Math.PI/8)
  if(cmd.type==='top')off.set(0,off.length(),.01)
  if(cmd.type==='room')return void enter()
  if(cmd.type==='top'&&useView.getState().inside){useView.setState({inside:''});fit(new THREE.Vector3(.01,20,.01));return}
  if(cmd.type==='reset')return fit(new THREE.Vector3(14,11,17.5))
  camera.position.copy(t).add(off);controls.update()
 },[cmd])
 return null
}
// Cube render from eye height, unwrapped to a 2:1 equirectangular PNG.
function panorama(gl,scene){
 const W=2048,H=1024, cube=new THREE.WebGLCubeRenderTarget(1024), eye=new THREE.CubeCamera(.1,200,cube), out=new THREE.WebGLRenderTarget(W,H)
 eye.position.set(6,1.6,4.5);eye.update(gl,scene)
 const mat=new THREE.ShaderMaterial({uniforms:{env:{value:cube.texture}},
  vertexShader:'varying vec2 v;void main(){v=uv;gl_Position=vec4(position.xy,0.,1.);}',
  fragmentShader:'uniform samplerCube env;varying vec2 v;void main(){float a=(v.x-.5)*6.2831853,b=(v.y-.5)*3.1415927;gl_FragColor=textureCube(env,vec3(sin(a)*cos(b),sin(b),-cos(a)*cos(b)));\n#include <colorspace_fragment>\n}'})
 const flat=new THREE.Scene();flat.add(new THREE.Mesh(new THREE.PlaneGeometry(2,2),mat))
 gl.setRenderTarget(out);gl.render(flat,new THREE.OrthographicCamera(-1,1,1,-1,0,1))
 const px=new Uint8Array(W*H*4);gl.readRenderTargetPixels(out,0,0,W,H,px);gl.setRenderTarget(null)
 const c=document.createElement('canvas');c.width=W;c.height=H;const g=c.getContext('2d'), img=g.createImageData(W,H)
 for(let y=0;y<H;y++)img.data.set(px.subarray((H-1-y)*W*4,(H-y)*W*4),y*W*4)
 g.putImageData(img,0,0);(p=>save(p.download,p.href))(picture(c,'panorama'))
 cube.dispose();out.dispose();mat.dispose()
}
