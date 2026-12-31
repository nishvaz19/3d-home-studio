import test from 'node:test'
import assert from 'node:assert/strict'
import {SIGNATURE} from '../src/catalog/signature.js'
import {isOn,toggleDesign} from '../src/utils/signature.js'
test('every signature design builds finite parts and toggles on and off',()=>{
 const b={x1:0,x2:12,z1:0,z2:9}, home={walls:[],items:[]}
 for(const s of SIGNATURE){
  for(const [,size,pos] of s.make(b,3))for(const n of [...size,...pos])assert.ok(Number.isFinite(+n),s.key)
  const on=toggleDesign(home,s);assert.ok(isOn(on,s),s.key);assert.ok(!isOn(toggleDesign(on,s),s),s.key)
 }
})
