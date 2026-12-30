import test from 'node:test'
import assert from 'node:assert/strict'
import {CATALOG,MATERIALS} from '../src/catalog/items.js'
import {NX_ITEMS,NX_MATERIALS} from '../src/catalog/next50.js'
test('second batch is in the catalogue',()=>{
 for(const k of Object.keys(NX_ITEMS))assert.ok(CATALOG[k].w>0)
 for(const k of Object.keys(NX_MATERIALS))assert.ok(MATERIALS[k])
})
