import {readFile} from 'node:fs/promises'
import {createApp} from './app.js'
import {fileStore,pgStore} from './store.js'
import {seed} from './seed.js'
try{process.loadEnvFile('.env')}catch{}
const {DATABASE_URL,DATA_DIR='data',HOST='127.0.0.1',PORT=3001,ADMIN_CODE,DEMO_CODE,DESIGNER_CODE}=process.env
let store
if(DATABASE_URL){
 const {default:pg}=await import('pg'), db=new pg.Pool({connectionString:DATABASE_URL})
 await db.query(await readFile(new URL('../database/001_init.sql',import.meta.url),'utf8'))
 store=pgStore(db)
}else store=fileStore(DATA_DIR)
await seed(store,{customerCode:DEMO_CODE,designerCode:DESIGNER_CODE,adminCode:ADMIN_CODE})
createApp(store,{admin:ADMIN_CODE,trustProxy:HOST==='0.0.0.0'}).listen(+PORT,HOST,()=>console.log(`API ready on ${PORT} (${DATABASE_URL?'postgres':'files'})`))
