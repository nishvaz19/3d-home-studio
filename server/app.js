import {createServer} from 'node:http'
import {randomBytes,randomInt,randomUUID} from 'node:crypto'
import {hashCode} from './store.js'

export function createApp(store,{admin,trustProxy=false}={}){
 const sessions=new Map(), fails=new Map(), reports=new Map() // latest activity log of each user, in memory only
 return createServer(async(req,res)=>{
  const send=(code,body={})=>{res.writeHead(code,{'content-type':'application/json','cache-control':'no-store'});res.end(JSON.stringify(body))}
  try{
   const url=new URL(req.url,'http://x'), route=`${req.method} ${url.pathname}`
   if(route==='GET /api/health')return send(200,{ok:true})
   let text='';for await(const c of req){text+=c;if(text.length>1e6)return send(413)}
   let body;try{body=text?JSON.parse(text):{}}catch{return send(400)}
   const salt=await store.salt(), hash=code=>hashCode(code,salt)
   if(route==='POST /api/login'){
    const ip=trustProxy&&req.headers['x-real-ip']||req.socket.remoteAddress, now=Date.now()
    let f=fails.get(ip); if(!f||now>f.until)f={n:0,until:now+9e5}
    if(f.n>=5)return send(429,{error:'Too many attempts. Try again in 15 minutes.'})
    f.n++;fails.set(ip,f) // counted before checking, so parallel guesses are limited too
    const code=String(body?.code), h=/^\d{6}$/.test(code)&&hash(code)
    const user=h&&(code===admin?{id:'admin',name:'Admin',role:'admin'}:(await store.users()).find(u=>u.hash===h))
    if(!user)return send(401,{error:'Wrong code.'})
    f.n-- // only wrong codes count; a good sign-in does not clear earlier guesses
    const token=randomBytes(24).toString('hex'), {id,name,role}=user
    sessions.set(token,{id,name,role,until:now+288e5});return send(200,{token,id,name,role})
   }
   const me=sessions.get(req.headers.authorization?.slice(7))
   if(!me||me.until<Date.now())return send(401,{error:'Sign in again.'})
   const users=await store.users()
   if(route==='POST /api/diagnostics'){if(typeof body?.log!=='string')return send(400);reports.set(me.id,{user:me.role,at:new Date().toISOString(),log:body.log.slice(-2e5)});return send(200)}
   if(route==='GET /api/diagnostics')return me.role==='admin'?send(200,[...reports.values()]):send(403)
   if(route==='GET /api/users')return me.role==='customer'?send(403):send(200,users.map(({id,name,role})=>({id,name,role})))
   if(route==='POST /api/users'){
    if(me.role!=='admin')return send(403)
    const name=String(body?.name||'').trim().slice(0,60), role=body?.role
    if(!name||!['designer','customer'].includes(role))return send(400)
    let code;do code=String(randomInt(1e6)).padStart(6,'0');while(code===admin||users.some(u=>u.hash===hash(code)))
    await store.addUser({id:randomUUID(),name,role,hash:hash(code)});return send(201,{code})
   }
   if(route==='DELETE /api/users'){
    if(me.role!=='admin')return send(403)
    const id=url.searchParams.get('id');await store.removeUser(id)
    for(const [t,s] of sessions)if(s.id===id)sessions.delete(t)
    return send(200)
   }
   if(url.pathname!=='/api/project')return send(404)
   const id=me.role==='customer'?me.id:url.searchParams.get('customer')
   if(!users.some(u=>u.id===id&&u.role==='customer'))return send(400,{error:'Choose a customer first.'})
   const old=await store.getProject(id)
   if(req.method==='GET'){ // customers see quotes, not orders or suppliers
    if(old&&me.role==='customer')old.biz={quotes:old.biz?.quotes,rates:old.biz?.rates,costing:old.biz?.costing} // same price for customer and staff
    return send(200,old)}
   if(req.method!=='PUT')return send(405)
   if(!['walls','items','openings'].every(k=>Array.isArray(body?.[k])))return send(400,{error:'Not a project'})
   if(me.role==='customer'){ // prices, the contractor's side of the agreement and receipts are staff-only
    body.biz=old?.biz
    const c={...body.contract}
    for(const k of ['companySign','paid','company','gstin','template','quoteTemplate']){delete c[k];if(old?.contract?.[k]!==undefined)c[k]=old.contract[k]}
    body.contract=c}
   await store.putProject(id,body);send(200,{saved:true})
  }catch(e){console.error(e);send(500,{error:'Server error'})}
 })
}
