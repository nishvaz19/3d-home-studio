import {create} from 'zustand'
// VITE_DATA_MODE=local is the standalone (Vercel) build: no API server, projects stay in this browser.
export const LOCAL=import.meta.env.VITE_DATA_MODE==='local'
const GUEST='hs-guest', PROJECT='hs-project'
const stored=()=>{try{return LOCAL&&sessionStorage.getItem(GUEST)?{id:'guest',name:'Guest',role:'designer'}:null}catch{return null}}
export const useSession=create(()=>({user:stored(),customer:stored()?'guest':''}))
export function signIn(user){
 if(LOCAL)try{sessionStorage.setItem(GUEST,'1')}catch{}
 useSession.setState({user,customer:LOCAL?user.id:''})
}
export function signOut(){
 try{sessionStorage.removeItem(GUEST)}catch{}
 useSession.setState({user:null,customer:''})
}
function localProject(opts){
 if(opts.method==='PUT'){localStorage.setItem(PROJECT,opts.body);return new Response('{"saved":true}')}
 return new Response(localStorage.getItem(PROJECT)||'null')
}
export async function api(path,opts={}){
 const {user,customer}=useSession.getState()
 if(LOCAL&&path==='project')return localProject(opts)
 const r=await fetch(`/api/${path}${path==='project'?`?customer=${customer}`:''}`,{...opts,headers:{'content-type':'application/json',...opts.headers,...(user?.token&&{authorization:`Bearer ${user.token}`})}})
 if(r.status===401&&user)signOut()
 return r
}
