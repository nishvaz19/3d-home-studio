import test from 'node:test'
import assert from 'node:assert/strict'
import {partOf} from '../src/utils/pick.js'
import {priceHome} from '../src/utils/pricing.js'
import {sample} from '../src/catalog/sample.js'
test('each clicked wall, opening, item and floor maps to quotation lines',()=>{
 const keys=new Set(priceHome(sample).rows.map(r=>r.key))
 for(const x of [...sample.walls,...sample.openings,...sample.items])assert.ok(partOf(sample,x.id).keys.some(k=>keys.has(k)),x.id)
 assert.ok(keys.has(partOf(sample,null,{floor:0}).keys[0]))
 assert.equal(partOf(sample,null,null),null)
})
