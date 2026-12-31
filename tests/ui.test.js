// Renders each panel in jsdom and operates every control. A smoke test for crashes, not for correct output.
import './support/jsx.mjs'
import test from 'node:test'
import assert from 'node:assert/strict'
import {readdirSync} from 'node:fs'
import {JSDOM} from 'jsdom'
const dom=new JSDOM('<!doctype html><body></body>',{url:'http://localhost/'})
for(const k of ['window','document','navigator','localStorage','sessionStorage','location','HTMLElement','HTMLInputElement','HTMLSelectElement','HTMLTextAreaElement','Node','Event','MouseEvent','history'])Object.defineProperty(globalThis,k,{value:k==='window'?dom.window:dom.window[k],configurable:true,writable:true})
globalThis.IS_REACT_ACT_ENVIRONMENT=true
globalThis.confirm=window.confirm=()=>true;globalThis.alert=window.alert=()=>{};globalThis.prompt=window.prompt=()=>'x'
window.open=()=>null;window.print=()=>{};URL.createObjectURL=()=>'blob:x';URL.revokeObjectURL=()=>{}
window.HTMLAnchorElement.prototype.click=()=>{};window.HTMLCanvasElement.prototype.getContext=()=>new Proxy({},{get:()=>()=>({width:1}),set:()=>true})
window.HTMLCanvasElement.prototype.toBlob=function(f){f(new Blob(['x']))}
globalThis.fetch=async arguments_url=>({ok:true,status:200,json:async()=>String(arguments_url).includes('project')?null:String(arguments_url).includes('users')?[{id:'c',name:'C',role:'customer'}]:{id:'a',name:'A',role:'admin',code:'111111'},text:async()=>''})
for(const k of ['addEventListener','removeEventListener','dispatchEvent','requestAnimationFrame','cancelAnimationFrame','matchMedia','innerWidth'])globalThis[k]=window[k]?.bind?.(window)??(()=>({matches:false,addEventListener(){},removeEventListener(){}}))
window.matchMedia=globalThis.matchMedia
globalThis.FileReader=class{readAsArrayBuffer(b){b.arrayBuffer().then(r=>{this.result=r;this.onloadend?.();this.onload?.({target:this})})}readAsDataURL(b){b.arrayBuffer().then(r=>{this.result='data:;base64,'+Buffer.from(r).toString('base64');this.onloadend?.();this.onload?.({target:this})})}readAsText(b){b.text().then(r=>{this.result=r;this.onload?.({target:this})})}}
const React=await import('react'),{createRoot}=await import('react-dom/client')
const {useHome}=await import('../src/store/useHome.js')
const {useSession}=await import('../src/utils/session.js')
const dir=new URL('../src/components/',import.meta.url)
const files=[...readdirSync(dir).filter(f=>f.endsWith('.jsx')),'2d/Plan.jsx']
const set=(el,v)=>{Object.getOwnPropertyDescriptor(Object.getPrototypeOf(el),'value').set.call(el,v);el.dispatchEvent(new Event('input',{bubbles:true}));el.dispatchEvent(new Event('change',{bubbles:true}))}
for(const file of files)test('operates '+file,{timeout:40000},async()=>{
 const mod=await import(new URL(file,dir)),start=useHome.getState().home
 useSession.setState({user:file==='Gate.jsx'?null:{id:'a',name:'A',role:'admin'},customer:'c'})
 const el=document.body.appendChild(document.createElement('div')),errors=[]
 const root=createRoot(el,{onUncaughtError:e=>errors.push(e)})
 const view=[{zoom:1,find:'',dims:true,labels:true},()=>{}]
 const props={view,tool:'select',zoom:1,feet:false,rows:[],grand:1000,staff:true,children:'x',pay:[{no:1,amount:250,week:0}],onIn:()=>{}}
 const parts=Object.values(mod).filter(x=>typeof x==='function')
 // Cribs and Studio take the live home as props, as the wizard passes it.
 const Live=({C})=>{const home=useHome(s=>s.home),edit=useHome(s=>s.edit);return React.createElement(C,{...props,home,edit})}
 await React.act(async()=>root.render(parts.map((C,i)=>/^(Cribs|Studio|Designs)/.test(file)?React.createElement(Live,{C,key:i}):React.createElement(C,{...props,key:i}))))
 const {sample}=await import('../src/catalog/sample.js')
 const s=useHome.getState(),wall=s.home.walls[0],item=s.home.items[0]
 for(const selected of [item?.id,wall?.id])await React.act(async()=>useHome.setState({selected}))
 const done=new Set()
 for(let n=0;n<250;n++){
  const next=[...el.querySelectorAll('button,select,input,textarea,summary,a,svg,line,rect,circle')].find(x=>{x.id_??=x.tagName+x.getAttribute('aria-label')+x.textContent.slice(0,40)+[...el.querySelectorAll(x.tagName)].indexOf(x);return !done.has(x.id_)&&!/close/i.test(x.textContent)})
  if(!next)break
  done.add(next.id_)
  await React.act(async()=>{try{
   if(next.tagName==='SELECT')for(const o of [...next.options].slice(0,4).reverse())set(next,o.value)
   else if(next.tagName==='TEXTAREA'||(next.tagName==='INPUT'&&!['checkbox','radio','file','button'].includes(next.type)))set(next,next.type==='number'?'2':next.type==='date'?'2027-01-01':'Test')
   else for(const t of ['pointerdown','pointermove','pointerup','click'])next.dispatchEvent(new MouseEvent(t,{bubbles:true}))
  }catch(e){errors.push(e)}})
 }
 await React.act(async()=>root.unmount());el.remove();useHome.setState({home:start,selected:null})
 assert.deepEqual(errors,[])
})
