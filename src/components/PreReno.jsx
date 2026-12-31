import {useState} from 'react'
import {useHome} from '../store/useHome.js'
import {CATEGORIES,HAS,PR,relevant,defaultQty} from '../catalog/prereno.js'
import {priceHome,rateFor,inr,FEES} from '../utils/pricing.js'

export default function PreReno(){
 const s=useHome(),home=s.home,[open,setOpen]=useState(false),[step,setStep]=useState(0),[cat,setCat]=useState(0)
 const p=home.prereno||{has:{},baths:2,checks:{}}
 const save=patch=>s.edit(h=>({...h,prereno:{...p,...patch}}))
 const set=(x,patch)=>save({checks:{...p.checks,[x.code]:{s:'',q:defaultQty(x,p.baths),...p.checks[x.code],...patch}}})
 if(!open)return <button onClick={()=>setOpen(true)}>Pre-renovation inspection</button>
 const list=relevant(p.has),done=list.filter(x=>p.checks[x.code]?.s).length
 const fix=list.filter(x=>p.checks[x.code]?.s==='fix'),blocking=fix.filter(x=>x.flags.includes('c'))
 const rate=x=>home.biz?.rates?.[x.code]>0?+home.biz.rates[x.code]:rateFor(x.code)
 // Amounts come from the bill's own lines, so the panel and the quotation always agree.
 const bill=priceHome(home), billed=Object.fromEntries(bill.rows.map(r=>[r.key,r.amount]))
 const amount=x=>billed[x.code]||0, unbilled=fix.filter(x=>!(x.code in billed))
 const added=bill.total-priceHome({...home,prereno:undefined}).total
 const repairs=fix.reduce((n,x)=>n+amount(x),0)
 const critical=blocking.reduce((n,x)=>n+amount(x),0)
 const stamp=JSON.stringify(fix.map(x=>[x.code,p.checks[x.code].q,rate(x)])),approved=p.approval?.stamp===stamp
 const message=`Pre-renovation repairs: ${fix.length} items, ${inr(repairs)}. Before woodwork: ${inr(critical)}. Bill total: ${inr(bill.total)}.`
 return <section className="prereno" aria-label="Pre-renovation inspection">
  <header><b>Pre-renovation inspection</b> {['Home','Checks','Budget'].map((t,i)=><button key={t} aria-pressed={step===i} onClick={()=>setStep(i)}>{i+1}. {t}</button>)}<button onClick={()=>setOpen(false)}>Close</button></header>
  {step===0&&<div>
   <label>Bathrooms<input type="number" min="1" max="10" value={p.baths} onChange={e=>save({baths:Math.min(10,Math.max(1,+e.target.value||1))})}/></label>
   {Object.entries(HAS).map(([k,t])=><label key={k}><input type="checkbox" checked={!!p.has[k]} onChange={e=>save({has:{...p.has,[k]:e.target.checked}})}/>{t}</label>)}
   <button onClick={()=>setStep(1)}>Show {list.length} checks</button></div>}
  {step===1&&<div>
   <label>Category<select value={cat} onChange={e=>setCat(+e.target.value)}>{CATEGORIES.map((c,i)=><option key={c} value={i}>{c}</option>)}</select></label> <span>{done}/{list.length} checked</span>
   {list.filter(x=>x.cat===cat).map(x=>{const c=p.checks[x.code];return <div key={x.code} data-code={x.code}>
    <span>{x.code} {x.title}{x.flags.includes('c')&&' · before woodwork'}{x.flags.includes('p')&&' · licensed pro'}</span>
    <select aria-label={x.code+' result'} value={c?.s||''} onChange={e=>set(x,{s:e.target.value})}><option value="">Not checked</option><option value="ok">OK</option><option value="fix">Needs repair</option><option value="na">Not applicable</option></select>
    {c?.s==='fix'&&<label><input aria-label={x.code+' quantity'} type="number" min="0" max="9999" value={c.q} onChange={e=>set(x,{q:Math.min(9999,Math.max(0,+e.target.value||0))})}/>{x.unit} × {inr(rate(x))}</label>}
   </div>})}</div>}
  {step===2&&<div>
   {blocking.length>0&&<p role="alert">{blocking.length} repairs must finish before woodwork.</p>}
   {done<list.length&&<p>{list.length-done} checks are still open, so this budget is incomplete.</p>}
   {unbilled.length>0&&<p role="alert">{unbilled.length} repairs have no quantity and are not billed.</p>}
   <table><tbody>{fix.map(x=><tr key={x.code}><td>{x.code} {PR[x.code].title}</td><td>{p.checks[x.code].q} {x.unit}</td><td>{inr(amount(x))}</td></tr>)}</tbody></table>
   <p>Repairs {inr(repairs)} (before {FEES.design}% design, {FEES.contingency}% contingency and {FEES.gst}% GST)</p>
   <p>Added to bill with fees and GST: {inr(added)}</p>
   <p><b>Bill total including repairs {inr(bill.total)}</b></p>
   <p>Phase 1, before woodwork: {inr(critical)}. Phase 2, other repairs: {inr(repairs-critical)}.</p>
   {approved?<p>Approved by {p.approval.name} on {p.approval.date}.</p>:<>
    {p.approval&&<p role="alert">Repairs or rates changed after approval. Approve again.</p>}
    <label>Client name<input value={p.name||''} onChange={e=>save({name:e.target.value})}/></label>
    <button disabled={!p.name?.trim()||!fix.length} onClick={()=>save({approval:{name:p.name.trim(),date:new Date().toLocaleDateString('en-IN'),stamp}})}>Record approval</button></>}
   <p><a href={'https://wa.me/?text='+encodeURIComponent(message)} target="_blank" rel="noreferrer">Share summary on WhatsApp</a></p>
   <p>Rates are placeholders, not market quotations.</p></div>}
 </section>
}
