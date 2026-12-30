import {useState} from 'react'
import {useHome} from '../store/useHome.js'
import {STEPS} from '../utils/wizard.js'
import {priceHome,inr,WARRANTY_YEARS} from '../utils/pricing.js'
import {schedule} from '../utils/payment.js'
import {CATALOG} from '../catalog/items.js'
import Contract from './Contract.jsx'

export default function Wizard(){
 const home=useHome(s=>s.home), edit=useHome(s=>s.edit), [step,setStep]=useState(null)
 const total=priceHome(home).total, chosen=home.wizard?.chosen||{}, missed=Object.values(home.wizard?.missed||{}).flat()
 const last=STEPS.length, cur=STEPS[step]
 const choose=(label,apply,off)=>{
  const on=cur.multi&&chosen[label]
  if(step===0&&!confirm('Start a new design with this house? The current one is replaced (Undo brings it back).'))return
  edit(h=>{const next=(on?off:apply)(h), was=step===0?{}:h.wizard?.chosen||{}
   return {...next,wizard:{...next.wizard,chosen:{...was,[cur.multi?label:cur.title]:cur.multi?!on:label}}}})}
 return <div className="wizard">
  <div className="pricebar" role="status"><strong>Your price {inr(total)}</strong><span>all inclusive · {WARRANTY_YEARS} year warranty · 4 × 25% ({inr(schedule(total)[0].amount)}) over 3 months</span>
   <button onClick={()=>setStep(step===null?0:null)}>{step===null?'Customise my home':'Close wizard'}</button>
   <button onClick={()=>setStep(last)}>Review and sign</button></div>
  {step!==null&&<>
   <ol className="story">{[...STEPS.map(s=>s.title),'Review and sign'].map((t,i)=><li key={t}><button aria-current={i===step?'step':undefined} onClick={()=>setStep(i)}>{i+1}. {t}</button></li>)}</ol>
   {cur?<div className="choices"><h2>{cur.title}</h2>{cur.hint&&<p>{cur.hint}</p>}
     <div className="cards">{cur.options.map(([label,apply,off])=>{const on=cur.multi?!!chosen[label]:chosen[cur.title]===label
       const next=priceHome((cur.multi&&on?off:apply)(home)).total, delta=next-total
       return <button key={label} className="card" aria-pressed={on} onClick={()=>choose(label,apply,off)}><strong>{label}</strong>
        <span>{step===0?inr(next):on?(cur.multi?`Included · remove saves ${inr(-delta)}`:'Selected'):delta===0?'No price change':`${delta>0?'+':'−'}${inr(Math.abs(delta))}`}</span></button>})}</div>
     {missed.length>0&&<p role="alert">No room for: {missed.map(t=>CATALOG[t].name).join(', ')}. Not added and not charged.</p>}
     <button disabled={!step} onClick={()=>setStep(step-1)}>Back</button><button onClick={()=>setStep(step+1)}>Next</button></div>
   :<Contract/>}
  </>}
 </div>
}
