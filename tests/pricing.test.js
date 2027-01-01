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

test('infrastructure redesign selections produce itemised live RFQ lines',()=>{
 const base={...sample,infrastructure:{enabled:true,foundation:'strip-footing',depth:1.5,footingWidth:1,undergroundTank:true,tankCapacity:15000,fireTank:true,fireTankCapacity:7500,septic:'stp',services:{water:true,gas:true,electric:true,fibre:true,sewer:true,waterLength:22,gasLength:18,electricLength:25,fibreLength:30,sewerLength:20}}}
 const p=priceHome(base),keys=new Set(p.rows.map(r=>r.key))
 for(const k of ['foundation_strip','underground_tank','fire_tank','stp_system','water_main','gas_main','electrical_duct','fibre_duct','sewer_main'])assert.ok(keys.has(k),k)
 assert.ok(p.rows.every(r=>r.rate>0&&r.amount>=0));assert.ok(p.total>priceHome(sample).total)
})

test('infrastructure works can be excluded from the redesign RFQ',()=>{
 const home={...sample,infrastructure:{enabled:false,foundation:'raft',undergroundTank:true,septic:'stp',services:{water:true,gas:true}}}
 const keys=priceHome(home).rows.map(r=>r.key)
 assert.ok(!keys.includes('underground_tank')&&!keys.includes('stp_system')&&!keys.includes('gas_main'))
})

test('foundation allowances use explicit geometry assumptions and route point lengths',()=>{
 const base={...sample,infrastructure:{enabled:true,foundation:'isolated-footing',depth:1,footingWidth:1,footingCount:10,septic:'none',services:{water:true,waterRoute:'0,0; 3,0; 3,4'}}}
 const p=priceHome(base),foundation=p.rows.find(r=>r.key==='foundation'),water=p.rows.find(r=>r.key==='water_main')
 assert.equal(foundation.unit,'m³');assert.equal(foundation.qty,10)
 assert.equal(water.qty,7)
 const rain=priceHome({...base,infrastructure:{...base.infrastructure,rainwater:true,stormwater:true}}).rows.map(r=>r.key)
 assert.ok(rain.includes('rainwater_system')&&rain.includes('stormwater_drain'))
})

test('invalid utility waypoint text does not silently understate route quantities',()=>{
 const home={...sample,infrastructure:{enabled:true,foundation:'raft',depth:1,services:{water:true,waterLength:19,waterRoute:'0,0; broken; 3,4'}}}
 assert.equal(priceHome(home).rows.find(r=>r.key==='water_main').qty,19)
})
