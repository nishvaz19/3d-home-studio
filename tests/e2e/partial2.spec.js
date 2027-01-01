import {reveal} from './reveal.js'
// Final 50: IN-089 to IN-198 partials plus IN-110. Written but not yet run.
import {test,expect} from '@playwright/test'
test.use({baseURL:'http://127.0.0.1:4173'})
test.beforeEach(async({page})=>{
 await page.goto('/')
 await page.getByLabel('6-digit code').fill('123456')
 await page.getByRole('button',{name:'Sign in'}).click();await page.locator('.side .tabs').getByRole('button',{name:'Design',exact:true}).click()
})
const ITEMS=['Dado niche','Drying rack','Washer dryer stack','Balcony mesh','Plant wall','Inverter unit','Cylinder cage','Bistro set','Garden tap','Under stair storage','Storage trunk','Steel almirah','DB cover panel','Linen closet','Utility tall cabinet','Bar unit','Jhula swing','Diwan','Brass urli','Samai lamp','Jaali partition','Wall painting','Dhurrie carpet','Tulsi vrindavan','Charpai','Air conditioner','AC outdoor unit','Footlight','False ceiling light','WiFi router','Wall sconce','MCB box','RCC column','RCC beam','Ceiling fan','Gas lift shutter']
for(const name of ITEMS)test(`${name} can be added`,async({page})=>{
 const label=page.locator('main svg text',{hasText:name}), before=await label.count()
 await (await reveal(page,page.getByRole('button',{name,exact:true}))).click()
 await expect(label).toHaveCount(before+1)
})
test('floors, wall finishes and wood presets are selectable',async({page})=>{
 for(const f of ['black_galaxy_granite','banswara_white_marble','athangudi_tile','teak_plank'])await (await reveal(page,page.locator('nav label').filter({hasText:'floor'}).locator('select'))).selectOption(f)
 await (await reveal(page,page.locator('nav label').filter({hasText:'finish'}).locator('select'))).selectOption('exposed_brick')
 await (await reveal(page,page.getByRole('button',{name:'Sofa',exact:true}))).click()
})
test('guides, grills, 45 degree walls and regional terms',async({page})=>{
 await (await reveal(page,page.getByLabel('45° walls'))).check()
 await (await reveal(page,page.getByLabel('Verandah grills'))).check()
 await (await reveal(page,page.getByLabel('Regional terms'))).selectOption('South')
 await (await reveal(page,page.getByText('Glossary'))).click()
 await expect(page.getByText('Pooja room: Pooja arai')).toBeVisible()
 await expect(page.getByLabel('Clearance guides')).toBeChecked()
})
test('bill of materials has the automatic rows',async({page})=>{
 for(const row of ['Skirting','Door hardware set','Window grill'])await expect((await reveal(page,page.getByRole('cell',{name:row,exact:true}))).first()).toBeVisible()
})
for(const [button,file] of [['Export plan WebP','plan.webp'],['Export plan SVG','plan.svg'],['Export 3D (GLB)','home.glb']])test(`downloads ${file}`,async({page})=>{
 await expect(page.locator('.view canvas')).toBeVisible()
 await page.waitForTimeout(3000)
 const d=page.waitForEvent('download')
 await (await reveal(page,page.getByRole('button',{name:button,exact:true}))).click()
 expect((await d).suggestedFilename()).toBe(file)
})
test('phone width keeps the page usable',async({page})=>{
 await page.setViewportSize({width:390,height:800})
 await expect(page.locator('main svg')).toBeVisible()
})
