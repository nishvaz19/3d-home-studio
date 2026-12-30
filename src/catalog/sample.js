// Starter house, shared by the editor and the database seed.
const W=(id,x1,z1,x2,z2)=>({id,x1,z1,x2,z2})
const O=(id,wall,t,kind)=>({id,wall,t,kind,width:kind==='door'?1:1.5,height:kind==='door'?2.1:1.2,sill:kind==='door'?0:.9})
export const sample={roof:true,finish:'lime',floor:'kota',
 walls:[W('n',0,0,12,0),W('e',12,0,12,9),W('s',0,9,12,9),W('w',0,0,0,9),W('a',5,0,5,5),W('b',0,5,5,5)],
 openings:[O('d1','s',.6,'door'),O('d2','b',.7,'door'),O('g1','s',.2,'window'),O('g2','s',.85,'window'),O('g3','w',.25,'window')],
 items:[{id:'i1',type:'bed',x:2.5,z:1.15,rot:0},{id:'i2',type:'sofa',x:8.5,z:.55,rot:0},{id:'i3',type:'table',x:8.5,z:5,rot:0}]}
