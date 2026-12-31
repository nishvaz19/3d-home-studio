import {test} from 'node:test'
import assert from 'node:assert/strict'
import * as THREE from 'three'
import {arMode,quickLook,webxr} from '../src/utils/ar.js'
const doc=(ar,log=[])=>({createElement:t=>t==='a'?{relList:{supports:v=>ar&&v==='ar'},appendChild(){log.push('img')},click(){log.push(this.rel)}}:{}})
test('AR mode follows what the device offers',async()=>{
 assert.equal(await arMode(doc(true),{}),'quicklook')
 assert.equal(await arMode(doc(false),{xr:{isSessionSupported:async()=>true}}),'webxr')
 assert.equal(await arMode(doc(false),{xr:{isSessionSupported:async()=>{throw Error('blocked')}}}),'none')
 assert.equal(await arMode(doc(false),{}),'none')
})
test('Quick Look opens an AR link with the image child Safari needs',()=>{
 const log=[];quickLook(new Uint8Array(1),doc(true,log));assert.deepEqual(log,['img','ar'])
})
test('a refused AR session is reported to the caller',async()=>{
 await assert.rejects(webxr(THREE,new THREE.Scene(),{xr:{requestSession:async()=>{throw Error('denied')}}}),/denied/)
})
