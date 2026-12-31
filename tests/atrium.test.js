import {test} from 'node:test'
import assert from 'node:assert/strict'
import {SIGNATURE} from '../src/catalog/signature.js'
const s=SIGNATURE.find(x=>x.key==='glassroof')
const span=(p,i)=>[p[2][i]-p[1][i]/2,p[2][i]+p[1][i]/2]
const hit=(a,b)=>[0,1,2].every(i=>Math.min(span(a,i)[1],span(b,i)[1])-Math.max(span(a,i)[0],span(b,i)[0])>.05)
test('the atrium has a gallery each side and a turning stair that reaches the right one',()=>{
 assert.ok(s.atrium&&s.note)
 for(const b of [{x1:0,x2:8,z1:0,z2:7},{x1:0,x2:10,z1:0,z2:8},{x1:0,x2:14,z1:0,z2:11}]){
  const parts=s.make(b,3), x=(b.x1+b.x2)/2
  const rails=parts.filter(([k,[w,h]])=>k==='box'&&w===.09&&h===.07)
  assert.ok(rails.some(p=>p[2][0]<x)&&rails.some(p=>p[2][0]>x))
  const steps=parts.filter(p=>p[4]?.step), tops=steps.map(p=>p[2][1]+.04)
  assert.deepEqual([...new Set(steps.map(p=>p[4].step))],['lower','landing','upper'])
  // Even risers from the floor, with the gallery floor as the last one.
  assert.equal(steps.length,16);tops.forEach((t,i)=>assert.ok(Math.abs(t-(i+1)*3.17/17)<.001))
  assert.ok(steps.every(p=>span(p,0)[0]>x&&span(p,0)[1]<=b.x2+.01&&span(p,2)[0]>=b.z1-.01&&span(p,2)[1]<b.z2))
  const slabs=parts.filter(([k,[,h],p])=>k==='box'&&h===.3&&p[1]===3.02)
  assert.ok(slabs.every(f=>steps.every(t=>!hit(f,t))),'no floor slab cuts through the stair')
  const last=steps.at(-1)
  assert.ok(slabs.some(f=>Math.abs(span(f,0)[1]-span(last,0)[0])<.05),'the top step lands on the gallery')
  assert.ok(parts.every(([,size])=>size.every((n,i)=>+n>0||(i>0&&+n===0))))
 }
})

test('a walker climbs from the hall to the gallery and cannot step off it',async()=>{
 const {atriumWalker}=await import('../src/utils/atriumWalk.js'), {atriumSize}=await import('../src/catalog/signature.js')
 for(const b of [{x1:0,x2:8,z1:0,z2:7},{x1:0,x2:10.5,z1:0,z2:8.5},{x1:0,x2:14,z1:0,z2:11}]){
  const hall=atriumWalker(b), {ri,gw,ww}=atriumSize(b), lw=Math.min(1,(ww-gw)*.6), lx=b.x2-lw/2, back=b.z1+lw/2
  let [x,z]=hall.start, y=0
  const go=(tx,tz)=>{for(let i=0;i<600&&Math.hypot(tx-x,tz-z)>.01;i++){const d=Math.hypot(tx-x,tz-z),s=Math.min(.1,d)
   const nx=x+(tx-x)/d*s,nz=z+(tz-z)/d*s,ny=hall.move(nx,nz,y);if(ny===null)return false;x=nx;z=nz;y=ny}return true}
  const foot=b.z1+lw+(15-Math.max(3,Math.min(7,Math.round((ww-gw-lw)/.2))))*.26
  assert.ok(go(lx,foot+.3),'reaches the foot of the stair');assert.equal(y,0)
  assert.ok(go(lx,back),'climbs to the landing');assert.ok(go(ri+gw/2,back),'turns up to the gallery')
  assert.ok(Math.abs(y-3.17)<.01);assert.ok(go(ri+gw/2,b.z2-1),'walks along the gallery')
  assert.equal(go(ri-1,b.z2-1),false,'the balustrade holds');assert.ok(Math.abs(y-3.17)<.01)
  // From the ground floor the low part of the flight blocks the way instead of passing through it.
  assert.equal(hall.move(lx,foot-1,0),null)
  assert.equal(hall.move((b.x1+b.x2)/2,b.z1+1,0),null,'planter')
 }
})
