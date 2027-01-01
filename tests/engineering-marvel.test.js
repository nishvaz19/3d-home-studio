import test from 'node:test'
import assert from 'node:assert/strict'
import {roofJunctions,roofDrainage,auditRoofDrainage} from '../src/utils/roofEngineering.js'
import {normaliseUtilityChamber,utilityRoutes3D,auditUtilityDepths,routeFoundation3DIssues} from '../src/utils/utilityEngineering.js'
import {generateFoundationGrid,foundationLayout,auditFoundationLayout} from '../src/utils/foundation.js'
import {mepNetwork,auditMepNetwork} from '../src/utils/mep.js'
import {createRevision,compareAlternatives} from '../src/utils/revisions.js'

test('roof zones derive shared junctions and provisional drainage edges',()=>{
 const home={roofZones:[{id:'A',name:'Main',type:'gable',x1:0,x2:5,z1:0,z2:5,slope:25},{id:'B',name:'Wing',type:'hip',x1:5,x2:9,z1:1,z2:4,slope:20}]}
 assert.equal(roofJunctions(home).length,1);assert.equal(roofDrainage(home).edges.length,8);assert.ok(auditRoofDrainage(home).some(x=>x.code==='ROOF_JUNCTION_DETAIL_REQUIRED'))
})
test('utility chambers validate and route depths are carried into 3D',()=>{
 const chamber=normaliseUtilityChamber({id:'CH-1',x:2,z:3,depth:1.1,width:.8,length:.8});assert.equal(chamber.depth,1.1)
 const routes=utilityRoutes3D({water:{route:'0,0; 5,0',depth:.9},electric:{route:'2,-2; 2,2',depth:.8}});assert.equal(routes[0].points[0].y,-.9)
 assert.ok(auditUtilityDepths({water:{route:'0,0; 5,0',depth:.9},electric:{route:'2,-2; 2,2',depth:.8}},[chamber]).some(x=>x.code==='UTILITY_3D_CLASH'))
})
test('depth-aware route to foundation clash is surfaced',()=>{
 const issues=routeFoundation3DIssues({water:{route:'0,0; 5,0',depth:1.1}},[{id:'F1',x:2,z:.2,width:1,depth:1.2}]);assert.equal(issues[0].code,'UTILITY_FOUNDATION_3D_CLASH')
})
test('foundation grid creates stable editable objects at intersections',()=>{
 const grid=generateFoundationGrid({x1:0,x2:8,z1:0,z2:6},{countX:3,countZ:2,width:1,depth:1.5});assert.equal(grid.nodes.length,6);assert.equal(grid.nodes[5].gridY,'Y2');assert.equal(grid.nodes[0].width,1)
 const home={walls:[{x1:0,x2:8,z1:0,z2:0},{x1:8,x2:8,z1:0,z2:6}],infrastructure:{foundation:'isolated-footing',foundationGrid:grid}};assert.equal(foundationLayout(home).length,6);assert.deepEqual(auditFoundationLayout(home),[])
})
test('MEP network reports branches, isolated points and connected groups',()=>{
 const home={items:['a','b','c','d'].map((id,i)=>({id,type:'switch_board',x:i,y:1,z:0})),mep:{connections:[{id:'ab',from:'a',to:'b',system:'Electrical'},{id:'ac',from:'a',to:'c',system:'Electrical'},{id:'ad',from:'a',to:'d',system:'Electrical'}]}}
 const n=mepNetwork(home);assert.equal(n.branches[0].degree,3);assert.equal(n.components.length,1);assert.equal(n.isolated.length,0);assert.equal(auditMepNetwork(home)[0].code,'MEP_BRANCH_REVIEW')
})
test('revision alternatives retain priced line deltas for side-by-side review',()=>{
 const rev=createRevision({walls:[]},'Option A',100,[{key:'concrete',amount:60}]);const result=compareAlternatives({walls:[]},{total:125},rev,[{key:'concrete',amount:75}]);assert.equal(result.delta,25);assert.equal(result.costLines[0].delta,15)
})
import {roofAssemblyGeometry,roofRunoff,roofDetailSchedule} from '../src/utils/roofEngineering.js'
import {sizeElectricalCircuit,sizeWaterPipe,mepRoomSchedule} from '../src/utils/mep.js'
import {foundationStructuralModel,normaliseFoundationBeam,normalisePileCap,normaliseRaftZone,auditFoundationStructuralModel} from '../src/utils/foundation.js'
import {projectToSurvey,utilityInvertSchedule,utilityClearancePairs} from '../src/utils/utilityEngineering.js'
import {normalizeContractorBid,compareContractorBids,createAwardRecord,attachAwardToRevision} from '../src/utils/revisions.js'

test('roof assembly produces ridge, hip, eave, flashing geometry and rational runoff',()=>{
 const home={roofZones:[{id:'R1',type:'hip',x1:0,x2:10,z1:0,z2:8,slope:30},{id:'R2',type:'flat',x1:10,x2:14,z1:1,z2:7,slope:0}]}
 const g=roofAssemblyGeometry(home);assert.equal(g[0].ridge.length,2);assert.equal(g[0].hips.length,4);assert.equal(g[0].eaves.length,4);assert.ok(g[0].flashings.length);assert.ok(roofDetailSchedule(home).length)
 const q=roofRunoff(home,{intensityMmHr:120,runoffCoefficient:.9});assert.ok(q[0].peakFlowLs>0);assert.equal(q[0].peakFlowLs,120*g[0].slopeArea*.9/3600)
})
test('MEP preliminary electrical and water sizing validates and reports engineering inputs',()=>{
 const circuit=sizeElectricalCircuit({powerW:2300,voltage:230,powerFactor:1,lengthM:20});assert.equal(circuit.currentA,10);assert.ok(circuit.conductorAreaMm2);assert.equal(sizeWaterPipe({flowLs:1,velocityMs:1}).internalDiameterMm>0,true)
 const home={rooms:[{id:'kitchen',name:'Kitchen'}],items:[{id:'p1',type:'switch_board',roomId:'kitchen'}],mep:{connections:[]}};assert.equal(mepRoomSchedule(home)[0].roomName,'Kitchen')
})
test('foundation beam, pile cap, raft and load-path inputs validate',()=>{
 assert.equal(normaliseFoundationBeam({start:{x:0,z:0},end:{x:4,z:0},width:.3,depth:.6}).width,.3)
 assert.equal(normalisePileCap({x:1,z:1,width:1.5,length:1.5,depth:.6,piles:[{id:'P1',x:.7,z:.7}]}).piles.length,1)
 assert.equal(normaliseRaftZone({x1:0,x2:8,z1:0,z2:6,thickness:.35}).thickness,.35)
 const home={infrastructure:{foundationGrid:{nodes:[{id:'F1',x:0,z:0,width:1,length:1,axialLoadKN:200}],xAxes:[],zAxes:[],},allowableBearingKPa:150}};assert.equal(foundationStructuralModel(home).nodeChecks[0].pressureKPa,200);assert.ok(auditFoundationStructuralModel(home).some(x=>x.code==='FOUNDATION_BEARING_INPUT_EXCEEDED'))
})
test('survey transform, invert gradient and 3D clearances are explicit',()=>{
 assert.deepEqual(projectToSurvey({x:10,z:0},{easting:100,northing:200,rotationDeg:0}),{easting:110,northing:200,datum:'Local project datum',crs:'Unspecified local grid'})
 const inv=utilityInvertSchedule({sewer:{route:'0,0; 10,0',inverts:[10,9.8]}});assert.ok(Math.abs(inv[0].gradientPercent-2)<1e-9)
 const pairs=utilityClearancePairs({water:{route:'0,0;10,0',depth:1,diameter:.1},electric:{route:'5,-5;5,5',depth:1,diameter:.1}});assert.equal(pairs.length,1);assert.equal(pairs[0].passes,false)
})
test('contractor bid normalization exposes exclusions and revision-controlled award',()=>{
 const boq=[{key:'a',description:'Concrete',quantity:10,unit:'m3'},{key:'b',description:'Rebar',quantity:100,unit:'kg'}]
 const bids=compareContractorBids([{id:'B1',contractor:'Alpha',lines:[{key:'a',rate:100,included:true},{key:'b',rate:10,included:false,exclusion:'Supply by owner'}]},{id:'B2',contractor:'Beta',lines:[{key:'a',rate:120},{key:'b',rate:9}]}],boq)
 assert.equal(bids.bids[0].excluded.length,1);assert.equal(bids.bids[0].valid,true);assert.equal(bids.bids[0].scopeComplete,false);assert.equal(bids.bids[1].comparableTotal,2100)
 const revision=createRevision({walls:[]},'Tender Rev 1',1,[]),award=createAwardRecord(bids.bids[1],revision.id,'Project manager');assert.equal(award.revisionId,revision.id);assert.equal(attachAwardToRevision({drafter:{revisions:[revision]}},award).contractorAwards.length,1)
})
