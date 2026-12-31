// The clicked component's lines in the live quotation.
import {useHome} from '../store/useHome.js'
import {partOf} from '../utils/pick.js'
import {inr} from '../utils/pricing.js'
export default function Picked({part,rows}){
 if(!part)return null
 const lines=rows.filter(r=>part.keys.includes(r.key))
 return <div className="picked" role="status" aria-label="Selected component">
  <button aria-label="Clear selection" onClick={()=>useHome.getState().select(null)}>×</button>
  <strong>{part.name}</strong>
  {lines.length?<ul>{lines.map(r=>{const own=part.own[r.key]
   return <li key={r.key}><span>{r.name}<small>{own?`This one: ${+own.toFixed(2)} ${r.unit}, ${inr(own*r.rate)}`:`${r.qty} ${r.unit}`}</small></span><b>{inr(r.amount)}<small>whole home</small></b></li>})}</ul>
  :<p>Not priced separately in this quotation.</p>}
 </div>
}
