import test from 'node:test'
import assert from 'node:assert/strict'
import {readFile,mkdtemp} from 'node:fs/promises'
import {PGlite} from '@electric-sql/pglite'
import {fileStore,pgStore} from '../server/store.js'
import {seed} from '../server/seed.js'
import access from '../api/access.js'

const codes={customerCode:'222222',designerCode:'333333',adminCode:'111111'}
async function check(store){
 await seed(store,codes)
 const project=await store.getProject('demo-customer')
 assert.equal(project.walls.length,6)
 await store.putProject('demo-customer',{...project,walls:[]})
 await seed(store,codes) // a restart keeps saved work
 assert.equal((await store.users()).length,2)
 assert.equal((await store.getProject('demo-customer')).walls.length,0)
 await store.removeUser('demo-customer')
 assert.equal((await store.users()).length,1)
}
test('file store is seeded once',async()=>check(fileStore(await mkdtemp('/tmp/hs-'))))
test('Postgres store is seeded once and removes a user with their project',async()=>{
 const db=new PGlite(), sql=await readFile('database/001_init.sql','utf8')
 await db.exec(sql);await db.exec(sql) // schema can be re-applied on every start
 const store=pgStore(db)
 await check(store)
 assert.equal(await store.getProject('demo-customer'),null)
})
test('Vercel access function checks the code',async()=>{
 const call=async(code,method='POST')=>{let status;const res={status:s=>(status=s,res),json:()=>{}};await access({method,body:{code}},res);return status}
 process.env.ACCESS_CODE='';assert.equal(await call('123456'),503)
 process.env.ACCESS_CODE='123456'
 assert.equal(await call('123456'),200);assert.equal(await call('000000'),401);assert.equal(await call('123456','GET'),405)
})
