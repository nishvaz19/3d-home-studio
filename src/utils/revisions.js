/** Named project snapshots for lightweight design alternatives and estimate deltas. */
export function createRevision(home,name,total,quoteRows=[]) {
  const label=String(name||'').trim()
  if(!label)throw new Error('A revision name is required.')
  const {revisions=[],...meta}=home.drafter||{}
  const snapshot=JSON.parse(JSON.stringify({...home,drafter:{...meta,revisions:[]}}))
  return {id:`rev-${Date.now()}-${revisions.length+1}`,name:label,createdAt:new Date().toISOString(),total:Number(total)||0,quoteRows:JSON.parse(JSON.stringify(quoteRows||[])),snapshot}
}
export function restoreRevision(home,revision) {
  if(!revision?.snapshot)throw new Error('Revision snapshot is unavailable.')
  return {...revision.snapshot,drafter:{...(revision.snapshot.drafter||{}),revisions:home.drafter?.revisions||[]}}
}
export function compareRevision(total,revision,currentHome=null,currentQuoteRows=[]) {
  const baseline=Number(revision?.total)||0,current=Number(total)||0
  const oldRows=new Map((revision?.quoteRows||[]).map(r=>[r.key||r.name,r])),newRows=new Map((currentQuoteRows||[]).map(r=>[r.key||r.name,r])),costLines=[...new Set([...oldRows.keys(),...newRows.keys()])].map(key=>({key,name:(newRows.get(key)||oldRows.get(key)).name||key,unit:(newRows.get(key)||oldRows.get(key)).unit||'',baselineQty:oldRows.get(key)?.qty||0,currentQty:newRows.get(key)?.qty||0,baseline:oldRows.get(key)?.amount||0,current:newRows.get(key)?.amount||0,delta:(newRows.get(key)?.amount||0)-(oldRows.get(key)?.amount||0)})).filter(r=>r.delta!==0);return {baseline,current,delta:current-baseline,percent:baseline?((current-baseline)/baseline)*100:0,...(currentQuoteRows?.length?{costLines}:{}),...(currentHome&&revision?.snapshot?{diff:revisionDiff(currentHome,revision)}:{})}
}

const serial=value=>JSON.stringify(value??null)
function collectionDiff(current=[],baseline=[],key='id') {
 const a=new Map((current||[]).map((x,i)=>[String(x?.[key]??`${key}-${i}`),x]))
 const b=new Map((baseline||[]).map((x,i)=>[String(x?.[key]??`${key}-${i}`),x]))
 const added=[],removed=[],changed=[]
 for(const [id,value] of a){if(!b.has(id))added.push(id);else if(serial(value)!==serial(b.get(id)))changed.push(id)}
 for(const id of b.keys())if(!a.has(id))removed.push(id)
 return {added,removed,changed,total:added.length+removed.length+changed.length}
}
/** Object-level comparison against a saved snapshot; reports changed IDs, not inferred geometry equivalence. */
export function revisionDiff(current={},revision={}) {
 const base=revision.snapshot||{},groups={
  walls:collectionDiff(current.walls,base.walls),
  openings:collectionDiff(current.openings,base.openings),
  placedItems:collectionDiff(current.items,base.items),
  annotations:collectionDiff(current.drafter?.annotations,base.drafter?.annotations),
  mepConnections:collectionDiff(current.mep?.connections,base.mep?.connections),
  contractorBids:collectionDiff(current.contractorBids,base.contractorBids),
  contractorAwards:collectionDiff(current.contractorAwards,base.contractorAwards)
 }
 const configGroups={roof:{roof:current.roof,roofStyle:current.roofStyle,terrace:current.terrace,signature:current.signature},infrastructure:current.infrastructure,rooms:current.rooms},baseGroups={roof:{roof:base.roof,roofStyle:base.roofStyle,terrace:base.terrace,signature:base.signature},infrastructure:base.infrastructure,rooms:base.rooms}
 for(const [key,label] of [['roof','Roof configuration'],['infrastructure','Foundation / site infrastructure'],['rooms','Room metadata']]){
  const changed=serial(configGroups[key])!==serial(baseGroups[key]);groups[key]={added:[],removed:[],changed:changed?[label]:[],total:changed?1:0}
 }
 return groups
}


/** Which saved revision a handover of this model corresponds to. */
export function revisionReference(home={},selectedId='') {
  const revisions=home.drafter?.revisions||[],revision=revisions.find(r=>r.id===selectedId)||revisions.at(-1)
  if(!revision)return 'No saved revision'
  const model=h=>{const {drafter={},...rest}=h||{},{revisions:_,...meta}=drafter;return JSON.stringify({...rest,drafter:meta})}
  return `${model(home)===model(revision.snapshot)?'Matches saved revision':'Changed since saved revision'}: ${revision.name} (${revision.id})`
}

/** Side-by-side alternative summary with estimate and measurable project deltas. */
export function compareAlternatives(currentHome, currentQuote, revision, currentQuoteRows=[]) {
 const diff=revisionDiff(currentHome,revision),baselineRows=revision?.snapshot?.quoteRows||[]
 const rowsByKey=rows=>new Map((rows||[]).map(r=>[r.key||r.name,r]))
 const a=rowsByKey(currentQuoteRows),b=rowsByKey(revision?.quoteRows||baselineRows),keys=[...new Set([...a.keys(),...b.keys()])]
 const costLines=keys.map(key=>({key,current:a.get(key)?.amount||0,baseline:b.get(key)?.amount||0,delta:(a.get(key)?.amount||0)-(b.get(key)?.amount||0)})).filter(x=>x.current!==x.baseline)
 return {name:revision?.name||'Saved alternative',baselineTotal:Number(revision?.total)||0,currentTotal:Number(currentQuote?.total)||0,delta:(Number(currentQuote?.total)||0)-(Number(revision?.total)||0),diff,costLines,baselineSnapshot:revision?.snapshot||null,currentSnapshot:currentHome}
}


/** Contractor bid normalization against a common bill of quantities. Missing lines remain visible, never treated as zero-price awards. */
export function normalizeContractorBid(bid={},boq=[]) {
 const lines=Array.isArray(bid.lines)?bid.lines:[],byKey=new Map(lines.map(l=>[String(l.key),l])),normalized=boq.map(item=>{const line=byKey.get(String(item.key)),qty=Number(item.quantity||0),rate=line&&line.rate!==''&&line.rate!=null&&Number.isFinite(Number(line.rate))?Number(line.rate):null;return {key:item.key,description:item.description||item.name||item.key,unit:item.unit||'',quantity:qty,rate,amount:rate==null?null:rate*qty,included:line?.included!==false&&line!=null,exclusion:line?.exclusion||'',qualification:line?.qualification||''}})
 const subtotal=normalized.reduce((sum,l)=>sum+(l.included?(l.amount??0):0),0),taxRate=Number(bid.taxRate||0),contingencyRate=Number(bid.contingencyRate||0),excluded=normalized.filter(l=>!!l.exclusion||(!l.included&&l.rate!=null)),missing=normalized.filter(l=>l.rate==null&&!l.exclusion)
 return {id:bid.id||`bid-${Date.now()}`,contractor:String(bid.contractor||'Unnamed contractor'),currency:bid.currency||'INR',submittedAt:bid.submittedAt||null,revisionId:bid.revisionId||null,lines:normalized,subtotal,taxRate,tax:subtotal*taxRate/100,contingencyRate,contingency:subtotal*contingencyRate/100,comparableTotal:subtotal*(1+(taxRate+contingencyRate)/100),excluded,missing,scopeComplete:excluded.length===0,qualifications:String(bid.qualifications||''),valid:missing.length===0}
}
export function compareContractorBids(bids=[],boq=[]) {
 const normalized=bids.map(b=>normalizeContractorBid(b,boq)),valid=normalized.filter(b=>b.valid&&b.scopeComplete),totals=valid.map(b=>b.comparableTotal),low=totals.length?Math.min(...totals):null
 return {bids:normalized,lowestComparableBidId:low==null?null:valid.find(b=>b.comparableTotal===low)?.id,spread:totals.length?Math.max(...totals)-low:null,ranked:valid.slice().sort((a,b)=>a.comparableTotal-b.comparableTotal).map((b,i)=>({...b,rank:i+1})),warning:'Lowest price is not an award recommendation. Evaluate scope, exclusions, qualifications, programme, credentials and technical compliance.'}
}
export function createAwardRecord(bid,revisionId,approver,notes='') {
 if(!bid?.id||!bid.valid||!revisionId||bid.revisionId&&bid.revisionId!==revisionId||!String(approver||'').trim())throw new Error('Award requires a complete normalized bid, a project revision ID and a named approver.')
 return {id:`award-${Date.now()}`,bidId:bid.id,revisionId,approver:String(approver).trim(),awardedAt:new Date().toISOString(),comparableTotal:bid.comparableTotal,currency:bid.currency,notes:String(notes),status:'proposed-award'}
}

/** Freeze an award against a named project revision; later design edits do not silently mutate its basis. */
export function attachAwardToRevision(home,award) {
 if(!award?.id||!award.revisionId)throw new Error('Award must reference a saved project revision.')
 const revisions=home.drafter?.revisions||[]
 if(!revisions.some(r=>r.id===award.revisionId))throw new Error('Award revision does not exist in this project.')
 return {...home,contractorAwards:[...(home.contractorAwards||[]).filter(a=>a.id!==award.id),JSON.parse(JSON.stringify(award))]}
}
