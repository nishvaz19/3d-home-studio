import {SIGNATURE} from '../catalog/signature.js'
export const STYLES={hip:'Hip tiles',gable:'Gable tiles',flat:'Flat terrace'}
export const EXTRAS={garden:'Terrace garden',pergola:'Pergola',solar:'Solar panels',tank:'Water tank'}
// Selecting a standard roof clears mutually-exclusive signature roof assemblies.
export const setStyle=(home,roofStyle)=>({...home,roof:true,roofStyle,signature:(home.signature||[]).filter(k=>!SIGNATURE.some(s=>s.key===k&&s.roof))})
// Terrace features need a flat roof, so choosing one switches to it.
export const toggleExtra=(home,key)=>{const on=!(home.roofStyle==='flat'&&home.terrace?.[key]);return {...home,roof:true,roofStyle:'flat',signature:(home.signature||[]).filter(k=>!SIGNATURE.some(s=>s.key===k&&s.roof)),terrace:{...home.terrace,[key]:on}}}

/** Roof zones are independent assemblies inside the overall roof envelope. */
export const ROOF_ZONE_TYPES={hip:'Hip',gable:'Gable',flat:'Flat terrace'}
export function normaliseRoofZone(zone={}) {
 const x1=Number(zone.x1),x2=Number(zone.x2),z1=Number(zone.z1),z2=Number(zone.z2),slope=Number(zone.slope??25)
 if(![x1,x2,z1,z2,slope].every(Number.isFinite)||x2<=x1||z2<=z1)throw new Error('Roof zone needs finite X/Z bounds with positive width and depth.')
 if(!ROOF_ZONE_TYPES[zone.type||'hip'])throw new Error('Choose hip, gable or flat roof assembly.')
 return {id:zone.id||`roof-zone-${Date.now()}`,name:String(zone.name||'Roof zone').trim()||'Roof zone',type:zone.type||'hip',x1,x2,z1,z2,slope:Math.max(0,Math.min(60,slope)),level:Math.max(0,Number(zone.level)||0)}
}
export function roofZones(home={}) {return (home.roofZones||[]).map((z,i)=>{try{return normaliseRoofZone({...z,id:z?.id||`roof-zone-${i+1}`})}catch{return null}}).filter(Boolean)}
export function roofZoneIssues(home={}) {
 const zones=roofZones(home),issues=[]
 const raw=home.roofZones||[];raw.forEach((z,i)=>{try{normaliseRoofZone(z)}catch(e){issues.push({code:'ROOF_ZONE_INVALID',severity:'error',ref:z?.id||`zone-${i+1}`,message:e.message})}})
 const walls=home.walls||[];if(walls.length){const x1=Math.min(...walls.flatMap(w=>[w.x1,w.x2])),x2=Math.max(...walls.flatMap(w=>[w.x1,w.x2])),z1=Math.min(...walls.flatMap(w=>[w.z1,w.z2])),z2=Math.max(...walls.flatMap(w=>[w.z1,w.z2]));for(const z of zones)if(z.x1<x1||z.x2>x2||z.z1<z1||z.z2>z2)issues.push({code:'ROOF_ZONE_OUTSIDE_MODEL',severity:'warning',ref:z.id,message:`Roof zone “${z.name}” extends beyond the current building bounds. Confirm intentional overhang or correct its coordinates.`})}
 for(let i=0;i<zones.length;i++)for(let j=i+1;j<zones.length;j++){
  const a=zones[i],b=zones[j],overlap=Math.min(a.x2,b.x2)-Math.max(a.x1,b.x1),depth=Math.min(a.z2,b.z2)-Math.max(a.z1,b.z1)
  if(overlap>0.01&&depth>0.01)issues.push({code:'ROOF_ZONE_OVERLAP',severity:'warning',ref:`${a.id}/${b.id}`,message:`Roof zones “${a.name}” and “${b.name}” overlap by approximately ${overlap.toFixed(2)} × ${depth.toFixed(2)} m. Resolve the junction before detailing.`})
 }
 return issues
}
