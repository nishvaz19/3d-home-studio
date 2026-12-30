// Lets node --test load .jsx (source-mapped, so coverage points at the real files).
import {register} from 'node:module'
register('data:text/javascript,'+encodeURIComponent(`
import {readFile} from 'node:fs/promises'
import {transform} from '${import.meta.resolve('esbuild')}'
export async function load(url,ctx,next){
 if(url.endsWith('.css'))return {format:'module',source:'',shortCircuit:true}
 if(!url.endsWith('.jsx')&&!(url.includes('/src/')&&url.endsWith('.js')))return next(url,ctx)
 const {code}=await transform(await readFile(new URL(url),'utf8'),{loader:'jsx',jsx:'automatic',sourcemap:'inline',sourcefile:url,define:{'import.meta.env':'{}'}})
 return {format:'module',source:code,shortCircuit:true}
}`))
