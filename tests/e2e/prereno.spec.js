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

test('clearing a repair restores the bill',async({page})=>{
 await page.goto('/')
 await page.getByLabel('6-digit code').fill('123456')
 await page.getByRole('button',{name:'Sign in'}).click()
 const press=async name=>(await reveal(page,page.getByRole('button',{name}))).click()
 const result=async v=>{await press('2. Checks');await (await reveal(page,page.getByLabel('PR-001 result'))).selectOption(v)}
 const bill=async()=>{await press('3. Budget');return page.getByText(/^Bill total including repairs/).innerText()}
 await press('Pre-renovation inspection')
 const before=await bill()
 await result('fix')
 expect(await bill()).not.toBe(before)
 await result('ok')
 expect(await bill()).toBe(before)
})
