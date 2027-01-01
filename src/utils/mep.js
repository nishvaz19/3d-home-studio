import {CATALOG} from '../catalog/items.js'

export const MEP_LAYERS=['Electrical','Plumbing','HVAC']
export const mepPoints=home=>(home.items||[]).filter(i=>MEP_LAYERS.includes(CATALOG[i.type]?.layer))
export function mepConnections(home){
 const items=new Map(mepPoints(home).map(i=>[i.id,i]))
 return (home.mep?.connections||[]).map(c=>{const from=items.get(c.from),to=items.get(c.to),system=from?CATALOG[from.type]?.layer:'',route=Array.isArray(c.route)&&c.route.length>=2?c.route:from&&to?[{x:from.x,y:from.y||0,z:from.z},{x:to.x,y:to.y||0,z:to.z}]:[],routeValid=route.every(p=>Number.isFinite(+p.x)&&Number.isFinite(+p.z)&&Number.isFinite(+(p.y||0))),length=route.slice(1).reduce((sum,p,i)=>sum+Math.hypot(p.x-route[i].x,(+p.y||0)-(+route[i].y||0),p.z-route[i].z),0);return {...c,fromItem:from,toItem:to,system:c.system||system,route,valid:!!from&&!!to&&system===CATALOG[to.type]?.layer&&(!c.system||c.system===system)&&routeValid,length}})
}
export function auditMepConnections(home){
 const issues=[],seen=new Set(),items=new Map(mepPoints(home).map(i=>[i.id,i]))
 for(const c of home.mep?.connections||[]){
  const a=items.get(c.from),b=items.get(c.to),id=c.id||`${c.from}-${c.to}`
  if(!a||!b){issues.push({code:'MEP_ORPHAN_CONNECTION',severity:'warning',ref:id,message:'MEP connection references a point that no longer exists.'});continue}
  const la=CATALOG[a.type]?.layer,lb=CATALOG[b.type]?.layer
  if(Array.isArray(c.route)&&(c.route.length<2||c.route.some(p=>!Number.isFinite(+p.x)||!Number.isFinite(+p.z)||!Number.isFinite(+(p.y||0)))))issues.push({code:'MEP_ROUTE_INVALID',severity:'warning',ref:id,message:'MEP route contains invalid coordinates or fewer than two waypoints.'})
  if(la!==lb||!MEP_LAYERS.includes(la))issues.push({code:'MEP_SYSTEM_MISMATCH',severity:'warning',ref:id,message:'MEP connection endpoints must belong to the same electrical, plumbing or HVAC system.'})
  const key=[c.from,c.to].sort().join('|');if(seen.has(key))issues.push({code:'MEP_DUPLICATE_CONNECTION',severity:'warning',ref:id,message:'The same pair of MEP points is connected more than once.'});seen.add(key)
 }
 return issues
}

/** Graph-level MEP topology summary. Branches are schematic connectivity only. */
export function mepNetwork(home={}) {
 const connections=mepConnections(home).filter(c=>c.valid),points=mepPoints(home),adjacency=new Map(points.map(p=>[p.id,[]]))
 for(const c of connections){adjacency.get(c.from)?.push(c.to);adjacency.get(c.to)?.push(c.from)}
 const degree=[...adjacency].map(([id,links])=>({id,degree:links.length,links})),branches=degree.filter(p=>p.degree>2),isolated=degree.filter(p=>p.degree===0),visited=new Set(),components=[]
 for(const p of points){if(visited.has(p.id))continue;const stack=[p.id],component=[];visited.add(p.id);while(stack.length){const id=stack.pop();component.push(id);for(const next of adjacency.get(id)||[])if(!visited.has(next)){visited.add(next);stack.push(next)}}components.push(component)}
 return {points:points.length,connections:connections.length,degree,branches,isolated,components,cycles:Math.max(0,connections.length-points.length+components.length)}
}
export function auditMepNetwork(home={}) {
 const n=mepNetwork(home),issues=[]
 for(const p of n.branches)issues.push({code:'MEP_BRANCH_REVIEW',severity:'info',ref:p.id,message:`MEP point ${p.id} has ${p.degree} connected branches; confirm the intended junction, fitting and system capacity.`})
 for(const p of n.isolated)issues.push({code:'MEP_ISOLATED_POINT',severity:'info',ref:p.id,message:`MEP point ${p.id} is not connected to another point.`})
 return issues
}


/** Room-aware graph summary. Room IDs are explicit point/connection metadata; no room is guessed from proximity. */
export function mepRoomSchedule(home={}) {
 const points=mepPoints(home),rooms=new Map((home.rooms||[]).map(r=>[r.id,r.name||r.label||r.id]))
 return points.map(p=>({pointId:p.id,system:CATALOG[p.type]?.layer||'Unknown',roomId:p.roomId||p.room||null,roomName:rooms.get(p.roomId||p.room)||'Unassigned',type:p.type,connectedDegree:mepNetwork(home).degree?.find(x=>x.id===p.id)?.degree||0}))
}
const CONDUCTOR_A=[1.5,2.5,4,6,10,16,25,35,50,70,95,120]
/** Indicative single-phase circuit sizing by design current and conservative editable current-capacity table. */
export function sizeElectricalCircuit(input={}) {
 const voltage=Number(input.voltage||230),power=Number(input.powerW),pf=Number(input.powerFactor??.9),derating=Number(input.derating??.8),length=Number(input.lengthM||0),maxDrop=Number(input.maxVoltageDropPct??3)
 if(![voltage,power,pf,derating,length,maxDrop].every(Number.isFinite)||voltage<=0||power<0||pf<=0||pf>1||derating<=0||derating>1||length<0)throw new Error('Circuit sizing inputs are outside valid ranges.')
 const current=power/(voltage*pf),table=input.capacityTable||CONDUCTOR_A.map((area,i)=>({areaMm2:area,ampacityA:[14,20,26,34,46,61,80,99,119,151,182,210][i]})),selected=table.find(x=>x.ampacityA*derating>=current)||null
 const resistance=selected?0.0175/selected.areaMm2:Infinity,dropV=selected?2*length*current*resistance:Infinity
 return {currentA:current,conductorAreaMm2:selected?.areaMm2??null,tableAmpacityA:selected?.ampacityA??null,deratedCapacityA:selected?selected.ampacityA*derating:null,estimatedVoltageDropPct:Number.isFinite(dropV)?dropV/voltage*100:null,voltageDropWithinLimit:Number.isFinite(dropV)&&dropV/voltage*100<=maxDrop,review:!selected?'No conductor in the supplied indicative table meets current.': 'Verify installation method, grouping, ambient temperature, fault protection, earthing and applicable electrical code with a licensed designer.'}
}
/** Water-pipe preliminary internal diameter from flow and selected velocity target. */
export function sizeWaterPipe(input={}) {
 const flow=Number(input.flowLs),velocity=Number(input.velocityMs??1),length=Number(input.lengthM||0),roughness=Number(input.roughnessMm??1.5)
 if(![flow,velocity,length,roughness].every(Number.isFinite)||flow<0||velocity<=0||length<0||roughness<0)throw new Error('Pipe sizing inputs are outside valid ranges.')
 const diameter=flow===0?0:Math.sqrt(4*(flow/1000)/(Math.PI*velocity))*1000
 const bore=[15,20,25,32,40,50,63,75,90,110,125,160,200].find(x=>x>=diameter)
 // Hazen-Williams friction loss, C=150 (CPVC/PVC), nominal size taken as the bore; fittings not included
 const headLossM=flow&&bore?10.67*length*Math.pow(flow/1000,1.852)/(Math.pow(150,1.852)*Math.pow(bore/1000,4.87)):0
 return {headLossM,pressureLossKPa:headLossM*9.81,flowLs:flow,velocityMs:velocity,internalDiameterMm:diameter,nominalNextSizeMm:[15,20,25,32,40,50,63,75,90,110,125,160,200].find(x=>x>=diameter)||null,lengthM:length,roughnessMm:roughness,review:'Preliminary velocity-based bore only; calculate pressure loss, fittings, residual pressure, water hammer and local code requirements before construction.'}
}
