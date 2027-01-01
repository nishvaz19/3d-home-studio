/** Preliminary footing/pile centre layout for coordination only; never a structural design. */
export function generateFoundationPoints(bounds,count=12) {
 if(!bounds||![bounds.x1,bounds.x2,bounds.z1,bounds.z2].every(Number.isFinite)||bounds.x2<=bounds.x1||bounds.z2<=bounds.z1)return []
 const n=Math.max(1,Math.min(500,Math.round(Number(count)||12))),cols=Math.max(1,Math.ceil(Math.sqrt(n*(bounds.x2-bounds.x1)/(bounds.z2-bounds.z1)))),rows=Math.ceil(n/cols),out=[]
 for(let r=0;r<rows&&out.length<n;r++)for(let c=0;c<cols&&out.length<n;c++)out.push({id:`F${String(out.length+1).padStart(3,'0')}`,x:cols===1?(bounds.x1+bounds.x2)/2:bounds.x1+(bounds.x2-bounds.x1)*c/(cols-1),z:rows===1?(bounds.z1+bounds.z2)/2:bounds.z1+(bounds.z2-bounds.z1)*r/(rows-1)})
 return out
}
/** Build named grid axes and editable column/footing nodes at grid intersections. */
export function generateFoundationGrid(bounds,options={}) {
 if(!bounds||bounds.x2<=bounds.x1||bounds.z2<=bounds.z1)return {xAxes:[],zAxes:[],nodes:[]}
 const countX=Math.max(2,Math.min(20,Math.round(options.countX||3))),countZ=Math.max(2,Math.min(20,Math.round(options.countZ||3)))
 const axes=(a,b,n,prefix)=>Array.from({length:n},(_,i)=>({id:`${prefix}${i+1}`,value:a+(b-a)*i/(n-1)}))
 const xAxes=axes(bounds.x1,bounds.x2,countX,'X'),zAxes=axes(bounds.z1,bounds.z2,countZ,'Y')
 const nodes=[];for(const x of xAxes)for(const z of zAxes)nodes.push({id:`F-${x.id}-${z.id}`,gridX:x.id,gridY:z.id,x:x.value,z:z.value,kind:options.kind||'isolated-footing',width:Number(options.width)||1,depth:Number(options.depth)||1.2,level:0,editable:true})
 return {xAxes,zAxes,nodes}
}
export function foundationLayout(home={}) {
 const b=home.walls?.length?{x1:Math.min(...home.walls.flatMap(w=>[w.x1,w.x2])),x2:Math.max(...home.walls.flatMap(w=>[w.x1,w.x2])),z1:Math.min(...home.walls.flatMap(w=>[w.z1,w.z2])),z2:Math.max(...home.walls.flatMap(w=>[w.z1,w.z2]))}:null
 const system=home.infrastructure?.foundation||'isolated-footing';if(['strip-footing','raft'].includes(system))return []
 const grid=home.infrastructure?.foundationGrid
 if(Array.isArray(grid?.nodes)&&grid.nodes.length)return grid.nodes.filter(p=>Number.isFinite(+p.x)&&Number.isFinite(+p.z))
 const explicit=home.infrastructure?.foundationPoints
 return Array.isArray(explicit)&&explicit.length?explicit.filter(p=>Number.isFinite(+p.x)&&Number.isFinite(+p.z)).map((p,i)=>({...p,id:p.id||`F${String(i+1).padStart(3,'0')}`})):generateFoundationPoints(b,system==='piles'?(home.infrastructure?.pileCount||16):(home.infrastructure?.footingCount||12))
}
export function auditFoundationLayout(home={}) {
 const pts=foundationLayout(home),ids=new Set(),issues=[]
 for(const p of pts){if(ids.has(p.id))issues.push({code:'FOUNDATION_DUPLICATE_MARK',severity:'warning',ref:p.id,message:`Foundation mark ${p.id} is duplicated.`});ids.add(p.id);if(p.width&&(+p.width<=0||!Number.isFinite(+p.width)))issues.push({code:'FOUNDATION_SIZE_INVALID',severity:'error',ref:p.id,message:`Foundation object ${p.id} has an invalid width.`})}
 for(let i=0;i<pts.length;i++)for(let j=i+1;j<pts.length;j++)if(Math.hypot(pts[i].x-pts[j].x,pts[i].z-pts[j].z)<.25)issues.push({code:'FOUNDATION_CENTRE_NEAR',severity:'warning',ref:`${pts[i].id}/${pts[j].id}`,message:`Foundation centres ${pts[i].id} and ${pts[j].id} are less than 0.25 m apart; review duplicate or overlapping layout marks.`})
 return issues
}


/** Explicit structural input register; these are user-supplied design actions, not inferred loads. */
export function foundationStructuralModel(home={}) {
 const infra=home.infrastructure||{},grid=infra.foundationGrid||{},nodes=grid.nodes||infra.foundationPoints||[],beams=infra.foundationBeams||[],caps=infra.pileCaps||[],rafts=infra.raftZones||[]
 const bearing=Number(infra.allowableBearingKPa||150)
 const nodeChecks=nodes.map(n=>{const load=Number(n.axialLoadKN??n.serviceLoadKN??0),width=Number(n.width||infra.footingWidth||1),area=width*Number(n.length||width),pressure=area>0?load/area:Infinity;return {id:n.id,loadKN:load,areaM2:area,pressureKPa:pressure,allowableBearingKPa:bearing,withinInputBearing:pressure<=bearing,loadSource:n.loadSource||'user input required'}})
 return {gridAxes:{x:grid.xAxes||[],z:grid.zAxes||[]},nodes,beams,caps,rafts,nodeChecks,allowableBearingKPa:bearing,totals:{nodes:nodes.length,beams:beams.length,pileCaps:caps.length,raftZones:rafts.length}}
}
export function normaliseFoundationBeam(beam={}) {
 const start=beam.start||{},end=beam.end||{},width=Number(beam.width),depth=Number(beam.depth)
 if(![start.x,start.z,end.x,end.z,width,depth].every(v=>Number.isFinite(Number(v)))||width<=0||depth<=0)throw new Error('Foundation beam needs finite endpoints and positive width/depth.')
 return {id:beam.id||`FB-${Date.now()}`,start:{x:+start.x,z:+start.z,nodeId:start.nodeId||null},end:{x:+end.x,z:+end.z,nodeId:end.nodeId||null},width,depth,level:Number(beam.level)||0,concreteGrade:beam.concreteGrade||'TBC',reinforcement:beam.reinforcement||'Engineer design required'}
}
export function auditFoundationStructuralModel(home={}) {
 const model=foundationStructuralModel(home),issues=[]
 for(const n of model.nodeChecks){if(n.loadKN<0)issues.push({code:'FOUNDATION_NEGATIVE_LOAD',severity:'error',ref:n.id,message:'Foundation axial load cannot be negative.'});if(!Number.isFinite(n.pressureKPa))issues.push({code:'FOUNDATION_AREA_INVALID',severity:'error',ref:n.id,message:'Foundation bearing area is invalid.'});else if(n.pressureKPa>n.allowableBearingKPa)issues.push({code:'FOUNDATION_BEARING_INPUT_EXCEEDED',severity:'warning',ref:n.id,message:`Input bearing pressure ${n.pressureKPa.toFixed(1)} kPa exceeds the entered allowable ${n.allowableBearingKPa} kPa.`});if(!n.loadKN)issues.push({code:'FOUNDATION_LOAD_MISSING',severity:'info',ref:n.id,message:'Enter a verified service axial load; no structural load has been inferred.'})}
 for(const b of model.beams)if(!b.start||!b.end||Math.hypot(b.end.x-b.start.x,b.end.z-b.start.z)<.01)issues.push({code:'FOUNDATION_BEAM_INVALID',severity:'error',ref:b.id,message:'Foundation beam endpoints must be distinct.'})
 return issues
}

export function normalisePileCap(cap={}) {
 const x=Number(cap.x),z=Number(cap.z),width=Number(cap.width),length=Number(cap.length),depth=Number(cap.depth)
 if(![x,z,width,length,depth].every(Number.isFinite)||width<=0||length<=0||depth<=0)throw new Error('Pile cap needs finite coordinates and positive width, length and depth.')
 const piles=(cap.piles||[]).map(p=>({id:String(p.id||''),x:Number(p.x),z:Number(p.z)}))
 if(piles.some(p=>!p.id||!Number.isFinite(p.x)||!Number.isFinite(p.z)))throw new Error('Every pile-cap pile needs an ID and finite coordinates.')
 return {id:cap.id||`PC-${Date.now()}`,x,z,width,length,depth,piles,concreteGrade:cap.concreteGrade||'TBC',reinforcement:cap.reinforcement||'Engineer design required'}
}
export function normaliseRaftZone(zone={}) {
 const x1=Number(zone.x1),x2=Number(zone.x2),z1=Number(zone.z1),z2=Number(zone.z2),thickness=Number(zone.thickness)
 if(![x1,x2,z1,z2,thickness].every(Number.isFinite)||x2<=x1||z2<=z1||thickness<=0)throw new Error('Raft zone needs positive plan extents and thickness.')
 return {id:zone.id||`RAFT-${Date.now()}`,name:zone.name||'Raft zone',x1,x2,z1,z2,thickness,topLevel:Number(zone.topLevel)||0,concreteGrade:zone.concreteGrade||'TBC',reinforcement:zone.reinforcement||'Engineer design required'}
}
