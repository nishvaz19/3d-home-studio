import test from 'node:test'
import assert from 'node:assert/strict'
import {assess} from '../src/utils/geometry.js'
import {summary} from '../src/utils/business.js'
test('service points are not treated as furniture',()=>assert.equal(assess({walls:[],openings:[],items:[{id:1,type:'fan',x:1,z:1,rot:0},{id:2,type:'light',x:1,z:1,rot:0}]}).length,0))
test('dashboard totals use the latest quote and received orders',()=>assert.deepEqual(summary({quotes:[{total:1},{total:100}],orders:[{amount:30,received:true},{amount:20}]},120),{estimate:120,quoted:100,ordered:50,received:30,uncommitted:50}))
import {costs} from '../src/utils/business.js'
test('estimate applies margin, discount and GST in order',()=>assert.equal(Math.round(costs(1000,{margin:10,discount:10,gst:18}).total),1168))
import {bearing,vastu} from '../src/utils/vastu.js'
test('compass bearing follows the chosen north',()=>{assert.equal(bearing(1,-1),'NE');assert.equal(bearing(0,-1,90),'E')})
test('mandir in the north-east passes',()=>assert.equal(vastu({openings:[],walls:[{x1:0,z1:0,x2:9,z2:0},{x1:9,z1:0,x2:9,z2:9}],items:[{type:'mandir',x:8,z:1,rot:0}]}).score,100))
import {roomAt,preset,outline} from '../src/utils/rooms.js'
test('every preset room is enclosed or opens to the hall',()=>{for(const n of [1,2,3,4]){const h=preset(n);for(const r of h.rooms)assert.ok(roomAt(h.walls,r.x,r.z),r.name+n)}})
test('carpet area excludes wall thickness',()=>assert.ok(Math.abs(roomAt(outline(4,3).walls,2,1.5).area-10.64)<.3))
