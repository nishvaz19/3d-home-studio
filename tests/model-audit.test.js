import test from 'node:test'
import assert from 'node:assert/strict'
import {auditHome} from '../src/utils/modelAudit.js'

test('model audit detects invalid opening references and invalid dimensions',()=>{
 const issues=auditHome({height:3,walls:[{id:'w1',x1:0,z1:0,x2:4,z2:0}],openings:[{id:'o1',wall:'missing',t:.5,width:1},{id:'o2',wall:'w1',t:1.2,width:8}]})
 assert.ok(issues.some(x=>x.code==='ORPHAN_OPENING'))
 assert.ok(issues.some(x=>x.code==='OPENING_POSITION'))
 assert.ok(issues.some(x=>x.code==='OPENING_WIDTH'))
})
test('model audit distinguishes intentional free ends as warnings',()=>{
 const issues=auditHome({walls:[{id:'w1',x1:0,z1:0,x2:4,z2:0}],openings:[]})
 assert.equal(issues.filter(x=>x.code==='OPEN_WALL_ENDPOINT').length,2)
 assert.ok(issues.every(x=>x.severity!=='error'))
})

test('model audit warns when a utility route waypoint is malformed',()=>{
 const issues=auditHome({walls:[],openings:[],infrastructure:{services:{water:true,waterRoute:'0,0; five,0'}}})
 assert.ok(issues.some(x=>x.code==='UTILITY_ROUTE_FORMAT'))
})
