import test from 'node:test'
import assert from 'node:assert/strict'
import {spawn} from 'node:child_process'
import {mkdtempSync} from 'node:fs'
test('roles keep customers apart and protect internal data',async t=>{
 const p=spawn('node',['server/api.js'],{env:{...process.env,DATA_DIR:mkdtempSync('/tmp/hs-'),ADMIN_CODE:'111111'}});t.after(()=>p.kill())
 const call=async(path,method='GET',body,token)=>{const r=await fetch('http://127.0.0.1:3001/api/'+path,{method,body:body&&JSON.stringify(body),headers:token?{authorization:'Bearer '+token}:{}});return {s:r.status,d:await r.json()}}
 for(let i=0;i<50;i++){try{await call('health');break}catch{await new Promise(r=>setTimeout(r,100))}}
 const login=async code=>(await call('login','POST',{code})).d.token
 const admin=await login('111111')
 const add=async name=>(await call('users','POST',{name,role:'customer'},admin)).d.code
 const a=await login(await add('A')); await add('B')
 const [A,B]=(await call('users','GET',null,admin)).d
 const project={walls:[],items:[],openings:[],biz:{quotes:[],orders:[{supplier:'x'}]}}
 assert.equal((await call('project?customer='+A.id,'PUT',project,admin)).s,200)
 assert.equal((await call('project?customer='+B.id,'GET',null,a)).d.biz.orders,undefined)
 assert.equal((await call('users','GET',null,a)).s,403)
 assert.equal((await call('project','PUT',{...project,biz:{}},a)).s,200)
 assert.equal((await call('project?customer='+A.id,'GET',null,admin)).d.biz.orders.length,1)
 assert.equal((await call('project?customer='+B.id,'GET',null,admin)).d,null)
 assert.equal((await call('project')).s,401)
 for(let i=0;i<5;i++)await call('login','POST',{code:'000000'})
 assert.equal((await call('login','POST',{code:'111111'})).s,429)
})
