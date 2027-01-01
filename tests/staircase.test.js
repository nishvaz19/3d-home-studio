import test from 'node:test'
import assert from 'node:assert/strict'
import {spiralStairLayout,auditSpiralStaircase} from '../src/utils/staircase.js'

test('spiral stair layout shares a consistent riser and clear width',()=>{
 const g=spiralStairLayout({width:2.2,depth:2.2,height:3,steps:18})
 assert.equal(g.steps,18);assert.equal(g.turnDegrees,360);assert.ok(Math.abs(g.rise-1/6)<1e-9);assert.ok(g.clearWidth>.8)
})
test('spiral stair audit flags narrow or steep concept geometry',()=>{
 const issues=auditSpiralStaircase({w:1.3,d:1.3,h:3.8,steps:12})
 assert.ok(issues.some(x=>x.code==='SPIRAL_STAIR_FOOTPRINT'))
 assert.ok(issues.some(x=>x.code==='SPIRAL_STAIR_RISER'))
})

test('opening audit flags a low window sill for guard review',async()=>{
 const {auditHome}=await import('../src/utils/modelAudit.js')
 const issues=auditHome({walls:[{id:'w1',x1:0,z1:0,x2:5,z2:0}],openings:[{id:'win1',wall:'w1',kind:'window',t:.5,width:1.2,height:1.2,sill:.45}],height:3})
 assert.ok(issues.some(x=>x.code==='LOW_WINDOW_SILL'))
})
