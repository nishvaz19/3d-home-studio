import {useState} from 'react'
import QRCode from 'qrcode'
import {useHome} from '../store/useHome.js'
import {useView,setView,camera} from '../store/useView.js'
import {CATALOG} from '../catalog/items.js'
import {CITIES} from '../utils/sun.js'
import {LANGS} from '../utils/i18n.js'
import {PRESETS,kitchen,terrace} from '../utils/presets.js'
import {editAndShow} from '../utils/spotlight.js'
import {indiaChecks} from '../utils/indiaChecks.js'
import {viewLink} from '../utils/share.js'
import {roomAt} from '../utils/rooms.js'
import {onLevel,editOpening,len} from '../utils/geometry.js'

// IN-198 words used locally for the same rooms and fittings
const TERMS={
 North:{'Pooja room':'Mandir',Verandah:'Baramda',Courtyard:'Aangan',Loft:'Duchhatti',Sunshade:'Chhajja',Sitting:'Baithak'},
 West:{'Pooja room':'Devghar',Verandah:'Osari',Courtyard:'Angan',Loft:'Maal',Sunshade:'Chajja',Sitting:'Diwankhana'},
 South:{'Pooja room':'Pooja arai',Verandah:'Thinnai',Courtyard:'Mutram',Loft:'Paran',Sunshade:'Sunshade',Sitting:'Koodam'},
 East:{'Pooja room':'Thakur ghar',Verandah:'Baranda',Courtyard:'Uthon',Loft:'Chilekotha',Sunshade:'Karnish',Sitting:'Boithak khana'}
}
// Width and position of one door or window. Committed on Enter or on leaving the field.
function OpeningSize({o,name}){
 const {home,edit}=useHome(), [error,setError]=useState(''), w=home.walls.find(w=>w.id===o.wall)
 if(!w)return null
 const field=(key,label,value)=>{const shown=value.toFixed(2)
  const commit=e=>{if(e.target.value===shown)return setError('')
   const r=editOpening(home,o.id,{[key]:e.target.value===''?NaN:Number(e.target.value)});setError(r.error||'')
   if(r.home)edit(()=>r.home);else e.target.value=shown}
  return <label>{label} <input key={shown} type="number" step=".05" defaultValue={shown} aria-label={`${name} ${label.toLowerCase()}`} onBlur={commit} onKeyDown={e=>e.key==='Enter'&&commit(e)}/></label>}
 return <span>{field('width','Width (m)',o.width)}{field('at','Position (m)',o.t*len(w))}{error&&<em role="alert">{error}</em>}</span>
}
export default function Backlog(){
 const {home,selected,level,edit,select}=useHome(), v=useView(), [link,setLink]=useState(''), [qr,setQr]=useState(''), [note,setNote]=useState('')
 const item=home.items.find(i=>i.id===selected), h=onLevel(home,level), checks=indiaChecks(home,level)
 const patch=(id,p)=>edit(x=>({...x,openings:x.openings.map(o=>o.id===id?{...o,...p}:o)}))
 const share=async()=>{const url=await viewLink(home);setLink(url);setNote('');try{await navigator.clipboard.writeText(url);setNote('Link copied.')}catch{}
  try{setQr(await QRCode.toDataURL(url,{errorCorrectionLevel:'L',width:320}))}catch{setQr('');setNote('Design is too large for a QR code. Use the link.')}}
 // IN-121 fans and IN-055 pendants jump to the middle of their room.
 const centreCeiling=()=>edit(x=>({...x,items:x.items.map(i=>{if(!['fan','chandelier','pendant','light'].includes(i.type)||i.locked||(i.level||0)!==level)return i
  const f=roomAt(h.walls,i.x,i.z);return f?{...i,x:+f.x.toFixed(2),z:+f.z.toFixed(2)}:i})}))
 // IN-165: press Start group, click the other items, then Finish group.
 const finish=()=>{const ids=new Set([...v.grouping,selected].filter(Boolean)), g=crypto.randomUUID();edit(x=>({...x,items:x.items.map(i=>ids.has(i.id)?{...i,group:g}:i)}));setView({grouping:null})}
 const pick=(label,value,onChange,options)=><label>{label} <select aria-label={label} value={value} onChange={e=>onChange(e.target.value)}>{options.map(([val,text])=><option key={val} value={val}>{text}</option>)}</select></label>
 return <>
  {!v.onboarded&&<div className="bar" role="note"><span>Start here: 1. Pick a layout or draw walls. 2. Click a catalogue item to add it. 3. Drag to place. 4. Check the advice below.</span><button onClick={()=>setView({onboarded:true})}>Got it</button></div>}
  <div className="bar">
   {['in','out','left','right','top','reset'].map(c=><button key={c} onClick={()=>camera(c)}>{{in:'3D zoom in',out:'3D zoom out',left:'Turn left',right:'Turn right',top:'Top view',reset:'Reset view'}[c]}</button>)}
   <label><input type="checkbox" checked={v.explode} onChange={e=>setView({explode:e.target.checked})}/>Exploded floors</label>
   <label><input type="checkbox" checked={v.low} onChange={e=>setView({low:e.target.checked})}/>Low graphics</label>
   {pick('City sun',v.city,city=>setView({city}),[['','Simple'],...Object.keys(CITIES).map(c=>[c,c])])}
   {v.city&&pick('Month',v.month,m=>setView({month:+m}),'Jan Feb Mar Apr May Jun Jul Aug Sep Oct Nov Dec'.split(' ').map((m,i)=>[i+1,m]))}
   {pick('Lighting scene',v.scene,scene=>setView({scene}),[['','Daylight'],...['Morning sun','Warm evening','Diwali festival','Night mood'].map(x=>[x,x])])}
   <button onClick={()=>document.body.classList.toggle('blueprint')}>Contractor blueprint</button>
   {pick('Language',v.lang,lang=>setView({lang}),Object.entries(LANGS))}</div>
  <div className="bar">
   {pick('Preset','',name=>{if(name&&confirm('Replace the current design with this preset?'))edit(x=>({...x,walls:[],openings:[],court:null,height:3,...PRESETS[name]()}))},[['','Choose'],...Object.keys(PRESETS).map(k=>[k,k])])}
   {pick('Kitchen layout','',k=>k&&editAndShow(x=>kitchen(x,k),'Kitchen layout'),[['','Choose'],['straight','Straight'],['l','L shape'],['u','U shape'],['parallel','Parallel']])}
   <button onClick={()=>editAndShow(terrace,'Terrace garden')}>Add terrace garden</button>
   {pick('Wall thickness',home.thickness||.2,t=>edit(x=>({...x,thickness:+t})),[[.115,'115 mm'],[.15,'150 mm'],[.2,'200 mm'],[.23,'230 mm']])}
   <label><input type="checkbox" checked={!!home.chhajja} onChange={e=>edit(x=>({...x,chhajja:e.target.checked}))}/>Chhajja</label>
   <button onClick={centreCeiling}>Centre fans and lights</button>
   {v.grouping?<button onClick={finish}>Finish group ({v.grouping.length})</button>:<button disabled={!item} onClick={()=>setView({grouping:[selected]})}>Start group</button>}
   <button disabled={!item?.group} onClick={()=>edit(x=>({...x,items:x.items.map(i=>i.group===item.group?{...i,group:undefined}:i)}))}>Ungroup</button></div>
  <div className="bar">
   <button onClick={share}>Client view link and QR</button><button onClick={()=>camera('panorama')}>360° panorama</button><button onClick={()=>camera('glb')}>Export 3D (GLB)</button>
   <span role="status">{note}</span>{link&&<input aria-label="Client view link" readOnly value={link} onFocus={e=>e.target.select()}/>}{qr&&<img src={qr} alt="QR code for the client view" width="160" height="160"/>}</div>
  <div className="bar">
   <label><input type="checkbox" checked={v.diagonal} onChange={e=>setView({diagonal:e.target.checked})}/>45° walls</label>
   <label><input type="checkbox" checked={v.guides} onChange={e=>setView({guides:e.target.checked})}/>Clearance guides</label>
   <label><input type="checkbox" checked={v.grills} onChange={e=>setView({grills:e.target.checked})}/>Verandah grills</label>
   {pick('Regional terms',v.region,region=>setView({region}),Object.keys(TERMS).map(k=>[k,k]))}
   <details><summary>Glossary</summary>{Object.entries(TERMS[v.region]).map(([k,t])=><div key={k}>{k}: {t}</div>)}</details></div>
  <section><div><h2>Doors and windows</h2>
    {h.openings.map((o,i)=><div key={o.id}><strong>{o.kind} {i+1}</strong>{' '}
     {o.kind==='door'?<>{pick(`Door ${i+1} design`,o.style||'',style=>patch(o.id,{style}),[['','Open'],['teak','Teak with brass studs'],['panelled','Panelled'],['carved','Carved'],['jaali','Jaali'],['mesh','Sliding mesh']])}
       {pick(`Door ${i+1} motif`,o.motif||'',motif=>patch(o.id,{motif}),[['','None'],['om','Om'],['swastik','Swastik'],['lotus','Lotus'],['sun','Sun']])}
       <label><input type="checkbox" checked={!!o.brass} onChange={e=>patch(o.id,{brass:e.target.checked})}/>Brass strip</label>
       <label><input type="checkbox" checked={!!o.step} onChange={e=>patch(o.id,{step:e.target.checked})}/>Threshold step</label></>
      :<button onClick={()=>patch(o.id,{width:1.2,height:.9,sill:1.05,hatch:true})}>{o.hatch?'Pass-through hatch':'Make pass-through hatch'}</button>}
       <OpeningSize o={o} name={`${o.kind} ${i+1}`}/></div>)}</div>
   <div><h2>Indian home advice</h2><p>Indicative only.</p>
    {checks.length?checks.map((c,i)=><button key={i} onClick={()=>CATALOG[home.items.find(x=>x.id===c.id)?.type]&&select(c.id)}>{c.req}: {c.text}</button>):<p>No advice for this floor.</p>}</div></section></>
}
