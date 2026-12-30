// Stand-in for Vercel: serves dist-local with the vercel.json headers and runs api/access.js.
import {createServer} from 'node:http'
import {readFile} from 'node:fs/promises'
import {extname,join,normalize} from 'node:path'
import access from '../../api/access.js'
const headers=Object.fromEntries(JSON.parse(await readFile('vercel.json','utf8')).headers[0].headers.map(h=>[h.key,h.value]))
const types={'.html':'text/html','.js':'text/javascript','.css':'text/css','.wasm':'application/wasm','.glb':'model/gltf-binary','.json':'application/json'}
createServer(async(req,res)=>{
 for(const [k,v] of Object.entries(headers))res.setHeader(k,v)
 const path=new URL(req.url,'http://x').pathname
 if(path==='/api/access'){
  let text='';for await(const c of req)text+=c
  try{req.body=JSON.parse(text||'{}')}catch{req.body={}}
  res.status=c=>(res.statusCode=c,res);res.json=b=>{res.setHeader('content-type','application/json');res.end(JSON.stringify(b))}
  return access(req,res)
 }
 const file=join('dist-local',normalize(path==='/'?'/index.html':path))
 try{const data=await readFile(file);res.setHeader('content-type',types[extname(file)]||'application/octet-stream');res.end(data)}
 catch{res.statusCode=404;res.end()}
}).listen(4173,'127.0.0.1')
