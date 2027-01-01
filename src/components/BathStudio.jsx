import {useHome} from '../store/useHome.js'
import {BATH_LIST,BATH_GROUPS,BATH_TILES} from '../catalog/bath.js'
import {isBath,tilePanels,tileArea} from '../utils/bathTiles.js'
import {rateFor,inr} from '../utils/pricing.js'
export default function BathStudio(){
 const {home,level,edit,place}=useHome(), rooms=(home.rooms||[]).filter(r=>(r.level||0)===level&&isBath(r.name))
 if(!rooms.length)return <p>Label a room “Bath” or “Toilet” on this floor to choose its tiles and fittings.</p>
 return <>{rooms.map(room=>{
  const t=home.bathTiles?.[room.id], set=p=>edit(h=>({...h,bathTiles:{...h.bathTiles,[room.id]:{tile:'gloss_white',height:2.1,...h.bathTiles?.[room.id],...p}}}))
  const area=t?tileArea(tilePanels(home,room,t.height)):0
  return <section key={room.id}><div><h2>{room.name}</h2>
   <p><label>Wall tile <select value={t?.tile||''} onChange={e=>e.target.value?set({tile:e.target.value}):edit(h=>{const {[room.id]:gone,...rest}=h.bathTiles||{};return {...h,bathTiles:rest}})}>
     <option value="">Painted walls</option>{Object.entries(BATH_TILES).map(([k,v])=><option key={k} value={k}>{v.name} · {inr(v.rate)}/m²</option>)}</select></label>
    <label>Tile height <select disabled={!t} value={t?.height||2.1} onChange={e=>set({height:+e.target.value})}>{[[1.2,'Half, 1.2 m'],[2.1,'Door height, 2.1 m'],[home.height||3,'Full height']].map(([v,l])=><option key={l} value={v}>{l}</option>)}</select></label>
    {t&&<span>{area?`${area.toFixed(1)} m² before 10% wastage`:'Walls do not enclose this room'}</span>}</p>
   {BATH_GROUPS.map(g=><div key={g} className="bar"><strong>{g}</strong>{BATH_LIST.filter(i=>i.group===g).map(i=>
    <button key={i.key} onClick={()=>place({id:crypto.randomUUID(),type:i.key,x:room.x,z:room.z,rot:0})}>Add {i.name} · {inr(home.biz?.rates?.[i.key]>0?+home.biz.rates[i.key]:rateFor(i.key))}</button>)}</div>)}
  </div></section>})}</>
}
