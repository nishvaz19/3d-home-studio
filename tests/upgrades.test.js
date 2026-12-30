import test from 'node:test'
import assert from 'node:assert/strict'
import {PRESETS,SPECS} from '../src/utils/upgrades.js'
import {priceHome} from '../src/utils/pricing.js'
import {sample} from '../src/catalog/sample.js'
test('presets price and specs reach the bill',()=>{
 for(const f of Object.values(PRESETS))assert.ok(priceHome(f(sample)).total>0)
 assert.ok(priceHome({...sample,specs:{'spec-161':10}}).rows.some(r=>r.key==='spec-161'&&r.amount===6500))
})
