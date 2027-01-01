import test from 'node:test'
import assert from 'node:assert/strict'
import {mepConnections,auditMepConnections} from '../src/utils/mep.js'
import {auditHome} from '../src/utils/modelAudit.js'
import {CATALOG} from '../src/catalog/items.js'

const types=Object.entries(CATALOG).filter(([,v])=>['Electrical','Plumbing','HVAC'].includes(v.layer))
const pick=layer=>types.find(([,v])=>v.layer===layer)[0]
const home={walls:[],openings:[],items:[{id:'e1',type:pick('Electrical'),x:0,z:0},{id:'e2',type:pick('Electrical'),x:3,z:4},{id:'p1',type:pick('Plumbing'),x:2,z:2}],mep:{connections:[{id:'c1',from:'e1',to:'e2',system:'Electrical'},{id:'c2',from:'e1',to:'p1',system:'Electrical'},{id:'c3',from:'gone',to:'e1',system:'Electrical'}]}}
test('MEP connection links resolve explicit endpoints and calculate direct schematic length',()=>{
 const rows=mepConnections(home);assert.equal(rows[0].valid,true);assert.equal(rows[0].length,5);assert.equal(rows[1].valid,false)
})
test('MEP audit reports system mismatches and orphan endpoints',()=>{
 const issues=auditMepConnections(home);assert.ok(issues.some(x=>x.code==='MEP_SYSTEM_MISMATCH'));assert.ok(issues.some(x=>x.code==='MEP_ORPHAN_CONNECTION'))
})
test('model audit includes MEP connection findings',()=>{
 assert.ok(auditHome(home).some(x=>x.code==='MEP_ORPHAN_CONNECTION'))
})
test('MEP orthogonal schematic route reports routed length and rejects malformed route coordinates',()=>{
 const routed={...home,mep:{connections:[{id:'r1',from:'e1',to:'e2',system:'Electrical',route:[{x:0,y:0,z:0},{x:3,y:0,z:0},{x:3,y:0,z:4}]}]}}
 const row=mepConnections(routed)[0];assert.equal(row.valid,true);assert.equal(row.length,7)
 const malformed={...routed,mep:{connections:[{id:'r2',from:'e1',to:'e2',system:'Electrical',route:[{x:0,z:0},{x:'bad',z:2}]}]}}
 assert.equal(mepConnections(malformed)[0].valid,false);assert.ok(auditMepConnections(malformed).some(x=>x.code==='MEP_ROUTE_INVALID'))
})
