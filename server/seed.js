// Demo accounts and a demo project. Safe to run on every start; nothing is overwritten.
// An account is created only when its 6-digit code is supplied.
import {hashCode} from './store.js'
import {sample} from '../src/catalog/sample.js'
export async function seed(store,{customerCode,designerCode,adminCode}={}){
 const salt=await store.salt()
 for(const [id,name,role,code] of [['demo-customer','Demo Customer','customer',customerCode],['demo-designer','Demo Designer','designer',designerCode]]){
  if(!/^\d{6}$/.test(code||''))continue
  const users=await store.users(), hash=hashCode(code,salt)
  if(code===adminCode||users.some(u=>u.id===id||u.hash===hash))continue
  await store.addUser({id,name,role,hash})
  if(role==='customer'&&!await store.getProject(id))await store.putProject(id,sample)
 }
}
