import {useState} from 'react'
import {useHome} from '../store/useHome.js'
import {total,summary} from '../utils/business.js'
const inr=n=>(Math.round(n)<0?'-':'')+'₹'+Math.abs(Math.round(n)).toLocaleString('en-IN')
export default function Business({rows,grand}){
 const {home,edit}=useHome(), biz=home.biz||{}, {quotes=[],orders=[]}=biz, [supplier,setSupplier]=useState('')
 const set=patch=>edit(h=>({...h,biz:{...h.biz,...patch}}))
 const unpriced=0, sum=summary(biz,grand), max=Math.max(1,...Object.values(sum).map(Math.abs))
 const field=(k,label)=><label>{label}<input key={biz[k]} defaultValue={biz[k]||''} onBlur={e=>e.target.value!==(biz[k]||'')&&set({[k]:e.target.value})}/></label>
 return <section>
  <div><h2>Customer and quotations</h2>
   <p>{field('customer','Name ')} {field('phone','Phone ')} <label>Stage <select value={biz.stage||'Lead'} onChange={e=>set({stage:e.target.value})}>{['Lead','Site visit','Quoted','Approved','In progress','Handed over'].map(x=><option key={x}>{x}</option>)}</select></label></p>
   <button disabled={!total(rows)} onClick={()=>set({quotes:[...quotes,{date:new Date().toISOString().slice(0,10),total:grand,unpriced}]})}>Save quote version</button>
   <table><tbody>{quotes.map((q,n)=><tr key={n}><td>Version {n+1}</td><td>{q.date}</td><td>{inr(q.total)}</td><td>{q.unpriced} lines unpriced</td></tr>)}</tbody></table>
   <h2>Dashboard</h2>
   {Object.entries(sum).map(([k,v])=><div key={k}><span style={{textTransform:'capitalize'}}>{k}: {inr(v)}</span><div style={{height:8,width:`${Math.abs(v)/max*100}%`,background:v<0?'#b3261e':'#5f8f3a'}}/></div>)}</div>
  <div><h2>Procurement</h2>
   <label>Supplier <input value={supplier} onChange={e=>setSupplier(e.target.value)}/></label>
   <table><tbody>{rows.filter(r=>r.amount&&!orders.some(o=>o.key===r.key)).map(r=><tr key={r.key}><td>{r.name}</td><td>{inr(r.amount)}</td>
     <td><button disabled={!supplier.trim()} onClick={()=>set({orders:[...orders,{key:r.key,name:r.name,qty:r.qty,amount:r.amount,supplier:supplier.trim()}]})}>Order</button></td></tr>)}
    {orders.map(o=><tr key={o.key}><td>{o.name} × {o.qty}</td><td>{o.supplier}, {inr(o.amount)}</td>
     <td><label><input type="checkbox" checked={!!o.received} onChange={()=>set({orders:orders.map(x=>x.key===o.key?{...x,received:!x.received}:x)})}/>Received</label></td></tr>)}</tbody></table></div>
 </section>
}
