// One design choice must reach the 3D view, the 2D plan and the price together, and undo must restore them.
import {test,expect} from '@playwright/test'
test.use({baseURL:'http://127.0.0.1:4173',viewport:{width:1440,height:860}})

test('one design change updates 3D, plan and price, and undo restores plan and price',async({page})=>{
 page.on('dialog',d=>d.accept())
 await page.goto('/')
 await page.getByLabel('6-digit code').fill('123456')
 await page.getByRole('button',{name:'Sign in'}).click()
 await page.locator('.side .tabs').getByRole('button',{name:'Design',exact:true}).click()
 const canvas=page.locator('.view canvas'),plan=page.locator('main svg').first(),price=page.getByText(/^Your price/).first()
 await expect(canvas).toBeVisible()
 await page.waitForTimeout(2000) // models decode in a worker
 const before={view:await canvas.screenshot(),plan:await plan.innerHTML(),price:await price.innerText()}
 await page.locator('.card:visible',{hasText:'3 BHK'}).click()
 await expect(price).not.toHaveText(before.price)
 await expect.poll(()=>plan.innerHTML()).not.toBe(before.plan)
 await expect.poll(async()=>before.view.equals(await canvas.screenshot())).toBe(false)
 await page.getByRole('button',{name:'Undo'}).click()
 await expect(price).toHaveText(before.price)
 await expect.poll(()=>plan.innerHTML()).toBe(before.plan)
})
