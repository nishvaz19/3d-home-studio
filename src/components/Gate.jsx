import {useEffect,useState} from 'react'
import {api,useSession,signIn,signOut,LOCAL} from '../utils/session.js'
import {useHome} from '../store/useHome.js'
const blank=useHome.getState().home
const reset=home=>useHome.setState({home:home||blank,past:[],future:[],baseline:null,selected:null,level:0})
export default function Gate({children}){
 const {user,customer}=useSession(), [code,setCode]=useState(''), [msg,setMsg]=useState(''), [users,setUsers]=useState([]), [name,setName]=useState(''), [role,setRole]=useState('customer')
 const refresh=async()=>{const r=await api('users');if(r.ok)setUsers(await r.json())}
 useEffect(()=>{reset();setMsg('');setUsers([]);if(!user)return
  if(LOCAL)return void open(user.id)
  if(user.role!=='customer')refresh();else open(user.id)},[user])
 async function open(id){
  useSession.setState({customer:''});reset()
  if(!id)return
  useSession.setState({customer:id});const r=await api('project')
  if(r.ok){const h=await r.json();if(useSession.getState().customer===id)reset(h)}else{useSession.setState({customer:''});setMsg('Could not open that project.')}
 }
 const login=async()=>{try{const r=await api(LOCAL?'access':'login',{method:'POST',body:JSON.stringify({code})}), d=await r.json()
  if(!r.ok)return setMsg(d.error);setCode('');signIn(d)}catch{setMsg('The server is not reachable.')}}
 const add=async()=>{const r=await api('users',{method:'POST',body:JSON.stringify({name,role})});if(!r.ok)return setMsg('Could not add the user.')
  setMsg(`Code for ${name}: ${(await r.json()).code}. Note it now; it is not shown again.`);setName('');refresh()}
 const remove=async u=>{await api(`users?id=${u.id}`,{method:'DELETE'});if(u.id===customer)open('');refresh()}
 if(!user)return <div className="signin"><h1>See your home before you build it</h1><p>Pick a size, colours and kitchen. Watch it in 3D with your price.</p><label>6-digit code <input type="password" inputMode="numeric" maxLength="6" value={code} onChange={e=>setCode(e.target.value)} onKeyDown={e=>e.key==='Enter'&&login()}/></label><button onClick={login}>Sign in</button>{LOCAL&&import.meta.env.DEV&&<button onClick={()=>signIn({id:'guest',name:'Developer',role:'designer'})}>Local development: skip</button>}<span role="alert">{msg}</span></div>
 return <><div className="bar account"><strong>{user.name} ({user.role})</strong>
   {!LOCAL&&user.role!=='customer'&&<label>Customer project <select value={customer} onChange={e=>open(e.target.value)}><option value="">Choose</option>{users.filter(u=>u.role==='customer').map(u=><option key={u.id} value={u.id}>{u.name}</option>)}</select></label>}
   {user.role==='admin'&&<><input aria-label="New user name" placeholder="New user name" value={name} onChange={e=>setName(e.target.value)}/>
    <select aria-label="Role" value={role} onChange={e=>setRole(e.target.value)}><option>customer</option><option>designer</option></select><button onClick={add}>Add user</button>
    <details><summary>Remove users</summary>{users.map(u=><button key={u.id} onClick={()=>remove(u)}>Remove {u.name}</button>)}</details></>}
   <button onClick={signOut}>Sign out</button><span role="status">{msg}</span></div>
  <div key={customer}>{children}</div></>
}
