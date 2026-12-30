// Full stack on seeded Postgres.
import {test,expect} from '@playwright/test'
test.use({baseURL:'http://127.0.0.1:4175'})
const signIn=async(page,code)=>{
 await page.goto('/')
 await page.getByLabel('6-digit code').fill(code)
 await page.getByRole('button',{name:'Sign in'}).click()
}
test('seeded customer sees the demo project and no internal costs',async({page})=>{
 await signIn(page,'222222')
 await expect(page.getByText('Demo Customer (customer)')).toBeVisible()
 await page.getByRole('button',{name:'Load from server'}).click()
 await expect(page.getByText('Loaded from server.')).toBeVisible()
 await expect(page.getByRole('heading',{name:'Materials and cost'})).toHaveCount(0)
})
test('seeded designer saves the demo project to the database',async({page})=>{
 await signIn(page,'333333')
 await page.getByLabel('Customer project').selectOption({label:'Demo Customer'})
 await page.getByRole('button',{name:'Save to server'}).click()
 await expect(page.getByText('Saved to server.')).toBeVisible()
})
test('admin adds a user who can then sign in',async({page})=>{
 await signIn(page,'111111')
 await page.getByLabel('New user name').fill('Asha')
 await page.getByRole('button',{name:'Add user'}).click()
 const message=page.getByRole('status').filter({hasText:'Code for Asha'})
 await expect(message).toBeVisible()
 const code=(await message.innerText()).match(/\d{6}/)[0]
 await page.getByRole('button',{name:'Sign out'}).click()
 await signIn(page,code)
 await expect(page.getByText('Asha (customer)')).toBeVisible()
})
