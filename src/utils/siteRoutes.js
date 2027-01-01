/** Shared parser and quantity helpers for provisional site utility polylines. */
export function parseRoute(value) {
  if (Array.isArray(value)) {
    if (value.length < 2 || value.some(p => !Number.isFinite(+p.x) || !Number.isFinite(+p.z))) return { valid:false, points:[], reason:'Enter at least two finite X,Z waypoints.' }
    return { valid:true, points:value.map(p=>({x:+p.x,z:+p.z})) }
  }
  const raw=String(value??'').split(';').map(s=>s.trim()).filter(Boolean)
  if(raw.length<2)return {valid:false,points:[],reason:'Enter at least two X,Z waypoint pairs.'}
  const points=[]
  for(const token of raw){const pair=token.split(',').map(s=>s.trim());if(pair.length!==2||pair.some(s=>s==='')||pair.some(s=>!Number.isFinite(Number(s))))return {valid:false,points:[],reason:`Invalid waypoint “${token}”. Use X,Z pairs such as 0,0; 5,0; 5,8.`};points.push({x:Number(pair[0]),z:Number(pair[1])})}
  if(points.some((p,i)=>i&&Math.hypot(p.x-points[i-1].x,p.z-points[i-1].z)<.001))return {valid:false,points,reason:'Consecutive route waypoints must not be identical.'}
  return {valid:true,points}
}
export function routeLength(points=[]) { return points.slice(1).reduce((sum,p,i)=>sum+Math.hypot(p.x-points[i].x,p.z-points[i].z),0) }
export function routeBoundsIssues(points,bounds) {
  if(!bounds)return []
  return points.flatMap((p,i)=>p.x<bounds.x1||p.x>bounds.x2||p.z<bounds.z1||p.z>bounds.z2?[i]:[])
}

const segmentDistance=(a,b,c,d)=>{
 const orient=(p,q,r)=>(q.x-p.x)*(r.z-p.z)-(q.z-p.z)*(r.x-p.x)
 const on=(p,q,r)=>Math.min(p.x,q.x)-1e-8<=r.x&&r.x<=Math.max(p.x,q.x)+1e-8&&Math.min(p.z,q.z)-1e-8<=r.z&&r.z<=Math.max(p.z,q.z)+1e-8
 const o1=orient(a,b,c),o2=orient(a,b,d),o3=orient(c,d,a),o4=orient(c,d,b)
 if(o1*o2<=0&&o3*o4<=0&&on(a,b,c)&&on(a,b,d)||o1*o2<0&&o3*o4<0)return 0
 const pointSeg=(p,u,v)=>{const dx=v.x-u.x,dz=v.z-u.z,t=Math.max(0,Math.min(1,((p.x-u.x)*dx+(p.z-u.z)*dz)/(dx*dx+dz*dz||1)));return Math.hypot(p.x-u.x-t*dx,p.z-u.z-t*dz)}
 return Math.min(pointSeg(a,c,d),pointSeg(b,c,d),pointSeg(c,a,b),pointSeg(d,a,b))
}
export function routeClearanceIssues(routes,minimums={}) {
 const defaults={'gas|water':0.3,'electric|water':0.3,'gas|electric':0.3,'sewer|water':0.5,'electric|sewer':0.3,'fibre|gas':0.3}
 const entries=Object.entries(routes||{}).map(([name,value])=>{const p=parseRoute(value);return [name,p.valid?p.points:[]]}).filter(([,p])=>p.length>1),issues=[]
 for(let i=0;i<entries.length;i++)for(let j=i+1;j<entries.length;j++){
  const [ka,a]=entries[i],[kb,b]=entries[j],key=[ka,kb].sort().join('|'),limit=minimums[key]??defaults[key]
  if(limit===undefined)continue
  let closest=Infinity
  for(let x=1;x<a.length;x++)for(let y=1;y<b.length;y++)closest=Math.min(closest,segmentDistance(a[x-1],a[x],b[y-1],b[y]))
  if(closest<limit)issues.push({code:'UTILITY_CLEARANCE_REVIEW',severity:'warning',ref:`${ka}/${kb}`,distance:closest,required:limit,message:`${ka} and ${kb} schematic routes are ${closest.toFixed(2)} m apart; review the provisional ${limit.toFixed(2)} m separation allowance against local utility standards and actual installation details.`})
 }
 return issues
}

/** Plan-distance screening between utility polylines and preliminary footing centres. */
export function routeFoundationIssues(routes={},foundationPoints=[],minimum=0.75) {
 const issues=[]
 const pointSegment=(p,a,b)=>{const dx=b.x-a.x,dz=b.z-a.z,t=Math.max(0,Math.min(1,((p.x-a.x)*dx+(p.z-a.z)*dz)/(dx*dx+dz*dz||1)));return Math.hypot(p.x-a.x-t*dx,p.z-a.z-t*dz)}
 for(const [service,value] of Object.entries(routes||{})){
  const parsed=parseRoute(value);if(!parsed.valid)continue
  for(const footing of foundationPoints||[]){let closest=Infinity
   for(let i=1;i<parsed.points.length;i++)closest=Math.min(closest,pointSegment(footing,parsed.points[i-1],parsed.points[i]))
   if(closest<minimum)issues.push({code:'UTILITY_FOUNDATION_PROXIMITY',severity:'warning',ref:`${service}/${footing.id||'footing'}`,distance:closest,required:minimum,message:`${service} route passes ${closest.toFixed(2)} m from preliminary foundation mark ${footing.id||''}; review in plan and section against actual footing dimensions, service depth and local separation requirements.`})
  }
 }
 return issues
}
