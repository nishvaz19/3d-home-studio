// What the contractor receives must match the house on screen, before and after a design change.
import {test,expect} from '@playwright/test'
import {readFile} from 'node:fs/promises'
import {priceHome} from '../../src/utils/pricing.js'
test.use({baseURL:'http://127.0.0.1:4173',viewport:{width:1440,height:860}})

const tab=(page,name)=>page.locator('.side .tabs').getByRole('button',{name,exact:true}).click()
async function exportPackage(page){
 await tab(page,'Workspace')
 const [download]=await Promise.all([page.waitForEvent('download'),page.getByRole('button',{name:'Export consolidated handover HTML'}).click()])
 const html=await readFile(await download.path(),'utf8')
 const file=name=>decodeURIComponent(html.split(`<a download="${name}"`)[1].split('charset=utf-8,')[1].split('"')[0])
 return {html,model:JSON.parse(file('project-model.json')),quote:file('indicative-quote.csv'),openings:file('opening-wall-schedule.csv')}
}
function agrees(pack){
 expect(pack.model.walls.length).toBeGreaterThan(0)
 expect((pack.html.match(/<section class="sheet">/g)||[]).length).toBe(8)
 expect(pack.html).not.toMatch(/NaN|Infinity|>undefined</)
 // Estimate in the package = estimate recomputed from the model in the same package, line by line.
 const expected=priceHome(pack.model).rows.map(r=>r.amount),actual=pack.quote.split('\n').slice(1).map(l=>+l.split(',').at(-1))
 expect(actual).toEqual(expected)
 expect(pack.openings.split('\n').length-1).toBeGreaterThanOrEqual(pack.model.openings.length)
}

test('handover drawings, schedules, estimate and model stay consistent after a design change',async({page})=>{
 page.on('dialog',d=>d.accept())
 await page.goto('/')
 await page.getByLabel('6-digit code').fill('123456')
 await page.getByRole('button',{name:'Sign in'}).click()
 const before=await exportPackage(page);agrees(before)
 await tab(page,'Design')
 await page.locator('.card:visible',{hasText:'3 BHK'}).click()
 const after=await exportPackage(page);agrees(after)
 expect(after.model.walls).not.toEqual(before.model.walls)
 expect(after.quote).not.toBe(before.quote)
 expect(after.openings).not.toBe(before.openings)
 const drawings=p=>p.html.split('<section class="sheet">').slice(1).join('')
 expect(drawings(after)).not.toBe(drawings(before))
})
