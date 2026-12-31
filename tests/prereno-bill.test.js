import test from 'node:test'
import assert from 'node:assert/strict'
import {priceHome} from '../src/utils/pricing.js'
import {quoteData} from '../src/utils/quote.js'

const base={walls:[],openings:[],items:[]}
const home={...base,prereno:{has:{},baths:2,checks:{'PR-001':{s:'fix',q:3},'PR-002':{s:'ok',q:5},'PR-005':{s:'fix',q:1}}}}

test('repairs are billed once, in their own quotation section',()=>{
 const d=quoteData(home), g=d.groups.find(g=>g.title==='Pre-renovation repairs')
 assert.deepEqual(g.rows.map(r=>r.key),['PR-001'])// PR-005 needs a terrace; PR-002 passed
 assert.equal(g.amount,3*180)
 assert.equal(d.groups.reduce((n,g)=>n+g.amount,0),d.price.subtotal)
})
test('the four payment stages add up to the total with repairs',()=>{
 const d=quoteData(home)
 assert.ok(d.price.total>priceHome(base).total)
 assert.equal(d.pay.reduce((n,p)=>n+p.amount,0),d.price.total)
})
test('a repair with no quantity is not billed, and clearing it restores the total',()=>{
 const set=c=>priceHome({...base,prereno:{has:{},checks:{'PR-001':c}}}).total
 assert.equal(set({s:'fix',q:0}),priceHome(base).total)
 assert.equal(set({s:'ok',q:3}),priceHome(base).total)
})
