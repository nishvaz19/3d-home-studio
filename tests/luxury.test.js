import test from 'node:test'
import assert from 'node:assert/strict'
import {QUICK} from '../src/utils/wizard.js'
import {luxury,PRICED} from '../src/utils/luxury.js'
import {priceHome} from '../src/utils/pricing.js'
const base={walls:[],items:[],openings:[],rooms:[],finish:'lime',floor:'kota',specs:{}}
test('every priced luxury adds to the bill and comes off again',()=>{
 const home=QUICK[0].options[1][1](base), start=priceHome(home).total
 for(const k in PRICED){const on=luxury(home,k,true)
  assert.ok(priceHome(on.home).total>start||on.missed.length,k)
  assert.equal(priceHome(luxury(on.home,k,false).home).total,start,k)}
})
