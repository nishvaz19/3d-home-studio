import {SIGNATURE} from '../catalog/signature.js'
export const isOn=(home,s)=>!!home.signature?.includes(s.key)&&(!s.roof||(home.roof&&home.roofStyle===s.roof))
// The three roof designs replace each other; the rest combine freely.
export function toggleDesign(home,s){
 const on=!isOn(home,s)
 let keys=(home.signature||[]).filter(k=>k!==s.key&&!(on&&s.roof&&SIGNATURE.find(x=>x.key===k)?.roof))
 if(on)keys=[...keys,s.key]
 return {...home,signature:keys,...(s.roof&&{roof:true,roofStyle:on?s.roof:'hip'}),...(on&&s.finish&&{finish:s.finish,floor:s.floor})}
}
