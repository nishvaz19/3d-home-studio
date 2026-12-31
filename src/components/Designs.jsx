import {SIGNATURE} from '../catalog/signature.js'
import {isOn,toggleDesign} from '../utils/signature.js'
import {inr} from '../utils/pricing.js'
export default function Designs({home,edit}){
 return <fieldset className="luxury"><legend>Signature designs · 70 gallery references</legend><p className="hint">Choose a reference-matched 3D component. Each selection adds editable geometry to the estate and a line to the design quote.</p>
  {[...new Set(SIGNATURE.map(s=>s.group||'Signature'))].map(g=><details key={g} open={g==='Home styles'}><summary>{g}</summary>
  {SIGNATURE.filter(s=>(s.group||'Signature')===g).map(s=>{const on=isOn(home,s)
   return <button key={s.key} aria-pressed={on} onClick={()=>edit(h=>toggleDesign(h,s))}>
    {s.img&&<img src={`/designs/${s.img}.webp`} alt="" loading="lazy" style={{width:'100%',height:84,objectFit:'cover',borderRadius:6}}/>}
    {on?'✓ ':''}{s.name}<small>{inr(s.rate)} + fees and GST{s.note&&`. ${s.note}`}</small></button>})}
  </details>)}
 </fieldset>
}
