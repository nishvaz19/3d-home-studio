import {useEffect,useState} from 'react'
import {CRIBS} from '../catalog/cribs.js'
import {cribs} from '../utils/cribs.js'
import {priceHome,inr} from '../utils/pricing.js'
import {useStudio} from '../store/useStudio.js'
const PACKS={'Malibu Modernist':['lime','teak_plank',['infinity_pool','fire_pit','glass_pocket_doors','outdoor_sofa_set','grand_piano']],
 'Miami Vice Glam':['ivory','terrazzo',['infinity_pool','swim_bar','neon_sign_wall','dj_booth','hypercar']],
 'Vegas Penthouse':['sage','makrana_white',['poker_table','bar_counter','crystal_chandelier','arcade','helipad']],
 'Beverly Hills Estate':['ivory','makrana_white',['formal_french_garden','motor_court_fountain','theatre_row','wine_vault','tennis_court']],
 'Hacienda del Sol':['ivory','jaisalmer',['formal_french_garden','motor_court_fountain','infinity_pool','outdoor_sofa_set','fire_pit']],
 'Mediterranean Heritage':['lime','teak_plank',['glass_pocket_doors','outdoor_sofa_set','infinity_pool','crystal_chandelier','fire_pit']],
 'French Country Estate':['ivory','makrana_white',['formal_french_garden','crystal_chandelier','grand_piano','wine_vault','outdoor_sofa_set']],
 'English Manor':['sage','teak_plank',['formal_french_garden','motor_court_fountain','grand_piano','wine_vault','fire_pit']]}
const names=keys=>CRIBS.filter(c=>keys.includes(c[0]))
// Printable pitch deck: the current 3D view plus the chosen features. The browser's print dialog saves it as PDF.
function pitch(home,keys){
 const w=open('','_blank');if(!w)return alert('Allow pop-ups to create the pitch deck.')
 const d=w.document, el=(tag,text)=>d.body.appendChild(Object.assign(d.createElement(tag),{textContent:text||''}))
 d.title='Pitch deck';d.body.style.fontFamily='system-ui'
 el('h1',home.wizard?.monogram||'Your dream home')
 const shot=document.querySelector('canvas')?.toDataURL('image/webp',.9)
 el('h2',`Estimate ${inr(priceHome(home).total)}`)
 for(const c of names(keys))el('p',`${c[2]}: ${c[1]}`)
 if(shot){const img=el('img');img.style.width='100%';img.onload=()=>w.print();img.src=shot}else w.print()
}
export default function Studio({home,edit}){
 const keys=home.wizard?.cribs||[], {setModel}=useStudio(), [fx,setFx]=useState({code:'USD',rate:''})
 useEffect(()=>{const shared=new URLSearchParams(location.hash.slice(1)).get('crib')
  if(shared&&confirm('Add the shared Cribs features to this home?'))edit(h=>cribs(h,shared.split(',')))
  if(shared)history.replaceState(null,'',location.pathname+location.search)},[])
 const share=()=>{const url=location.origin+location.pathname+'#crib='+keys.join(',')
  navigator.clipboard?.writeText(url).then(()=>alert('Link copied. It shares the feature list, not the floor plan.'),()=>prompt('Copy this link',url))}
 return <details className="studio-tools"><summary>Style packs and client tools</summary>
  {Object.entries(PACKS).map(([name,[finish,floor,list]])=><button key={name} onClick={()=>edit(h=>cribs({...h,finish,floor},list))}>{name}<small>Replaces your Cribs picks</small></button>)}
  <button onClick={()=>pitch(home,keys)}>PDF pitch deck<small>Opens the print dialog</small></button>
  <button disabled={!keys.length} onClick={share}>Share feature list<small>Copies a link</small></button>
  <label>Monogram<input maxLength="30" value={home.wizard?.monogram||''} onChange={e=>edit(h=>({...h,wizard:{...h.wizard,monogram:e.target.value}}))}/></label>
  <label>Currency<input maxLength="3" value={fx.code} onChange={e=>setFx({...fx,code:e.target.value.toUpperCase()})}/></label>
  <label>₹ per 1 {fx.code} (enter today’s rate)<input type="number" min="0" value={fx.rate} onChange={e=>setFx({...fx,rate:e.target.value})}/></label>
  {fx.rate>0&&<p>About {fx.code} {Math.round(priceHome(home).total/fx.rate).toLocaleString('en-US')}</p>}
  <label>Add your own 3D model (.glb, this visit only)<input type="file" accept=".glb" onChange={e=>{const f=e.target.files[0];setModel(f?URL.createObjectURL(f):null)}}/></label>
 </details>
}
