// Generates one GLB per catalogue item from simple parts
import {writeFileSync,mkdirSync} from 'node:fs'
import * as THREE from 'three'
import {GLTFExporter} from 'three/examples/jsm/exporters/GLTFExporter.js'
import {CATALOG} from '../src/catalog/items.js'
import {SHAPES} from '../src/catalog/shapes.js'
globalThis.FileReader=class{readAsArrayBuffer(b){b.arrayBuffer().then(r=>{this.result=r;this.onloadend()})}}
mkdirSync('public/models',{recursive:true})
for(const [key,{w,d,h,color,layer,y}] of Object.entries(CATALOG)){
 const g=new THREE.Group()
 const box=(sx,sy,sz,x,y,z,c=color)=>{const m=new THREE.Mesh(new THREE.BoxGeometry(sx,sy,sz),new THREE.MeshStandardMaterial({color:c,roughness:.7}));m.position.set(x,y,z);g.add(m)}
 const legs=top=>[-1,1].forEach(a=>[-1,1].forEach(b=>box(.07,top,.07,a*(w/2-.08),top/2,b*(d/2-.08))))
 const cyl=(r,sy,x,yy,z,c)=>{const m=new THREE.Mesh(new THREE.CylinderGeometry(r,r,sy,16),new THREE.MeshStandardMaterial({color:c,roughness:.5}));m.position.set(x,yy,z);g.add(m)}
 const base=layer?y-h/2:0
 const rod=p=>{cyl(p[1],p[2],p[3],p[4]+base,p[5],p[6]);const m=g.children.at(-1);p[7]==='z'?m.rotation.x=Math.PI/2:m.rotation.z=Math.PI/2}
 if(SHAPES[key])for(const p of SHAPES[key](w,d,h))p[0]==='r'?rod(p):p[0]==='c'?cyl(p[1],p[2],p[3],p[4]+base,p[5],p[6]):box(p[0],p[1],p[2],p[3],p[4]+base,p[5],p[6])
 else if(key==='chandelier'||key==='pendant'){box(.03,h,.03,0,y+h/2,0,'#444444');box(w,.06,d,0,y,0);if(key==='chandelier')[-1,1].forEach(a=>{box(.08,.18,.08,a*w/2,y+.1,0);box(.08,.18,.08,0,y+.1,a*d/2)})}
 else if(layer)box(w,h,d,0,y,0)
 else if(key==='bed'){box(w,.3,d,0,.15,0);box(w-.1,.2,d-.15,0,.4,.05,'#efe9dc');box(w,1,.1,0,.5,-d/2+.05);box(w*.8,.12,.35,0,.56,-d/2+.35,'#fff')}
 else if(key==='sofa'){box(w,.4,d,0,.2,0);box(w,h,.2,0,h/2,-d/2+.1);[-1,1].forEach(a=>box(.18,.6,d,a*(w/2-.09),.3,0))}
 else if(key==='table'||key==='desk'){box(w,.06,d,0,h-.03,0);legs(h-.06)}
 else if(key==='wc'){box(w,.4,d*.65,0,.2,d*.17);box(w,h,d*.3,0,h/2,-d*.35)}
 else if(key==='basin'){box(.15,h-.15,.15,0,(h-.15)/2,0);box(w,.15,d,0,h-.07,0)}
 else if(key==='staircase'){for(let i=0;i<15;i++)box(w,h/15*(i+1),d/15,0,h/30*(i+1),d/2-(i+.5)*d/15)}
 else if(key==='planter'){box(w,h*.6,d,0,h*.3,0,'#9a5b3c');for(let i=0;i<5;i++)box(w/7,h*.6,d*.6,-w/2+(i+.5)*w/5,h*.8,0)}
 else if(key==='ironing_board'){box(w,.05,d,0,h,0);legs(h)}
 else{box(w,h,d,0,h/2,0);const n=h<.8?0:Math.max(1,Math.round(w/.6));for(let i=0;i<n;i++)box(.03,.25,.03,-w/2+(i+.8)*w/n,h*.6,d/2,'#d9a441')
  if(key==='counter')box(w,.05,d+.02,0,h,0,'#333a36')}
 new GLTFExporter().parse(g,out=>writeFileSync(`public/models/${key}.glb`,Buffer.from(out)),e=>{throw e},{binary:true})
}

// Draco-compress the models and serve the decoder locally
const {NodeIO}=await import('@gltf-transform/core'), {KHRDracoMeshCompression}=await import('@gltf-transform/extensions')
const {draco}=await import('@gltf-transform/functions'), draco3d=(await import('draco3dgltf')).default
const {cpSync}=await import('node:fs')
await new Promise(r=>setTimeout(r,500))
const io=new NodeIO().registerExtensions([KHRDracoMeshCompression]).registerDependencies({'draco3d.encoder':await draco3d.createEncoderModule(),'draco3d.decoder':await draco3d.createDecoderModule()})
for(const key of Object.keys(CATALOG)){const f=`public/models/${key}.glb`,doc=await io.read(f);await doc.transform(draco());await io.write(f,doc)}
cpSync('node_modules/three/examples/jsm/libs/draco/gltf','public/draco',{recursive:true})
