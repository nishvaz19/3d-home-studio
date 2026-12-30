import {reveal} from './reveal.js'
// Written, not run.
import {test,expect} from '@playwright/test'
test.use({baseURL:'http://127.0.0.1:4173'})
test('a repair reaches the budget',async({page})=>{
 await page.goto('/')
 await page.getByLabel('6-digit code').fill('123456')
 await page.getByRole('button',{name:'Sign in'}).click()
 await (await reveal(page,page.getByRole('button',{name:'Pre-renovation inspection'}))).click()
 await (await reveal(page,page.getByRole('button',{name:'2. Checks'}))).click()
 await (await reveal(page,page.getByLabel('PR-001 result'))).selectOption('fix')
 await (await reveal(page,page.getByRole('button',{name:'3. Budget'}))).click()
 await expect(page.getByText('Repairs ₹180')).toBeVisible()
})
