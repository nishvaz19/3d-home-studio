import {auditMepConnections} from './mep.js'
import {parseRoute,routeBoundsIssues,routeClearanceIssues,routeFoundationIssues} from './siteRoutes.js'
import {roofZoneIssues} from './roof.js'
import {auditFoundationLayout,foundationLayout} from './foundation.js'
import {auditRoofDrainage} from './roofEngineering.js'
import {auditFoundationStructuralModel} from './foundation.js'
import {auditUtilityDepths,routeFoundation3DIssues,utilityInvertSchedule,utilityClearancePairs,effectiveUtilityRoutes} from './utilityEngineering.js'
import {auditMepNetwork} from './mep.js'
import {len} from './geometry.js'
import {auditSpiralStaircase} from './staircase.js'

/** Lightweight model-integrity checks. These are coordination warnings, not code compliance checks. */
export function auditHome(home={}) {
  const walls=home.walls||[], openings=home.openings||[], issues=[]
  const ids=new Set(), degree=new Map()
  const point=(x,z)=>`${Number(x).toFixed(3)},${Number(z).toFixed(3)}`
  const add=(code,severity,message,ref)=>issues.push({code,severity,message,ref})
  for(const w of walls){
    if(!w.id||ids.has(w.id))add('DUPLICATE_WALL_ID','error','Wall identifiers must be unique.',w.id)
    ids.add(w.id)
    if(!Number.isFinite(len(w))||len(w)<0.01)add('ZERO_LENGTH_WALL','error','A wall has zero or invalid length.',w.id)
    for(const p of [point(w.x1,w.z1),point(w.x2,w.z2)])degree.set(p,(degree.get(p)||0)+1)
  }
  const wallById=new Map(walls.map(w=>[w.id,w]))
  for(const o of openings){
    const w=wallById.get(o.wall)
    if(!w){add('ORPHAN_OPENING','error','An opening references a wall that does not exist.',o.id);continue}
    if(!Number.isFinite(+o.t)||+o.t<0||+o.t>1)add('OPENING_POSITION','error','An opening position must be between 0 and 1 along its host wall.',o.id)
    if(!Number.isFinite(+o.width)||+o.width<=0||+o.width>len(w))add('OPENING_WIDTH','error','An opening width must be positive and no longer than its host wall.',o.id)
    if((+o.sill||0)<0||(+o.height||0)<=0||(+o.sill||0)+(+o.height||0)>(+home.height||3)+0.001)add('OPENING_HEIGHT','warning','Opening sill and height extend outside the configured storey height.',o.id)
    if(o.kind==='window'&&(+o.sill||0)<0.9)add('LOW_WINDOW_SILL','warning','Low window sill: review guarding, fall protection and furniture access for the actual floor level.',o.id)
  }
  for(const [p,n] of degree)if(n===1)add('OPEN_WALL_ENDPOINT','warning',`Unjoined wall endpoint at ${p}. Confirm this is an intentional free end.`)
  // Duplicate or overlapping openings can create impossible host-wall geometry.
  for(const w of walls){
    const hosted=openings.filter(o=>o.wall===w.id&&Number.isFinite(+o.t)&&Number.isFinite(+o.width)).sort((a,b)=>(+a.t)-(+b.t))
    for(let i=1;i<hosted.length;i++){
      const a=hosted[i-1],b=hosted[i],gap=(+b.t-(+a.t))*len(w)-(+a.width/2)-(+b.width/2)
      if(gap<-.001)add('OPENING_OVERLAP','error',`Openings ${a.id||'A'} and ${b.id||'B'} overlap on the same wall.`,b.id)
    }
    if(!(+w.thickness>0)&&w.thickness!==undefined)add('WALL_THICKNESS','warning','Wall thickness must be positive; the project default may be used instead.',w.id)
  }
  const services=home.infrastructure?.services||{},siteBounds=walls.length?{x1:Math.min(...walls.flatMap(w=>[w.x1,w.x2])),x2:Math.max(...walls.flatMap(w=>[w.x1,w.x2])),z1:Math.min(...walls.flatMap(w=>[w.z1,w.z2])),z2:Math.max(...walls.flatMap(w=>[w.z1,w.z2]))}:null
  for(const key of ['water','gas','electric','fibre','sewer'])if(services[key]&&String(services[key+'Route']||'').trim()){
    const parsed=parseRoute(services[key+'Route'])
    if(!parsed.valid)add('UTILITY_ROUTE_FORMAT','warning',`${key} route: ${parsed.reason}`)
    else {const outside=routeBoundsIssues(parsed.points,siteBounds);if(outside.length)add('UTILITY_ROUTE_OUTSIDE_SITE','warning',`${key} route has ${outside.length} waypoint(s) outside the current model bounds. Confirm the external site plan and connection points.`)}
  }
  for(const issue of routeClearanceIssues(Object.fromEntries(['water','gas','electric','fibre','sewer'].filter(k=>services[k]).map(k=>[k,services[k+'Route']] ))))add(issue.code,issue.severity,issue.message,issue.ref)
  if(home.infrastructure?.enabled)for(const issue of routeFoundationIssues(Object.fromEntries(['water','gas','electric','fibre','sewer'].filter(k=>services[k]).map(k=>[k,services[k+'Route']])),foundationLayout(home)))add(issue.code,issue.severity,issue.message,issue.ref)
  for(const issue of roofZoneIssues(home))add(issue.code,issue.severity,issue.message,issue.ref)
  for(const issue of auditRoofDrainage(home))add(issue.code,issue.severity,issue.message,issue.ref)
  const utilityDepths=effectiveUtilityRoutes(home.infrastructure);for(const issue of auditUtilityDepths(utilityDepths,home.infrastructure?.chambers||[]))add(issue.code,issue.severity,issue.message,issue.ref)
  for(const segment of utilityInvertSchedule(utilityDepths)){if(!segment.validInverts)add('UTILITY_INVERT_MISSING','info',`${segment.service} segment ${segment.segment} needs surveyed upstream and downstream invert levels.`,segment.service);else if(segment.gradient<0)add('UTILITY_INVERT_REVERSE_FALL','warning',`${segment.service} segment ${segment.segment} rises in the entered flow direction; verify route direction and invert data.`,segment.service);else if(segment.gradient===0)add('UTILITY_INVERT_ZERO_FALL','warning',`${segment.service} segment ${segment.segment} has zero entered fall.`,segment.service)}
  for(const pair of utilityClearancePairs(utilityDepths))if(!pair.passes)add('UTILITY_CLEARANCE_ENVELOPE','warning',`${pair.a} / ${pair.b} clearance ${pair.clearanceAfterRadiusM.toFixed(2)} m is below the configured ${pair.requiredClearanceM} m envelope.`,`${pair.a}/${pair.b}`)
  if(home.infrastructure?.enabled)for(const issue of routeFoundation3DIssues(utilityDepths,foundationLayout(home)))add(issue.code,issue.severity,issue.message,issue.ref)
  if(home.infrastructure?.enabled)for(const issue of auditFoundationLayout(home))add(issue.code,issue.severity,issue.message,issue.ref)
  if(home.infrastructure?.enabled)for(const issue of auditFoundationStructuralModel(home))add(issue.code,issue.severity,issue.message,issue.ref)
  for(const issue of auditMepConnections(home))add(issue.code,issue.severity,issue.message,issue.ref)
  for(const issue of auditMepNetwork(home))add(issue.code,issue.severity,issue.message,issue.ref)
  for(const item of (home.items||[]).filter(i=>i.type==='spiral_staircase'))for(const issue of auditSpiralStaircase(item))add(issue.code,issue.severity,issue.message,item.id)
  if(!walls.length)add('NO_WALLS','warning','No walls are present; drawing and room detection are unavailable.')
  if(!home.openings)add('NO_OPENINGS','info','No opening data is present.')
  return issues
}
