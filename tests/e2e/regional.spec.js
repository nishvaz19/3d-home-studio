// Regional items and state presets (NX round 1). Written, not yet run.
import {test,expect} from '@playwright/test'
import {reveal} from './reveal.js'
import {DESI_ITEMS} from '../../src/catalog/desi.js'
import {STATE_PRESETS} from '../../src/utils/statePresets.js'
test.use({baseURL:'http://127.0.0.1:4173'})
test.beforeEach(async({page})=>{
 await page.goto('/')
 await page.getByLabel('6-digit code').fill('123456')
 await page.getByRole('button',{name:'Sign in'}).click();await page.locator('.side .tabs').getByRole('button',{name:'Design',exact:true}).click()
})
for(const {name} of Object.values(DESI_ITEMS))test(`${name} can be added`,async({page})=>{
 const label=page.locator('main svg text',{hasText:name}), before=await label.count()
 await (await reveal(page,page.getByRole('button',{name,exact:true}))).click()
 await expect(label).toHaveCount(before+1)
})
for(const name of Object.keys(STATE_PRESETS))test(`preset ${name} loads`,async({page})=>{
 page.on('dialog',d=>d.accept())
 await (await reveal(page,page.getByLabel('Preset',{exact:true}))).selectOption(name)
 await expect(page.locator('main svg rect').filter({visible:true}).first()).toBeVisible()
 await expect(page.getByLabel('Door 1 design')).toHaveValue('teak')
})
