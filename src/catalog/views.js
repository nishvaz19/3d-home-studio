// Camera angles matching the reference pictures, as [eye, target]. b = ground floor bounds.
export const VIEWS={
 california:b=>{const x=b.x1-10,z=(b.z1+b.z2)/2;return [[x+3,4,z+12.6],[x-.1,1.4,z-1.5]]},
 zen:b=>{const x=(b.x1+b.x2)/2,z=b.z1-9;return [[x-1.5,4.4,z+10],[x+.3,.8,z-1.5]]},
 glassroof:b=>{const x=(b.x1+b.x2)/2;return [[x,2.15,b.z2+3.8],[x,2.65,(b.z1+b.z2)/2-1]]},
 porte:b=>{const x=(b.x1+b.x2)/2,w=Math.min(7,b.x2-b.x1),z=b.z2+2.7;return [[x+w/2+5,1.45,z+1],[x,.95,z]]},
 grecian:b=>{const x=(b.x1+b.x2)/2;return [[x+.6,4,b.z2+11.2],[x,3,b.z2]]},
 terracotta:b=>{const x=(b.x1+b.x2)/2;return [[x-9,7.2,b.z2+11.5],[x,2.3,(b.z1+b.z2)/2]]},
}
// The most recently chosen design that has a photo angle wins.
export const photoPick=home=>[...(home.signature||[])].reverse().find(k=>VIEWS[k])||''
