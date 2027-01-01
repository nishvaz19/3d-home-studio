import {create} from 'zustand'
const read=(k,d)=>{try{return JSON.parse(localStorage.getItem('hs-'+k))??d}catch{return d}}
// Same low-end test as the truck studio: small screen or little memory.
const weak=()=>globalThis.matchMedia?.('(max-width: 700px)').matches||(globalThis.navigator?.deviceMemory??8)<=4
export const useView=create(()=>({low:read('low',weak()),lang:read('lang','en'),onboarded:read('onboarded',false),explode:false,diagonal:false,guides:true,grills:false,region:'North',city:'',month:3,cmd:null,inside:'',lights:{},gate:false,garage:false,scene:'',grouping:null,planStyle:'vintage'}))
export const setView=p=>{useView.setState(p);for(const k of ['low','lang','onboarded'])if(k in p)try{localStorage.setItem('hs-'+k,JSON.stringify(p[k]))}catch{}}
export const camera=type=>useView.setState({cmd:{type,n:Date.now()}})
