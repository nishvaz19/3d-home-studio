import test from 'node:test'
import assert from 'node:assert/strict'
import {readFileSync} from 'node:fs'

const main=readFileSync(new URL('../src/main.jsx',import.meta.url),'utf8')
const drafter=readFileSync(new URL('../src/components/2d/Drafter.jsx',import.meta.url),'utf8')
const readme=readFileSync(new URL('../README.md',import.meta.url),'utf8')

test('flagship Workspace is a first-class default navigation destination',()=>{
 assert.match(main,/useState\('Workspace'\)/)
 assert.match(main,/const tabs=\['Workspace','Design','Edit','Tools'/)
 assert.match(main,/tab!==\'Workspace\'/)
})
test('four workflow actions navigate to visible in-workspace sections',()=>{
 for(const id of ['drafter-design','drafter-draw','drafter-engineer','drafter-estimate']){
  assert.match(main,new RegExp(`getElementById\\('${id}'\\)`))
  assert.match(drafter,new RegExp(`id="${id}"`))
 }
})
test('roof, drafting, infrastructure and RFQ controls remain in the same Drafter',()=>{
 for(const phrase of ['Roof on','Roof off','Sectional cutaway','Export vector SVG','Print / Save PDF','Foundation & underground infrastructure','Piped gas','Fibre internet conduit','Export itemised contractor RFQ CSV']) assert.ok(drafter.includes(phrase),`Missing visible workflow action: ${phrase}`)
 assert.match(drafter,/priceHome\(home\)/)
 assert.match(drafter,/setRoofVisible\(false\);setCut\(false\)/)
 assert.match(drafter,/setRoofVisible\(false\);setCut\(true\)/)
 assert.match(main,/roofVisible=\{roofVisible\}/)
})
test('README documents the unified workflow rather than a hidden Tools-only entry',()=>{
 assert.match(readme,/The \*\*Workspace\*\* tab is the default landing point/)
 assert.doesNotMatch(readme,/Added a Mini-Drafter panel under Tools/)
})
