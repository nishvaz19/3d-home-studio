import {picture} from '../utils/image.js'
import {CRIBS} from '../catalog/cribs.js'
import {cribs} from '../utils/cribs.js'
import {editAndShow} from '../utils/spotlight.js'
import {priceHome,inr} from '../utils/pricing.js'
const save=(name,href)=>Object.assign(document.createElement('a'),{download:name,href}).click()
const snapshot=()=>{const c=document.querySelector('canvas');if(c){const p=picture(c,'my-crib');save(p.download,p.href)}}
const present=()=>{document.body.classList.add('present');setTimeout(()=>addEventListener('dblclick',()=>document.body.classList.remove('present'),{once:true}))}
const scope=(keys,missed)=>save('scope-of-work.csv','data:text/csv;charset=utf-8,'+encodeURIComponent(['Trade,Item,Width m,Depth m,Height m,Rate INR before fees',...CRIBS.filter(c=>keys.includes(c[0])&&!missed.includes(c[0])).map(([,n,g,r,,w,d,h])=>[g,n,w,d,h,r].join(','))].join('\n')))
export default function Cribs({home,edit}){
 const keys=home.wizard?.cribs||[], missed=home.wizard?.cribsMissed||[], party=!!home.wizard?.party
 const set=(next,name='Cribs features')=>editAndShow(h=>cribs(h,next),name)
 return <fieldset className="luxury"><legend>Cribs mode · flex score {Math.round((keys.length-missed.length)/CRIBS.length*100)}%</legend>
  <button onClick={()=>set(keys.length===CRIBS.length?[]:CRIBS.map(c=>c[0]))}>{keys.length===CRIBS.length?'Remove all':'Go full Cribs'}<small>{CRIBS.length} features</small></button>
  <button aria-pressed={party} onClick={()=>edit(h=>({...h,wizard:{...h.wizard,party:!party}}))}>Party mode<small>Colour lights</small></button>
  <button aria-pressed={!!home.wizard?.drone} onClick={()=>edit(h=>({...h,wizard:{...h.wizard,drone:!h.wizard?.drone}}))}>Drone tour<small>Circle the estate</small></button>
  <button onClick={present}>Presentation<small>Double-tap to exit</small></button>
  <button onClick={snapshot}>Save snapshot<small>Picture of the 3D view</small></button>
  <button disabled={!keys.length} onClick={()=>scope(keys,missed)}>Scope of work<small>CSV for contractors</small></button>
  {[...new Set(CRIBS.map(c=>c[2]))].map(g=><details key={g}><summary>{g}</summary>{CRIBS.filter(c=>c[2]===g).map(([k,name,,rate])=>{const on=keys.includes(k)
   return <button key={k} aria-pressed={on} onClick={()=>set(on?keys.filter(x=>x!==k):[...keys,k],name)}>{on?'✓ ':''}{name}<small>{on&&missed.includes(k)?'No space indoors, not charged':inr(rate)+' + fees and GST'}</small></button>})}</details>)}
 </fieldset>
}
