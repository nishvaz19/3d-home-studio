import {useState} from 'react'
import {useHome} from '../store/useHome.js'
import {total,summary,bySupplier,portfolioRow,ORDER_STATUS} from '../utils/business.js'
import {api,useSession,LOCAL} from '../utils/session.js'
const inr=n=>(Math.round(n)<0?'-':'')+'₹'+Math.abs(Math.round(n)).toLocaleString('en-IN')
export default function Business({rows,grand}){
 const {home,edit}=useHome(), biz=home.biz||{}, {quotes=[],orders=[]}=biz, [supplier,setSupplier]=useState(''), [note,setNote]=useState(''), [due,setDue]=useState('')
 const {followUps=[],contacts=[],suppliers={}}=biz, role=useSession(s=>s.user?.role)
 const patch=(key,p)=>set({orders:orders.map(x=>x.key===key?{...x,...p}:x)})
 const set=patch=>edit(h=>({...h,biz:{...h.biz,...patch}}))
 const unpriced=0, sum=summary(biz,grand), max=Math.max(1,...Object.values(sum).map(Math.abs))
 const field=(k,label)=><label>{label}<input key={biz[k]} defaultValue={biz[k]||''} onBlur={e=>e.target.value!==(biz[k]||'')&&set({[k]:e.target.value})}/></label>
 return <section>
  <div><h2>Customer and quotations</h2>
   <p>{field('customer','Name ')} {field('phone','Phone ')} <label>Stage <select value={biz.stage||'Lead'} onChange={e=>set({stage:e.target.value})}>{['Lead','Site visit','Quoted','Approved','In progress','Handed over'].map(x=><option key={x}>{x}</option>)}</select></label></p>
   <button disabled={!total(rows)} onClick={()=>set({quotes:[...quotes,{date:new Date().toISOString().slice(0,10),total:grand,unpriced}]})}>Save quote version</button>
   <table><tbody>{quotes.map((q,n)=><tr key={n}><td>Version {n+1}</td><td>{q.date}</td><td>{inr(q.total)}</td><td>{q.unpriced} lines unpriced</td></tr>)}</tbody></table>
   <h2>Other contacts</h2>
   {contacts.map(c=><p key={c.id}>{['name','role','phone'].map(k=><input key={k} aria-label={`Contact ${k}`} placeholder={k} defaultValue={c[k]||''} onBlur={e=>e.target.value!==(c[k]||'')&&set({contacts:contacts.map(x=>x.id===c.id?{...x,[k]:e.target.value}:x)})}/>)} <button onClick={()=>set({contacts:contacts.filter(x=>x.id!==c.id)})}>Remove contact</button></p>)}
   <button onClick={()=>set({contacts:[...contacts,{id:crypto.randomUUID()}]})}>Add contact</button>
   <h2>Follow-ups</h2>
   <p><input type="date" aria-label="Follow-up date" value={due} onChange={e=>setDue(e.target.value)}/> <input aria-label="Follow-up note" placeholder="Call, visit, reminder" value={note} onChange={e=>setNote(e.target.value)}/> <button disabled={!due||!note.trim()} onClick={()=>{set({followUps:[...followUps,{id:crypto.randomUUID(),date:due,note:note.trim()}]});setNote('')}}>Add follow-up</button></p>
   {followUps.map(f=><label key={f.id}><input type="checkbox" checked={!!f.done} onChange={()=>set({followUps:followUps.map(x=>x.id===f.id?{...x,done:!x.done}:x)})}/>{f.date}: {f.note}</label>)}
   <h2>Dashboard</h2>
   {Object.entries(sum).map(([k,v])=><div key={k}><span style={{textTransform:'capitalize'}}>{k}: {inr(v)}</span><div style={{height:8,width:`${Math.abs(v)/max*100}%`,background:v<0?'#b3261e':'#5f8f3a'}}/></div>)}</div>
  <div><h2>Procurement</h2>
   <label>Supplier <input value={supplier} onChange={e=>setSupplier(e.target.value)}/></label>
   <table><tbody>{rows.filter(r=>r.amount&&!orders.some(o=>o.key===r.key)).map(r=><tr key={r.key}><td>{r.name}</td><td>{inr(r.amount)}</td>
     <td><button disabled={!supplier.trim()} onClick={()=>set({orders:[...orders,{key:r.key,name:r.name,qty:r.qty,amount:r.amount,supplier:supplier.trim(),po:`PO-${Date.now().toString(36).toUpperCase()}`,status:'Ordered'}]})}>Order</button></td></tr>)}
    {orders.map(o=><tr key={o.key}><td>{o.po} {o.name} × {o.qty}</td><td>{o.supplier}, {inr(o.amount)}</td>
     <td><label><input type="checkbox" checked={!!o.received} onChange={()=>patch(o.key,{received:!o.received})}/>Received</label></td>
     <td><select aria-label={`Status of ${o.name}`} value={o.status||'Ordered'} onChange={e=>patch(o.key,{status:e.target.value})}>{ORDER_STATUS.map(x=><option key={x}>{x}</option>)}</select></td>
     <td><input type="date" aria-label={`Expected date of ${o.name}`} value={o.expected||''} onChange={e=>patch(o.key,{expected:e.target.value})}/></td>
     <td><button onClick={()=>set({orders:orders.filter(x=>x.key!==o.key)})}>Cancel</button></td></tr>)}</tbody></table>
   {orders.length>0&&<><h3>Suppliers</h3><table><tbody>{bySupplier(orders).map(s=><tr key={s.supplier}><td>{s.supplier}</td><td>{s.orders} orders</td><td>{inr(s.amount)}</td><td>Paid {inr(s.paid)}</td>
     <td><input aria-label={`Contact for ${s.supplier}`} placeholder="Contact" defaultValue={suppliers[s.supplier]||''} onBlur={e=>e.target.value!==(suppliers[s.supplier]||'')&&set({suppliers:{...suppliers,[s.supplier]:e.target.value}})}/></td></tr>)}</tbody></table></>}</div>
  {!LOCAL&&role&&role!=='customer'&&<Portfolio/>}
 </section>
}
// R50: figures across every customer's saved project (server mode, staff only)
function Portfolio(){
 const [rows,setRows]=useState(null), [msg,setMsg]=useState('')
 const load=async()=>{setMsg('Loading…');try{
  const r=await api('users');if(!r.ok)throw new Error()
  const out=[]
  for(const u of (await r.json()).filter(u=>u.role==='customer')){
   const p=await api(`project?customer=${u.id}`);if(!p.ok)throw new Error()
   out.push({id:u.id,...portfolioRow(u.name,(await p.json())?.biz)})}
  setRows(out);setMsg('')
 }catch{setMsg('Could not load all projects.')}}
 const sum=k=>rows.reduce((n,r)=>n+r[k],0)
 return <div><h2>All customers</h2><button onClick={load}>Load saved projects</button> <span role="status">{msg}</span>
  {rows&&<table><thead><tr><th>Customer</th><th>Stage</th><th>Quoted</th><th>Ordered</th><th>Received</th><th>Next follow-up</th></tr></thead>
   <tbody>{rows.map(r=><tr key={r.id}><td>{r.name}</td><td>{r.stage}</td><td>{inr(r.quoted)}</td><td>{inr(r.ordered)}</td><td>{inr(r.received)}</td><td>{r.next}</td></tr>)}
    <tr><th>Total</th><th>{rows.length}</th><th>{inr(sum('quoted'))}</th><th>{inr(sum('ordered'))}</th><th>{inr(sum('received'))}</th><th/></tr></tbody></table>}</div>
}
