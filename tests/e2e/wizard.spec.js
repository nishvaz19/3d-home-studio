import sharp from 'sharp'
import {mkdirSync} from 'node:fs'
mkdirSync('screenshots',{recursive:true})
import {test,expect} from '@playwright/test'
test.use({baseURL:'http://127.0.0.1:4173',viewport:{width:1440,height:860}})
const signIn=async page=>{
 page.on('dialog',d=>d.accept())
 await page.goto('/')
 await page.getByLabel('6-digit code').fill('123456')
 await page.getByRole('button',{name:'Sign in'}).click();await page.locator('.side .tabs').getByRole('button',{name:'Design',exact:true}).click()
 await expect(page.locator('.view canvas')).toBeVisible()
}
// Playwright cannot write WebP itself.
const shot=async(page,name)=>{await page.waitForTimeout(800);await sharp(await page.screenshot()).webp({quality:82}).toFile(`screenshots/${name}.webp`)}
const pick=async(page,name)=>{
 const view=page.locator('.view canvas'), before=await view.screenshot()
 const card=page.locator('.card:visible',{hasText:name})
 await card.click()
 await expect(card).toHaveAttribute('aria-pressed','true')
 await page.waitForTimeout(900)
 return !before.equals(await view.screenshot())
}
const step=(page,n)=>page.locator('.story:visible button').nth(n).click()
const CHOICES=[['1 BHK','2 BHK','3 BHK'],['Warm','Classic','Elegant'],['Straight','L shape','U shape']]
// One test per step keeps each within the 45s limit.
for(const [i,names] of CHOICES.entries())
test(`step ${i+1} choices select and redraw the live 3D model`,async({page})=>{
 await signIn(page)
 await step(page,i)
 await pick(page,names[2]) // start elsewhere, so the first choice checked really changes the view
 for(const [j,name] of names.entries()){
  expect(await pick(page,name),`${name} redraws 3D`).toBe(true)
  await shot(page,`${i+1}${'abc'[j]}-${name.replace(' ','-')}`)
 }
})
test('the view maximizes and restores',async({page})=>{
 await signIn(page)
 await pick(page,'2 BHK')
 await page.getByRole('button',{name:'3D',exact:true}).click()
 await page.getByRole('button',{name:'Maximize'}).click()
 expect((await page.locator('.view').boundingBox()).width).toBeGreaterThan(1300)
 await shot(page,'4-maximized')
 await page.keyboard.press('Escape')
 await expect(page.getByRole('button',{name:'Maximize'})).toBeVisible()
})
test('furnishing puts furniture in the live model',async({page})=>{
 await signIn(page)
 await pick(page,'3 BHK')
 await step(page,1)
 await pick(page,'Warm')
 await step(page,0)
 const view=page.locator('.view canvas'), before=await view.screenshot()
 await page.getByRole('button',{name:/Show it furnished/}).click()
 await page.waitForTimeout(2000)
 expect(before.equals(await view.screenshot())).toBe(false)
 await shot(page,'6-furnished')
})
test('phone layout',async({page})=>{
 await page.setViewportSize({width:390,height:844})
 await signIn(page)
 await pick(page,'2 BHK')
 await shot(page,'5-phone')
})
