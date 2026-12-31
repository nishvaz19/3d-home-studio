import {useState} from 'react'
import {useHome} from '../store/useHome.js'
import {STEPS,QUICK} from '../utils/wizard.js'
import {priceHome,inr,WARRANTY_YEARS} from '../utils/pricing.js'
import {schedule} from '../utils/payment.js'
import {CATALOG} from '../catalog/items.js'
import {furnish,unfurnish} from '../utils/furnish.js'
import {chimney} from '../utils/chimney.js'
import {luxury,PRICED} from '../utils/luxury.js'
import Cribs from './Cribs.jsx'
import {cribs} from '../utils/cribs.js'
import Studio from './Studio.jsx'
import {STYLES,EXTRAS,setStyle,toggleExtra} from '../utils/roof.js'
import {editAndShow} from '../utils/spotlight.js'
import Designs from './Designs.jsx'
import Contract from './Contract.jsx'

const ABOUT={'1 BHK':'Couples and singles','2 BHK':'Small families','3 BHK':'Room to grow',Mansion:'10 big rooms for Cribs mode',
 'Warm: terracotta, Athangudi':'Earthy and welcoming','Classic: lime white, Kota':'Cool and timeless','Elegant: ivory, marble':'Bright and refined',
 Straight:'One wall, most open floor',  'L shape':'Corner work triangle','U shape':'Most counter space'}
const SWATCH={'Warm: terracotta, Athangudi':['#b5502f','#c98b5b'],'Classic: lime white, Kota':['#f1efe6','#6f786f'],'Elegant: ivory, marble':['#f3ead2','#e8e8e4']}
const SHORT={'Home size':'Size','Colour and floor':'Colour','Kitchen':'Kitchen','Review and sign':'Review'}
// Plan shapes of each kitchen: counters seen from above.
const SHAPE={Straight:'M6 8H42','L shape':'M6 8H42V30','U shape':'M6 30V8H42V30'}
const LUXURY={Porch:'Porch and driveway',GateLights:'Gate lights',Garden:'Garden',Chimney:'Kitchen chimney'}
export default function Wizard({steps=QUICK,review=true}){
 const home=useHome(s=>s.home), edit=useHome(s=>s.edit), [step,setStep]=useState(0)
 const total=priceHome(home).total, chosen=home.wizard?.chosen||{}, missed=Object.values(home.wizard?.missed||{}).flat()
 const last=review?steps.length:steps.length-1, cur=steps[step]
 // A new home size keeps the colour and kitchen already picked.
 const run=apply=>{let next=apply(home);if(steps===QUICK&&step===0&&chosen.Furniture)next=furnish(next);if(steps===QUICK&&chosen.Chimney)next=chimney(next,true);if(steps===QUICK&&step===0)for(const k in PRICED)if(chosen[k])next=luxury(next,k,true).home;if(steps===QUICK&&step===0&&home.wizard?.cribs)next=cribs({...next,wizard:{...next.wizard,party:home.wizard.party}},home.wizard.cribs);if(steps===QUICK&&step===0)for(const q of QUICK.slice(1)){const o=q.options.find(o=>o[0]===chosen[q.title]);if(o)next=o[1](next)}return next}
 const choose=(label,apply,off)=>{
  const on=cur.multi&&chosen[label]
  if(step===0&&!confirm('Start a new design with this house? The current one is replaced (Undo brings it back).'))return
  const next=run(on?off:apply), was=step===0&&steps!==QUICK?{}:chosen
  const change=()=>({...next,wizard:{...next.wizard,chosen:{...was,[cur.multi?label:cur.title]:cur.multi?!on:label}}})
  if(step===0)edit(change);else editAndShow(change,cur.title==='Kitchen'?`${label} kitchen`:label)}
 // Furnishing adds a plain fridge, so the IoT one is re-applied after it.
 const dress=(next,c)=>c.Fridge?luxury(next,'Fridge',true).home:next
 const titles=[...steps.map(s=>s.title),...(review?['Review and sign']:[])], go=i=>setStep(i)
 return <div className="wizard">
  <ol className="story">{titles.map((t,i)=><li key={t}><button title={t} aria-label={`${i+1}. ${t}`} aria-current={i===step?'step':undefined} onClick={()=>go(i)}>{steps===QUICK?<><b>{i<step?'✓':i+1}</b>{SHORT[t]}</>:i+1}</button></li>)}</ol>
  <p className="count">Step {step+1} of {titles.length}</p>
  {cur?<div className="choices"><h2>{cur.title}</h2>{cur.hint&&<p>{cur.hint}</p>}
    <div className="cards">{cur.options.map(([label,apply,off])=>{const on=cur.multi?!!chosen[label]:chosen[cur.title]===label
      const next=priceHome(run(cur.multi&&on?off:apply)).total, delta=next-total
      return <button key={label} className="card" aria-pressed={on} onClick={()=>choose(label,apply,off)}>{steps===QUICK&&SHAPE[label]&&<svg className="shape" viewBox="0 0 48 36" aria-hidden="true"><path d={SHAPE[label]}/></svg>}<strong>{label}</strong>{SWATCH[label]&&<span className="swatch">{SWATCH[label].map(c=><i key={c} style={{background:c}}/>)}</span>}{ABOUT[label]&&<small>{ABOUT[label]}</small>}
       <span>{step===0?inr(next):on?(cur.multi?`Included · remove saves ${inr(-delta)}`:'Selected'):delta===0?'No price change':`${delta>0?'+':'−'}${inr(Math.abs(delta))}`}</span></button>})}</div>
    {steps===QUICK&&home.walls.length>0&&(()=>{const on=!!chosen.Furniture, next=dress((on?unfurnish:furnish)(home),chosen), delta=priceHome(next).total-total
     return <button className="furnish" aria-pressed={on} onClick={()=>editAndShow(()=>({...next,wizard:{...next.wizard,chosen:{...chosen,Furniture:!on}}}),'Furniture')}>{on?'Remove furniture':'Show it furnished'} <small>{delta<0?'−':'+'}{inr(Math.abs(delta))}</small></button>})()}
    {steps===QUICK&&home.walls.length>0&&<fieldset className="luxury"><legend>Make it luxurious</legend>{Object.entries(LUXURY).map(([k,label])=>{const on=!!chosen[k], next=k==='Chimney'?chimney(home,!on):home, delta=priceHome(next).total-total
      return <button key={k} aria-pressed={on} onClick={()=>editAndShow(()=>({...next,wizard:{...next.wizard,chosen:{...chosen,[k]:!on}}}),label)}>{on?'✓ ':''}{label}<small>{k!=='Chimney'?'Preview, not priced':delta?`${delta>0?'+':'−'}${inr(Math.abs(delta))}`:'No price change'}</small></button>})}
      {Object.entries(PRICED).map(([k,label])=>{const on=k==='Marble'?home.floor==='makrana_white':!!chosen[k]
      let {home:next,missed:none}=luxury(home,k,!on);if(k==='Fridge'&&on&&chosen.Furniture)next=furnish(next)
      const delta=priceHome(next).total-total, full=!on&&none.length>0&&delta===0
      return <button key={k} aria-pressed={on} disabled={full} onClick={()=>editAndShow(()=>({...next,wizard:{...next.wizard,chosen:{...chosen,[k]:!on},missed:{...next.wizard?.missed,[k]:on?[]:none}}}),label)}>{on?'✓ ':''}{label}<small>{full?'No space in this home':delta?`${delta>0?'+':'−'}${inr(Math.abs(delta))}`:'No price change'}</small></button>})}</fieldset>}
    {steps===QUICK&&home.walls.length>0&&<Designs home={home} edit={edit}/>}
    {steps===QUICK&&home.walls.length>0&&<fieldset className="luxury"><legend>Roof and terrace</legend>
     {[...Object.entries(STYLES).map(([k,label])=>[k,label,home.roof&&(home.roofStyle||'hip')===k,setStyle(home,k)]),...Object.entries(EXTRAS).map(([k,label])=>[k,label,home.roofStyle==='flat'&&!!home.terrace?.[k],toggleExtra(home,k)])].map(([k,label,on,next])=>{const delta=priceHome(next).total-total
      return <button key={k} aria-pressed={!!on} onClick={()=>editAndShow(()=>next,label)}>{on?'✓ ':''}{label}<small>{delta?`${delta>0?'+':'−'}${inr(Math.abs(delta))}`:'No price change'}</small></button>})}</fieldset>}
    {steps===QUICK&&home.walls.length>0&&<Cribs home={home} edit={edit}/>}
    {steps===QUICK&&home.walls.length>0&&<Studio home={home} edit={edit}/>}
    {missed.length>0&&<p role="alert">No room for: {missed.map(t=>CATALOG[t].name).join(', ')}. Not added and not charged.</p>}
   </div>:<><a className="share" target="_blank" rel="noopener" href={'https://wa.me/?text='+encodeURIComponent(`My home design: ${Object.entries(chosen).filter(c=>c[1]).map(([k,v])=>v===true?k:v).join(', ')}. Price ${inr(total)}.`)}>Share with family on WhatsApp</a><Contract/></>}
  <div className="pricebar">
   <div role="status"><strong>Your price {inr(total)}</strong><small>All inclusive · {WARRANTY_YEARS} year warranty · 4 × 25% ({inr(schedule(total)[0].amount)}) over 3 months</small></div>
   <button disabled={!step} onClick={()=>go(step-1)}>Back</button>
   {step<last&&<button className="cta" onClick={()=>go(step+1)}>Next: {titles[step+1]}</button>}
  </div>
 </div>
}
