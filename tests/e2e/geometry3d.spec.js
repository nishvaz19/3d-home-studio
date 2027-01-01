// The 3D walls must be the size and place the model says, with every door and window actually cut.
// Reads the live three.js scene, which the app exposes on the dev server only.
import {test,expect} from '@playwright/test'
test.use({baseURL:'http://127.0.0.1:4175',viewport:{width:1440,height:860}})

// Returns every way the scene disagrees with the model; empty means they match.
function mismatches(){
 const home=window.__s.getState().home,{scene,raycaster}=window.__t,out=[],height=home.height||3,thick=.2
 scene.updateMatrixWorld(true)
 const meshes={};scene.traverse(o=>{if(o.isMesh&&o.userData.pick?.id)meshes[o.userData.pick.id]=o})
 const near=(what,got,want)=>{if(!(Math.abs(got-want)<.01))out.push(`${what}: 3D ${got.toFixed(3)}, model ${want}`)}
 for(const w of home.walls.filter(w=>!w.level)){
  const mesh=meshes[w.id];if(!mesh){out.push(`wall ${w.id} missing`);continue}
  mesh.geometry.computeBoundingBox()
  const {min,max}=mesh.geometry.boundingBox,L=Math.hypot(w.x2-w.x1,w.z2-w.z1)
  near(`${w.id} length`,max.x-min.x,L+thick);near(`${w.id} height`,max.y-min.y,height);near(`${w.id} thickness`,max.z-min.z,thick)
  near(`${w.id} x`,mesh.position.x,(w.x1+w.x2)/2);near(`${w.id} z`,mesh.position.z,(w.z1+w.z2)/2)
  // A ray square through the wall at (along, up): true when it meets masonry.
  const solid=(along,up)=>{
   const from=mesh.localToWorld(mesh.position.clone().set(along,up-height/2,1)),to=mesh.localToWorld(mesh.position.clone().set(along,up-height/2,-1))
   raycaster.set(from,to.sub(from).normalize());return raycaster.intersectObject(mesh,false).length>0}
  for(const o of home.openings.filter(o=>o.wall===w.id)){
   const along=(o.t-.5)*L,mid=o.sill+o.height/2,inset=.05
   for(const side of [-1,1])if(solid(along+side*(o.width/2-inset),mid))out.push(`${o.id} is not cut to its full width`)
   for(const up of [o.sill+inset,o.sill+o.height-inset])if(solid(along,up))out.push(`${o.id} is not cut to its full height`)
   for(const side of [-1,1])if(!solid(along+side*(o.width/2+inset),mid))out.push(`${o.id} is cut wider than the model`)
   if(!solid(along,o.sill+o.height+inset))out.push(`${o.id} is cut higher than the model`)
  }
 }
 return out
}

test('3D walls and openings match the model, before and after the house changes',async({page})=>{
 await page.goto('/')
 await page.getByLabel('6-digit code').fill('222222')
 await page.getByRole('button',{name:'Sign in'}).click()
 await page.locator('.side .tabs').getByRole('button',{name:'Edit'}).click()
 await page.getByText('View options').click()
 await page.getByLabel('Cutaway walls').uncheck()
 await page.waitForFunction(()=>window.__t&&window.__s)
 await expect.poll(()=>page.evaluate(mismatches)).toEqual([])
 // Widen by 2 m and add a window.
 await page.evaluate(()=>window.__s.getState().edit(h=>({...h,
  walls:h.walls.map(w=>({...w,x1:w.x1===12?14:w.x1,x2:w.x2===12?14:w.x2})),
  openings:[...h.openings,{id:'gx',wall:'n',t:.5,kind:'window',width:2,height:1.5,sill:.9}]})))
 await expect.poll(()=>page.evaluate(mismatches)).toEqual([])
})
