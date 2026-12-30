// IN-186: the design travels inside the link's #view= part; nothing is uploaded. Costs are stripped.
const pipe=async(bytes,stream)=>new Uint8Array(await new Response(new Blob([bytes]).stream().pipeThrough(stream)).arrayBuffer())
export async function viewLink(home){
 const {biz,contract,...design}=home, z=await pipe(new TextEncoder().encode(JSON.stringify(design)),new CompressionStream('deflate-raw'))
 return `${location.origin}/#view=${btoa(String.fromCharCode(...z)).replace(/\+/g,'-').replace(/\//g,'_')}`
}
export async function readLink(hash){
 const bin=atob(hash.slice(6).replace(/-/g,'+').replace(/_/g,'/'))
 return JSON.parse(new TextDecoder().decode(await pipe(Uint8Array.from(bin,c=>c.charCodeAt(0)),new DecompressionStream('deflate-raw'))))
}
