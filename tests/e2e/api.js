// The real API on an in-memory Postgres, seeded like a fresh installation.
import {readFile} from 'node:fs/promises'
import {PGlite} from '@electric-sql/pglite'
import {createApp} from '../../server/app.js'
import {pgStore} from '../../server/store.js'
import {seed} from '../../server/seed.js'
const db=new PGlite()
await db.exec(await readFile('database/001_init.sql','utf8'))
const store=pgStore(db)
await seed(store,{customerCode:'222222',designerCode:'333333',adminCode:'111111'})
createApp(store,{admin:'111111'}).listen(4174,'127.0.0.1')
