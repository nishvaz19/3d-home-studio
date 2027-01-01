// Standalone (Vercel) build: access code, 3D view under the production CSP, browser-side save.
import {test,expect} from '@playwright/test'
test.use({baseURL:'http://127.0.0.1:4173'})
const signIn=async(page,code='123456')=>{
 await page.goto('/')
 await page.getByLabel('6-digit code').fill(code)
 await page.getByRole('button',{name:'Sign in'}).click()
}
test('rejects a wrong access code',async({page})=>{
 await signIn(page,'000000')
 await expect(page.getByRole('alert')).toHaveText('Wrong code')
})
test('loads the studio with no errors, including compressed 3D models',async({page})=>{
 const errors=[];page.on('pageerror',e=>errors.push(e.message));page.on('console',m=>m.type()==='error'&&errors.push(m.text()))
 const model=page.waitForResponse(r=>r.url().endsWith('.glb')&&r.ok()), decoder=page.waitForResponse(r=>r.url().includes('/draco/')&&r.ok())
 await signIn(page)
 await expect(page.locator('.view canvas')).toBeVisible()
 await model;await decoder
 await page.waitForTimeout(2000) // decoding runs in a worker
 await expect(page.locator('.view canvas')).toBeVisible()
 expect(errors).toEqual([])
})
test('a saved project reopens after a reload and can be reloaded on demand',async({page})=>{
 await signIn(page)
 const roof=page.getByRole('checkbox',{name:'Roof',exact:true})
 await roof.uncheck()
 const file=page.locator('summary',{hasText:'File'})
 await file.click()
 await page.getByRole('button',{name:'Save in browser'}).click()
 await expect(page.getByText('Saved in this browser.')).toBeVisible()
 await page.reload()
 await expect(roof).not.toBeChecked()
 await roof.check()
 await file.click()
 await page.getByRole('button',{name:'Load from browser'}).click()
 await expect(roof).not.toBeChecked()
})
test('sign out returns to the code screen',async({page})=>{
 await signIn(page)
 await page.getByRole('button',{name:'Sign out'}).click()
 await expect(page.getByLabel('6-digit code')).toBeVisible()
})
