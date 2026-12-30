import test from 'node:test'
import assert from 'node:assert/strict'
import {CATALOG,FINISHES,FLOORS} from '../src/catalog/items.js'
import {SHAPES} from '../src/catalog/shapes.js'
import {DESI_ITEMS} from '../src/catalog/desi.js'
import {STATE_PRESETS} from '../src/utils/statePresets.js'
test('every regional item has a 3D shape with finite parts',()=>{for(const [k,c] of Object.entries(DESI_ITEMS)){const parts=SHAPES[k](c.w,c.d,c.h);assert.ok(parts.length,k)
 for(const p of parts)assert.ok(p.filter(v=>typeof v==='number').every(Number.isFinite),k)}})
test('state presets use known items, floors and finishes',()=>{for(const [name,make] of Object.entries(STATE_PRESETS)){const h=make()
 assert.ok(h.items.every(i=>CATALOG[i.type]),name);assert.ok(FLOORS[h.floor]&&FINISHES[h.finish],name)
 assert.ok(h.openings.every(o=>h.walls.some(w=>w.id===o.wall)),name)}})
