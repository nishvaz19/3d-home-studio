import test from 'node:test'
import assert from 'node:assert/strict'
import {readFile} from 'node:fs/promises'
import {SIGNATURE} from '../src/catalog/signature.js'
import {toggleDesign,isOn} from '../src/utils/signature.js'

const GALLERY=new URL('../docs/design-gallery.md',import.meta.url)
const bounds={x1:0,x2:12,z1:0,z2:10}

test('every unique design-gallery WebP has a selectable 3D component',async()=>{
 const md=await readFile(GALLERY,'utf8'), gallery=md.split('## Design gallery')[1]
 const refs=[...new Set([...gallery.matchAll(/public\/designs\/([A-Za-z0-9-]+\.webp)/g)].map(m=>m[1]))]
 const mapped=new Set(SIGNATURE.map(s=>s.img&&`${s.img}.webp`).filter(Boolean))
 assert.equal(refs.length,70,'the design gallery should retain its 70 unique references')
 assert.deepEqual(refs.filter(x=>!mapped.has(x)),[],'all design-gallery references must map to a design component')
})

test('gallery components have unique keys, real generated geometry and image previews',()=>{
 const items=SIGNATURE.filter(s=>s.key.startsWith('gallery-'))
 assert.equal(items.length,52)
 assert.equal(new Set(items.map(s=>s.key)).size,items.length)
 for(const item of items){
  assert.ok(item.img,`${item.key} has a preview image`)
  assert.ok(item.rate>0,`${item.key} has a placeholder catalogue rate`)
  const geometry=item.make(bounds,3)
  assert.ok(Array.isArray(geometry)&&geometry.length>=8,`${item.key} generates multiple 3D parts`)
  for(const part of geometry)assert.ok(Array.isArray(part)&&part.length>=4,`${item.key} emits a renderable geometry tuple`)
 }
})

test('gallery modules toggle independently in the design state',()=>{
 const item=SIGNATURE.find(s=>s.key==='gallery-grecian-4')
 const on=toggleDesign({signature:[]},item)
 assert.ok(isOn(on,item))
 const off=toggleDesign(on,item)
 assert.ok(!isOn(off,item))
 assert.deepEqual(off.signature,[])
})
