// Indicative checks for backlog requirements. Guidance only, not certification.
import {CATALOG} from '../catalog/items.js'
import {roomAt} from './rooms.js'
import {NX_ADVICE} from '../catalog/next50.js'
import {itemRules} from './itemRules.js'
export function indiaChecks(home,level=0){
 const out=[], add=(req,id,text)=>out.push({req,id,text})
 const on=x=>(x.level||0)===level, walls=home.walls.filter(on), items=home.items.filter(on)
 const rooms=(home.rooms||[]).filter(on).map(r=>({...r,fit:roomAt(walls,r.x,r.z)})).filter(r=>r.fit)
 const all=t=>items.filter(i=>i.type===t), near=(a,types,d)=>items.some(b=>types.includes(b.type)&&Math.hypot(a.x-b.x,a.z-b.z)<=d)
 const inside=(i,r)=>Math.abs(i.x-r.fit.x)<=r.fit.w/2&&Math.abs(i.z-r.fit.z)<=r.fit.d/2
 const y=i=>(CATALOG[i.type].y??0)+(i.lift||0)
 for(const r of rooms){
  const f=r.fit, open=new Set(home.openings.map(o=>o.wall)), sides=new Set()
  for(const w of walls){
   if(!open.has(w.id))continue
   for(const [a,b,c,size,across,ha,hs] of [['x1','x2','x',f.w,'z1',f.z,f.d],['z1','z2','z',f.d,'x1',f.x,f.w]]){
    if(Math.abs(w[a]-w[b])>.05||Math.abs(Math.abs(w[a]-f[c])-size/2)>.25)continue
    const other=across[0], lo=Math.min(w[other+'1'],w[other+'2']), hi=Math.max(w[other+'1'],w[other+'2'])
    if(lo<ha+hs/2&&hi>ha-hs/2)sides.add(c+(w[a]>f[c]))
   }
  }
  if(/bed|living|hall/i.test(r.name)&&sides.size<2)add('NX-022',r.id,`${r.name} has openings on ${sides.size} side. Add one on another wall for cross-ventilation.`)
  for(const [n,re,text] of NX_ADVICE.filter(a=>!['022','058','063','160'].includes(a[0])&&a[0]!=='074'))if(new RegExp(re,'i').test(r.name))add('NX-'+n,r.id,`${r.name}: ${text}`)
  const here=items.filter(i=>inside(i,r)), has=t=>here.some(i=>i.type===t), name=r.name.toLowerCase()
  if(/pooja|puja|mandir/.test(name)&&r.fit.area<1.5)add('IN-011',r.id,`${r.name} is under 1.5 m². Allow about 1.2 × 1.5 m to sit.`)
  if(/bath|toilet|wash/.test(name)){
   if(!has('drain'))add('IN-090',r.id,`${r.name}: add a floor drain and use anti-skid tiles.`)
   if(['kota','wood','tile','anti_skid_tile'].includes(home.floor)===false)add('IN-090',r.id,`${r.name}: ${home.floor} can be slippery when wet. Choose an anti-skid finish.`)
   if(has('shower_cubicle')===false&&has('wc'))add('IN-081',r.id,`${r.name}: no shower cubicle, so wet and dry zones are not separated.`)
  }
  if(/bath|toilet|balcony|terrace|utility/.test(name)&&!has('waterproof_marker'))add('IN-100',r.id,`${r.name}: mark the area for waterproofing.`)
  if(/kitchen/.test(name)&&!has('twin_tap_sink')&&!has('tap'))add('IN-022',r.id,`${r.name}: no wet zone. Add a sink or water point.`)
 }
 for(const t of ['mandir','wall_mandir','pooja_unit'])for(const i of all(t)){
  if(!near(i,['diya_zone'],1.5))add('IN-014',i.id,'No diya shelf near the mandir. Keep flames clear of cloth and wood.')
  if(!near(i,['incense_vent','exhaust'],2))add('IN-015',i.id,'No incense vent near the mandir.')
  if(t==='wall_mandir'&&(y(i)<1||y(i)>1.5))add('IN-016',i.id,'Set the wall mandir so idols sit near seated eye level (1.0 to 1.5 m).')
 }
 for(const i of all('chandelier'))if(y(i)-.25<2.1)add('IN-048',i.id,'Chandelier leaves under 2.1 m headroom.')
 for(const i of all('pendant'))if(!near(i,['table','six_seater_dining','eight_seater_dining'],.3))add('IN-055',i.id,'Pendant is not centred over a dining table.')
 for(const i of all('wc'))if(!near(i,['health_faucet'],1))add('IN-085',i.id,'No health faucet beside the toilet.')
 for(const i of all('switch_board'))if(y(i)<.9||y(i)>1.4)add('IN-123',i.id,'Switch boards usually sit 0.9 to 1.4 m above the floor.')
 if(items.some(i=>['fan','light'].includes(i.type))&&!all('inverter_socket').length)add('IN-124','home','No inverter circuit point marked for fans and lights.')
 for(const t of ['ac','water_heater','washing_machine','oven_unit'])for(const i of all(t))if(!near(i,['heavy_socket'],1.5))add('IN-127',i.id,`${CATALOG[t].name} needs a 16 A socket within 1.5 m.`)
 for(const m of items.filter(i=>/mandir/.test(i.type)))if(near(m,['wc'],1.5))add('NX-074',m.id,'This mandir is within 1.5 m of a toilet. Move it.')
 for(const d of home.openings)if(d.kind==='door'&&d.step&&walls.some(w=>w.id===d.wall))add('NX-058',d.id,'This door has a raised step. Remove it for zero-step entry.')
 for(const m of items.filter(i=>/mandir/.test(i.type)&&CATALOG[i.type].layer==='Wall'))if(y(m)<.9||y(m)>1.2)add('NX-063',m.id,'Mount the mandir shelf about 0.9 to 1.2 m high for seated eye level.')
 for(const r of rooms)if(/servant/i.test(r.name)&&!items.some(i=>i.type==='wc'&&inside(i,r)))add('NX-160',r.id,`${r.name} has no toilet.`)
 return [...out,...itemRules(home,level)]
}
