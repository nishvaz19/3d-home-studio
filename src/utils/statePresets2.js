// NX-009, 010, 012, 013, 014, 016 to 020. Concept layouts only.
import {outline,preset} from './rooms.js'
import {STATE_PRESETS} from './statePresets.js'
let n=0
const uid=p=>`${p}-t${Date.now()}-${n++}`
const it=(type,x,z,rot=0,level=0)=>({id:uid('p'),type,x,z,rot,level})
const gap=(wall,t,kind,width,style)=>({id:uid('o'),wall,t,kind,width,height:kind==='door'?2.4:1.3,sill:kind==='door'?0:.9,style,brass:style==='teak'})
const windows=p=>[gap(p+'0',.25,'window',1.5),gap(p+'0',.75,'window',1.5),gap(p+'1',.5,'window',1.5),gap(p+'3',.5,'window',1.5),gap(p+'2',.18,'window',1.5),gap(p+'2',.82,'window',1.5)]
function house({w,d,court,floors=1,rooms,items,...look}){
 const plan=outline(w,d,court), walls=[...plan.walls], openings=[gap('a2',.5,'door',1.3,'teak'),...windows('a')]
 if(court)openings.push(gap('c2',.5,'door',1.6),gap('c0',.5,'door',1.6))
 if(floors>1){walls.push(...outline(w,d).walls.map(x=>({...x,id:'u'+x.id.slice(1),level:1})));openings.push(...windows('u'))}
 return {walls,openings,rooms:rooms.map(([name,x,z,level=0])=>({id:uid('r'),name,x,z,level})),items,court:court?{x1:w/2-2,x2:w/2+2,z1:d/2-2,z2:d/2+2}:null,roof:true,chhajja:true,height:3,...look}
}
export const STATE_PRESETS2={
 'Assam type house':()=>house({w:11,d:8,finish:'teak',floor:'teak_plank',rooms:[['Sitting',3,4],['Porch',5.5,7]],items:[it('verandah_steps',5.5,9.3),it('cane_chair',2,9,180),it('cane_chair',9,9,180),it('timber_rafters',5.5,4),it('roof_gutter',2,8.3)]}),
 'Coorg estate house':()=>house({w:13,d:9,height:3.35,finish:'ivory',floor:'kota',rooms:[['Hall',5,4.5],['Verandah',8,8]],items:[it('easy_chair',2,10.2,180),it('easy_chair',11,10.2,180),it('timber_rafters',4,4),it('roof_gutter',11,9.3),it('sopo_bench',9,9.5,180),it('diwan',11,2,270)]}),
 'Deccan mansion':()=>house({w:15,d:12,court:true,height:3.35,finish:'venetian',floor:'makrana_white',rooms:[['Mardan lounge',3,9],['Zanana lounge',12,9],['Courtyard',7.5,6]],items:[it('lily_pond',7.5,6),it('l_sectional_sofa',2.5,9.5,180),it('l_sectional_sofa',12.5,9.5,180),it('frosted_partition',4.5,11),it('brass_urli',9,10.8)]}),
 'Metro 2 BHK flat':()=>({...preset(2),items:[it('sofa_cum_bed',.6,6,90),it('fold_table',5.5,6),it('kitchen_loft',6,4.9),it('glass_slider',7,9.2)],court:null,roof:false,height:2.9,finish:'ivory',floor:'tile'}),
 'Builder floor 30 x 50':()=>house({w:9.14,d:15.24,floors:2,finish:'ivory',floor:'tile',rooms:[['Living',4.5,11],['Kitchen',2,2],['Family floor',4.5,8,1]],items:[it('stilt_bay',2,18.5),it('sofa',1.5,14.3,180),it('counter',1.4,.45),it('bed',7.5,1.3),it('bed',7.5,1.3,0,1),it('wardrobe',1.2,.45,0,1)]}),
 'Kashmiri house':()=>house({w:10,d:8,finish:'teak',floor:'teak_plank',rooms:[['Baithak',3,4]],items:[it('floor_baithak',3,.7),it('fluted_panel',9.8,4,270),it('timber_rafters',5,4),it('french_window',.15,2,90),it('chawki_table',3,2)]}),
 'Ladakhi passive solar':()=>house({w:10,d:7,finish:'stucco',floor:'kota',rooms:[['Sunspace',5,5.5]],items:[it('glass_slider',3,7.6),it('glass_slider',7,7.6),it('skylight',5,5),it('areca_corner',9,6),it('floor_baithak',3,.7)]}),
 'Chhattisgarh art villa':()=>house({w:12,d:10,court:true,finish:'terracotta',floor:'terrazzo',rooms:[['Gallery',3,8]],items:[it('samai_lamp',5,8.8),it('brass_urli',7,8.8),it('wall_painting',3,.15),it('breeze_wall',10,9)]}),
 'Bihari courtyard house':()=>house({w:13,d:12,court:true,finish:'lime',floor:'tile',rooms:[['Angan',6.5,6],['Outer verandah',6.5,11]],items:[it('tulsi_vrindavan',6.5,6),it('charpai',2,9.5),it('charpai',11,9.5),it('sopo_bench',10,12.6,180),it('storage_trunk',.5,2,90)]}),
 'Duplex penthouse':()=>house({w:12,d:9,floors:2,finish:'ivory',floor:'makrana_white',rooms:[['Double height living',3,5],['Lounge',6,5,1]],items:[it('l_sectional_sofa',3,7),it('staircase',11,3),it('glass_slider',2.5,9.35),it('planter_set',1,10),it('bistro_set',6,4,0,1),it('louvre_pergola',10,11)]})
}
export const ALL_STATE_PRESETS={...STATE_PRESETS,...STATE_PRESETS2}
