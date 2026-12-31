import test from 'node:test'
import assert from 'node:assert/strict'
import {readFileSync} from 'node:fs'
import {jsPDF} from 'jspdf'
import {autoTable} from 'jspdf-autotable'
import {quoteData,buildQuote} from '../src/utils/quote.js'
import {priceHome} from '../src/utils/pricing.js'
import {toCSV,setH} from '../src/utils/geometry.js'
import {sample} from '../src/catalog/sample.js'
import {fileStore} from '../server/store.js'
import {mkdtemp} from 'node:fs/promises'
import {tmpdir} from 'node:os'

const home={...sample,contract:{name:'Asha',address:'Madurai'}}
const fonts=Object.fromEntries(['regular','bold'].map(s=>[s,readFileSync(`public/fonts/quote-${s}.ttf`).toString('base64')]))

test('quotation totals match the price on screen and the letter is filled',()=>{
 const d=quoteData(home,{date:'2026-12-31'}), price=priceHome(home)
 assert.equal(d.price.total,price.total)
 assert.equal(d.groups.reduce((n,g)=>n+g.amount,0),price.subtotal)
 assert.equal(d.summary.reduce((n,[,v])=>n+v,0),price.total)
 assert.equal(d.pay.reduce((n,p)=>n+p.amount,0),price.total)
 assert.ok(d.letter.text.includes('Dear Asha')&&d.letter.text.includes(d.row.total))
 assert.deepEqual(d.letter.missing,[])
 assert.deepEqual(quoteData(sample).letter.missing,['name','address'])
})
test('quotation builds as a multi-page PDF',()=>{
 const doc=buildQuote(home,{jsPDF,autoTable,fonts})
 assert.ok(doc.getNumberOfPages()>=3)
 assert.ok(doc.output().startsWith('%PDF'))
})
test('price does not depend on the last home drawn',()=>{
 setH(3);const a=priceHome(home).total;setH(2.4);assert.equal(priceHome(home).total,a);setH(3)
})
test('CSV quotes names that contain commas',()=>{
 assert.ok(toCSV([{name:'Roof, tiled',unit:'m²',qty:1,rate:2,amount:2}]).includes('"Roof, tiled",m²'))
})
test('file store keeps every user added at the same time',async()=>{
 const s=fileStore(await mkdtemp(`${tmpdir()}/hs-`));await s.salt()
 await Promise.all(Array.from({length:10},(_,i)=>s.addUser({id:'u'+i})))
 assert.equal((await s.users()).length,10)
})
