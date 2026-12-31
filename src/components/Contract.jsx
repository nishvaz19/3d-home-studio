// Sign-off and documents: agreement with itemised bill, Gantt and four stage bills. Saved as PDF from the print dialog.
import {useEffect,useRef,useState} from 'react'
import {createPortal} from 'react-dom'
import {useHome} from '../store/useHome.js'
import {priceHome,inr,FEES,WARRANTY_YEARS} from '../utils/pricing.js'
import {schedule,PHASES,today,words} from '../utils/payment.js'
import {merge,TEMPLATE} from '../utils/merge.js'
import QuotePDF from './QuotePDF.jsx'

function Sign({label,value,onChange}){
 const ref=useRef(), down=useRef(false)
 const at=e=>{const r=ref.current.getBoundingClientRect();return [(e.clientX-r.left)*ref.current.width/r.width,(e.clientY-r.top)*ref.current.height/r.height]}
 const end=()=>{if(down.current){down.current=false;onChange(ref.current.toDataURL())}}
 return <div className="sign"><span>{label}</span>
  {value?<><img src={value} alt={label}/><button onClick={()=>onChange('')}>Clear</button></>
  :<canvas ref={ref} width="300" height="90" aria-label={label}
    onPointerDown={e=>{down.current=true;e.currentTarget.setPointerCapture(e.pointerId);const g=ref.current.getContext('2d');g.lineWidth=2;g.beginPath();g.moveTo(...at(e))}}
    onPointerMove={e=>{if(down.current){const g=ref.current.getContext('2d');g.lineTo(...at(e));g.stroke()}}} onPointerUp={end} onPointerCancel={end}/>}</div>
}
export function Gantt({pay}){
 return <table className="gantt" aria-label="Work Gantt chart"><thead><tr><th>Work</th>{Array.from({length:12},(_,i)=><th key={i}>W{i+1}</th>)}</tr></thead>
  <tbody>{PHASES.map(([name,a,b])=><tr key={name}><td>{name}</td>{Array.from({length:12},(_,i)=><td key={i} className={i>=a&&i<b?'on':''}/>)}</tr>)}
   {pay.map(p=><tr key={p.no}><td>Payment {p.no}: 25% {inr(p.amount)}</td>{Array.from({length:12},(_,i)=><td key={i}>{i===Math.max(0,p.week-1)?'◆':''}</td>)}</tr>)}</tbody></table>
}
// Fingerprint of everything a signature covers.
const stamp=v=>[...JSON.stringify(v)].reduce((h,c)=>(h*31+c.charCodeAt(0))|0,7)
export default function Contract(){
 const home=useHome(s=>s.home), edit=useHome(s=>s.edit), [doc,setDoc]=useState(null)
 const k=home.contract||{}, set=p=>edit(h=>({...h,contract:{...h.contract,...p}}))
 const price=priceHome(home), start=k.start||today(), pay=schedule(price.total,start)
 const mark=stamp([home.walls,home.openings,home.items,home.finish,home.floor,price.total,start,k.name,k.address,k.company,k.gstin,k.template])
 const signed=!!(k.customerSign&&k.companySign&&k.signedMark===mark)
 const stale=!!(k.customerSign&&k.companySign)&&!signed
 const sign=(key,data)=>{const next={...k,[key]:data}, both=next.customerSign&&next.companySign
  set({...next,start,signedMark:both?mark:null,signedOn:both?today():null,number:k.number||`HS-${start.replaceAll('-','')}-${String(Date.now()).slice(-4)}`})}
 const row={name:k.name,address:k.address,company:k.company||'Home Studio contractor',number:k.number||'DRAFT',date:k.signedOn||today(),area:Math.round(price.area*10.764).toLocaleString('en-IN'),
  total:inr(price.total),totalWords:words(price.total),gst:String(FEES.gst),start,handover:pay[3].due,warranty:`${WARRANTY_YEARS} year`}
 const letter=merge(k.template||TEMPLATE,row)
 useEffect(()=>{if(doc===null)return;document.body.classList.add('doc-open');return()=>document.body.classList.remove('doc-open')},[doc])
 const field=(key,label,type='text')=><label>{label} <input type={type} value={k[key]??''} onChange={e=>set({[key]:e.target.value})}/></label>
 const signs=<div className="signs">{[['customerSign','Customer signature',k.name],['companySign','Contractor signature',row.company]].map(([key,label,who])=><div key={key}>{k[key]?<img src={k[key]} alt={label}/>:<div className="line"/>}<div>{label}: {who||''}</div><div>Date: {k.signedOn||''}</div></div>)}</div>
 const status=signed?<p><strong>SIGNED on {k.signedOn}</strong></p>:<p className="unsigned"><strong>UNSIGNED DRAFT{stale?' (design or details changed after signing)':''}</strong></p>
 const sum=[['Items and works',price.subtotal],['Discount',-price.discount],[`Design and project management ${FEES.design}%`,price.design],[`Contingency ${FEES.contingency}%`,price.contingency],[`GST ${FEES.gst}%`,price.gst]].filter(x=>x[1])
 const bill=doc?.bill, stage=bill?pay[bill-1]:null, paid=k.paid||{}
 return <section>
  <div><h2>Your quotation</h2><QuotePDF/></div>
  <div><h2>Sign-off and payment</h2>
   <p>{field('name','Customer name')} {field('address','Site address')} {field('company','Contractor name')} {field('gstin','Contractor GSTIN')} <label>Work starts <input type="date" value={start} onChange={e=>e.target.value&&set({start:e.target.value})}/></label></p>
   <table><tbody>{pay.map(p=><tr key={p.no}><td>{p.no}. {p.stage}</td><td>{p.due}</td><td>25% {inr(p.amount)}</td>
     <td><input aria-label={`Receipt for payment ${p.no}`} placeholder="Receipt ref. when paid" value={paid[p.no]??''} onChange={e=>set({paid:{...paid,[p.no]:e.target.value}})}/></td>
     <td><button onClick={()=>setDoc({bill:p.no})}>Stage bill {p.no}</button></td></tr>)}</tbody></table>
   <p><strong>Total {inr(price.total)}</strong> · Warranty {WARRANTY_YEARS} year from handover</p>
   <Gantt pay={pay}/></div>
  <div><h2>Signatures</h2>
   {stale&&<p role="alert">The design, price, dates or customer details changed after signing. Clear both signatures and sign again.</p>}
   <Sign label="Customer signs here" value={k.customerSign} onChange={d=>sign('customerSign',d)}/>
   <Sign label="Contractor signs here" value={k.companySign} onChange={d=>sign('companySign',d)}/>
   <details><summary>Edit agreement template</summary><textarea aria-label="Agreement template" rows="14" style={{width:'100%'}} value={k.template??TEMPLATE} onChange={e=>set({template:e.target.value})}/><button onClick={()=>set({template:undefined})}>Restore standard text</button></details>
   {letter.missing.length>0&&<p role="alert">Fill in before sending: {letter.missing.join(', ')}</p>}
   <button onClick={()=>setDoc({})}>Preview agreement and bill (PDF)</button></div>
  {doc&&createPortal(<div className="doc" role="dialog" aria-label="Document preview">
   <div className="doc-actions"><button onClick={()=>print()}>Save as PDF / Print</button><button onClick={()=>setDoc(null)}>Close document</button></div>
   <h1>{stage?`Stage bill ${stage.no} of 4 (pro forma)`:'Home works agreement and bill'}</h1>
   <p>{row.company}{k.gstin?` · GSTIN ${k.gstin}`:''} · Ref {row.number} · {row.date}</p>{status}
   {stage?<>
     <p>To: {k.name||'[name missing]'}, {k.address||'[address missing]'}</p>
     <table><tbody><tr><td>Stage</td><td>{stage.stage}</td></tr><tr><td>Due date</td><td>{stage.due}</td></tr><tr><td>Contract total</td><td>{inr(price.total)}</td></tr>
      <tr><td><strong>This bill (25%, GST included)</strong></td><td><strong>{inr(stage.amount)}</strong></td></tr><tr><td>GST included in this bill</td><td>{inr(Math.round(price.gst*stage.amount/price.total))}</td></tr><tr><td>In words</td><td>{words(stage.amount)} Rupees only</td></tr>
      <tr><td>Status</td><td>{paid[stage.no]?`PAID, receipt ${paid[stage.no]}`:'DUE'}</td></tr><tr><td>Balance after this stage</td><td>{inr(price.total-pay.slice(0,stage.no).reduce((n,p)=>n+p.amount,0))}</td></tr></tbody></table>
     <p>Warranty {WARRANTY_YEARS} year from handover.</p><h2>Work plan</h2><Gantt pay={pay}/></>
   :<>
     <div className="letter">{letter.text}</div>
     <h2>Itemised bill</h2>
     <table><thead><tr><th>Item</th><th>Qty</th><th>Rate</th><th>Amount</th></tr></thead>
      <tbody>{price.rows.map(r=><tr key={r.key}><td>{r.name}</td><td>{r.qty} {r.unit}</td><td>{inr(r.rate)}</td><td>{inr(r.amount)}</td></tr>)}
       {sum.map(([n,v])=><tr key={n}><td colSpan="3">{n}</td><td>{inr(v)}</td></tr>)}<tr><td colSpan="3"><strong>Total</strong></td><td><strong>{inr(price.total)}</strong></td></tr></tbody></table>
     <h2>Payment schedule</h2>
     <table><tbody>{pay.map(p=><tr key={p.no}><td>{p.no}. {p.stage}</td><td>{p.due}</td><td>25%</td><td>{inr(p.amount)}</td></tr>)}</tbody></table>
     <h2>Work plan</h2><Gantt pay={pay}/></>}
   {signs}
   <p><small>Rates are indicative until confirmed by the contractor. Signatures are drawn images, not certified digital signatures.</small></p>
  </div>,document.body)}
 </section>
}
