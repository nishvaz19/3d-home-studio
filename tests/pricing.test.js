import test from 'node:test'
import assert from 'node:assert/strict'
import {priceHome,rateFor} from '../src/utils/pricing.js'
import {schedule,addMonths,words} from '../src/utils/payment.js'
import {merge} from '../src/utils/merge.js'
import {STEPS} from '../src/utils/wizard.js'
import {sample} from '../src/catalog/sample.js'
test('total adds up and every line is priced',()=>{const p=priceHome(sample);assert.ok(p.rows.every(r=>r.rate>0));assert.equal(p.total,p.subtotal-p.discount+p.design+p.contingency+p.gst)})
test('four stages add up to the total',()=>{const s=schedule(1000003,'2027-01-31');assert.equal(s.reduce((n,x)=>n+x.amount,0),1000003);assert.equal(s.length,4);assert.equal(addMonths('2027-01-31',1),'2027-02-28');assert.equal(s[3].due,'2027-04-30')})
test('Indian number words',()=>assert.equal(words(12500000),'One Crore Twenty Five Lakh'))
test('missing merge fields are reported',()=>assert.deepEqual(merge('{{a}} {{b}}',{a:'x'}).missing,['b']))
test('every wizard option can be applied and priced',()=>{for(const s of STEPS)for(const [label,apply] of s.options)assert.ok(priceHome(apply(sample)).total>0,label)})
test('rates exist for unknown keys',()=>assert.ok(rateFor('paint-lime')>0))
