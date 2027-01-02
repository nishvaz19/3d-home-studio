import {useState} from 'react'
import {budgetBrief} from '../utils/budgetBrief.js'
import {inr} from '../utils/pricing.js'
const FIELDS=[['units','Number of homes',100],['external','Site and external works %',12],['escalation','Escalation % per year',6],['years','Programme years',2]]
const NOTE='Order-of-magnitude estimate for early budget discussion only (range -20% / +30%). Based on placeholder rates, not market quotations or a tender. Excludes land, finance, off-site infrastructure and statutory levies not in the price book. Tax on external works and escalation to be confirmed. A qualified quantity surveyor must verify before any sanction.'
export default function OfficialBrief({unitCost}){
 const [v,set]=useState(Object.fromEntries(FIELDS.map(f=>[f[0],f[2]])))
 const b=budgetBrief(unitCost,v)
 const lines=[[`Homes (${b.units} × ${inr(unitCost)})`,b.homes],['Site and external works',b.works],['Escalation',b.rise],['Expected budget',b.expected],['Low',b.low],['High',b.high]]
 const save=()=>{const a=document.createElement('a');a.href=URL.createObjectURL(new Blob([['PRE-PROJECT BUDGET BRIEF',new Date().toISOString().slice(0,10),...lines.map(([k,x])=>`${k}: ${inr(x)}`),'',NOTE].join('\n')],{type:'text/plain'}));a.download='budget-brief.txt';a.click();URL.revokeObjectURL(a.href)}
 return <section aria-label="Official budget brief">
  {FIELDS.map(([k,label])=><label key={k}>{label} <input type="number" min="0" value={v[k]} onChange={e=>set({...v,[k]:e.target.value})}/></label>)}
  <table className="costs"><tbody>{lines.map(([k,x])=><tr key={k}><td>{k}</td><td>{inr(x)}</td></tr>)}</tbody></table>
  <p><small>{NOTE}</small></p><button onClick={save}>Download brief</button>
 </section>
}
