import {roofZones} from './roof.js'

const EPS=0.025
const overlap=(a1,a2,b1,b2)=>Math.min(a2,b2)-Math.max(a1,b1)
/** Derive plan junctions between roof-zone rectangles. These are coordination candidates, not fabricated roof geometry. */
export function roofJunctions(home={}) {
 const zones=roofZones(home),out=[]
 for(let i=0;i<zones.length;i++)for(let j=i+1;j<zones.length;j++){
  const a=zones[i],b=zones[j],dx=overlap(a.x1,a.x2,b.x1,b.x2),dz=overlap(a.z1,a.z2,b.z1,b.z2)
  if(dx>EPS&&dz>EPS){out.push({id:`RJ-${out.length+1}`,a:a.id,b:b.id,type:'plan-overlap',length:0,review:'Resolve overlapping roof footprints; select a primary assembly and model the junction.'});continue}
  if(Math.abs(a.x2-b.x1)<=EPS||Math.abs(b.x2-a.x1)<=EPS){if(dz>EPS)out.push({id:`RJ-${out.length+1}`,a:a.id,b:b.id,type:a.type==='flat'||b.type==='flat'?'abutment':'shared-eave-or-valley',axis:'z',x:Math.abs(a.x2-b.x1)<=EPS?a.x2:b.x2,z1:Math.max(a.z1,b.z1),z2:Math.min(a.z2,b.z2),length:dz,review:'Confirm relative ridge/eave heights, flashing, valley support and drainage direction.'})}
  if(Math.abs(a.z2-b.z1)<=EPS||Math.abs(b.z2-a.z1)<=EPS){if(dx>EPS)out.push({id:`RJ-${out.length+1}`,a:a.id,b:b.id,type:a.type==='flat'||b.type==='flat'?'abutment':'shared-eave-or-valley',axis:'x',z:Math.abs(a.z2-b.z1)<=EPS?a.z2:b.z2,x1:Math.max(a.x1,b.x1),x2:Math.min(a.x2,b.x2),length:dx,review:'Confirm relative ridge/eave heights, flashing, valley support and drainage direction.'})}
 }
 return out
}
/** Provisional perimeter gutter/downpipe candidates, with user-editable overrides. */
export function roofDrainage(home={}) {
 const zones=roofZones(home),saved=home.roofDrainage||{},edges=[]
 for(const z of zones){
  const edgeNames=['north','south','east','west']
  for(const edge of edgeNames){const key=`${z.id}:${edge}`,existing=saved.edges?.find(e=>e.id===key);edges.push({id:key,zoneId:z.id,edge,enabled:existing?.enabled??(z.type==='flat'||z.type==='hip'||z.type==='gable'),material:existing?.material||'uPVC',...existing})}
 }
 const downpipes=(saved.downpipes||[]).map((p,i)=>({...p,id:p.id||`DP-${i+1}`,x:Number(p.x),z:Number(p.z),diameter:Number(p.diameter)||0.1})).filter(p=>Number.isFinite(p.x)&&Number.isFinite(p.z))
 return {edges,downpipes}
}
export function auditRoofDrainage(home={}) {
 const {edges,downpipes}=roofDrainage(home),zones=roofZones(home),issues=[]
 for(const p of downpipes){if(!zones.some(z=>p.x>=z.x1-EPS&&p.x<=z.x2+EPS&&p.z>=z.z1-EPS&&p.z<=z.z2+EPS))issues.push({code:'ROOF_DOWNPIPE_OUTSIDE_ZONE',severity:'warning',ref:p.id,message:`Downpipe ${p.id} is outside all defined roof zones.`});if(p.diameter<.05||p.diameter>0.3)issues.push({code:'ROOF_DOWNPIPE_DIAMETER_REVIEW',severity:'warning',ref:p.id,message:`Downpipe ${p.id} diameter is outside the preliminary 50–300 mm modelling range.`})}
 for(const j of roofJunctions(home))issues.push({code:'ROOF_JUNCTION_DETAIL_REQUIRED',severity:'warning',ref:j.id,message:`${j.type} between ${j.a} and ${j.b}: ${j.review}`})
 for(const z of zones)if(!edges.some(e=>e.zoneId===z.id&&e.enabled))issues.push({code:'ROOF_DRAINAGE_MISSING',severity:'warning',ref:z.id,message:`Roof zone ${z.name} has no enabled perimeter drainage edge.`})
 return issues
}


/** Construct plan/elevation coordination geometry for each roof assembly. Coordinates are metres. */
export function roofAssemblyGeometry(home={}) {
 const geometry=[],zones=roofZones(home),junctions=roofJunctions(home)
 for(const z of zones){
  // Match the procedural roof meshes in Scene.jsx: 0.6 m eaves, capped rise and hip ridge inset.
  const x1=z.x1-.6,x2=z.x2+.6,z1=z.z1-.6,z2=z.z2+.6,cx=(x1+x2)/2,cz=(z1+z2)/2,dx=x2-x1,dz=z2-z1,tan=Math.tan(z.slope*Math.PI/180)
  const rise=z.type==='flat'?0:z.type==='gable'?Math.min(3,Math.max(.05,dz*.5*tan)):Math.min(3,Math.min(dx,dz)*.5*tan)*.55
  let ridge=[]
  if(z.type==='gable')ridge=[{x:x1,y:rise,z:cz},{x:x2,y:rise,z:cz}]
  if(z.type==='hip'){const run=Math.min(3,Math.min(dx,dz)*.5*tan),hx=Math.max(0,dx/2-run),hz=Math.max(0,dz/2-run);ridge=[{x:cx-hx,y:rise,z:cz-hz},{x:cx+hx,y:rise,z:cz+hz}]}
  const eaves=[['north',{x:x1,y:0,z:z1},{x:x2,y:0,z:z1}],['south',{x:x1,y:0,z:z2},{x:x2,y:0,z:z2}],['west',{x:x1,y:0,z:z1},{x:x1,y:0,z:z2}],['east',{x:x2,y:0,z:z1},{x:x2,y:0,z:z2}]].map(([edge,a,b])=>({id:`${z.id}-E-${edge}`,edge,a,b,length:Math.hypot(b.x-a.x,b.z-a.z)}))
  const corners=[{x:x1,y:0,z:z1},{x:x2,y:0,z:z1},{x:x1,y:0,z:z2},{x:x2,y:0,z:z2}],hips=z.type==='hip'&&ridge.length===2?corners.map((a,i)=>({id:`${z.id}-H${i+1}`,a,b:i<2?ridge[0]:ridge[1]})):[]
  const valleys=junctions.filter(j=>(j.a===z.id||j.b===z.id)&&j.type==='shared-eave-or-valley').map(j=>{const a=j.axis==='x'?{x:j.x1,y:0,z:j.z}:{x:j.x,y:0,z:j.z1},b=j.axis==='x'?{x:j.x2,y:0,z:j.z}:{x:j.x,y:0,z:j.z2};return {id:j.id,owner:j.a,a,b,length:j.length,kind:'valley-or-shared-eave-candidate'}})
  const flashings=junctions.filter(j=>j.a===z.id||j.b===z.id).map(j=>({id:`FLASH-${j.id}`,owner:j.a,junctionId:j.id,widthM:.3,lengthM:j.length||0,material:'TBC',geometry:j.axis==='x'?[{x:j.x1,y:0,z:j.z},{x:j.x2,y:0,z:j.z}]:j.axis==='z'?[{x:j.x,y:0,z:j.z1},{x:j.x,y:0,z:j.z2}]:[]}))
  geometry.push({zoneId:z.id,type:z.type,ridge,eaves,hips,valleys,flashings,rise,planArea:(z.x2-z.x1)*(z.z2-z.z1),slopeArea:z.type==='flat'?(z.x2-z.x1)*(z.z2-z.z1):(z.x2-z.x1)*(z.z2-z.z1)/Math.cos(z.slope*Math.PI/180)})
 }
 return geometry
}
/** Rational-method preliminary roof runoff. Rainfall intensity is a user/site input, not a forecast. */
export function roofRunoff(home={},options={}) {
 const intensity=Number(options.intensityMmHr??home.roofDrainage?.intensityMmHr??100),coefficient=Number(options.runoffCoefficient??home.roofDrainage?.runoffCoefficient??.9)
 if(!Number.isFinite(intensity)||intensity<0||!Number.isFinite(coefficient)||coefficient<0||coefficient>1)throw new Error('Rainfall intensity must be non-negative and runoff coefficient must be between 0 and 1.')
 return roofAssemblyGeometry(home).map(g=>({zoneId:g.zoneId,areaM2:g.slopeArea,rainfallIntensityMmHr:intensity,runoffCoefficient:coefficient,peakFlowLs:intensity*g.slopeArea*coefficient/3600,method:'Q = i × A × C / 3600; preliminary rational-method estimate'}))
}
/** Derive explicit flashing/detail lines at abutments and junction candidates. */
export function roofDetailSchedule(home={}) {
 return roofJunctions(home).map(j=>({id:`FL-${j.id}`,junctionId:j.id,detail:j.type==='abutment'?'wall/roof abutment flashing':j.type==='shared-eave-or-valley'?'valley or shared-eave junction':'overlap resolution',lengthM:j.length||0,required:true,review:j.review}))
}
