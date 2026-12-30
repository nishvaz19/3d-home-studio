// NX-001 to 008, 011 and 015: state house styles. Layouts are concepts, not surveyed or approved plans.
import {outline} from './rooms.js'
let n=0
const uid=p=>`${p}-s${Date.now()}-${n++}`
const it=(type,x,z,rot=0)=>({id:uid('p'),type,x,z,rot,level:0})
const gap=(wall,t,kind,width,style)=>({id:uid('o'),wall,t,kind,width,height:kind==='door'?2.4:1.3,sill:kind==='door'?0:.9,style,brass:style==='teak',step:style==='teak'})
const main=(t=.5)=>gap('a2',t,'door',1.4,'teak')
// Windows on the back, right, left and front walls.
const windows=()=>[gap('a0',.25,'window',1.5),gap('a0',.75,'window',1.5),gap('a1',.5,'window',1.5),gap('a3',.5,'window',1.5),gap('a2',.18,'window',1.5),gap('a2',.82,'window',1.5)]
// court: a 4 x 4 m open-to-sky courtyard in the middle, left open in the roof.
function house({w,d,court,rooms,items,...look}){
 const plan=outline(w,d,court), doors=court?[gap('c2',.5,'door',1.6),gap('c0',.5,'door',1.6),gap('c1',.5,'door',1.2),gap('c3',.5,'door',1.2)]:[]
 return {...plan,openings:[main(),...windows(),...doors],rooms:rooms.map(([name,x,z])=>({id:uid('r'),name,x,z,level:0})),items,
  court:court?{x1:w/2-2,x2:w/2+2,z1:d/2-2,z2:d/2+2}:null,roof:true,chhajja:true,height:3,...look}
}
export const STATE_PRESETS={
 'Kerala Nalukettu':()=>house({w:13,d:11,court:true,finish:'lime',floor:'chettinad',rooms:[['Poomukham',3,9.5],['Nadumuttam',6.5,5.5],['Pooja room',11,1.5]],
  items:[it('tulsi_vrindavan',6.5,5.5),it('easy_chair',1.2,9.5,180),it('sopo_bench',10.8,10.4,180),it('teak_mandir',11.8,.5),it('samai_lamp',10.6,.5),it('brass_urli',8.6,9.8)]}),
 'Chettinad mansion':()=>house({w:13,d:12,court:true,height:3.35,finish:'ivory',floor:'athangudi_tile',rooms:[['Entry hall',6.5,10],['Courtyard',6.5,6],['Pooja room',11,1.5]],
  items:[...[[4.9,4.4],[8.1,4.4],[4.9,7.6],[8.1,7.6]].map(([x,z])=>it('rcc_column',x,z)),it('lily_pond',6.5,6),it('gopuram_mandir',11.8,.6),it('jhula_swing',2.5,9.5),it('diwan',11,9,270),it('brass_urli',8.6,10.6)]}),
 'Maharashtrian Wada':()=>house({w:13,d:12,court:true,finish:'terracotta',floor:'kota',rooms:[['Osari',3,10.5],['Chowk',6.5,6],['Devghar',1.5,1.5]],
  items:[it('tulsi_vrindavan',6.5,6),it('teak_mandir',1,.5),it('floor_baithak',2,10.5,180),it('sopo_bench',11,11.4,180),it('storage_trunk',12.4,2,270),it('brass_urli',9,10.4)]}),
 'Gujarati pol house':()=>house({w:8,d:14,court:true,finish:'ivory',floor:'jaisalmer',rooms:[['Otla',2,12.5],['Light well',4,7],['Kitchen',2,1.8]],
  items:[it('jhula_swing',2,11),it('floor_baithak',5.9,13,180),it('counter',1.4,.45),it('jaali_mandir',7.3,.5),it('crockery_unit',.4,4,90)]}),
 'Bengali Rajbari':()=>house({w:12,d:10,height:3.35,finish:'lime',floor:'terrazzo',rooms:[['Boithak khana',3.5,6],['Thakur ghar',10.5,1.5],['Baranda',9,8.5]],
  items:[it('diwan',3,8),it('easy_chair',1,4,90),it('coffee_table',3,6.5),it('marble_mandir',11,.6),it('six_seater_dining',8,4),it('bonsai_stand',11.3,9.2),it('track_light',6,5)]}),
 'Punjabi kothi':()=>house({w:15,d:11,finish:'ivory',floor:'makrana_white',rooms:[['Drawing room',4,6],['Dining',10.5,5],['Porch',7.5,9.5]],
  items:[it('l_sectional_sofa',3,7),it('coffee_table',3,8.8),it('eight_seater_dining',10.5,4.5),it('counter',13.5,.45),it('veg_bed',13.5,13),it('turf_mat',4,12.8),it('turf_mat',6,12.8),it('pergola',11,12.8),it('sun_lounger',11,13)]}),
 'Goan villa':()=>house({w:11,d:8,finish:'sandstone',floor:'anti_skid_tile',rooms:[['Sala',4,4],['Balcao',8,7]],
  items:[it('sopo_bench',2.6,9,180),it('sopo_bench',8.4,9,180),it('easy_chair',1.2,3,90),it('coffee_table',3.5,3),it('lantern_light',4.2,8.2),it('lantern_light',6.8,8.2),it('hanging_planter',9.5,8.5)]}),
 'Rajasthani haveli':()=>house({w:13,d:12,court:true,finish:'sandstone',floor:'jaisalmer',rooms:[['Aangan',6.5,6],['Baithak',3,10.5]],
  items:[it('lily_pond',6.5,6),it('floor_baithak',2,11.2,180),it('jaali_partition',9.5,9.5),it('chawki_table',2,9.6),it('brass_urli',8.8,10.5),it('lantern_light',5.6,12.2),it('lantern_light',7.4,12.2),it('onyx_backdrop',12.8,6,270)]}),
 'Konkan coastal house':()=>house({w:11,d:8,finish:'laterite',floor:'kota',rooms:[['Vasri',5.5,6.5],['Kitchen',9,2]],
  items:[it('rain_blind',2.5,9.6),it('rain_blind',8.5,9.6),it('sopo_bench',2.5,9,180),it('tulsi_vrindavan',9,10.2),it('downpipe',.1,8.3),it('downpipe',10.9,8.3),it('counter',9,.45),it('overhead_tank',12.5,1)]}),
 'Pondicherry colonial':()=>house({w:12,d:9,height:3.35,finish:'pondy_yellow',floor:'chettinad',rooms:[['Salon',4,5],['Garden sit-out',8,11]],
  items:[it('armchair',2,5,90),it('coffee_table',3.5,5),it('armchair',5,5,270),it('bistro_set',8,10.8),it('trellis',11.8,4,270),it('plant_stand',1,10),it('lantern_light',4.8,9.2),it('lantern_light',7.2,9.2)]})
}
