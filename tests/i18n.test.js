import {test} from 'node:test'
import assert from 'node:assert/strict'
import {readFileSync} from 'node:fs'
test('every language has a word for every key, and every menu heading is a key',()=>{
 const src=readFileSync('src/utils/i18n.js','utf8'), list=s=>[...s.matchAll(/'([^']*)'/g)].map(m=>m[1])
 const keys=list(src.match(/const KEYS=\[(.*?)\]/s)[1]), langs=[...src.matchAll(/^ (\w\w):\[(.*?)\]/gm)]
 assert.equal(langs.length,8);for(const [,code,words] of langs)assert.equal(list(words).length,keys.length,code)
 for(const [,title] of readFileSync('src/main.jsx','utf8').matchAll(/group\('([^']+)'/g))assert.ok(keys.includes(title),title)
})
