// Step log built on the undo history: kept in this browser, survives a refresh or crash, downloadable.
import {useHome} from '../store/useHome.js'
import {useSession} from './session.js'
const KEY='hs-activity'
const read=()=>{try{return JSON.parse(localStorage.getItem(KEY))||[]}catch{return []}}
let steps=read()
export function note(kind,text){
 const t=new Date().toISOString(), last=steps.at(-1)
 // Typing makes one edit per key: count repeats instead of listing them.
 if(last&&last.kind===kind&&last.text===text){last.n=(last.n||1)+1;last.t=t}else steps=[...steps.slice(-299),{t,kind,text}]
 try{localStorage.setItem(KEY,JSON.stringify(steps))}catch{/* storage full or blocked: the log stays in memory */}
 share()
}
// Signed in to a server: send the log there too, so diagnostics.sh can fetch it from a phone's session.
let timer
function share(){clearTimeout(timer);timer=setTimeout(()=>{const token=useSession.getState().user?.token
 if(token)fetch('/api/diagnostics',{method:'POST',headers:{'content-type':'application/json',authorization:`Bearer ${token}`},body:JSON.stringify({log:report()})}).catch(()=>{})},1000)}
const count=h=>`${h.walls.length} walls, ${h.openings.length} openings, ${h.items.length} items`
const changed=(a,b)=>Object.keys({...a,...b}).filter(k=>a[k]!==b[k]).join(', ')
function report(){
 // Names, addresses and business details are left out of the saved design.
 const {contract,biz,...design}=useHome.getState().home
 const text=[`3D Home Studio activity log ${new Date().toISOString()}`,navigator.userAgent,'',
  ...steps.map(s=>`${s.t} ${s.kind.padEnd(6)} ${s.text}${s.n?` (x${s.n})`:''}`),'','Last design:',JSON.stringify(design)].join('\n')
 return text
}
export function downloadLog(){
 const text=report()
 const a=document.createElement('a');a.href=URL.createObjectURL(new Blob([text],{type:'text/plain'}));a.download='home-studio-log.txt';a.click()
 setTimeout(()=>URL.revokeObjectURL(a.href),10000)
}
useSession.subscribe(share)
note('OPEN','page loaded')
useHome.subscribe((s,p)=>{if(s.home===p.home)return
 const kind=s.home===p.past.at(-1)?'UNDO':s.home===p.future[0]?'REDO':s.past!==p.past?'EDIT':'LOAD'
 note(kind,`changed ${changed(p.home,s.home)}; now ${count(s.home)}`)})
addEventListener('click',e=>{const el=e.target.closest?.('button,summary');if(el)note('CLICK',(el.getAttribute('aria-label')||el.textContent).trim().replace(/\s+/g,' ').slice(0,80))},true)
addEventListener('error',e=>note('CRASH',String(e.error?.stack||e.message).slice(0,600)))
addEventListener('unhandledrejection',e=>note('CRASH',String(e.reason?.stack||e.reason).slice(0,600)))
const error=console.error.bind(console)
console.error=(...a)=>{note('ERROR',a.map(x=>x?.stack||String(x)).join(' ').slice(0,600));error(...a)}
