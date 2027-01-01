import {test,expect} from '@playwright/test'
import sharp from 'sharp'
import {reveal} from './reveal.js'
test.use({baseURL:'http://127.0.0.1:4173',viewport:{width:1200,height:800}})
for(const [slug,name] of [['glassroof','Glass roof sun room'],['infinity','Rooftop infinity pool'],['porte','Concierge drive-through'],['zen','Stone-hop stream garden'],['california','California pool'],['terracotta','Terracotta roof villa'],['grecian','Grecian luxury home'],['london','London aristocratic mansion']])
test(`visual ${slug}`,async({page})=>{
 const errors=[];page.on('pageerror',e=>errors.push(e.message))
 await page.goto('/');await page.getByLabel('6-digit code').fill('123456');await page.getByRole('button',{name:'Sign in'}).click();await page.locator('.side .tabs').getByRole('button',{name:'Design',exact:true}).click()
 await (await reveal(page,page.getByRole('button',{name:/^3 BHK/}))).first().click()
 await page.evaluate(()=>document.querySelectorAll('.side details').forEach(d=>d.open=true))
 await page.locator('.luxury button',{hasText:name}).click()
 await page.getByRole('button',{name:'3D',exact:true}).click()
 const photo=['glassroof','california','zen','porte','terracotta','grecian'].includes(slug)
 if(!photo)await page.locator('.viewpad button',{hasText:'Fit'}).click()
 await page.waitForTimeout(2500)
 await sharp(await page.locator('canvas').first().screenshot()).webp().toFile(`screenshots/visual-${slug}.webp`)
 expect(errors).toEqual([])
})
