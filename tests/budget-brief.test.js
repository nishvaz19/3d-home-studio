import test from 'node:test'
import assert from 'node:assert/strict'
import {budgetBrief} from '../src/utils/budgetBrief.js'
test('budget brief scales, escalates to mid-programme and gives a range',()=>{
 const b=budgetBrief(1000000,{units:10,external:10,escalation:10,years:2})
 assert.equal(b.homes,1e7);assert.equal(b.works,1e6)
 assert.equal(Math.round(b.rise),1100000)
 assert.equal(Math.round(b.low),9680000);assert.equal(Math.round(b.high),15730000)
 assert.equal(budgetBrief(5,{units:-3}).units,1)
})
