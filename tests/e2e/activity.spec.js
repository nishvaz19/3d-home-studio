// The activity log records edits and undo, and is still there after a refresh.
import {test,expect} from '@playwright/test'
import {readFile} from 'node:fs/promises'
test.use({baseURL:'http://127.0.0.1:4173'})
test('activity log keeps the steps across a refresh',async({page})=>{
 page.on('dialog',d=>d.accept())
 await page.goto('/')
 await page.getByLabel('6-digit code').fill('123456')
 await page.getByRole('button',{name:'Sign in'}).click()
 await page.getByText('Quote',{exact:true}).first().click()
 await page.locator('button',{hasText:'3 BHK'}).first().evaluate(e=>e.click())
 await page.getByRole('button',{name:'Undo',exact:true}).click()
 await page.reload()
 await page.getByText('File',{exact:true}).click()
 const saved=page.waitForEvent('download')
 await page.getByRole('button',{name:'Download activity log'}).click()
 const text=await readFile(await (await saved).path(),'utf8')
 for(const part of ['CLICK  3 BHK','EDIT   changed','UNDO   changed','Last design:'])expect(text).toContain(part)
})
