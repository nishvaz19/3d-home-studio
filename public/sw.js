// Network first, so a new release shows at once; the cache is only the offline fallback.
const CACHE='home-studio-v1'
self.addEventListener('fetch',e=>{const r=e.request,u=new URL(r.url)
 if(r.method!=='GET'||u.origin!==location.origin||u.pathname.startsWith('/api'))return
 e.respondWith(fetch(r).then(res=>{if(res.ok){const copy=res.clone();caches.open(CACHE).then(c=>c.put(r,copy))}return res}).catch(()=>caches.match(r).then(m=>m||Response.error())))})
