import test from 'node:test'
import assert from 'node:assert/strict'
import {createRevision,restoreRevision,compareRevision,revisionDiff} from '../src/utils/revisions.js'

test('named revisions snapshot project state without recursively nesting revision history',()=>{
 const home={walls:[{id:'w1',x1:0,z1:0,x2:4,z2:0}],drafter:{annotations:[],revisions:[{id:'old'}]}}
 const rev=createRevision(home,'Concept A',100000)
 assert.equal(rev.name,'Concept A');assert.deepEqual(rev.snapshot.drafter.revisions,[])
 const restored=restoreRevision({...home,drafter:{...home.drafter,revisions:[rev]}},rev)
 assert.equal(restored.walls[0].id,'w1');assert.equal(restored.drafter.revisions.length,1)
})
test('revision comparison reports absolute and percentage estimate delta',()=>{
 assert.deepEqual(compareRevision(125000,{total:100000}),{baseline:100000,current:125000,delta:25000,percent:25})
})

test('revision diff identifies added, removed and changed model objects and configuration',()=>{
 const base={walls:[{id:'w1',x:0},{id:'w2',x:2}],openings:[{id:'o1',width:1}],items:[{id:'i1',x:1}],drafter:{annotations:[{id:'a1',text:'Old'}]},mep:{connections:[]},roofStyle:'hip',infrastructure:{foundation:'raft'}}
 const revision=createRevision(base,'Baseline',100)
 const current={...base,walls:[{id:'w1',x:1},{id:'w3',x:3}],openings:[],items:[{id:'i1',x:1},{id:'i2',x:2}],drafter:{annotations:[{id:'a1',text:'New'}]},mep:{connections:[{id:'m1'}]},roofStyle:'flat',infrastructure:{foundation:'piles'}}
 const diff=revisionDiff(current,revision)
 assert.deepEqual(diff.walls,{added:['w3'],removed:['w2'],changed:['w1'],total:3})
 assert.equal(diff.openings.removed.length,1);assert.equal(diff.placedItems.added.length,1);assert.equal(diff.annotations.changed.length,1);assert.equal(diff.mepConnections.added.length,1);assert.equal(diff.roof.total,1);assert.equal(diff.infrastructure.total,1)
 assert.equal(compareRevision(120,revision,current).diff.walls.total,3)
})
