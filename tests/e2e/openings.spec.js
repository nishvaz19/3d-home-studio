// Scenarios 229 and 230: change a door width and move a window, then follow both into the handover.
import {test,expect} from '@playwright/test'
import {readFile} from 'node:fs/promises'
import {reveal} from './reveal.js'
import {sample} from '../../src/catalog/sample.js'
test.use({baseURL:'http://127.0.0.1:4173',viewport:{width:1440,height:860},actionTimeout:8000})
const number=kind=>sample.openings.findIndex(o=>o.kind===kind)+1
async function handover(page){
 await page.locator('.side .tabs').getByRole('button',{name:'Workspace',exact:true}).click()
 const [download]=await Promise.all([page.waitForEvent('download'),page.getByRole('button',{name:'Export consolidated handover HTML'}).click()])
 const html=await readFile(await download.path(),'utf8')
 const openings=JSON.parse(decodeURIComponent(html.split('<a download="project-model.json"')[1].split('charset=utf-8,')[1].split('"')[0])).openings
 const sheets=html.split('<section class="sheet">').slice(1)
 const schedule=decodeURIComponent(html.split('<a download="opening-wall-schedule.csv"')[1].split('charset=utf-8,')[1].split('"')[0])
 await page.locator('.side .tabs').getByRole('button',{name:'Design',exact:true}).click()
 return {openings,schedule,plan:sheets[0],south:sheets.find(s=>s.includes('South elevation</h2>')),north:sheets.find(s=>s.includes('North elevation</h2>'))}
}
test('a wider door and a moved window reach the handover and survive a reload',async({page})=>{
 test.setTimeout(40_000)
 page.on('dialog',d=>d.accept())
 await page.goto('/')
 await page.getByLabel('6-digit code').fill('123456');await page.getByRole('button',{name:'Sign in'}).click()
 const before=await handover(page)
 const width=await reveal(page,page.getByLabel(`door ${number('door')} width (m)`))
 await width.fill('1.2');await width.press('Enter')
 const at=await reveal(page,page.getByLabel(`window ${number('window')} position (m)`))
 const old=Number(await at.inputValue())
 await at.fill((old-.3).toFixed(2));await at.press('Enter')
 const after=await handover(page)
 const pick=(h,kind)=>h.openings.filter(o=>o.kind===kind)[0]
 expect(pick(after,'door').width).toBe(1.2)
 expect(pick(after,'window').t).toBeLessThan(pick(before,'window').t)
 expect(after.south).not.toBe(before.south)
 expect(after.north).toBe(before.north)
 expect(after.plan).not.toBe(before.plan)
 expect(after.schedule).not.toBe(before.schedule)
 // Invalid input warns and leaves the model alone.
 await (await reveal(page,width)).fill('50');await width.press('Enter')
 await expect(page.getByRole('alert').filter({hasText:'would run past the end'})).toBeVisible()
 await page.locator('summary',{hasText:'File'}).click()
 await page.getByRole('button',{name:'Save in browser'}).click()
 await page.reload()
 await page.locator('summary',{hasText:'File'}).click()
 await page.getByRole('button',{name:'Load from browser'}).click()
 await page.locator('summary',{hasText:'File'}).click() // the menu stays open over the side tabs
 expect((await handover(page)).openings).toEqual(after.openings)
})
