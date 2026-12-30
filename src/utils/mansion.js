// 24 × 16 m estate: five suites at the back, five big rooms at the front.
export function mansion(){
 const walls=[], openings=[], rooms=[]
 const wall=(x1,z1,x2,z2)=>{const id='w'+walls.length;walls.push({id,x1,z1,x2,z2});return id}
 const open=(w,t,kind='door',width=kind==='door'?1.8:3)=>openings.push({id:'o'+openings.length,wall:w,t,kind,width,height:kind==='door'?2.4:1.8,sill:kind==='door'?0:.6})
 const top=wall(0,0,24,0);wall(24,0,24,16);const front=wall(0,16,24,16);wall(0,0,0,16);open(front,.5)
 const names=[['Bedroom 1','Bedroom 2','Game Study','Bedroom 3','Bath'],['Living','Hall Theatre','Living Lounge','Kitchen','Study']]
 names.forEach((row,j)=>row.forEach((name,i)=>{const x=i*4.8,z=j*9.5
  open(wall(x,j?9.5:6.5,x+4.8,j?9.5:6.5),.5);if(i){wall(x,z,x,z+6.5)}
  if(!j)open(top,(i+.5)/5,'window')
  rooms.push({id:'r'+rooms.length,name,x:x+2.4,z:z+3.25,level:0})}))
 return {walls,openings,rooms,items:[]}
}
