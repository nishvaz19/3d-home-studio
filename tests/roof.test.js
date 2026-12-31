import test from 'node:test'
import assert from 'node:assert/strict'
import {QUICK} from '../src/utils/wizard.js'
import {STYLES,EXTRAS,setStyle,toggleExtra} from '../src/utils/roof.js'
import {priceHome} from '../src/utils/pricing.js'
const home=QUICK[0].options[1][1]({walls:[],items:[],openings:[],rooms:[],finish:'lime',floor:'kota',specs:{}})
test('roof styles apply and terrace features are billed and removable',()=>{
 for(const k in STYLES)assert.equal(setStyle(home,k).roofStyle,k)
 const flat=setStyle(home,'flat'), start=priceHome(flat).total
 for(const k in EXTRAS){const on=toggleExtra(flat,k)
  assert.ok(priceHome(on).total>start,k)
  assert.equal(priceHome(toggleExtra(on,k)).total,start,k)}
})
