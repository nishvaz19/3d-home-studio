// One change to the house, followed through drawings, quantities, engineering checks and contractor estimate. The 3D view is covered by tests/e2e/propagation.spec.js.
import test from 'node:test'
import assert from 'node:assert/strict'
import './support/jsx.mjs'
import {sample} from '../src/catalog/sample.js'
import {CATALOG} from '../src/catalog/items.js'
import {STATE_PRESETS} from '../src/utils/statePresets.js'
import {preset} from '../src/utils/rooms.js'
import {bounds,len} from '../src/utils/geometry.js'
import {priceHome} from '../src/utils/pricing.js'
import {roofJunctions} from '../src/utils/roofEngineering.js'
import {roofRunoff} from '../src/utils/roofEngineering.js'
import {mepRoomSchedule,auditMepNetwork} from '../src/utils/mep.js'
import {auditHome} from '../src/utils/modelAudit.js'
import {createRevision,restoreRevision,revisionDiff,normalizeContractorBid,createAwardRecord} from '../src/utils/revisions.js'
const {sheetSvg,orthographicSvg,roofPlanSvg}=await import('../src/components/2d/Drafter.jsx')

const clone=h=>structuredClone(h)
const change=(fn,base=sample)=>{const h=clone(base);fn(h);return h}
const row=(price,key)=>price.rows.find(r=>r.key===key)
const qty=(h,key)=>row(priceHome(h),key)?.qty||0
const near=(a,b,eps=.05)=>assert.ok(Math.abs(a-b)<=eps,`expected ${b}, got ${a}`)
const opts={paper:'A3',scale:100,style:'cad',roofView:'roof-off',level:0,sectionAxis:'x',sectionPosition:5,view:'plan',facade:'south',
 layers:{Structural:true,Electrical:true,Plumbing:true,HVAC:true,Furniture:true,'Underground services':true}}
const text=s=>typeof s==='string'?s:s?.svg??s?.error??JSON.stringify(s)
const drawings=h=>({plan:text(sheetSvg(h,opts)),roof:text(roofPlanSvg(h,opts)),
 elevation:text(orthographicSvg(h,{...opts,view:'elevation'})),section:text(orthographicSvg(h,{...opts,view:'section'}))})
const boq=h=>priceHome(h).rows.map(r=>({key:r.key,description:r.name,unit:r.unit,quantity:r.qty}))
const bidFor=(items,extra={})=>normalizeContractorBid({id:'B1',contractor:'Acme',revisionId:'rev-A',lines:items.map(i=>({key:i.key,rate:100,included:true})),...extra},items)

const widened=change(h=>{for(const w of h.walls)for(const k of ['x1','x2'])if(w[k]===12)w[k]=14})

test('widening the house moves the footprint, every drawing, the quantities and the estimate together',()=>{
 const a=priceHome(sample),b=priceHome(widened)
 near(bounds(widened.walls).x2-bounds(sample.walls).x2,2)
 near(row(b,'floor-kota').qty-row(a,'floor-kota').qty,2*9*1.1)
 near(row(b,'masonry').qty-row(a,'masonry').qty,2*2*3) // north and south walls, 2 m longer, 3 m high
 near(row(b,'roof').qty-row(a,'roof').qty,2*9*1.3)
 assert.ok(b.total>a.total)
 const before=drawings(sample),after=drawings(widened)
 for(const view of ['plan','elevation'])assert.notEqual(after[view],before[view],`${view} did not change`)
})
test('adding a window removes masonry by its exact area and reaches plan, elevation and estimate',()=>{
 const h=change(h=>h.openings.push({id:'gx',wall:'n',t:.5,kind:'window',width:2,height:1.5,sill:.9}))
 near(qty(h,'masonry'),qty(sample,'masonry')-3)
 near(qty(h,'window_grill'),qty(sample,'window_grill')+3)
 assert.equal(qty(h,'window'),qty(sample,'window')+1)
 assert.notEqual(drawings(h).plan,drawings(sample).plan)
 assert.notEqual(text(orthographicSvg(h,{...opts,view:'elevation',facade:'north'})),text(orthographicSvg(sample,{...opts,view:'elevation',facade:'north'})))
})
test('raising wall height scales masonry without leaking into the next estimate',()=>{
 const before=priceHome(sample),tall=change(h=>{h.height=3.6})
 assert.ok(qty(tall,'masonry')>row(before,'masonry').qty)
 assert.deepEqual(priceHome(sample),before)
 assert.notEqual(drawings(tall).section,drawings(sample).section)
})
test('a new electrical point appears in wiring quantities, MEP schedule, audit and estimate',()=>{
 const type=Object.keys(CATALOG).find(k=>CATALOG[k].layer==='Electrical')
 const h=change(h=>h.items.push({id:'e1',type,x:2,z:2,rot:0}))
 assert.equal(qty(h,'wiring_point'),qty(sample,'wiring_point')+1)
 assert.equal(qty(h,type),1)
 assert.ok(mepRoomSchedule(h).some(p=>p.pointId==='e1'&&p.system==='Electrical'))
 assert.ok(auditMepNetwork(h).some(i=>i.code==='MEP_ISOLATED_POINT'&&i.ref==='e1'))
 assert.ok(priceHome(h).total>priceHome(sample).total)
})
test('roof zones re-price the roof, size runoff, flag the junction and draw on the roof plan',()=>{
 const zone=(id,x1,x2)=>({id,name:`Zone ${id}`,type:'hip',x1,z1:0,x2,z2:9,slope:25})
 const h=change(h=>{h.roofZones=[zone('A',0,6),zone('B',6,12)]})
 near(row(priceHome(h),'roof')?.qty||0,qty(sample,'roof')-108)
 near(priceHome(h).rows.filter(r=>r.key==='roof_zone').reduce((n,r)=>n+r.qty,0),108)
 assert.ok(roofJunctions(h).length>0)
 const flow=i=>roofRunoff(h,{intensityMmHr:i}).reduce((n,z)=>n+z.peakFlowLs,0)
 assert.ok(flow(100)>0);near(flow(200),2*flow(100),1e-6)
 assert.match(drawings(h).roof+drawings(h).plan,/Zone A/i)
})
test('a longer buried route is re-measured and priced per metre',()=>{
 const route=x=>change(h=>{h.infrastructure={enabled:true,services:{water:true,waterRoute:[{x:0,z:0},{x,z:0}]}}})
 near(qty(route(10),'water_main')-qty(route(4),'water_main'),6)
})
test('a saved revision reports the change and restores the identical estimate',()=>{
 const rev=createRevision(sample,'Concept',priceHome(sample).total)
 const diff=revisionDiff(widened,rev)
 assert.deepEqual(diff.walls.changed.sort(),['a','b','e','n','s','w'].filter(id=>{const f=h=>JSON.stringify(h.walls.find(w=>w.id===id));return f(sample)!==f(widened)}).sort())
 assert.deepEqual(priceHome(restoreRevision(widened,rev)),priceHome(sample))
})
test('a design change makes an older contractor bid incomplete, so it cannot be awarded',()=>{
 const bid=bidFor(boq(sample))
 assert.ok(bid.scopeComplete)
 const extra=change(h=>h.items.push({id:'e1',type:Object.keys(CATALOG).find(k=>CATALOG[k].layer==='Plumbing'),x:2,z:2,rot:0}))
 const stale=bidFor(boq(extra),{lines:boq(sample).map(i=>({key:i.key,rate:100,included:true}))})
 assert.equal(stale.valid,false);assert.ok(stale.missing.length>0)
 assert.throws(()=>createAwardRecord(stale,'rev-A','Owner'))
 assert.throws(()=>createAwardRecord(bid,'rev-B','Owner'))
})

// Invariants that must hold for every starting design.
const designs={sample,'1 BHK':preset(1),'2 BHK':preset(2),'3 BHK':preset(3),...Object.fromEntries(Object.entries(STATE_PRESETS).map(([k,v])=>[k,typeof v==='function'?v():v.home??v]))}
for(const [name,h] of Object.entries(designs))if(h?.walls)test(`${name}: estimate adds up and all drawings are clean`,()=>{
 const p=priceHome(h)
 for(const r of p.rows)assert.ok(r.qty>=0&&Number.isFinite(r.amount),`bad row ${r.key}: ${r.qty} ${r.amount}`)
 assert.equal(p.subtotal,p.rows.reduce((n,r)=>n+r.amount,0))
 assert.equal(p.total,p.subtotal-p.discount+p.design+p.contingency+p.gst)
 for(const w of h.walls)assert.ok(len(w)>0,`zero-length wall ${w.id}`)
 const ids=new Set(h.walls.map(w=>w.id));for(const o of h.openings)assert.ok(ids.has(o.wall),`orphan opening ${o.id}`)
 assert.doesNotThrow(()=>auditHome(h))
 for(const [view,svg] of Object.entries(drawings(h)))assert.doesNotMatch(svg,/NaN|undefined|Infinity/,`${view} drawing`)
})

const {buildHandoverHtml}=await import('../src/utils/handover.js')
// Dragging a route point on the plan rewrites services.<name>Route only.
const moved=change(h=>{h.infrastructure={...h.infrastructure,enabled:true,
 services:{water:true,waterRoute:'0,0; 20,0'},utilityRoutes:{water:{route:'0,0; 5,0',depth:.9}}}})
const handoverFile=(h,name)=>decodeURIComponent(buildHandoverHtml({home:h}).split(`<a download="${name}"`)[1].split('charset=utf-8,')[1].split('"')[0])

test('a route moved on the plan reaches the handover survey coordinates and invert schedule',()=>{
 assert.match(handoverFile(moved,'survey-coordinate-control.csv'),/^water,2,20,0,/m)
 assert.match(handoverFile(moved,'utility-inverts.csv'),/^water,1,20,/m)
})
test('a route moved onto a footing is caught by the buried-depth clash check',()=>{
 const h=change(h=>{h.infrastructure.foundationPoints=[{id:'F1',x:15,z:0,width:1,depth:1.2}]},moved)
 assert.ok(auditHome(h).some(i=>i.code==='UTILITY_FOUNDATION_3D_CLASH'&&i.ref==='water/F1'))
})
test('a service that is switched off leaves the handover and the checks',()=>{
 const h=change(h=>{h.infrastructure.services.water=false},moved)
 assert.doesNotMatch(handoverFile(h,'survey-coordinate-control.csv'),/water/)
 assert.ok(!auditHome(h).some(i=>i.ref==='water'))
})

const {inr}=await import('../src/utils/pricing.js')
const {compareRevision,revisionReference}=await import('../src/utils/revisions.js')
test('negative money puts the minus before the rupee sign',()=>{assert.equal(inr(-1000),'-₹1,000');assert.equal(inr(-.2),'₹0')})
test('a revision comparison names each changed line with its quantities',()=>{
 const rows=qty=>[{key:'water_main',name:'Piped water supply',unit:'m',qty,amount:qty*950}]
 const [line]=compareRevision(0,{total:7600,quoteRows:rows(8)},null,rows(3)).costLines
 assert.deepEqual([line.name,line.unit,line.baselineQty,line.currentQty],['Piped water supply','m',8,3])
})
test('the handover reference says whether the model still matches the saved revision',()=>{
 const saved=createRevision(sample,'Option A',0,[]),h={...clone(sample),drafter:{revisions:[saved]}}
 assert.match(revisionReference(h),/^Matches saved revision: Option A/)
 assert.match(revisionReference({...h,finish:'paint'}),/^Changed since saved revision: Option A/)
})

const {editOpening}=await import('../src/utils/geometry.js')
test('editing an opening refuses sizes that leave the wall or hit a neighbour',()=>{
 assert.equal(editOpening(sample,'d1',{width:1.2}).home.openings.find(o=>o.id==='d1').width,1.2)
 assert.match(editOpening(sample,'g1',{width:50}).error,/window on wall s would run past the end/)
 assert.match(editOpening(sample,'g1',{at:7}).error,/overlap the door/)
 assert.match(editOpening(sample,'d1',{width:NaN}).error,/at least 0\.6 m/)
})
