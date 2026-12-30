// A chimney hood over the kitchen counter, or against the kitchen's back wall if there is none.
export function chimney(home,on){
 const items=home.items.filter(i=>i.pack!=='chimney'), room=home.rooms?.find(r=>/kitchen/i.test(r.name)&&!r.level)
 const at=items.find(i=>!i.level&&i.type==='counter')||(room&&{x:room.x,z:room.z,rot:0})
 return {...home,items:on&&at?[...items,{id:'chimney',type:'chimney',x:at.x,z:at.z,rot:at.rot,pack:'chimney'}]:items}
}
