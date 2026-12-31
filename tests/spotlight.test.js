import {test} from 'node:test'
import {strict as assert} from 'node:assert'
import {spotlight} from '../src/utils/spotlight.js'

test('spotlight identifies newly added kitchen and extra components',()=>{
 const prev={items:[{type:'sofa',x:1,z:1}]},next={items:[...prev.items,{id:'k1',type:'counter',x:2,z:2,pack:'kitchen'},{id:'k2',type:'twin_tap_sink',x:3,z:2,pack:'kitchen'}]}
 const p=spotlight(prev,next,'L shape kitchen')
 assert.deepEqual(p.ids,['k1','k2']);assert.deepEqual(p.keys,['counter','twin_tap_sink'])
})
test('reselecting an existing kitchen still spotlights its installed items',()=>{
 const home={items:[{id:'k1',type:'counter',x:2,z:2,pack:'kitchen'}]}
 assert.deepEqual(spotlight(home,home,'Straight kitchen'),{name:'Straight kitchen',ids:['k1'],keys:['counter']})
})
test('terrace additions spotlight the roof when no item was created',()=>{
 const p=spotlight({items:[],roofStyle:'hip',terrace:{}},{items:[],roofStyle:'flat',terrace:{solar:true}},'Solar panels')
 assert.deepEqual(p,{name:'Solar panels',roof:true,show:true})
})
