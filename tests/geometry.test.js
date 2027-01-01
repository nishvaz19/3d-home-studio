import test from 'node:test'
import assert from 'node:assert/strict'
import {snapToWall,assess,bom} from '../src/utils/geometry.js'
const walls=[{id:'n',x1:0,z1:0,x2:4,z2:0}]
test('furniture snaps flush to a wall',()=>assert.equal(snapToWall({type:'sofa',x:2,z:.7,rot:90},walls).z,.55))
test('overlap is blocked',()=>{const i={type:'sofa',x:2,z:2,rot:0}
 assert.ok(assess({walls,openings:[],items:[{...i,id:1},{...i,id:2}]}).some(r=>r.level==='BLOCKED'))})
test('openings are deducted and missing rates stay unpriced',()=>{
 const r=bom({walls,items:[],openings:[{kind:'door',width:1,height:2}],finish:'lime',floor:'kota'},{})
 assert.equal(r[0].qty,10); assert.equal(r[0].amount,null)})

import {onLevel,blocked} from '../src/utils/geometry.js'
test('floors are kept apart',()=>assert.equal(onLevel({walls,openings:[],items:[{level:1}]},0).items.length,0))
test('walls stop the walker',()=>assert.ok(blocked({walls,openings:[]},2,0)))

const {assess:doorAssess}=await import('../src/utils/geometry.js')
const {sample:doorSample}=await import('../src/catalog/sample.js')
test('furniture in front of a door is flagged, and the starter house is not',()=>{
 const blocked=h=>doorAssess(h).filter(i=>/blocks the door/.test(i.text))
 assert.equal(blocked(doorSample).length,0)
 assert.match(blocked({...doorSample,items:[{id:'x',type:'table',x:7.2,z:8.3,rot:0}]})[0].text,/door on wall s/)
})
