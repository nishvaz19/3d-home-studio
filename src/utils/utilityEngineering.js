import {parseRoute} from './siteRoutes.js'

export const DEFAULT_UTILITY_DEPTHS={water:0.9,gas:0.9,electric:0.75,fibre:0.6,sewer:1.2,stormwater:0.6}
const dist=(a,b)=>Math.hypot(a.x-b.x,a.z-b.z)
const pointSegment=(p,a,b)=>{const dx=b.x-a.x,dz=b.z-a.z,t=Math.max(0,Math.min(1,((p.x-a.x)*dx+(p.z-a.z)*dz)/(dx*dx+dz*dz||1)));return Math.hypot(p.x-a.x-t*dx,p.z-a.z-t*dz)}
/** The routes the plan and price use (services.<name>Route), carrying the depth and invert data from utilityRoutes. A switched-off service is dropped. */
export function effectiveUtilityRoutes(infrastructure={}) {
 const services=infrastructure.services||{},out={...infrastructure.utilityRoutes}
 for(const key of ['water','gas','electric','fibre','sewer']){
  if(services[key]===false){delete out[key];continue}
  const drawn=String(services[key+'Route']||'').trim()
  if(services[key]&&drawn)out[key]={...out[key],route:drawn,points:undefined}
 }
 return out
}
export function utilityRoutes3D(services={}) {
 return Object.entries(services).filter(([k,v])=>v&&typeof v==='object'&&v.enabled!==false).map(([service,v])=>{const parsed=parseRoute(v.points||v.route||[]);const depth=Number.isFinite(+v.depth)?+v.depth:(DEFAULT_UTILITY_DEPTHS[service]??.75);return {service,valid:parsed.valid,reason:parsed.reason,depth,points:parsed.points.map(p=>({...p,y:Number.isFinite(+p.y)?+p.y:-depth})),chamberIds:v.chamberIds||[]}})
}
export function auditUtilityDepths(services={},chambers=[]) {
 const routes=utilityRoutes3D(services),issues=[]
 for(const r of routes){if(!r.valid){issues.push({code:'UTILITY_3D_ROUTE_INVALID',severity:'warning',ref:r.service,message:`${r.service}: ${r.reason}`});continue}if(r.depth<0.3||r.depth>5)issues.push({code:'UTILITY_DEPTH_REVIEW',severity:'warning',ref:r.service,message:`${r.service} depth ${r.depth} m is outside the preliminary 0.30–5.00 m review band.`})}
 const segmentDistance=(a,b,c,d)=>{const orient=(p,q,r)=>(q.x-p.x)*(r.z-p.z)-(q.z-p.z)*(r.x-p.x),on=(p,q,r)=>r.x>=Math.min(p.x,q.x)-1e-8&&r.x<=Math.max(p.x,q.x)+1e-8&&r.z>=Math.min(p.z,q.z)-1e-8&&r.z<=Math.max(p.z,q.z)+1e-8;const o1=orient(a,b,c),o2=orient(a,b,d),o3=orient(c,d,a),o4=orient(c,d,b);if((o1*o2<0&&o3*o4<0)||(Math.abs(o1)<1e-8&&on(a,b,c))||(Math.abs(o2)<1e-8&&on(a,b,d))||(Math.abs(o3)<1e-8&&on(c,d,a))||(Math.abs(o4)<1e-8&&on(c,d,b)))return 0;return Math.min(pointSegment(a,c,d),pointSegment(b,c,d),pointSegment(c,a,b),pointSegment(d,a,b))}
 for(let i=0;i<routes.length;i++)for(let j=i+1;j<routes.length;j++){const a=routes[i],b=routes[j];let closest=Infinity,plan=Infinity;for(let x=1;x<a.points.length;x++)for(let y=1;y<b.points.length;y++){const d=segmentDistance(a.points[x-1],a.points[x],b.points[y-1],b.points[y]);plan=Math.min(plan,d);closest=Math.min(closest,Math.hypot(d,Math.abs(a.depth-b.depth)))}if(plan<.3&&closest<.3)issues.push({code:'UTILITY_3D_CLASH',severity:'warning',ref:`${a.service}/${b.service}`,message:`${a.service} and ${b.service} routes are within 0.30 m in plan and depth; resolve the 3D crossing and confirm local utility separation rules.`})}
 for(const c of chambers||[]){if(!Number.isFinite(+c.x)||!Number.isFinite(+c.z)||!Number.isFinite(+c.depth))issues.push({code:'UTILITY_CHAMBER_INVALID',severity:'error',ref:c.id,message:'Utility chamber requires finite X, Z and depth values.'});if(+c.depth<.3||+c.depth>5)issues.push({code:'UTILITY_CHAMBER_DEPTH',severity:'warning',ref:c.id,message:`Chamber ${c.id} depth needs engineering review.`})}
 return issues
}
export function normaliseUtilityChamber(chamber={}) {
 const x=Number(chamber.x),z=Number(chamber.z),depth=Number(chamber.depth??0.75),width=Number(chamber.width??0.6),length=Number(chamber.length??0.6)
 if(![x,z,depth,width,length].every(Number.isFinite)||width<=0||length<=0||depth<0)throw new Error('Chamber coordinates, depth and positive dimensions are required.')
 return {id:chamber.id||`CH-${Date.now()}`,name:String(chamber.name||'Inspection chamber'),service:String(chamber.service||'shared'),x,z,depth,width,length,coverLevel:Number(chamber.coverLevel)||0,notes:String(chamber.notes||'')}
}

/** Compare buried route elevations with footing excavation envelopes in plan and depth. */
export function routeFoundation3DIssues(services={},foundationPoints=[],clearance=0.3) {
 const routes=utilityRoutes3D(services),issues=[]
 for(const route of routes){if(!route.valid)continue;for(const footing of foundationPoints||[]){const half=Math.max(.15,(Number(footing.width)||.9)/2),footDepth=Math.max(.3,Number(footing.depth)||1.2);let closest=Infinity
  for(let i=1;i<route.points.length;i++)closest=Math.min(closest,pointSegment({x:footing.x,z:footing.z},route.points[i-1],route.points[i]))
  const vertical=Math.max(0,Math.max(-route.depth,-footDepth)-Math.min(0,0));
  if(closest<half+clearance&&route.depth<=footDepth+clearance)issues.push({code:'UTILITY_FOUNDATION_3D_CLASH',severity:'warning',ref:`${route.service}/${footing.id||'footing'}`,message:`${route.service} route is ${closest.toFixed(2)} m from ${footing.id||'foundation object'} and its provisional burial depth intersects the footing excavation band; coordinate in section.`})
 }}
 return issues
}


/** Local survey grid transform; rotation is clockwise from project X to survey East. */
export function projectToSurvey(point,control={}) {
 const ox=Number(control.easting||0),oy=Number(control.northing||0),rotation=Number(control.rotationDeg||0)*Math.PI/180,scale=Number(control.scale??1)
 if(![point?.x,point?.z,ox,oy,rotation,scale].every(v=>Number.isFinite(Number(v)))||scale<=0)throw new Error('Survey control and point coordinates must be finite; scale must be positive.')
 return {easting:ox+scale*(point.x*Math.cos(rotation)-point.z*Math.sin(rotation)),northing:oy+scale*(point.x*Math.sin(rotation)+point.z*Math.cos(rotation)),datum:control.datum||'Local project datum',crs:control.crs||'Unspecified local grid'}
}
/** Invert and gradient schedule. Invert levels are absolute project datum elevations in metres. */
export function utilityInvertSchedule(services={}) {
 return Object.entries(services).filter(([,v])=>v&&typeof v==='object'&&v.enabled!==false).flatMap(([service,v])=>{const parsed=parseRoute(v.points||v.route||[]);if(!parsed.valid)return [{service,valid:false,reason:parsed.reason}];const levels=Array.isArray(v.inverts)?v.inverts:[];return parsed.points.slice(1).map((p,i)=>{const a=levels[i],b=levels[i+1],length=Math.hypot(p.x-parsed.points[i].x,p.z-parsed.points[i].z),fall=a!=null&&b!=null?Number(a)-Number(b):null;return {service,segment:i+1,lengthM:length,upstreamInvertM:a==null?null:Number(a),downstreamInvertM:b==null?null:Number(b),fallM:fall,gradient:fall==null||length===0?null:fall/length,gradientPercent:fall==null||length===0?null:fall/length*100,validInverts:a!=null&&b!=null&&Number.isFinite(Number(a))&&Number.isFinite(Number(b))}})})
}
/** 3D centreline clearance, with service radii and user-defined clearance envelope. */
export function utilityClearancePairs(services={},defaults={}) {
 const routes=utilityRoutes3D(services),pairs=[]
 for(let i=0;i<routes.length;i++)for(let j=i+1;j<routes.length;j++){const a=routes[i],b=routes[j];if(!a.valid||!b.valid)continue;let min=Infinity,where=null
  for(let x=1;x<a.points.length;x++)for(let y=1;y<b.points.length;y++){const d=segmentDistance3D(a.points[x-1],a.points[x],b.points[y-1],b.points[y]);if(d<min){min=d;where={aSegment:x,bSegment:y}}}
  const required=Number(defaults[`${a.service}:${b.service}`]??defaults.default??.3),radius=(Number(services[a.service]?.diameter||0)+Number(services[b.service]?.diameter||0))/2
  pairs.push({a:a.service,b:b.service,minimumCentrelineM:min,clearanceAfterRadiusM:min-radius,requiredClearanceM:required,passes:min-radius>=required,where})
 }
 return pairs
}
function segmentDistance3D(p1,q1,p2,q2){const u={x:q1.x-p1.x,y:q1.y-p1.y,z:q1.z-p1.z},v={x:q2.x-p2.x,y:q2.y-p2.y,z:q2.z-p2.z},w={x:p1.x-p2.x,y:p1.y-p2.y,z:p1.z-p2.z},dot=(a,b)=>a.x*b.x+a.y*b.y+a.z*b.z,a=dot(u,u),b=dot(u,v),c=dot(v,v),d=dot(u,w),e=dot(v,w),den=a*c-b*b;let s=den?Math.max(0,Math.min(1,(b*e-c*d)/den)):0,t=c?Math.max(0,Math.min(1,(b*s+e)/c)):0;s=a?Math.max(0,Math.min(1,(b*t-d)/a)):0;t=c?Math.max(0,Math.min(1,(b*s+e)/c)):0;return Math.hypot(w.x+s*u.x-t*v.x,w.y+s*u.y-t*v.y,w.z+s*u.z-t*v.z)}
