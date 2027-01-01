import test from 'node:test'
import assert from 'node:assert/strict'
import {normaliseRoofZone,roofZoneIssues} from '../src/utils/roof.js'
import {routeClearanceIssues,routeLength,parseRoute,routeFoundationIssues} from '../src/utils/siteRoutes.js'

test('roof zones validate and normalise bounds, assembly and slope',()=>{
 const z=normaliseRoofZone({name:'East wing',type:'gable',x1:0,x2:8,z1:2,z2:7,slope:32})
 assert.equal(z.type,'gable');assert.equal(z.slope,32);assert.throws(()=>normaliseRoofZone({x1:2,x2:1,z1:0,z2:3}))
})
test('overlapping mixed roof zones are flagged for junction review',()=>{
 const issues=roofZoneIssues({roofZones:[{id:'a',type:'hip',x1:0,x2:5,z1:0,z2:5},{id:'b',type:'flat',x1:4,x2:8,z1:2,z2:6}]})
 assert.equal(issues.length,1);assert.equal(issues[0].code,'ROOF_ZONE_OVERLAP')
})
test('utility routes calculate length and flag inadequate schematic clearance',()=>{
 const a=parseRoute('0,0; 10,0'),b=parseRoute('0,0.1; 10,0.1')
 assert.equal(a.valid,true);assert.equal(routeLength(a.points),10)
 const issues=routeClearanceIssues({water:a.points,gas:b.points})
 assert.equal(issues.length,1);assert.equal(issues[0].code,'UTILITY_CLEARANCE_REVIEW')
})

test('foundation layout produces stable count and catches near-duplicate centres',async()=>{
 const {generateFoundationPoints,auditFoundationLayout}=await import('../src/utils/foundation.js')
 const points=generateFoundationPoints({x1:0,x2:10,z1:0,z2:8},9)
 assert.equal(points.length,9);assert.equal(points[0].id,'F001')
 const issues=auditFoundationLayout({walls:[{x1:0,x2:10,z1:0,z2:8}],infrastructure:{foundationPoints:[{id:'A',x:1,z:1},{id:'B',x:1.1,z:1.1}]}})
 assert.ok(issues.some(i=>i.code==='FOUNDATION_CENTRE_NEAR'))
})

test('utility routes close to preliminary footing centres are flagged for section review',()=>{
 const issues=routeFoundationIssues({water:'0,0; 10,0'},[{id:'F001',x:5,z:.2}])
 assert.equal(issues.length,1);assert.equal(issues[0].code,'UTILITY_FOUNDATION_PROXIMITY')
})
