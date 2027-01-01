import test from 'node:test'
import assert from 'node:assert/strict'
import {buildHandoverHtml,csvText} from '../src/utils/handover.js'

test('handover HTML embeds drawing sheets and provides downloads for project and schedules',()=>{
 const html=buildHandoverHtml({projectName:'Demo <Home>',home:{walls:[{id:'w1'}]},sheets:[{name:'Plan',svg:'<svg viewBox="0 0 10 10"></svg>'}],files:[{name:'route.csv',content:'Service,Length\nwater,12'}],quote:{total:1000,rows:[{name:'Masonry',unit:'m2',qty:2,rate:500,amount:1000}]},issues:[{severity:'warning',message:'Check route'}]})
 assert.match(html,/Demo &lt;Home&gt;/);assert.match(html,/Download route\.csv/);assert.match(html,/project-model\.json/);assert.match(html,/Plan/);assert.match(html,/Check route/);assert.match(html,/Total: ₹1,000/);assert.match(html,/roof-geometry\.csv/);assert.match(html,/roof-runoff\.csv/);assert.match(html,/survey-coordinate-control\.csv/);assert.match(html,/mep-room-schedule\.csv/);assert.match(html,/contractor-bid-comparison\.csv/);assert.match(html,/contractor-bid-lines\.csv/)
})
test('CSV export quotes commas, quotes and newlines safely',()=>{
 assert.equal(csvText([['A','B'],['Pipe, 20mm','He said "ok"']]),'A,B\n"Pipe, 20mm","He said ""ok"""')
})
