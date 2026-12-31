import {useState} from 'react'
import {useHome} from '../store/useHome.js'
import {useView} from '../store/useView.js'
import {useSession} from '../utils/session.js'
import {quoteData,buildQuote} from '../utils/quote.js'
import {QUOTE_TEMPLATE} from '../utils/merge.js'

// Asks the 3D scene for stills of the design. Without WebGL the quotation still has the floor plan.
const capture=()=>new Promise(done=>{const t=setTimeout(()=>done([]),6000);useView.setState({cmd:{type:'shots',n:Date.now(),done:s=>{clearTimeout(t);done(s)}}})})
const font=async name=>{const r=await fetch(`${import.meta.env?.BASE_URL||'/'}fonts/quote-${name}.ttf`);if(!r.ok)throw new Error('font')
 const bytes=new Uint8Array(await r.arrayBuffer());let s='';for(let i=0;i<bytes.length;i+=32768)s+=String.fromCharCode(...bytes.subarray(i,i+32768));return btoa(s)}
export default function QuotePDF(){
 const home=useHome(s=>s.home), edit=useHome(s=>s.edit), user=useSession(s=>s.user), [note,setNote]=useState(''), [busy,setBusy]=useState(false)
 const customer=user?.role==='customer'?user.name:undefined, data=quoteData(home,{customer}), k=home.contract||{}
 const set=patch=>edit(h=>({...h,contract:{...h.contract,...patch}}))
 const download=async()=>{setBusy(true);setNote('Preparing your quotation…')
  try{const [{jsPDF},{autoTable},regular,bold,shots]=await Promise.all([import('jspdf'),import('jspdf-autotable'),font('regular'),font('bold'),capture()])
   buildQuote(useHome.getState().home,{jsPDF,autoTable,fonts:{regular,bold}},{shots,customer}).save(`quotation-${data.row.number}.pdf`)
   setNote(shots.length?'Quotation downloaded.':'Quotation downloaded without 3D views (the 3D view is not available).')
  }catch(e){console.error(e);setNote('Could not create the quotation.')}finally{setBusy(false)}}
 const field=(key,label)=><label>{label} <input value={k[key]??''} onChange={e=>set({[key]:e.target.value})}/></label>
 return <div className="quote">
  <p>{field('name','Quote for')} {field('address','Address for the quote')}</p>
  <button disabled={busy} onClick={download}>Download quotation (PDF)</button> <span role="status">{note}</span>
  {data.letter.missing.length>0&&<p role="alert">Fill in before sending: {data.letter.missing.join(', ')}</p>}
  {user?.role!=='customer'&&<details><summary>Edit quotation letter</summary><textarea aria-label="Quotation letter template" rows="12" style={{width:'100%'}} value={k.quoteTemplate??QUOTE_TEMPLATE} onChange={e=>set({quoteTemplate:e.target.value})}/><button onClick={()=>set({quoteTemplate:undefined})}>Restore standard letter</button></details>}
 </div>
}
