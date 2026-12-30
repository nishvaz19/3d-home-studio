import './support/jsx.mjs'
import test from 'node:test'
import assert from 'node:assert/strict'
import {CATALOG} from '../src/catalog/items.js'
import {sample} from '../src/catalog/sample.js'
import {indiaChecks} from '../src/utils/indiaChecks.js'
import {layoutChecks,PRESETS} from '../src/utils/upgrades.js'
import {vastu} from '../src/utils/vastu.js'
test('checks run over every catalogue item and room type',()=>{
 const items=Object.keys(CATALOG).map((type,i)=>({id:'i'+i,type,x:i%5-2,z:i%3-1,rot:0}))
 const rooms=['Pooja','Kitchen','Bathroom','Bedroom','Living','Balcony','Terrace','Stair','Servant','Entrance','Utility','Study','Dining'].map((name,i)=>({id:'r'+i,name,x:0,z:0}))
 const home={...sample,items,rooms}
 assert.ok(indiaChecks(home).length>0)
 assert.ok(Array.isArray(layoutChecks(home)));assert.ok(vastu(home).checks)
 assert.ok(Array.isArray(indiaChecks({...home,items:[]})))
 for(const f of Object.values(PRESETS))assert.ok(indiaChecks(f(sample)))
})
test('small helpers load and export',async()=>{
 for(const m of ['i18n','session','share','sun'])assert.ok(Object.keys(await import(`../src/utils/${m}.js`)).length)
})
test('session signs in, calls the API and drops an expired token',async()=>{
 const {useSession,signIn,signOut,api}=await import('../src/utils/session.js')
 const real=globalThis.fetch,seen=[]
 globalThis.fetch=async(url,o)=>{seen.push([url,o.headers.authorization]);return {status:url.includes('old')?401:200,ok:true}}
 signIn({id:'a',token:'t',role:'admin'});await api('project');await api('old');globalThis.fetch=real
 assert.deepEqual(seen[0],['/api/project?customer=','Bearer t']);assert.equal(useSession.getState().user,null)
 signOut()
})
test('sun and store helpers',async()=>{
 const sun=await import('../src/utils/sun.js')
 for(const f of Object.values(sun))if(typeof f==='function')f(12,12,6)
 const {useHome}=await import('../src/store/useHome.js'),s=useHome.getState(),start=s.home,item=start.items[0]
 s.place({...item,x:item.x+.5});useHome.setState({selected:item.id});useHome.getState().remove()
 assert.ok(!useHome.getState().home.items.some(i=>i.id===item.id))
 for(const k of ['undo','redo'])useHome.getState()[k]?.()
 useHome.setState({home:start,selected:null})
})
