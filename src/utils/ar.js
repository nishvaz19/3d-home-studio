// Camera AR: Quick Look on iPhone and iPad, WebXR on Android. Other devices have none.
export async function arMode(doc=globalThis.document,nav=globalThis.navigator){
 try{if(doc?.createElement('a').relList?.supports?.('ar'))return 'quicklook'}catch{/* some browsers throw instead of answering */}
 try{if(await nav?.xr?.isSessionSupported('immersive-ar'))return 'webxr'}catch{/* not available */}
 return 'none'
}
export function quickLook(data,doc=globalThis.document){
 const a=doc.createElement('a');a.rel='ar';a.href=URL.createObjectURL(new Blob([data],{type:'model/vnd.usdz+zip'}))
 a.appendChild(doc.createElement('img'));a.click()
}
// A 1:20 dollhouse placed one metre in front of the phone. Call straight from a tap.
export async function webxr(THREE,scene,nav=globalThis.navigator){
 const session=await nav.xr.requestSession('immersive-ar')
 const renderer=new THREE.WebGLRenderer({alpha:true,antialias:true});renderer.xr.enabled=true;renderer.xr.setReferenceSpaceType('local')
 const house=new THREE.Group(),box=new THREE.Box3().setFromObject(scene),mid=box.getCenter(new THREE.Vector3())
 scene.position.set(-mid.x,-box.min.y,-mid.z);house.add(scene);house.scale.setScalar(.05);house.position.set(0,-.6,-1)
 const world=new THREE.Scene();world.add(house,new THREE.HemisphereLight('#ffffff','#777777',2.5))
 const camera=new THREE.PerspectiveCamera()
 await renderer.xr.setSession(session);renderer.setAnimationLoop(()=>renderer.render(world,camera))
 session.addEventListener('end',()=>{renderer.setAnimationLoop(null);renderer.dispose()})
}
