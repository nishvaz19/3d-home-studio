import test from 'node:test'
import assert from 'node:assert/strict'
import {PRERENO,relevant} from '../src/catalog/prereno.js'
import {rateFor} from '../src/utils/pricing.js'
test('200 checks, filtered by the home, priced by rateFor',()=>{
 assert.equal(PRERENO.length,200)
 assert.ok(PRERENO.every(x=>x.title&&x.unit&&x.rate>=0))
 assert.ok(!relevant({}).some(x=>x.flags.includes('B')))
 assert.equal(rateFor('PR-001'),180)
})
