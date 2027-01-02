import {downloadLog} from './utils/activity.js'
import {SIGNATURE} from './catalog/signature.js'
import {isOn} from './utils/signature.js'
import {picture} from './utils/image.js'
import {useState,useEffect,useRef} from 'react'
import Picked from './components/Picked.jsx'
import {partOf,usedBy,reveals,litBy} from './utils/pick.js'
import {camera,useView} from './store/useView.js'
import {createRoot} from 'react-dom/client'
import Plan from './components/2d/Plan.jsx'
import Scene from './components/3d/Scene.jsx'
import {useHome} from './store/useHome.js'
import {CATALOG,FINISHES,FLOORS,MATERIALS} from './catalog/items.js'
import {assess,toCSV,onLevel,setH,setT} from './utils/geometry.js'
import './style.css'
import Wizard from './components/Wizard.jsx'
import {STEPS} from './utils/wizard.js'
import {priceHome,inr,rateFor} from './utils/pricing.js'
import {STYLES,EXTRAS,setStyle,toggleExtra} from './utils/roof.js'
import Backlog from './components/Backlog.jsx'
import Upgrades from './components/Upgrades.jsx'
import PreReno from './components/PreReno.jsx'
import Viewer from './components/Viewer.jsx'
import {useT} from './utils/i18n.js'
import {Tools,Office} from './components/Extras.jsx'
import India from './components/India.jsx'
import Rooms from './components/Rooms.jsx'
import Gate from './components/Gate.jsx'
import {api,useSession,LOCAL} from './utils/session.js'
import Business from './components/Business.jsx'
import BathStudio from './components/BathStudio.jsx'
import OfficialBrief from './components/OfficialBrief.jsx'
import QuotePDF from './components/QuotePDF.jsx'
import {GROUPS} from './utils/quote.js'
import Drafter from './components/2d/Drafter.jsx'
const save=(name,href)=>Object.assign(document.createElement('a'),{download:name,href}).click()
const file=(name,text)=>save(name,URL.createObjectURL(new Blob([text])))
function App(){
 const t_=useT()
 const staff=useSession(x=>x.user?.role!=='customer'), s=useHome(), {home,selected}=s
 const [tool,setTool]=useState('select'),[sun,setSun]=useState(10),[cutaway,setCut]=useState(true),[chair,setChair]=useState(false),view=useState({zoom:1,find:'',dims:true,labels:true}),[walk,setWalk]=useState(false),[before,setBefore]=useState(false),[note,setNote]=useState(''),[tab,setTab]=useState('Workspace'),[show,setShow]=useState('split'),[max,setMax]=useState(false),[floorVisible,setFloorVisible]=useState(true),[roofVisible,setRoofVisible]=useState(true)
 // A roof or home style is only visible with full walls, so picking one turns the cutaway off.
 const styled=useHome(s=>SIGNATURE.find(x=>(x.roof||x.key==='porte')&&isOn(s.home,x))?.key)
 useEffect(()=>{if(styled)setCut(false)},[styled])
 useEffect(()=>{const esc=e=>e.key==='Escape'&&setMax(false);addEventListener('keydown',esc);return ()=>removeEventListener('keydown',esc)},[])
 const rates=home.biz?.rates||{}, setRates=v=>useHome.setState(st=>({home:{...st.home,biz:{...st.home.biz,rates:v}}})), [v]=view
 setH(home.height||3);setT(home.thickness||.2)
 const issues=[...new Set([0,1,s.level])].flatMap(n=>assess(onLevel(home,n),chair)), price=priceHome(home), rows=price.rows, item=home.items.find(i=>i.id===selected)
 const part=partOf(home,selected,s.part), costs=useRef(), partKey=part?`${selected}|${JSON.stringify(s.part)}`:''
 // Staff jump to the matching cost line, except while editing. Everyone sees the summary card.
 useEffect(()=>{if(!partKey||!staff||tab==='Edit'||s.part?.row||s.part?.ids||s.part?.show)return;setTab('Quote');costs.current.closest('details').open=true
  requestAnimationFrame(()=>costs.current?.querySelector('tr.hit')?.scrollIntoView({behavior:'smooth',block:'center'}))},[partKey])
 // A quotation line was clicked: open the house (or close it, for the roof) and show the 3D view.
 const locate=r=>{s.pick({row:r.key,name:r.name})
  const inside=reveals(home,r.key);if(inside===null)return
  setCut(inside);setWalk(false);setBefore(false);if(show==='plan')setShow('split')
  if(useView.getState().inside){useView.setState({inside:null});camera('reset')}
  const u=usedBy(home,r.key), found=[...u.items,...u.walls,...u.openings.map(o=>home.walls.find(w=>w.id===o.wall))], levels=found.map(x=>x.level||0)
  if(levels.length&&!levels.includes(s.level))useHome.setState({level:levels[0]})
  const layers=Object.fromEntries(u.items.map(i=>[CATALOG[i.type].layer,false]));useHome.setState({hidden:{...s.hidden,...layers}})
  if(innerWidth<=900)document.querySelector('.stage').scrollIntoView({behavior:'smooth'})}
 // Design choices select their newly-created 3D items (or the roof for terrace options).
 useEffect(()=>{const p=s.part;if(!p?.ids&&!p?.show)return
  setCut(!!p.ids);setWalk(false);setBefore(false);if(show==='plan')setShow('split')
  if(useView.getState().inside){useView.setState({inside:null});camera('reset')}
  const found=litBy(home,p)?.items||[],levels=found.map(i=>i.level||0)
  if(levels.length&&!levels.includes(useHome.getState().level))useHome.setState({level:levels[0]})
  const layers=Object.fromEntries(found.map(i=>[CATALOG[i.type].layer,false]));useHome.setState(st=>({hidden:{...st.hidden,...layers}}))
  if(innerWidth<=900)document.querySelector('.stage')?.scrollIntoView({behavior:'smooth'})
 },[s.part])
 const open=h=>{if(!['walls','items','openings'].every(k=>Array.isArray(h[k]))||!h.items.every(i=>CATALOG[i.type])||!h.openings.every(o=>h.walls.some(w=>w.id===o.wall)))throw 0
  s.edit(()=>h)}
 const load=async e=>{try{open(JSON.parse(await e.target.files[0].text()))}catch{alert('That file is not a Home Studio project.')}}
 const server=async put=>{try{const r=await api('project',put?{method:'PUT',headers:{'content-type':'application/json'},body:JSON.stringify(home)}:undefined)
  if(!r.ok)throw 0
  if(!put){const h=await r.json();if(!h)return setNote(LOCAL?'Nothing saved in this browser yet.':'Nothing saved on the server yet.');open(h)}
  setNote(LOCAL?(put?'Saved in this browser.':'Loaded from this browser.'):put?'Saved to server.':'Loaded from server.')}catch{setNote(LOCAL?'Could not use browser storage.':'Server request failed. Check that the API is running.')}}
 const pick=(key,options)=><label>{key}<select value={home[key]} onChange={e=>s.edit(h=>({...h,[key]:e.target.value}))}>{Object.keys(options).map(o=><option key={o}>{o}</option>)}</select></label>
 const group=(title,body,open)=><details className="group" open={open}><summary>{t_(title)}</summary>{body}</details>
 const tabs=['Workspace','Design','Edit','Tools',...(staff?['Quote']:[])]
 return <div className="studio">
  <header className="top"><h1>3D Home Studio</h1>
   <button onClick={s.undo}>{t_('Undo')}</button><button onClick={s.redo}>{t_('Redo')}</button>
   <details className="menu"><summary>File</summary><div><button onClick={downloadLog}>Download activity log</button>
    <button onClick={()=>file('home.json',JSON.stringify(home))}>{t_('Save project')}</button>
    <label>{t_('Open project')}<input type="file" accept=".json" onChange={load}/></label>
    <button onClick={()=>(p=>save(p.download,p.href))(picture(document.querySelector('canvas'),'home'))}>{t_('Save picture')}</button></div></details></header>
  <div className="work">
   <div className={`left${max?' max':''}`}>
    <div className="bar">{tab==='Edit'&&['select','wall','door','window','room'].map(t=><button key={t} aria-pressed={tool===t} onClick={()=>setTool(t)}>{t_(t)}</button>)}
     {item&&<button disabled={!item} onClick={()=>s.place({...item,rot:(item.rot+90)%360})}>{t_('Rotate')}</button>}
     {selected&&<button disabled={!selected} onClick={s.remove}>{t_('Delete')}</button>}
     <span className="seg">{[['split','Both'],['plan','Plan'],['3d','3D']].map(([k,l])=><button key={k} aria-pressed={show===k} onClick={()=>setShow(k)}>{l}</button>)}<button aria-pressed={max} onClick={()=>setMax(!max)}>{max?'Exit full view':'Maximize'}</button></span></div>
    <main className={`stage v-${show} ${v.dims?'':'nodims'} ${v.labels?'':'nolabels'}`}><Plan tool={tool} zoom={v.zoom} feet={v.feet} floorVisible={floorVisible}/><Scene sun={sun} cutaway={cutaway} walk={walk} before={before} roofVisible={roofVisible}/></main>
    <div className="bar"><button aria-pressed={floorVisible} onClick={()=>setFloorVisible(x=>!x)}>{floorVisible?'Hide 2D flooring':'Show 2D flooring'}</button><label>Floor <select value={s.level} onChange={e=>useHome.setState({level:+e.target.value,selected:null})}><option value="0">Ground</option><option value="1">First</option></select></label>
     <label><input type="checkbox" checked={!!home.roof} onChange={e=>{s.edit(h=>({...h,roof:e.target.checked}));setRoofVisible(true);setCut(false)}}/>Roof</label>
     <label className="roof-control">Roof design <select aria-label="Roof design" value={home.roof?(home.roofStyle||'hip'):'none'} onChange={e=>{setCut(false);setRoofVisible(true);setWalk(false);if(e.target.value==='none')s.edit(h=>({...h,roof:false}));else s.edit(h=>setStyle(h,e.target.value))}}><option value="none">No roof</option>{Object.entries(STYLES).map(([k,v])=><option key={k} value={k}>{v}</option>)}</select></label>
     {home.roof&&home.roofStyle==='flat'&&<span className="roof-extras">{Object.entries(EXTRAS).map(([k,v])=><label key={k}><input type="checkbox" checked={!!home.terrace?.[k]} onChange={()=>{setCut(false);setWalk(false);s.edit(h=>toggleExtra(h,k))}}/>{v}</label>)}</span>}
     <button onClick={()=>server(true)}>{LOCAL?'Save in browser':'Save to server'}</button><button onClick={()=>server(false)}>{LOCAL?'Load from browser':'Load from server'}</button><span role="status">{note}</span></div>
   </div>
   <aside className="side">
    <div className="dock"><div><small>Quotation total</small><strong>{inr(price.total)}</strong><small>All inclusive · {Math.round(price.area*10.764).toLocaleString('en-IN')} sq ft · 4 stages</small></div>
     {staff&&<button onClick={()=>{setTab('Quote');setTool('select');setTimeout(()=>document.querySelector('.tabs')?.scrollIntoView({behavior:'smooth'}))}}>Itemised price →</button>}</div>
    <div className="tabs">{tabs.map(t=><button key={t} aria-pressed={tab===t} onClick={()=>{setTab(t);setTool('select')}}>{t}</button>)}</div>
    <Picked part={part} rows={rows}/>
    <div className="pane" hidden={tab!=='Workspace'}>
     <section className="flagship-workspace" aria-label="Unified design workspace">
      <header className="workspace-intro"><div><span className="eyebrow">ONE PROJECT · ONE SOURCE OF TRUTH</span><h2>Design. Draft. Engineer. Estimate. Present.</h2><p>Your 3D model drives the architectural drawings, roof and site infrastructure selections, and live preliminary quotation.</p></div><strong className="workspace-total">{inr(price.total)}<small>Live project estimate</small></strong></header>
      <nav className="workspace-actions" aria-label="Project workflow">
       <button onClick={()=>document.getElementById('drafter-design')?.scrollIntoView({behavior:'smooth',block:'start'})}><span className="action-index">01</span><b>Design & Roof</b><small>Roof profiles · terrace garden · 3D cutaway</small></button>
       <button onClick={()=>document.getElementById('drafter-draw')?.scrollIntoView({behavior:'smooth',block:'start'})}><span className="action-index">02</span><b>Draft & Print</b><small>Floor plans · elevations · sections · A3/A1</small></button>
       <button onClick={()=>document.getElementById('drafter-engineer')?.scrollIntoView({behavior:'smooth',block:'start'})}><span className="action-index">03</span><b>Engineer & Services</b><small>Foundations · tanks · water · gas · power · fibre</small></button>
       <button onClick={()=>document.getElementById('drafter-estimate')?.scrollIntoView({behavior:'smooth',block:'start'})}><span className="action-index">04</span><b>Estimate & RFQ</b><small>Live costs · itemised estimate · contractor CSV</small></button>
      </nav>
      <Drafter setCut={setCut} setShow={setShow} setRoofVisible={setRoofVisible}/>
     </section>
    </div>
    <div className="pane" hidden={tab!=='Design'}><Wizard/></div>
    <div className="pane" hidden={tab!=='Edit'}>
     {group('Furniture and finishes',<><Tools view={view} walk={walk}/>
     <nav className="catalog">{Object.entries(CATALOG).filter(([,c])=>c.name.toLowerCase().includes(v.find.toLowerCase())).map(([k,c])=><button key={k} draggable onDragStart={e=>e.dataTransfer.setData('type',k)}
    title={inr(rates[k]>0?rates[k]:rateFor(k))} onClick={()=>s.place({id:crypto.randomUUID(),type:k,x:2+home.items.length*2%9,z:7,rot:0})}>{c.name}</button>)}
   {['Electrical','Plumbing','HVAC'].map(l=><label key={l}><input type="checkbox" checked={!s.hidden[l]} onChange={()=>useHome.setState({hidden:{...s.hidden,[l]:!s.hidden[l]}})}/>{l}</label>)}
   {item&&!['Electrical','Plumbing','HVAC'].includes(CATALOG[item.type].layer)&&<label>Material<select value={item.mat||''} onChange={e=>s.place({...item,mat:e.target.value})}><option value="">Original</option>{Object.keys(MATERIALS).map(m=><option key={m}>{m}</option>)}</select></label>}
   {pick('finish',FINISHES)}{pick('floor',FLOORS)}</nav></>,true)}
     {group('View options',<div className="bar">
      <label><input type="checkbox" checked={walk} onChange={e=>{setWalk(e.target.checked);if(e.target.checked){setCut(false);setShow('3d')}}}/>Walk (click view, W A S D, Esc)</label>
      <label><input type="checkbox" checked={cutaway} onChange={e=>setCut(e.target.checked)}/>Cutaway walls</label>
      <label>Plan presentation <select aria-label="Plan presentation" value={v.planStyle||'vintage'} onChange={e=>useView.setState({planStyle:e.target.value})}><option value="vintage">Vintage rendered</option><option value="luxury">Luxury parchment</option><option value="blueprint">Technical blueprint</option></select></label>
      <button onClick={()=>{setCut(true);setWalk(false);setShow('3d');useView.setState({inside:''});camera('top')}}>Dollhouse cutaway</button>
      <label>Sun {sun}:00<input type="range" min="6" max="18" value={sun} onChange={e=>setSun(+e.target.value)}/></label>
      <button onClick={()=>useHome.setState({baseline:home})}>Set as existing house</button>
      <label><input type="checkbox" disabled={!s.baseline} checked={before} onChange={e=>setBefore(e.target.checked)}/>Show existing in 3D</label>
      <label><input type="checkbox" checked={chair} onChange={e=>setChair(e.target.checked)}/>Wheelchair user</label></div>)}
     {group(`${t_('Comfort checks')} (${issues.length})`,<section><div><h2>Comfort checks</h2>
    <p>Indicative only. Accessibility and structural changes need professional review.</p>
    {issues.length?issues.map((x,n)=><button className={x.level} key={n} onClick={()=>s.select(x.id)}>{x.level}: {x.text}</button>):<p>No problems found by these checks.</p>}</div></section>)}
    </div>
    <div className="pane" hidden={tab!=='Tools'}>
     {group('All design options',<Wizard steps={STEPS} review={false}/>)}
     {group('Rooms and layout',<Rooms/>)}
    {group('Bathroom studio',<BathStudio/>)}
     {group('Mini-Drafter · 3D to 2D',<button className="workspace-open" onClick={()=>setTab('Workspace')}>Open unified Design · Draft · Engineer · Estimate workspace</button>,true)}
     {group('Vastu, export and share',<India view={view}/>)}
     {group('More design options',<Backlog/>)}
     {group('Inspection, upgrades and AR',<div className="bar"><PreReno/><Upgrades/></div>)}
    </div>
    {staff&&<div className="pane" hidden={tab!=='Quote'}>
     {group('Quotation document',<QuotePDF/>,true)}
     {group('Materials and cost',<section>{staff&&<div><h2>Materials and cost</h2>
    <button onClick={()=>setRates({})}>Reset to price book</button>
    <button onClick={()=>file('bom.csv',toCSV(rows))}>Export CSV</button>
    <table className="costs" ref={costs}>{(left=>GROUPS.map(([title,test])=>{const list=left.filter(r=>test(r.key));left=left.filter(r=>!test(r.key))
     return list.length>0&&<tbody key={title}><tr className="grp"><th colSpan="3">{title}</th><th>{inr(list.reduce((n,r)=>n+r.amount,0))}</th></tr>{list.map(r=><tr key={r.key} className={part?.keys.includes(r.key)?'hit':undefined} onClick={e=>e.target.tagName!=='INPUT'&&locate(r)}><td><button className="locate" aria-label={`Show ${r.name} in 3D`}>{r.name}</button></td><td>{r.qty} {r.unit}</td>
     <td><input aria-label={`Rate for ${r.name}`} type="number" placeholder={r.rate} value={rates[r.key]??''} onChange={e=>setRates({...rates,[r.key]:e.target.value})}/></td>
     <td>{inr(r.amount)}</td></tr>)}</tbody>}))(rows)}</table>
    <strong>Items {inr(price.subtotal)} + fees and GST = total {inr(price.total)}</strong></div>}</section>,true)}
     {group('Official budget brief',<OfficialBrief unitCost={price.total}/>)}
     {group('Business',<Business rows={rows} grand={price.total}/>)}
     {group('Office',<Office/>)}
    </div>}
   </aside>
  </div>
 </div>
}
createRoot(document.getElementById('root')).render(location.hash.startsWith('#view=')?<Viewer/>:<Gate><App/></Gate>)
// IN-196: installable and usable offline once loaded.
if(import.meta.env.PROD&&'serviceWorker' in navigator)navigator.serviceWorker.register('/sw.js').catch(()=>{})
