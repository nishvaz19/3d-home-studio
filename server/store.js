// Two interchangeable stores: JSON files (default) and Postgres (when DATABASE_URL is set).
import {readFile,writeFile,mkdir,rename} from 'node:fs/promises'
import {randomBytes,randomUUID,scryptSync} from 'node:crypto'

export const hashCode=(code,salt)=>scryptSync(String(code),salt,32).toString('hex')

export function fileStore(dir){
 const read=async(f,d)=>{try{return JSON.parse(await readFile(`${dir}/${f}`,'utf8'))}catch(e){if(e.code==='ENOENT')return d;throw e}}
 const write=async(f,v)=>{await mkdir(dir,{recursive:true});const t=`${dir}/${f}.${randomUUID()}`;await writeFile(t,JSON.stringify(v));await rename(t,`${dir}/${f}`)}
 const db=()=>read('users.json',{salt:randomBytes(16).toString('hex'),users:[]})
 // One change at a time, or two requests read the same file and the second write drops the first.
 let queue=Promise.resolve()
 const lock=fn=>{const run=queue.then(fn);queue=run.catch(()=>{});return run}
 return {
  salt:()=>lock(async()=>{const d=await db();await write('users.json',d);return d.salt}),
  users:async()=>(await db()).users,
  addUser:u=>lock(async()=>{const d=await db();d.users.push(u);await write('users.json',d)}),
  removeUser:id=>lock(async()=>{const d=await db();d.users=d.users.filter(u=>u.id!==id);await write('users.json',d)}),
  getProject:id=>read(`project-${id}.json`,null),
  putProject:(id,data)=>write(`project-${id}.json`,data)
 }
}

// db is a pg.Pool, or PGlite in tests: both offer query(sql, params).
export function pgStore(db){
 return {
  salt:async()=>{
   await db.query("INSERT INTO settings(key,value) VALUES('salt',$1) ON CONFLICT DO NOTHING",[randomBytes(16).toString('hex')])
   return (await db.query("SELECT value FROM settings WHERE key='salt'")).rows[0].value},
  users:async()=>(await db.query('SELECT id,name,role,code_hash AS hash FROM users ORDER BY created_at,name')).rows,
  addUser:u=>db.query('INSERT INTO users(id,name,role,code_hash) VALUES($1,$2,$3,$4) ON CONFLICT DO NOTHING',[u.id,u.name,u.role,u.hash]),
  removeUser:id=>db.query('DELETE FROM users WHERE id=$1',[id]),
  getProject:async id=>(await db.query('SELECT data FROM projects WHERE user_id=$1',[id])).rows[0]?.data??null,
  putProject:(id,data)=>db.query('INSERT INTO projects(user_id,data) VALUES($1,$2) ON CONFLICT(user_id) DO UPDATE SET data=excluded.data,updated_at=now()',[id,JSON.stringify(data)])
 }
}
