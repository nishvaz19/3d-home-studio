// Backlog features on the standalone build. Written but not yet run.
import {test,expect} from '@playwright/test'
import {reveal} from './reveal.js'
test.use({baseURL:'http://127.0.0.1:4173'})
test.beforeEach(async({page})=>{
 page.on('dialog',d=>d.accept())
 await page.goto('/')
 await page.getByLabel('6-digit code').fill('123456')
 await page.getByRole('button',{name:'Sign in'}).click();await page.locator('.side .tabs').getByRole('button',{name:'Design',exact:true}).click()
})
const button=(page,name)=>page.getByRole('button',{name,exact:true})

test('new catalogue items can be added and raise advice',async({page})=>{
 for(const name of ['Diya shelf','Chandelier','Staircase','Terrace planter','Backsplash'])await (await reveal(page,button(page,name))).click()
 await (await reveal(page,button(page,'16 A heavy socket'))).click()
 await (await reveal(page,button(page,'Air Conditioner').or(button(page,'Air conditioner')).first())).click()
 await expect(await reveal(page,page.getByRole('heading',{name:'Indian home advice'}))).toBeVisible()
})
test('door design, motif and threshold',async({page})=>{
 await (await reveal(page,page.getByLabel('Door 1 design'))).selectOption('carved')
 await (await reveal(page,page.getByLabel('Door 1 motif'))).selectOption('om')
 await (await reveal(page,page.getByLabel('Brass strip').first())).check()
 await (await reveal(page,page.getByLabel('Threshold step').first())).check()
})
test('window becomes a pass-through hatch',async({page})=>{
 await (await reveal(page,button(page,'Make pass-through hatch').first())).click()
 await expect(button(page,'Pass-through hatch')).toBeVisible()
})
test('presets, kitchen layout, terrace and wall thickness',async({page})=>{
 await (await reveal(page,page.getByLabel('Preset'))).selectOption('Kothi')
 await (await reveal(page,page.getByLabel('Kitchen layout'))).selectOption('u')
 await (await reveal(page,button(page,'Add terrace garden'))).click()
 await (await reveal(page,page.getByLabel('Wall thickness'))).selectOption('0.23')
})
test('city sun, exploded floors, camera and low graphics',async({page})=>{
 await (await reveal(page,page.getByLabel('City sun'))).selectOption('Chennai')
 await (await reveal(page,page.getByLabel('Month'))).selectOption('12')
 await (await reveal(page,page.getByLabel('Exploded floors'))).check()
 for(const name of ['3D zoom in','Turn left','Top view','Reset view'])await (await reveal(page,button(page,name))).click()
 await (await reveal(page,page.getByLabel('Low graphics'))).check()
 await expect(page.locator('.view canvas')).toBeVisible()
})
test('toolbar language',async({page})=>{
 await (await reveal(page,page.getByLabel('Language'))).selectOption('hi')
 await expect(await reveal(page,button(page,'दीवार'))).toBeVisible()
})
test('client view link opens without signing in',async({page,context})=>{
 await (await reveal(page,button(page,'Client view link and QR'))).click()
 const url=await page.getByRole('textbox',{name:'Client view link'}).inputValue()
 await expect(page.getByAltText('QR code for the client view')).toBeVisible()
 const client=await context.newPage()
 await client.goto(url)
 await expect(client.getByRole('heading',{name:'3D Home Studio: client view'})).toBeVisible()
 await expect(client.locator('.view canvas')).toBeVisible()
})
for(const [name,file] of [['360° panorama','panorama.webp'],['Export 3D (GLB)','home.glb']])test(`downloads ${file}`,async({page})=>{
 await expect(page.locator('.view canvas')).toBeVisible()
 await page.waitForTimeout(3000)
 const download=page.waitForEvent('download')
 await (await reveal(page,button(page,name))).click()
 expect((await download).suggestedFilename()).toBe(file)
})
