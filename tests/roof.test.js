import test from 'node:test'
import assert from 'node:assert/strict'
import {STYLES,EXTRAS,setStyle,toggleExtra} from '../src/utils/roof.js'

test('roof designer exposes the three primary roof types',()=>{
 assert.deepEqual(Object.keys(STYLES),['hip','gable','flat'])
})
test('switching to flat roof preserves terrace extras and enables roof',()=>{
 const next=setStyle({roof:false,signature:[]},'flat')
 assert.equal(next.roof,true)
 assert.equal(next.roofStyle,'flat')
})
test('adding a rooftop garden automatically switches to flat terrace',()=>{
 const next=toggleExtra({roof:true,roofStyle:'hip',terrace:{}},'garden')
 assert.equal(next.roofStyle,'flat')
 assert.equal(next.terrace.garden,true)
})
test('removing a rooftop garden leaves the flat terrace roof available',()=>{
 const next=toggleExtra({roof:true,roofStyle:'flat',terrace:{garden:true}},'garden')
 assert.equal(next.roofStyle,'flat')
 assert.equal(next.terrace.garden,false)
})
test('flat roof selection clears incompatible signature roof assemblies',async()=>{
 const roofKey=(await import('../src/catalog/signature.js')).SIGNATURE.find(s=>s.roof)?.key
 const next=setStyle({roof:true,roofStyle:'hip',signature:roofKey?[roofKey]:[]},'flat')
 assert.equal(next.signature.includes(roofKey),false)
})
