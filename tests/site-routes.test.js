import test from 'node:test'
import assert from 'node:assert/strict'
import {parseRoute,routeLength,routeBoundsIssues} from '../src/utils/siteRoutes.js'
import {auditHome} from '../src/utils/modelAudit.js'

test('site route parser accepts finite waypoint chains and measures each segment',()=>{
 const route=parseRoute('0,0; 3,0; 3,4')
 assert.equal(route.valid,true)
 assert.equal(routeLength(route.points),7)
})
test('site route parser rejects malformed, repeated and too-short routes',()=>{
 assert.equal(parseRoute('0,0; broken; 3,4').valid,false)
 assert.equal(parseRoute('0,0').valid,false)
 assert.equal(parseRoute('0,0; 0,0').valid,false)
})
test('route bounds identify points outside the model footprint',()=>{
 const route=parseRoute('-1,0; 4,0')
 assert.deepEqual(routeBoundsIssues(route.points,{x1:0,x2:3,z1:0,z2:2}),[0,1])
})
test('model audit detects overlapping openings and utility routes outside footprint',()=>{
 const home={walls:[{id:'w',x1:0,z1:0,x2:10,z2:0}],openings:[{id:'d1',wall:'w',t:.4,width:2},{id:'d2',wall:'w',t:.5,width:2}],infrastructure:{services:{water:true,waterRoute:'-1,0; 5,0'}}}
 const issues=auditHome(home)
 assert.ok(issues.some(x=>x.code==='OPENING_OVERLAP'))
 assert.ok(issues.some(x=>x.code==='UTILITY_ROUTE_OUTSIDE_SITE'))
})
