import {chromium} from '@playwright/test'
import {spawn,execSync} from 'node:child_process'
import {mkdirSync,appendFileSync,readFileSync} from 'node:fs'
const [mode='replay',given]=process.argv.slice(2)
if(!['replay','watch'].includes(mode)||(mode==='watch'&&!given)){console.log('Usage: ./diagnostics.sh [replay [URL] | watch URL]');process.exit(2)}
mkdirSync('diagnostics-logs',{recursive:true})
const file=`diagnostics-logs/diag-${new Date().toISOString().replace(/[:.]/g,'-')}.log`, t0=Date.now()
let n=0,errors=0
const log=(kind,text)=>{const line=`${String(++n).padStart(3,'0')} +${((Date.now()-t0)/1000).toFixed(1)}s ${kind.padEnd(8)} ${text}`;appendFileSync(file,line+'\n');console.log(line)}
const bad=(kind,text)=>{errors++;log(kind,text)}
const git=()=>{try{return execSync('git rev-parse --short HEAD',{stdio:['ignore','pipe','ignore']}).toString().trim()}catch{return 'not a git checkout'}}
const url=given||'http://127.0.0.1:4175', code=process.env.CODE||(given?'':'111111'), kids=[]
log('SCENARIO',mode==='watch'?'Person clicks; script records':'Sign in > Quote tab > 3 BHK > Download quotation (PDF)')
log('ENV',`${process.platform} node ${process.version} app ${JSON.parse(readFileSync('package.json')).version} commit ${git()} url ${url}`)
let browser
try{
 if(!given){
  const run=(args,env)=>{const c=spawn(process.execPath,args,{env:{...process.env,...env},stdio:['ignore','pipe','pipe']});c.stderr.on('data',d=>log('SERVER',String(d).trim()));kids.push(c)}
  run(['tests/e2e/api.js']);run(['node_modules/vite/bin/vite.js','--host','127.0.0.1','--port','4175','--strictPort'],{API_URL:'http://127.0.0.1:4174'})
  for(let i=0;i<60;i++){if(await fetch(url).then(r=>r.ok,()=>false))break;await new Promise(r=>setTimeout(r,500))}
 }
 for(const f of ['regular','bold']){const r=await fetch(new URL(`fonts/quote-${f}.ttf`,url)),b=new Uint8Array(await r.arrayBuffer())
  ;(r.ok&&b[0]===0&&b[1]===1?log:bad)('CHECK',`font quote-${f}.ttf HTTP ${r.status}, ${b.length} bytes, ${b[0]===0&&b[1]===1?'valid':'NOT A FONT'}`)}
 browser=await chromium.launch({headless:mode!=='watch',args:mode==='watch'?[]:['--use-gl=swiftshader','--enable-unsafe-swiftshader','--ignore-gpu-blocklist']})
 const page=await browser.newPage({acceptDownloads:true,viewport:mode==='watch'?null:{width:1280,height:800}})
 page.setDefaultTimeout(15000)
 // Clicks are named by their label. Typed values are never recorded.
 await page.exposeFunction('diag',(kind,text)=>(kind==='STATUS'&&/could not|without/i.test(text)?bad:log)(kind,text))
 await page.addInitScript(()=>{
  addEventListener('click',e=>{const el=e.target.closest?.('button,summary,a,label,[role=tab]');if(el)window.diag('CLICK',(el.getAttribute('aria-label')||el.textContent).trim().replace(/\s+/g,' ').slice(0,80))},true)
  // Each message is logged once, when it appears or changes.
  const seen=new WeakMap();new MutationObserver(()=>{for(const e of document.querySelectorAll('[role=status],[role=alert]')){const t=e.textContent.trim().slice(0,300);if(seen.get(e)!==t){seen.set(e,t);if(t)window.diag('STATUS',t)}}}).observe(document,{subtree:true,childList:true,characterData:true})
 })
 page.on('console',async m=>{if(!['error','warning'].includes(m.type())||m.text().includes('GL Driver Message'))return
  const parts=await Promise.all(m.args().map(a=>a.evaluate(v=>v instanceof Error?v.stack||v.message:String(v)).catch(()=>'')))
  ;(m.type()==='error'?bad:log)('CONSOLE',(parts.join(' ')||m.text()).slice(0,1500))})
 page.on('pageerror',e=>bad('CRASH',e.stack||e.message))
 page.on('crash',()=>bad('CRASH','the browser tab crashed'))
 page.on('requestfailed',r=>bad('NETWORK',`${r.url().slice(0,200)} ${r.failure()?.errorText}`))
 page.on('response',r=>r.status()>=400&&bad('HTTP',`${r.status()} ${r.url().slice(0,200)}`))
 page.on('dialog',d=>{log('DIALOG',d.message());if(mode==='replay')d.accept()})
 page.on('download',d=>log('DOWNLOAD',d.suggestedFilename()))
 await page.goto(url)
 if(code){await page.getByLabel('6-digit code').fill(code);await page.getByRole('button',{name:'Sign in'}).click()}
 if(mode==='watch'){log('WAIT','Do the steps that fail, then close the browser window.');await page.waitForEvent('close',{timeout:0})}
 else{
  await page.getByText('Quote',{exact:true}).first().click()
  const three=page.locator('button',{hasText:'3 BHK'}).first();await three.waitFor({state:'attached'});await three.evaluate(e=>e.click())
  const button=page.getByRole('button',{name:'Download quotation (PDF)'})
  if(!await button.isVisible())await page.getByText('Quotation document',{exact:true}).click()
  const done=page.waitForEvent('download',{timeout:30000}).then(()=>true,()=>false)
  await button.click()
  // Stop waiting as soon as the app says it failed.
  if(!await Promise.race([done,page.getByText('Could not create the quotation').waitFor({timeout:30000}).then(()=>false,()=>done)]))bad('RESULT','no PDF was downloaded')
 }
}catch(e){bad('STOPPED',`the step after line ${n} failed: ${e.message.split('\n').slice(0,4).join(' / ')}`)}
finally{
 log('RESULT',errors?`${errors} problem(s) logged above`:'no problems seen');log('LOG',file)
 await browser?.close().catch(()=>{});for(const c of kids)c.kill()
 process.exit(errors?1:0)
}
