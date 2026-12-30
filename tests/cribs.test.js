import './support/jsx.mjs'
import test from 'node:test'
import assert from 'node:assert/strict'
import {CRIBS} from '../src/catalog/cribs.js'
import {CATALOG} from '../src/catalog/items.js'
import {SHAPES} from '../src/catalog/shapes.js'
import {QUICK} from '../src/utils/wizard.js'
import {cribs} from '../src/utils/cribs.js'
import {luxury} from '../src/utils/luxury.js'
import {chimney} from '../src/utils/chimney.js'
import {priceHome,rateFor} from '../src/utils/pricing.js'

const base={walls:[],items:[],openings:[],rooms:[],finish:'lime',floor:'kota',specs:{}}
const house=label=>QUICK[0].options.find(o=>o[0]===label)[1](base)
const all=CRIBS.map(c=>c[0])

test('every 3D shape builds with finite sizes',()=>{
 for(const [type,make] of Object.entries(SHAPES)){
  const c=CATALOG[type]||{w:1,d:1,h:1}
  for(const part of make(c.w,c.d,c.h))for(const n of part)if(typeof n==='number')assert.ok(Number.isFinite(n),type)
 }
})
test('every Cribs feature has a unique key, a rate and a shape',()=>{
 assert.equal(new Set(all).size,all.length)
 for(const [key,,,rate] of CRIBS){assert.ok(rate>0,key);assert.equal(rateFor(key),rate);assert.ok(SHAPES[key],key)}
})
test('full Cribs on the mansion charges placed items only and comes off cleanly',()=>{
 const home=house('Mansion'), full=cribs(home,all), missed=full.wizard.cribsMissed
 assert.equal(full.items.filter(i=>i.pack==='cribs').length,all.length-missed.length)
 assert.ok(priceHome(full).total>priceHome(home).total)
 assert.equal(priceHome(cribs(full,[])).total,priceHome(home).total)
 assert.equal(cribs(base,all).items.length,0)
})
test('outdoor features sit behind the house',()=>{
 const home=cribs(house('2 BHK'),['infinity_pool','helipad','tennis_court','sport_court'])
 for(const i of home.items.filter(i=>i.pack==='cribs'))assert.ok(i.z<0,i.type)
})
test('luxury options cope with a home that has no rooms',()=>{
 for(const k of ['Kitchen','Fridge','Media','Games'])assert.ok(luxury(base,k,true).missed.length||k==='Games')
 assert.equal(luxury(base,'CentralAC',true).home.falseCeiling,true)
 const marble=luxury(base,'Marble',true).home
 assert.equal(luxury(marble,'Marble',true).home.beforeMarble,'kota')
 assert.equal(luxury({...base,floor:'makrana_white'},'Marble',false).home.floor,'kota')
 assert.equal(chimney(base,true).items.length,0)
})
