import {useEffect,useState} from 'react'
import {useHome} from '../store/useHome.js'
import {CATALOG} from '../catalog/items.js'
import {onLevel,bounds} from '../utils/geometry.js'
import {priceHome} from '../utils/pricing.js'
import {schedule} from '../utils/payment.js'
export function Tools({view:[v,set],walk}){
 const {home,selected,level,edit,undo,redo,remove,select}=useHome()
 const item=home.items.find(i=>i.id===selected), here=i=>(i.level||0)===level
 const change=fn=>edit(h=>({...h,items:fn(h.items)}))
 const move=patch=>!item?.locked&&change(a=>a.map(i=>i.id===selected?{...i,...patch}:i))
 const duplicate=()=>item&&change(a=>[...a,{...item,id:crypto.randomUUID(),x:item.x+.5,z:item.z+.5}])
 useEffect(()=>{const key=e=>{
  if(walk||/INPUT|SELECT|TEXTAREA/.test(e.target.tagName))return
  const k=e.key.toLowerCase(), mod=e.ctrlKey||e.metaKey
  const nudge={arrowleft:['x',-.1],arrowright:['x',.1],arrowup:['z',-.1],arrowdown:['z',.1]}[k]
  if(mod&&k==='z')undo(); else if(mod&&k==='y')redo(); else if(mod&&k==='d')duplicate()
  else if(k==='delete'&&selected)remove(); else if(k==='escape')select(null)
  else if(k==='r'&&item)move({rot:(item.rot+90)%360})
  else if(nudge&&item)move({[nudge[0]]:+(item[nudge[0]]+nudge[1]).toFixed(2)})
  else return
  e.preventDefault()}
  addEventListener('keydown',key);return ()=>removeEventListener('keydown',key)})
 return <div className="bar">
  <input aria-label="Search catalogue" placeholder="Search catalogue" value={v.find} onChange={e=>set({...v,find:e.target.value})}/>
  <button disabled={!item} onClick={duplicate}>Duplicate</button>
  <button onClick={()=>change(a=>[...a,...a.filter(here).map(i=>({...i,id:crypto.randomUUID(),level:1-level}))])}>Copy furniture to other floor</button>
  <button onClick={()=>change(a=>a.filter(i=>!here(i)))}>Clear floor furniture</button>
  <button onClick={()=>set({...v,zoom:Math.min(3,v.zoom*1.25)})}>Zoom in</button>
  <button onClick={()=>set({...v,zoom:Math.max(.5,v.zoom/1.25)})}>Zoom out</button>
  {['dims','labels'].map(k=><label key={k}><input type="checkbox" checked={v[k]} onChange={()=>set({...v,[k]:!v[k]})}/>{k==='dims'?'Dimensions':'Item names'}</label>)}
  <button onClick={()=>document.body.classList.toggle('dark')}>Dark mode</button>
  <button onClick={()=>print()}>Print</button>
  <span>Keys: R rotate, arrows nudge, Ctrl+D duplicate, Delete, Ctrl+Z, Ctrl+Y</span></div>
}
const KINDS=['Milestone','Site visit','Change request','Defect','Payment received','Warranty','Service request','Approval']
export function Office(){
 const {home,edit}=useHome(), biz=home.biz||{}, records=biz.records||[], rates=biz.costing||{}
 const [f,setF]=useState({kind:KINDS[0],text:'',date:'',amount:''})
 const set=patch=>edit(h=>({...h,biz:{...h.biz,...patch}}))
 const c=priceHome(home), inr=n=>'₹'+Math.round(n).toLocaleString('en-IN')
 const sqft=[0,1].reduce((n,l)=>{const b=bounds(onLevel(home,l).walls);return b?n+(b.x2-b.x1)*(b.z2-b.z1)*10.764:n},0)
 const paid=schedule(c.total,home.contract?.start).filter(p=>home.contract?.paid?.[p.no]).reduce((n,p)=>n+p.amount,0)
 const csv=()=>{const q=x=>`"${String(x??'').replace(/^[=+\-@]/,"'$&").replaceAll('"','""')}"`
  Object.assign(document.createElement('a'),{download:'records.csv',href:URL.createObjectURL(new Blob([records.map(r=>[r.kind,r.date,r.text,r.amount,r.done?'Done':'Open'].map(q).join(',')).join('\n')]))}).click()}
 const num=(k,label)=><label key={k}>{label}<input type="number" min="0" style={{width:90}} value={rates[k]??''} onChange={e=>set({costing:{...rates,[k]:e.target.value}})}/></label>
 return <section>
  <div><h2>Project estimate</h2>
   <p>{[['discount','Discount %'],['budget','Budget ₹']].map(([k,l])=>num(k,l+' '))}</p>
   <p>Items {inr(c.subtotal)}, discount {inr(c.discount)}, fees {inr(c.design+c.contingency)}, GST {inr(c.gst)}. <strong>Total {inr(c.total)}</strong></p>
   <p>{sqft?`${inr(c.total/sqft)} per sq ft of plan area.`:''} {rates.budget?`${c.total>rates.budget?'Over':'Under'} budget by ${inr(Math.abs(rates.budget-c.total))}.`:''}</p>
   <p>Received {inr(paid)}, outstanding {inr(Math.max(0,c.total-paid))}.</p></div>
  <div><h2>Site records</h2>
   <select aria-label="Record type" value={f.kind} onChange={e=>setF({...f,kind:e.target.value})}>{KINDS.map(k=><option key={k}>{k}</option>)}</select>
   {['text','date','amount'].map(k=><input key={k} aria-label={k} placeholder={k} type={k==='date'?'date':k==='amount'?'number':'text'} value={f[k]} onChange={e=>setF({...f,[k]:e.target.value})}/>)}
   <button disabled={!f.text.trim()} onClick={()=>{set({records:[...records,{...f,id:crypto.randomUUID()}]});setF({...f,text:'',amount:''})}}>Add record</button>
   <button disabled={!records.length} onClick={csv}>Export records</button>
   <table><tbody>{records.map(r=><tr key={r.id}><td>{r.kind}</td><td>{r.text}</td><td>{r.date}</td><td>{r.amount&&inr(+r.amount)}</td>
    <td><label><input type="checkbox" checked={!!r.done} onChange={()=>set({records:records.map(x=>x.id===r.id?{...x,done:!x.done}:x)})}/>Done</label></td></tr>)}</tbody></table></div>
 </section>
}
