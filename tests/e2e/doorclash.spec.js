// Scenario 241 (door part): furniture in front of a door raises a warning after load.
import {test,expect} from '@playwright/test'
test.use({baseURL:'http://127.0.0.1:4173',viewport:{width:1440,height:860},actionTimeout:8000})
test('a table in front of the entrance door is reported',async({page})=>{
 page.on('dialog',d=>d.accept())
 await page.goto('/')
 await page.getByLabel('6-digit code').fill('123456')
 await page.getByRole('button',{name:'Sign in'}).click()
 await page.locator('summary',{hasText:'File'}).click()
 await page.getByRole('button',{name:'Save in browser'}).click()
 await expect(page.getByText(/blocks the door/)).toHaveCount(0)
 // Put a table in the saved project, then load it.
 const changed=await page.evaluate(()=>{for(const k of Object.keys(localStorage)){try{const v=JSON.parse(localStorage[k]),h=v.walls?v:v.data||v.home
  if(h?.walls){h.items.push({id:'x',type:'table',x:7.2,z:8.3,rot:0});localStorage[k]=JSON.stringify(v);return true}}catch{}}return false})
 expect(changed).toBe(true)
 await page.getByRole('button',{name:'Load from browser'}).click()
 await expect(page.getByText(/blocks the door on wall s/).first()).toBeAttached()
})
