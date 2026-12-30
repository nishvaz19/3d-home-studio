// Wizard, price consistency and documents. Written, not yet run.
import {test,expect} from '@playwright/test'
test.use({baseURL:'http://127.0.0.1:4173'})
test.beforeEach(async({page})=>{
 await page.goto('/')
 await page.getByLabel('6-digit code').fill('123456')
 await page.getByRole('button',{name:'Sign in'}).click()
})
test('the price bar and the agreement show the same total',async({page})=>{
 const bar=await page.locator('.pricebar strong').innerText(), total=bar.replace('Your price ','')
 await page.getByRole('button',{name:'Review and sign'}).first().click()
 await page.getByRole('button',{name:'Preview agreement and bill (PDF)'}).click()
 const doc=page.getByRole('dialog',{name:'Document preview'})
 await expect(doc.getByText(total).first()).toBeVisible()
 await expect(doc.getByText('UNSIGNED DRAFT')).toBeVisible()
 await expect(doc.getByText('Warranty: 1 year')).toBeVisible()
})
test('an add-on raises the price',async({page})=>{
 const price=page.locator('.pricebar strong'), before=await price.innerText()
 await page.getByRole('button',{name:'Customise my home'}).click()
 await page.getByRole('button',{name:/Add-on packs/}).click()
 await page.getByRole('button',{name:/Designer lighting/}).click()
 await expect(price).not.toHaveText(before)
})
