// A finger lifting right after a move must not crash the 2D plan (blank page on phones).
import {test,expect} from '@playwright/test'
test.use({baseURL:'http://127.0.0.1:4173',viewport:{width:390,height:844},hasTouch:true})
test('pinching the 2D plan zooms it and never blanks the page',async({page})=>{
 const errors=[];page.on('pageerror',e=>errors.push(e.message))
 await page.goto('/')
 await page.getByLabel('6-digit code').fill('123456')
 await page.getByRole('button',{name:'Sign in'}).click()
 await page.getByRole('button',{name:'Plan',exact:true}).click()
 const plan=page.locator('svg.architectural-plan'), before=await plan.getAttribute('viewBox')
 await plan.evaluate(el=>{
  const send=(type,id,x)=>el.dispatchEvent(new PointerEvent(type,{bubbles:true,pointerType:'touch',pointerId:id,clientX:x,clientY:300}))
  send('pointerdown',1,150);send('pointerdown',2,200)
  for(let i=1;i<=8;i++){send('pointermove',1,150-i*3);send('pointermove',2,200+i*3)}
  send('pointerup',1,126);send('pointerup',2,224)
 })
 await expect(plan).toBeVisible()
 expect(await plan.getAttribute('viewBox')).not.toBe(before)
 expect(errors).toEqual([])
})
