import {mansion} from './mansion.js'
// Storyboard wizard: each option is a pure change to the design, so its price delta is exact.
import {PRESETS,kitchen} from './presets.js'
import {preset} from './rooms.js'
import {spot} from './spot.js'
let n=0
const uid=()=>`z-${Date.now()}-${n++}`
// Replace everything an earlier choice in this group added, then add the new items. Misses are listed.
export function put(home,group,list,replace=[]){
 let h={...home,items:home.items.filter(i=>i.pack!==group&&!(replace.includes(i.type)&&!i.level))}, missed=[]
 for(const [type,zone] of list){const at=spot(h,type,zone);if(at)h={...h,items:[...h.items,{...at,id:uid(),pack:group}]};else missed.push(type)}
 return {...h,wizard:{...h.wizard,missed:{...h.wizard?.missed,[group]:missed}}}
}
const house=make=>h=>{const d=make();return {...h,court:null,height:3,finish:'lime',floor:'kota',roof:true,...d,wizard:{},contract:h.contract}}
const look=key=>value=>h=>({...h,[key]:value})
const doors=(style,brass)=>h=>{const main=h.openings.find(o=>o.kind==='door');return {...h,openings:h.openings.map(o=>o===main?{...o,style,brass,step:brass}:o)}}
const KITCHEN=['counter','twin_tap_sink','backsplash'], DINING=['table','six_seater_dining','eight_seater_dining','twelve_seater_dining'], POOJA=['wall_mandir','mandir','teak_mandir','marble_mandir','gopuram_mandir','jaali_mandir','pooja_unit','diya_zone']
const kitchenOf=kind=>h=>{const base={...h,items:h.items.filter(i=>i.level||!KITCHEN.includes(i.type))}, next=kitchen(base,kind), had=new Set(base.items.map(i=>i.id))
 return {...next,items:next.items.map(i=>had.has(i.id)?i:{...i,pack:'kitchen'})}}
const PACKS={
 'Verandah sit-out':[['sopo_bench','out'],['easy_chair','out'],['jhula_swing','out'],['lantern_light','out'],['rain_blind','out']],
 'Laundry and utility':[['washer_dryer_stack'],['laundry_sink'],['drying_rack'],['laundry_hamper'],['two_tap_point']],
 'Green home':[['tulsi_vrindavan','out'],['areca_corner'],['planter_set'],['railing_planter','out'],['flower_bed','out']],
 'Designer lighting':[['track_light'],['cove_led'],['false_ceiling_light'],['wall_sconce'],['wall_sconce']],
 'Security':[['video_door_phone'],['smart_lock'],['safety_door']],
 'Compact flat':[['sofa_cum_bed'],['fold_table'],['kitchen_loft']]
}
export const STEPS=[
 {title:'House style',hint:'This starts a fresh design.',options:[...[1,2,3].map(b=>[`${b} BHK`,house(()=>preset(b))]),...Object.keys(PRESETS).map(k=>[k,house(PRESETS[k])])]},
 {title:'Wall finish',options:[['Lime white','lime'],['Ivory','ivory'],['Terracotta','terracotta'],['Laterite','laterite'],['Sage','sage'],['Teak panel','teak']].map(([l,v])=>[l,look('finish')(v)])},
 {title:'Flooring',options:[['Kota stone','kota'],['Vitrified tile','tile'],['Terrazzo','terrazzo'],['Athangudi tile','athangudi_tile'],['Makrana marble','makrana_white'],['Teak plank','teak_plank']].map(([l,v])=>[l,look('floor')(v)])},
 {title:'Main door',options:[['Plain',doors(undefined,false)],['Panelled',doors('panelled',false)],['Carved',doors('carved',true)],['Solid teak with brass',doors('teak',true)]]},
 {title:'Kitchen',options:['straight','l','u','parallel'].map(k=>[{straight:'Straight',l:'L shape',u:'U shape',parallel:'Parallel'}[k],kitchenOf(k)])},
 {title:'Dining',options:[['No table',h=>put(h,'dining',[],DINING)],...[['4 seats','table'],['6 seats','six_seater_dining'],['8 seats','eight_seater_dining'],['12 seats','twelve_seater_dining']].map(([l,t])=>[l,h=>put(h,'dining',[[t]],DINING)])]},
 {title:'Pooja space',options:[['None',h=>put(h,'pooja',[],POOJA)],...[['Wall shelf','wall_mandir'],['Cabinet','teak_mandir'],['Marble niche','marble_mandir'],['Full mandir','gopuram_mandir']].map(([l,t])=>[l,h=>put(h,'pooja',[[t]],POOJA)])]},
 {title:'Add-on packs',multi:true,options:Object.entries(PACKS).map(([name,list])=>[name,h=>put(h,name,list),h=>put(h,name,[])])}
]

// The simple wizard: 3 categories with 3 choices each. Everything finer stays in STEPS.
const style=(finish,floor)=>h=>({...h,finish,floor})
export const QUICK=[
 {title:'Home size',hint:'Picking a size starts a fresh design.',options:[1,2,3].map(b=>[`${b} BHK`,house(()=>preset(b))])},
 {title:'Colour and floor',options:[['Warm: terracotta, Athangudi',style('terracotta','athangudi_tile')],['Classic: lime white, Kota',style('lime','kota')],['Elegant: ivory, marble',style('ivory','makrana_white')]]},
 {title:'Kitchen',options:[['Straight','straight'],['L shape','l'],['U shape','u']].map(([l,k])=>[l,kitchenOf(k)])}
]

QUICK[0].options.push(['Mansion',house(mansion)])
