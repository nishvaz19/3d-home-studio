import {picture} from '../utils/image.js'
import {useEffect,useState} from 'react'
import {bounds} from '../utils/geometry.js'
import {priceHome} from '../utils/pricing.js'
import {schedule} from '../utils/payment.js'
import {useHome} from '../store/useHome.js'
import {useSession} from '../utils/session.js'
import {vastu} from '../utils/vastu.js'
export default function India({view:[v,set]}){
 const {home,edit,hidden}=useHome(), {user,customer}=useSession(), r=vastu(home), key=`draft:${user.id}:${customer}`
 useEffect(()=>useHome.subscribe((s,p)=>{if(s.home!==p.home&&s.past.length)try{localStorage.setItem(key,JSON.stringify(s.home));setSaved(new Date().toLocaleTimeString('en-IN'))}catch{}}),[key])
 const restore=()=>{try{const d=JSON.parse(localStorage.getItem(key));if(d)edit(()=>d)}catch{}}
 const [saved,setSaved]=useState('')
 const summary=()=>{const b=bounds(home.walls), total=priceHome(home).total
  return [`Footprint: ${b?((b.x2-b.x1)*(b.z2-b.z1)).toFixed(0):0} m²`,`Rooms: ${(home.rooms||[]).map(x=>x.name).join(', ')||'not labelled'}`,`Items: ${home.items.length}`,`Doors and windows: ${home.openings.length}`,total?`Price (all inclusive): ₹${total.toLocaleString('en-IN')}\n4 x 25% over 3 months, first ₹${schedule(total)[0].amount.toLocaleString('en-IN')}. 1 year warranty.`:''].filter(Boolean).join('\n')}
 // IN-182 plan as PNG with a title line
 const png=()=>{const s=document.querySelector('main svg').cloneNode(true);s.setAttribute('xmlns','http://www.w3.org/2000/svg');s.setAttribute('width','1600');s.setAttribute('height','1200')
  s.insertAdjacentHTML('afterbegin','<style>text{font:.2px sans-serif}</style>')
  const img=new Image();img.onload=()=>{const c=document.createElement('canvas');c.width=1600;c.height=1260;const g=c.getContext('2d');g.fillStyle='#fff';g.fillRect(0,0,c.width,c.height);g.drawImage(img,0,0);g.fillStyle='#000';g.font='28px sans-serif';g.fillText(`3D Home Studio plan · ${new Date().toLocaleDateString('en-IN')} · not for construction`,20,1240)
   Object.assign(document.createElement('a'),picture(c,'plan')).click()}
  img.src='data:image/svg+xml;charset=utf-8,'+encodeURIComponent(s.outerHTML)}
 const share=()=>open('https://wa.me/?text='+encodeURIComponent(`3D Home Studio summary\n${summary()}\nVastu score: ${r.score??'n/a'}%\n`+r.checks.filter(c=>!c.ok).map(c=>c.text).join('\n')),'_blank','noopener')
 const svg=()=>{const s=document.querySelector('main svg').cloneNode(true);s.setAttribute('xmlns','http://www.w3.org/2000/svg')
  s.insertAdjacentHTML('afterbegin','<style>text{font:.2px sans-serif}</style>')
  Object.assign(document.createElement('a'),{download:'plan.svg',href:URL.createObjectURL(new Blob([s.outerHTML]))}).click()}
 return <div className="bar">
  <label>Top of plan faces <select value={home.north||0} onChange={e=>edit(h=>({...h,north:+e.target.value}))}>{['North','East','South','West'].map((d,i)=><option key={d} value={i*90}>{d}</option>)}</select></label>
  <label><input type="checkbox" checked={!!v.feet} onChange={()=>set({...v,feet:!v.feet})}/>Feet and inches</label>
  <label><input type="checkbox" checked={!!hidden.undefined} onChange={()=>useHome.setState({hidden:{...hidden,undefined:!hidden.undefined}})}/>Contractor view (no furniture)</label>
  <button onClick={restore}>Restore local draft</button><button onClick={svg}>Export plan SVG</button><button onClick={png}>Export plan WebP</button>{saved&&<small>Draft saved {saved}</small>}<button onClick={share}>Share on WhatsApp</button>
  <details><summary>Vastu score: {r.score===null?'add items':r.score+'%'}</summary>{r.checks.map((c,i)=><div key={i}>{c.ok?'✓':'✗'} {c.text}</div>)}<small>Traditional guidance, not a structural or legal check.</small></details></div>
}
