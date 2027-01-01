// The ONE price source. The wizard, the 3D price bar, the bill and every document call priceHome().
// The rates are placeholders, not market quotations. Staff can override any rate in the materials table.
import {SIGNATURE} from '../catalog/signature.js'
import {CRIBS} from '../catalog/cribs.js'
import {CATALOG} from '../catalog/items.js'
import {PR,relevant} from '../catalog/prereno.js'
import {SPECS,doubleArea} from './upgrades.js'
import {bom,bounds,setH,setT,H,T} from './geometry.js'
import {parseRoute,routeLength} from './siteRoutes.js'
import {roofZones} from './roof.js'
import {BATH_LIST,BATH_TILES} from '../catalog/bath.js'
import {tiledRooms,tilePanels,tileArea} from './bathTiles.js'

export const FEES={design:5,contingency:5,gst:18}
export const WARRANTY_YEARS=1
// Installed rates (material, delivery, labour and fitting), rupees per unit.
const BASE={parapet:1400,terrace_garden:2600,terrace_pergola:65000,terrace_solar:180000,terrace_tank:18000,masonry:1500,roof:1800,roof_zone:1950,skirting:180,door_hardware:2500,window_grill:2200,wiring_point:900,plumbing_point:1800,door:18000,window:12000,
 foundation:4500,foundation_strip:14500,foundation_raft:18500,foundation_piles:32000,underground_tank:95000,fire_tank:125000,septic_system:85000,stp_system:425000,holding_tank:110000,rainwater_system:65000,stormwater_drain:850,water_main:950,gas_main:1250,electrical_duct:850,fibre_duct:420,sewer_main:1150,structure:5500,services:1200,site:250,approvals:25000,
 door_teak:45000,door_carved:22000,door_jaali:15000,door_panelled:8000,door_mesh:9000,door_grill:28000,brass_strip:2500,threshold_step:3500,
 bed:35000,sofa:40000,table:25000,wardrobe:45000,counter:30000,fridge:32000,wc:9000,basin:6000,desk:14000,
 king_storage_bed:55000,six_seater_dining:42000,eight_seater_dining:60000,twelve_seater_dining:95000,l_sectional_sofa:75000,loft_wardrobe:68000,
 wall_mandir:9000,teak_mandir:38000,marble_mandir:65000,gopuram_mandir:58000,jaali_mandir:30000,mandir:28000,
 auto_cupboard:65000,hotcold_sink:22000,built_oven:38000,purifier:16000,iot_fridge:145000,smart_tv:95000,pool_table:60000,cassette_ac:85000,
 jhula_swing:32000,diwan:22000,pergola:45000,gazebo:90000,overhead_tank:18000,washer_dryer_stack:68000,washing_machine:28000,
 glass_slider:42000,mezzanine:85000,skylight:24000,powder_room:65000,stilt_bay:55000,french_window:26000,safety_door:30000,smart_lock:14000}
const AREA={'floor-kota':900,'floor-wood':2600,'floor-tile':950,'floor-terrazzo':1800,'floor-chettinad':1700,'floor-athangudi_tile':1900,'floor-makrana_white':3200,'floor-jaisalmer':1300,'floor-anti_skid_tile':1000,'floor-teak_plank':4200}
for(const c of CRIBS)BASE[c[0]]=c[3]
for(const i of BATH_LIST)BASE[i.key]=i.rate
for(const s of SIGNATURE)BASE['sig_'+s.key]=s.rate
export function rateFor(key){
 if(key==='false_ceiling')return 1200
 if(SPECS[key])return SPECS[key].rate
 if(key==='double_height')return BASE.masonry
 if(PR[key])return PR[key].rate
 if(BASE[key])return BASE[key]
 if(key.startsWith('tile-'))return BATH_TILES[key.slice(5)]?.rate||1500
 if(key.startsWith('paint-'))return /stone|brick|wood|teak|damask|venetian|laterite|cladding|board|shingle/.test(key)?520:180
 if(key.startsWith('floor-'))return AREA[key]||(/marble|granite|plank/.test(key)?2800:1200)
 const c=CATALOG[key]; if(!c)return 1000
 if(c.layer&&c.layer!=='Wall')return {Electrical:2500,Plumbing:3000,HVAC:9000}[c.layer]
 return Math.round((3500+c.w*c.d*c.h*9000)/100)*100
}
const WORKS={foundation:['Foundation and plinth','m²'],structure:['RCC frame and slabs','m²'],services:['Water, drainage and power backbone','m²'],site:['Site transport, safety and clean-up','m²'],approvals:['Drawings and approval paperwork (government fees extra)','job']}
// Quantities depend on wall height and thickness: always use this home's own, not the last one drawn.
export function priceHome(home){
 const h=H,t=T;setH(home.height||3);setT(home.thickness||.2)
 try{return price(home)}finally{setH(h);setT(t)}
}
function price(home){
 const own=home.biz?.rates||{}, ground=bounds(home.walls.filter(w=>!w.level)), c=home.court
 const floors=[0,1].map(n=>bounds(home.walls.filter(w=>(w.level||0)===n))).map(b=>b?(b.x2-b.x1)*(b.z2-b.z1):0)
 const open=c?(c.x2-c.x1)*(c.z2-c.z1):0, plan=floors[0]+floors[1]
 const zones=roofZones(home),zoneArea=zones.reduce((sum,z)=>sum+(z.x2-z.x1)*(z.z2-z.z1),0)
 const rows=bom(home,{}).map(r=>r.key==='roof'?{...r,qty:+Math.max(0,r.qty-open*1.3-zoneArea).toFixed(2)}:r)
 const add=(key,name,unit,qty)=>qty>0&&rows.push({key,name,unit,qty:+qty.toFixed(2)})
 if(ground){
  const infra=home.infrastructure||{}; const perimeter=2*((ground.x2-ground.x1)+(ground.z2-ground.z1));
  if(!infra.enabled)add('foundation',...WORKS.foundation,floors[0]);
  else {const depth=Math.max(.3,Math.min(5,+infra.depth||1.2)),width=Math.max(.3,Math.min(4,+infra.footingWidth||.9));
   const fk=infra.foundation==='strip-footing'?'foundation_strip':infra.foundation==='raft'?'foundation_raft':infra.foundation==='piles'?'foundation_piles':'foundation';
   const footingCount=Math.max(1,Math.min(500,Math.round(+infra.footingCount||12))),pileCount=Math.max(1,Math.min(1000,Math.round(+infra.pileCount||16))),pileDiameter=Math.max(.15,Math.min(2,+infra.pileDiameter||.45));
   const foundationQty=infra.foundation==='raft'?floors[0]*depth:infra.foundation==='piles'?pileCount*Math.PI*(pileDiameter/2)**2*depth:infra.foundation==='strip-footing'?perimeter*width*depth:footingCount*width*width*depth;
   add(fk,`${({ 'isolated-footing':'RCC isolated footings · provisional concrete volume','strip-footing':'RCC strip footing · provisional concrete volume',raft:'RCC raft foundation · provisional concrete volume',piles:'Bored piles · provisional shaft concrete only'})[infra.foundation]||'RCC footing allowance'}`,'m³',foundationQty);
   if(infra.undergroundTank)add('underground_tank',`Underground water tank · ${Math.max(1000,+infra.tankCapacity||10000).toLocaleString('en-IN')} L`,'no',1);
   if(infra.fireTank)add('fire_tank',`Dedicated fire reserve tank · ${Math.max(1000,+infra.fireTankCapacity||5000).toLocaleString('en-IN')} L`,'no',1);
   if(infra.rainwater)add('rainwater_system','Rainwater harvesting and filtration allowance','job',1);
   if(infra.stormwater)add('stormwater_drain','Stormwater collection and drainage allowance','m',perimeter);
   if(infra.septic==='septic')add('septic_system','Septic tank, soak pit and disposal connection','job',1);
   if(infra.septic==='stp')add('stp_system','Packaged STP, treated-water reuse and disposal','job',1);
   if(infra.septic==='holding')add('holding_tank','Sealed holding tank and disposal access','job',1);
   const services=infra.services||{};for(const [key,label,rateKey] of [['water','Piped water supply','water_main'],['gas','Piped gas supply','gas_main'],['electric','Electrical underground duct / feeder','electrical_duct'],['fibre','Fibre internet conduit','fibre_duct'],['sewer','Sewer / wastewater disposal line','sewer_main']])if(services[key]){const parsed=parseRoute(services[key+'Route']),measured=parsed.valid?routeLength(parsed.points):0;add(rateKey,label,'m',measured||+(services[key+'Length']||perimeter*.65));}
  }
  add('structure',...WORKS.structure,plan);if(!infra.enabled)add('services',...WORKS.services,plan);add('site',...WORKS.site,plan);add('approvals',...WORKS.approvals,1)
 }
 const doors=home.openings.filter(o=>o.kind==='door'), count=f=>doors.filter(f).length
 for(const s of ['teak','carved','jaali','panelled','mesh','grill'])add('door_'+s,`Door upgrade: ${s}`,'nos',count(d=>d.style===s))
 add('brass_strip','Brass threshold strip','nos',count(d=>d.brass));add('threshold_step','Granite threshold step','nos',count(d=>d.step))
 const pre=home.prereno
 if(pre)for(const x of relevant(pre.has||{}))if(pre.checks?.[x.code]?.s==='fix')add(x.code,`Repair: ${x.title}`,x.unit,pre.checks[x.code].q)
 for(const [k,x] of Object.entries(SPECS))add(k,x.name,x.unit,+home.specs?.[k]||0)
 if(zones.length)for(const z of zones)add('roof_zone',`${z.name} · ${z.type} roof assembly · provisional area`, 'm²',(z.x2-z.x1)*(z.z2-z.z1));
 if(home.roof&&home.roofStyle==='flat'&&home.walls.length){
  const xs=home.walls.flatMap(w=>[w.x1,w.x2]),zs=home.walls.flatMap(w=>[w.z1,w.z2]),w=Math.max(...xs)-Math.min(...xs),d=Math.max(...zs)-Math.min(...zs),t=home.terrace||{}
  add('parapet','Terrace parapet','m',+(2*(w+d)).toFixed(2))
  if(t.garden)add('terrace_garden','Terrace garden and waterproofing','m²',+(w*d*.35).toFixed(2))
  for(const [k,n] of [['pergola','Pergola'],['solar','Solar panels, 3 kW'],['tank','Overhead water tank']])if(t[k])add('terrace_'+k,n,'no',1)
 }
 for(const s of SIGNATURE)if(home.signature?.includes(s.key)&&(!s.roof||home.roofStyle===s.roof))add('sig_'+s.key,s.name,'no',1)
 if(home.falseCeiling)add('false_ceiling','Gypsum false ceiling','m²',floors[0])
 add('double_height','Double-height wall masonry','m²',doubleArea(home))
 for(const r of tiledRooms(home)){const {tile,height}=home.bathTiles[r.id],spec=BATH_TILES[tile]
  if(spec)add('tile-'+tile,`${r.name} wall tiles: ${spec.name} (+10%)`,'m²',tileArea(tilePanels(home,r,height))*1.1)}
 const lines=rows.map(r=>{const rate=own[r.key]>0?+own[r.key]:rateFor(r.key);return {...r,rate,amount:Math.round(r.qty*rate)}})
 const subtotal=lines.reduce((n,r)=>n+r.amount,0), pct=p=>v=>Math.round(v*p/100)
 const discount=pct(Math.min(50,Math.max(0,+home.biz?.costing?.discount||0)))(subtotal), net=subtotal-discount
 const design=pct(FEES.design)(net), contingency=pct(FEES.contingency)(net), gst=pct(FEES.gst)(net+design+contingency)
 return {rows:lines,subtotal,discount,design,contingency,gst,total:net+design+contingency+gst,area:plan}
}
export const inr=n=>(Math.round(n)<0?'-':'')+'₹'+Math.abs(Math.round(n)).toLocaleString('en-IN')
