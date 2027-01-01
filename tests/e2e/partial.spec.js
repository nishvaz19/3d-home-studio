import {reveal} from './reveal.js'
// The 50 previously partial requirements (IN-001 to IN-088). Written but not yet run.
import {test,expect} from '@playwright/test'
test.use({baseURL:'http://127.0.0.1:4173'})
test.beforeEach(async({page})=>{
 page.on('dialog',d=>d.accept())
 await page.goto('/')
 await page.getByLabel('6-digit code').fill('123456')
 await page.getByRole('button',{name:'Sign in'}).click();await page.locator('.side .tabs').getByRole('button',{name:'Design',exact:true}).click()
})
const ITEMS=['Wall mandir','Mandir','Gas cylinder','Water purifier','Chimney hood','Spice pull out','Shoe bench','Toran hook rail','Video door phone','Foyer console','Umbrella stand','Jaali partition','Diwan','Jhula swing','TV wall panel','Crockery unit','L sectional sofa','Coffee table','Floor cushion','Festive sideboard','Ten seater dining','Twelve seater dining','Hand wash unit','Dining bench','Chawki table','King storage bed','Loft wardrobe','Dressing table','Bedroom TV console','Study desk','Headboard panel','Single bed','Bunk over study desk','Study unit','Kids wardrobe','Sofa cum bed','Pin board','Window seat','Indian WC','Geyser point','Exhaust fan','Washing machine niche','Vanity counter','Corner shelf','Septic tank']
for(const name of ITEMS)test(`${name} can be added with its model`,async({page})=>{
 const before=await page.locator('main svg text',{hasText:name}).count()
 await (await reveal(page,page.getByRole('button',{name,exact:true}))).click()
 await expect(page.locator('main svg text',{hasText:name})).toHaveCount(before+1)
})
test('compass is on the plan and advice cites requirements',async({page})=>{
 await expect(page.locator('[aria-label="Compass"]')).toBeVisible()
 await (await reveal(page,page.getByRole('button',{name:'Septic tank',exact:true}))).click()
 await expect((await reveal(page,page.getByRole('button',{name:/^IN-009/}))).first()).toBeVisible()
})
