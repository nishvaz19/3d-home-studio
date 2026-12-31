import {test} from 'node:test'
import assert from 'node:assert/strict'
import {VIEWS,photoPick} from '../src/catalog/views.js'
import {SIGNATURE} from '../src/catalog/signature.js'
test('photo angles belong to real designs, look down at their subject (eye level indoors) and follow the latest pick',()=>{
 const b={x1:0,x2:12,z1:0,z2:9}
 for(const k of Object.keys(VIEWS)){assert.ok(SIGNATURE.some(s=>s.key===k),k);const [eye,at]=VIEWS[k](b);assert.ok([...eye,...at].every(Number.isFinite));assert.ok(k==='glassroof'?eye[1]>1.5&&eye[1]<3:eye[1]>at[1],k)}
 assert.equal(photoPick({signature:['zen','california']}),'california')
 assert.equal(photoPick({signature:[]}),'');assert.equal(photoPick({}),'')
})
