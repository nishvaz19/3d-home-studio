import {useHome} from '../store/useHome.js'

const signature=i=>[i.type,i.x,i.z,i.level||0].join('|')
export function spotlight(prev,next,name){
 const before=new Set(prev.items.map(signature))
 let items=next.items.filter(i=>!before.has(signature(i)))
 if(!items.length&&/kitchen/i.test(name))items=next.items.filter(i=>i.pack==='kitchen')
 if(items.length)return {name,ids:items.map(i=>i.id),keys:[...new Set(items.map(i=>i.type))]}
 const roofAdded=Object.keys(next.terrace||{}).some(k=>next.terrace[k]&&!(prev.roofStyle==='flat'&&prev.terrace?.[k]))
 return roofAdded&&next.roofStyle==='flat'?{name,roof:true,show:true}:null
}
export function editAndShow(change,name){
 const prev=useHome.getState().home
 useHome.getState().edit(change)
 const s=useHome.getState(),part=spotlight(prev,s.home,name)
 if(part)s.pick(part)
}
