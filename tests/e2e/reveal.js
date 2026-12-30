export async function reveal(page,target){
 await page.locator('.side .tabs').waitFor()
 if(await target.first().isVisible())return target
 for(const name of ['Design','Edit','Tools','Quote']){
  const tab=page.locator('.side .tabs').getByRole('button',{name,exact:true})
  if(!await tab.count())continue
  await tab.click()
  await page.evaluate(()=>document.querySelectorAll('.side details.group').forEach(d=>d.open=true))
  if(await target.first().isVisible())break
 }
 return target
}
