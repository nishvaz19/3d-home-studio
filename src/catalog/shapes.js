import {CRIBS} from './cribs.js'
// Composed 3D parts per item (truck studio DETAIL technique). Base at y=0, front is +z.
// box: [sx,sy,sz, x,y,z, colour]   cylinder: ['c', radius,height, x,y,z, colour]
import {DESI_SHAPES} from './desiShapes.js'
import {DESI2_SHAPES} from './desiShapes2.js'
const WOOD='#8a5a36',DARK='#4e3020',BRASS='#c9a227',STEEL='#b9c0c9',CLOTH='#a3324a',CREAM='#efe9dc',WHITE='#f4f4f0',BLACK='#222428',GREEN='#3f7d3a',GLASS='#a9ccd6'
const B=(sx,sy,sz,x,y,z,c=WOOD)=>[sx,sy,sz,x,y,z,c], C=(r,h,x,y,z,c=WOOD)=>['c',r,h,x,y,z,c]
const R=(r,len,x,y,z,c=CLOTH)=>['r',r,len,x,y,z,c]
const range=(n,f)=>Array.from({length:n},(_,i)=>f(i,n)).flat()
const spread=(n,len,i)=>-len/2+(i+.5)*len/n
const legs=(w,d,h,c=DARK)=>[-1,1].flatMap(a=>[-1,1].map(b=>B(.06,h,.06,a*(w/2-.06),h/2,b*(d/2-.06),c)))
const top=(w,d,h,c=WOOD)=>[B(w,.05,d,0,h-.025,0,c),...legs(w,d,h-.05)]
const cabinet=(w,d,h,doors,c=WOOD)=>[B(w,h,d-.02,0,h/2,-.01,c),...range(doors,(i,n)=>[B(w/n-.03,h-.08,.02,spread(n,w,i),h/2,d/2-.01,DARK),B(.02,.18,.02,spread(n,w,i)+w/n/3,h*.55,d/2+.01,BRASS)])]
const jaali=(w,h,z,y0=0,c=DARK)=>[...range(Math.round(w/.12)+1,(i,n)=>[B(.02,h,.02,-w/2+i*w/(n-1),y0+h/2,z,c)]),...range(Math.round(h/.2)+1,(i,n)=>[B(w,.02,.02,0,y0+i*h/(n-1),z,c)])]
const sofa=(w,d,h,x=0,z=0,c='#5f7f6a')=>[B(w,.4,d,x,.2,z,c),B(w,h-.4,.2,x,(h+.4)/2,z-d/2+.1,c),...range(Math.max(2,Math.round(w/.7)),(i,n)=>[B(w/n-.05,.12,d-.25,x+spread(n,w,i),.46,z+.1,CREAM)])]
const bed=(w,d,h,c=WOOD)=>[B(w,h*.6,d,0,h*.3,0,c),B(w-.1,h*.35,d-.15,0,h*.75,.05,CREAM),B(w,h+.45,.08,0,(h+.45)/2,-d/2+.04,DARK),B(w*.7,.1,.3,0,h+.02,-d/2+.3,WHITE)]
const chairs=(w,d,n)=>range(n,i=>{const side=i%2?1:-1,x=spread(n/2,w,Math.floor(i/2));return [B(.4,.05,.4,x,.45,side*(d/2+.05),DARK),B(.4,.45,.05,x,.7,side*(d/2+.24),DARK),B(.34,.43,.34,x,.22,side*(d/2+.05),DARK)]})
const dining=(seats)=>(w,d,h)=>[...top(w,d,h),...chairs(w,d-.5,seats)]
export const SHAPES={
 ...DESI_SHAPES,
 ...DESI2_SHAPES,
 wall_mandir:(w,d,h)=>[B(w,.06,d,0,.03,0),B(w,.06,d,0,h-.03,0),B(.05,h,d,-w/2+.025,h/2,0),B(.05,h,d,w/2-.025,h/2,0),...jaali(w-.1,h-.12,-d/2+.02,.06),C(.04,.1,0,.11,.05,BRASS)],
 mandir:(w,d,h)=>[...cabinet(w,d,h*.35,2),B(w,.05,d,0,h*.4,0),...[-1,1].map(a=>C(.035,h*.45,a*(w/2-.08),h*.62,d/2-.08,BRASS)),...jaali(w-.1,h*.45,-d/2+.02,h*.4),B(w,.08,d,0,h*.88,0,DARK),C(.12,.14,0,h*.96,0,BRASS)],
 gas_cylinder:(w,d,h)=>[C(w/2,h*.75,0,h*.4,0,'#c0392b'),C(w/4,h*.08,0,h*.82,0,'#c0392b'),C(w/3,h*.1,0,h*.92,0,BLACK),C(w/2.2,.04,0,.02,0,BLACK)],
 purifier:(w,d,h)=>[B(w,h,d,0,h/2,0,WHITE),B(w*.7,h*.4,.02,0,h*.65,d/2,GLASS),C(.015,.06,0,.04,d/2+.03,STEEL)],
 auto_cupboard:(w,d,h)=>cabinet(w,d,h,3,CREAM),
 hotcold_sink:(w,d,h)=>[...cabinet(w,d,h-.05,2),B(w,.05,d,0,h-.025,0,STEEL),B(w*.5,.02,d*.6,0,h+.005,0,BLACK),C(.02,.3,0,h+.15,-d*.35,STEEL),C(.02,.04,-.1,h+.04,-d*.35,'#c0392b'),C(.02,.04,.1,h+.04,-d*.35,'#2e6fb5')],
 built_oven:(w,d,h)=>[B(w,h,d,0,h/2,0,STEEL),B(w*.8,h*.45,.02,0,h*.5,d/2,BLACK),B(w*.7,.03,.04,0,h*.8,d/2+.02,STEEL)],
 iot_fridge:(w,d,h)=>[B(w,h,d,0,h/2,0,'#4a4f57'),B(.01,h,.02,0,h/2,d/2,BLACK),B(w*.3,h*.2,.02,w*.22,h*.65,d/2+.005,GLASS)],
 smart_tv:(w,d,h)=>[...cabinet(w,d,.45,3,DARK),B(w*.8,.09,.12,0,.5,.05,BLACK),B(w*.85,h*.55,.05,0,h*.72,-d/4,BLACK)],
 pool_table:(w,d,h)=>[...legs(w,d,h-.15),B(w,.15,d,0,h-.075,0,DARK),B(w-.14,.02,d-.14,0,h,0,GREEN),C(.03,.05,.3,h+.03,0,WHITE),C(.03,.05,-.4,h+.03,.1,CLOTH)],
 cassette_ac:(w,d,h)=>[B(w,h,d,0,h/2,0,WHITE),B(w*.6,.02,d*.6,0,0,0,STEEL)],
 chimney:(w,d,h)=>[B(w,h*.18,d,0,h*.09,0,STEEL),B(w*.6,h*.2,d*.7,0,h*.28,-d*.12,STEEL),B(w*.28,h*.62,d*.4,0,h*.69,-d*.25,STEEL),...range(3,i=>[C(.025,.01,-.15+i*.15,.0,d*.25,'#ffe08a')])],
 spice_pull_out:(w,d,h)=>[B(w,.04,d,0,.02,0,STEEL),...[.25,.55,.85].map(y=>B(w,.02,d,0,h*y,0,STEEL)),...range(3,j=>range(4,i=>[C(w*.2,.14,0,h*[.25,.55,.85][j]+.09,-d/2+.08+i*(d-.16)/3,CREAM)])),B(w,h,.03,0,h/2,d/2,WOOD)],
 shoe_bench:(w,d,h)=>[...cabinet(w,d,h-.1,3),B(w,.1,d,0,h-.05,0,CLOTH)],
 toran_hook_rail:(w,d,h)=>[B(w,.03,d,0,h-.015,0,BRASS),...range(7,i=>[C(.008,h,spread(7,w,i),h/2,.02,BRASS),C(.025,.03,spread(7,w,i),.015,.02,i%2?GREEN:'#e8892b')])],
 video_door_phone:(w,d,h)=>[B(w,h,d,0,h/2,0,STEEL),B(w*.75,h*.45,.01,0,h*.65,d/2,BLACK),C(.015,.01,0,h*.3,d/2,GLASS),C(.022,.015,0,h*.12,d/2,BRASS)],
 foyer_console:(w,d,h)=>[...top(w,d,h),B(w-.12,.12,d-.05,0,h-.11,0,DARK),B(w-.1,.02,d-.1,0,.18,0),C(.08,.2,-w/4,h+.1,0,BRASS)],
 umbrella_stand:(w,d,h)=>[C(w/2,h*.55,0,h*.28,0,STEEL),C(.012,h,-.06,h/2,0,BLACK),C(.012,h*.95,.06,h*.48,.04,CLOTH),C(w/2+.01,.03,0,h*.55,0,BRASS)],
 jaali_partition:(w,d,h)=>[B(.08,h,d,-w/2+.04,h/2,0),B(.08,h,d,w/2-.04,h/2,0),B(w,.08,d,0,h-.04,0),B(w,.08,d,0,.04,0),...jaali(w-.16,h-.16,0,.08)],
 diwan:(w,d,h)=>[B(w,h*.45,d,0,h*.45,0),...legs(w,d,h*.3),B(w-.06,h*.35,d-.06,0,h*.82,0,CLOTH),...[-1,1].map(a=>R(.13,d-.12,a*(w/2-.15),h+.12,0,BRASS).concat('z')),R(.11,w-.55,0,h+.1,-d/2+.13,CLOTH)],
 jhula_swing:(w,d,h)=>[...[-1,1].flatMap(a=>[B(.08,h,.08,a*(w/2-.04),h/2,0,DARK),B(.08,.06,d,a*(w/2-.04),.03,0,DARK),C(.008,h-.55,a*(w/2-.3),(h+.45)/2,0,BRASS)]),B(w,.1,.1,0,h-.05,0,DARK),B(w-.4,.08,d*.8,0,.48,0),B(w-.4,.4,.06,0,.72,-d*.4+.03),B(w-.45,.06,d*.7,0,.55,.02,CLOTH),...range(7,i=>[C(.04,.02,spread(7,w-.5,i),.93,-d*.4+.05,BRASS),B(.03,.14,.02,spread(7,w-.5,i),h-.14,.04,BRASS)])],
 tv_wall_panel:(w,d,h)=>[B(w,h,d*.5,0,h/2,-d/4,DARK),...range(8,i=>[B(.05,h,.03,-w/2+.08+i*.08,h/2,.01,WOOD)]),B(w*.55,h*.45,.04,w*.1,h*.55,.02,BLACK),B(w*.6,.04,d*2,w*.1,h*.22,d,WOOD)],
 crockery_unit:(w,d,h)=>[...cabinet(w,d,h*.4,3),B(w,h*.6,.03,0,h*.7,-d/2+.02,DARK),...[.6,.8,.99].map(y=>B(w,.03,d*.8,0,h*y,-d*.1,WOOD)),...[-1,0,1].map(a=>B(.04,h*.6,d*.8,a*(w/2-.02),h*.7,-d*.1,WOOD)),...range(5,i=>[C(.07,.02,spread(5,w,i),h*.62,0,WHITE),C(.035,.1,spread(5,w,i),h*.86,0,GLASS)])],
 l_sectional_sofa:(w,d,h)=>[...sofa(w,.9,h,0,-d/2+.45),B(.9,.4,d-.9,-w/2+.45,.2,.45,'#5f7f6a'),B(.8,.12,d-1,-w/2+.5,.46,.45,CREAM),B(.2,h-.4,d-.9,-w/2+.1,(h+.4)/2,.45,'#5f7f6a')],
 coffee_table:(w,d,h)=>[...top(w,d,h),B(w-.15,.02,d-.15,0,h*.35,0,DARK),B(w*.6,.012,d*.6,0,h+.006,0,GLASS)],
 floor_cushion:(w,d,h)=>[C(w/2,h*.8,0,h*.4,0,CLOTH),C(w/6,h*.2,0,h*.9,0,BRASS)],
 festive_sideboard:(w,d,h)=>[...legs(w,d,.15),...cabinet(w,d,h-.15,4).map(p=>[...p.slice(0,4),p[4]+.15,...p.slice(5)]),B(w,.02,d,0,h+.005,0,BRASS),...range(5,i=>[C(.035,.04,spread(5,w*.8,i),h+.035,0,BRASS)])],
 table:dining(4), six_seater_dining:dining(6), eight_seater_dining:dining(8), ten_seater_dining:dining(10), twelve_seater_dining:dining(12),
 hand_wash_unit:(w,d,h)=>[...cabinet(w,d,h-.1,2),B(w,.04,d,0,h-.08,0,BLACK),C(.18,.08,0,h-.02,.02,WHITE),C(.015,.2,0,h+.04,-d/2+.1,STEEL),B(w*.8,.6,.02,0,h+.6,-d/2+.01,GLASS)],
 dining_bench:(w,d,h)=>[...top(w,d,h-.06),B(w,.06,d,0,h-.03,0,CLOTH)],
 chawki_table:(w,d,h)=>[B(w,.06,d,0,h-.03,0),...[-1,1].flatMap(a=>[-1,1].map(b=>C(.06,h-.06,a*(w/2-.1),(h-.06)/2,b*(d/2-.1),DARK))),B(w+.02,.015,d+.02,0,h,0,BRASS)],
 king_storage_bed:(w,d,h)=>[...bed(w,d,h),...[-1,1].flatMap(a=>range(2,i=>[B(.02,h*.4,d*.4,a*(w/2+.005),h*.28,-d*.22+i*d*.44,DARK),B(.02,.03,.18,a*(w/2+.02),h*.32,-d*.22+i*d*.44,BRASS)]))],
 loft_wardrobe:(w,d,h)=>[...cabinet(w,d,h*.75,4),...cabinet(w,d,h*.23,4).map(p=>[...p.slice(0,4),p[4]+h*.77,...p.slice(5)]),B(w,h*.02,d,0,h*.76,0,DARK)],
 dressing_table:(w,d,h)=>[...top(w,d,.75),B(w*.3,.3,d-.06,-w*.32,.55,0,DARK),B(w*.55,h-.85,.03,0,(h+.8)/2,-d/2+.03,GLASS),B(w*.6,h-.8,.02,0,(h+.8)/2,-d/2+.01,DARK),C(.16,.4,w*.1,.2,d*.35,CLOTH)],
 bedroom_tv_console:(w,d,h)=>[...cabinet(w,d,h,3),B(w*.75,.5,.04,0,h+.3,-d*.2,BLACK),B(.2,.04,.15,0,h+.02,-d*.2,BLACK)],
 desk:(w,d,h)=>[...top(w,d,h),B(w*.3,h-.1,d-.05,w*.33,(h-.1)/2,0,DARK),...[.2,.4,.6].map(y=>B(.12,.02,.02,w*.33,y,d/2,BRASS))],
 headboard_panel:(w,d,h)=>[B(w,h,d*.5,0,h/2,-d/4,DARK),...range(8,i=>[B(w/8-.03,h-.08,d*.5,spread(8,w,i),h/2,d*.15,CLOTH)])],
 single_bed:(w,d,h)=>bed(w,d,h),
 bunk_bed:(w,d,h)=>[...[-1,1].flatMap(a=>[-1,1].map(b=>B(.07,h,.07,a*(w/2-.035),h/2,b*(d/2-.035),DARK))),...[.35,1.35].flatMap(y=>[B(w,.1,d,0,y,0),B(w-.12,.14,d-.12,0,y+.12,0,CREAM),B(w*.6,.08,.3,0,y+.23,-d/2+.3,WHITE)]),...range(4,i=>[B(.35,.04,.05,w/2,.35+i*.3,d/2-.3,BRASS)])],
 bunk_study:(w,d,h)=>[...[-1,1].flatMap(a=>[-1,1].map(b=>B(.07,h,.07,a*(w/2-.035),h/2,b*(d/2-.035),DARK))),B(w,.1,d,0,1.45,0),B(w-.12,.14,d-.12,0,1.57,0,CREAM),B(w-.1,.05,.6,0,.75,-d/2+.35),B(.4,.45,.4,0,.22,-d/2+.9,CLOTH),...range(4,i=>[B(.35,.04,.05,w/2,.35+i*.32,d/2-.3,BRASS)])],
 study_unit:(w,d,h)=>[...top(w,d,.75),B(w,h-.75,.03,0,(h+.75)/2,-d/2+.02,DARK),...[1.2,1.55].map(y=>B(w,.03,.25,0,y,-d/2+.14)),...range(7,i=>[B(.05,.24,.18,-w/2+.12+i*.07,1.34,-d/2+.14,i%2?CLOTH:GREEN)])],
 kids_wardrobe:(w,d,h)=>[...cabinet(w,d,h,2,'#e8c46a'),...[-1,1].map(a=>C(.07,.02,a*w/4,h*.8,d/2+.02,'#3f7f9f'))],
 sofa_cum_bed:(w,d,h)=>[...sofa(w,d,h),B(w-.1,.14,d*.4,0,.1,d/2+.05,DARK),...[-1,1].map(a=>B(.14,.55,d,a*(w/2+.02),.28,0,DARK))],
 pin_board:(w,d,h)=>[B(w,h,d*.5,0,h/2,0,WOOD),B(w-.08,h-.08,d*.5,0,h/2,d*.3,'#b59a6a'),...range(6,i=>[B(.16,.2,.008,spread(3,w*.8,i%3),h*(i<3?.68:.3),d*.6,[WHITE,'#ffe08a',GLASS][i%3])])],
 window_seat:(w,d,h)=>[...cabinet(w,d,h-.1,3),B(w,.1,d,0,h-.05,0,CLOTH),...[-1,1].map(a=>B(.4,.35,.14,a*(w/2-.22),h+.18,-d/2+.1,CREAM))],
 wc:(w,d,h)=>[C(w*.35,.3,0,.15,d*.1,WHITE),C(w*.48,.08,0,.4,d*.12,WHITE),B(w,h*.55,.18,0,h*.72,-d/2+.09,WHITE),B(w*.3,.03,.05,0,h+.01,-d/2+.09,STEEL)],
 indian_wc:(w,d,h)=>[B(w,h*.5,d,0,h*.25,0,WHITE),C(w*.22,.03,0,h*.5,-d*.12,'#cfd4d6'),...[-1,1].map(a=>B(w*.25,h*.3,d*.45,a*w*.32,h*.65,d*.08,'#dfe3e3'))],
 water_heater:(w,d,h)=>[C(w/2,h*.85,0,h*.5,0,WHITE),C(w/2+.005,.05,0,h*.75,0,STEEL),...[-1,1].map(a=>C(.015,h*.15,a*.08,h*.05,0,STEEL)),C(.02,.02,0,h*.4,d/2,'#d0342c')],
 geyser_point:(w,d,h)=>[B(w,h,d,0,h/2,0,WHITE),B(w*.3,h*.4,.02,0,h/2,d/2,'#d0342c')],
 exhaust:(w,d,h)=>[B(w,.04,d,0,.02,0,WHITE),B(w,.04,d,0,h-.02,0,WHITE),...[-1,1].map(a=>B(.04,h,d,a*(w/2-.02),h/2,0,WHITE)),B(w*.8,.04,.02,0,h/2,0,BLACK),B(.04,h*.8,.02,0,h/2,0,BLACK)],
 washing_machine:(w,d,h)=>[B(w,h,d,0,h/2,0,WHITE),C(w*.3,.01,0,h*.45,d/2,STEEL),C(w*.22,.02,0,h*.45,d/2+.005,GLASS),B(w,.1,.02,0,h-.07,d/2,STEEL)],
 washer_niche:(w,d,h)=>[B(.04,h,d,-w/2+.02,h/2,0),B(.04,h,d,w/2-.02,h/2,0),B(w,.04,d,0,h-.02,0),B(w,.03,d,0,1.2,0),B(w-.15,.85,d-.1,0,.43,0,WHITE),C(.16,.02,0,.4,d/2-.04,GLASS)],
 vanity_counter:(w,d,h)=>[...cabinet(w,d,h-.3,3).map(p=>[...p.slice(0,4),p[4]+.25,...p.slice(5)]),B(w,.05,d,0,h-.025,0,BLACK),C(.19,.12,0,h+.06,0,WHITE),B(w*.9,.7,.02,0,h+.65,-d/2+.01,GLASS)],
 corner_shelf:(w,d,h)=>[0,.3,.6].flatMap(y=>[B(w,.02,d*.5,0,y,-d*.25,GLASS),B(w*.5,.02,d*.5,-w*.25,y,d*.25,GLASS),C(.03,.1,-w*.2,y+.06,-d*.2,CREAM)]),
 dado_niche:(w,d,h)=>[B(w,h,.02,0,h/2,-d/2+.01,DARK),B(w,.03,d,0,.015,0,BLACK),B(w,.03,d,0,h-.015,0,BLACK),...[-1,1].map(a=>B(.03,h,d,a*(w/2-.015),h/2,0,BLACK)),C(.04,.12,-.12,.09,0,STEEL),C(.04,.1,.08,.08,0,CLOTH)],
 drying_rack:(w,d,h)=>[...range(5,i=>[B(w,.02,.02,0,h/2,spread(5,d,i),STEEL)]),...[-1,1].map(a=>B(.03,.03,d,a*w/2,h/2,0,STEEL)),B(.4,.5,.02,-w/4,h/2-.26,0,CLOTH),B(.35,.4,.02,w/5,h/2-.21,d*.3,GLASS)],
 washer_dryer_stack:(w,d,h)=>[0,1].flatMap(n=>[B(w,h/2-.02,d,0,h/4+n*h/2,0,WHITE),C(w*.28,.02,0,h*.22+n*h/2,d/2,STEEL),C(w*.2,.03,0,h*.22+n*h/2,d/2+.005,GLASS),B(w,.09,.02,0,h*.45+n*h/2,d/2,STEEL)]),
 balcony_mesh:(w,d,h)=>[...[-1,1].map(a=>B(.05,h,d,a*(w/2-.025),h/2,0,STEEL)),B(w,.05,d,0,h-.025,0,STEEL),B(w,.05,d,0,.025,0,STEEL),...jaali(w-.1,h-.1,0,.05,STEEL)],
 plant_wall:(w,d,h)=>[B(w,h,.04,0,h/2,-d/2+.02,DARK),...range(4,j=>range(6,i=>[B(w/6-.03,.1,d*.6,spread(6,w,i),.12+j*h/4,0,'#9a5b3c'),C(.1,h/6,spread(6,w,i),.17+j*h/4+h/12,0,(i+j)%2?GREEN:'#5f8f3a')]))],
 inverter_unit:(w,d,h)=>[B(w,h*.55,d,0,h*.275,0,'#3a3d40'),...range(5,i=>[B(.02,h*.35,.01,-w/3+i*w/6,h*.28,d/2,BLACK)]),B(w*.85,h*.3,d*.7,0,h*.73,0,STEEL),B(.12,.06,.01,0,h*.76,d*.35,GREEN)],
 cylinder_cage:(w,d,h)=>[...legs(w,d,h,STEEL),B(w,.03,d,0,h-.015,0,STEEL),B(w,.03,d,0,.015,0,STEEL),...jaali(w,h-.1,d/2-.01,.05,STEEL),...[-1,1].map(a=>C(.17,.6,a*w/4,.33,0,'#c0392b'))],
 bistro_set:(w,d,h)=>[C(.32,.03,0,h,0,STEEL),C(.025,h,0,h/2,0,BLACK),C(.2,.02,0,.01,0,BLACK),...[-1,1].flatMap(a=>[B(.36,.04,.36,a*(w/2-.18),.45,0),B(.04,.45,.36,a*(w/2-.02),.68,0),...legs(.36,.36,.43).map(p=>[...p.slice(0,3),p[3]+a*(w/2-.18),...p.slice(4)])])],
 garden_tap:(w,d,h)=>[B(.1,h*.8,.08,0,h*.4,-d/4,'#8d877c'),C(.015,.12,0,h*.75,0,BRASS),B(.03,.03,.1,0,h*.8,.02,BRASS),C(.14,.03,0,.015,.05,'#8d877c')],
 under_stair_storage:(w,d,h)=>range(4,i=>{const hh=h*(i+1)/4,x=spread(4,w,i);return [B(w/4-.02,hh,d,x,hh/2,0,WOOD),B(.02,.14,.02,x,hh*.7,d/2+.01,BRASS)]}),
 storage_trunk:(w,d,h)=>[B(w,h*.75,d,0,h*.375,0,'#4a6a7a'),B(w,h*.25,d,0,h*.875,0,'#3f5a68'),...[-1,1].map(a=>B(.05,h+.01,d+.01,a*w/3,h/2,0,STEEL)),B(.08,.1,.02,0,h*.72,d/2+.01,BRASS)],
 steel_almirah:(w,d,h)=>[B(w,h,d,0,h/2,0,'#8d9aa3'),B(.012,h-.1,.01,0,h/2,d/2,BLACK),...[-1,1].map(a=>B(.025,.16,.025,a*.05,h*.55,d/2+.01,STEEL)),B(w*.4,h*.6,.008,w*.25,h*.55,d/2+.004,GLASS)],
 db_cover_panel:(w,d,h)=>[B(w,h,d*.4,0,h/2,-d*.3,DARK),...range(7,i=>[B(.035,h-.08,d*.4,spread(7,w-.06,i),h/2,d*.1,WOOD)]),B(.02,.12,.02,w/2-.05,h/2,d*.4,BRASS)],
 linen_closet:(w,d,h)=>[...cabinet(w,d,h,2,CREAM),...range(6,i=>[B(.1,.012,.012,-w/4,h*.65+i*.05,d/2+.015,DARK)])],
 utility_tall_cabinet:(w,d,h)=>[...cabinet(w,d,h*.62,1,STEEL),...cabinet(w,d,h*.36,1,STEEL).map(p=>[...p.slice(0,4),p[4]+h*.64,...p.slice(5)])],
 bar_unit:(w,d,h)=>[...cabinet(w,d,h-.05,3,DARK),B(w+.1,.05,d+.08,0,h-.025,0,BLACK),...range(5,i=>[C(.04,.22,spread(5,w*.8,i),h+.11,-d*.2,i%2?GREEN:'#7a2e2e'),C(.015,.08,spread(5,w*.8,i),h+.26,-d*.2,BRASS)])],
 brass_urli:(w,d,h)=>[C(w*.3,h*.25,0,h*.125,0,BRASS),C(w/2,h*.4,0,h*.55,0,BRASS),C(w*.45,.01,0,h*.76,0,GLASS),...range(6,i=>[C(.03,.02,Math.cos(i)*w*.25,h*.8,Math.sin(i)*w*.25,i%2?'#e8892b':CLOTH)])],
 samai_lamp:(w,d,h)=>[C(w/2,h*.06,0,h*.03,0,BRASS),C(w*.12,h*.3,0,h*.21,0,BRASS),C(w*.22,h*.05,0,h*.38,0,BRASS),C(w*.08,h*.4,0,h*.6,0,BRASS),C(w*.4,h*.05,0,h*.83,0,BRASS),C(w*.06,h*.14,0,h*.93,0,BRASS),C(.012,.05,0,h*.88,w*.32,'#ffb020')],
 wall_painting:(w,d,h)=>[B(w,h,d*.5,0,h/2,0,BRASS),B(w-.08,h-.08,d*.5,0,h/2,d*.3,'#a3452a'),C(h*.18,.01,-w*.18,h*.6,d*.6,'#e8b42b'),B(w*.3,h*.3,.006,w*.18,h*.35,d*.58,'#2f5d47'),B(w*.6,.04,.006,0,h*.18,d*.6,CREAM)],
 dhurrie_carpet:(w,d,h)=>[B(w,h,d,0,h/2,0,'#8b2e2e'),B(w-.2,.004,d-.2,0,h+.002,0,CREAM),B(w-.4,.004,d-.4,0,h+.005,0,'#23466b'),...range(5,i=>[B(.16,.004,.16,spread(5,w-.6,i),h+.008,0,'#e8b42b')])],
 tulsi_vrindavan:(w,d,h)=>[B(w,h*.12,d,0,h*.06,0,'#b5563a'),B(w*.7,h*.45,d*.7,0,h*.34,0,'#c4673f'),B(w*.9,h*.08,d*.9,0,h*.6,0,'#b5563a'),C(w*.04,h*.25,0,h*.75,0,GREEN),...range(5,i=>[C(w*.14,h*.07,Math.cos(i*1.3)*w*.15,h*.76+i*h*.045,Math.sin(i*1.3)*d*.15,GREEN)])],
 charpai:(w,d,h)=>[...[-1,1].flatMap(a=>[-1,1].map(b=>C(.045,h+.08,a*(w/2-.05),(h+.08)/2,b*(d/2-.05),DARK))),...[-1,1].flatMap(a=>[B(.05,.05,d-.1,a*(w/2-.05),h,0),B(w-.1,.05,.05,0,h,a*(d/2-.05))]),...range(9,i=>[B(.04,.012,d-.1,spread(9,w-.14,i),h+.01,0,CREAM)]),...range(16,i=>[B(w-.1,.012,.04,0,h+.02,spread(16,d-.14,i),'#d8c49a')])],
 ac:(w,d,h)=>[B(w,h,d,0,h/2,0,WHITE),B(w*.9,.03,.02,0,h*.18,d/2,BLACK),B(w*.9,.01,.02,0,h*.3,d/2,STEEL),B(.06,.02,.01,w*.35,h*.55,d/2,GREEN)],
 ac_outdoor:(w,d,h)=>[B(w,h,d,0,h/2,0,'#dfe3e3'),C(h*.38,.02,-w*.15,h/2,d/2,BLACK),...range(6,i=>[B(w*.62,.012,.02,-w*.15,h*.18+i*h*.13,d/2+.015,STEEL)])],
 footlight:(w,d,h)=>[B(w,h,d*.5,0,h/2,-d/4,STEEL),B(w*.7,h*.35,.02,0,h*.4,.01,'#ffe08a')],
 false_ceiling_light:(w,d,h)=>[B(w,h*.5,d,0,h*.75,0,WHITE),B(w*.85,h*.5,d*.85,0,h*.25,0,'#fff2c0')],
 router:(w,d,h)=>[B(w,h*.5,d,0,h*.25,0,BLACK),...[-1,1].map(a=>C(.008,h*1.6,a*w*.4,h*1.1,-d*.35,BLACK)),...range(4,i=>[B(.015,.01,.005,-w*.2+i*.04,h*.25,d/2,GREEN)])],
 wall_sconce:(w,d,h)=>[B(w*.6,h*.6,.02,0,h/2,-d/2+.01,BRASS),C(.012,.06,0,h*.4,0,BRASS),C(w*.35,h*.45,0,h*.65,d*.1,'#ffe0a0')],
 mcb:(w,d,h)=>[B(w,h,d*.7,0,h/2,-d*.15,STEEL),B(w*.85,h*.6,.01,0,h/2,d*.2,WHITE),...range(8,i=>[B(.03,.09,.025,spread(8,w*.75,i),h/2,d*.3,BLACK)])],
 rcc_beam:(w,d,h)=>[B(w,h,d,0,h/2,0,'#a8a29a')],
 septic_tank:(w,d,h)=>[B(w,h,d,0,h/2,0,'#8d877c'),...[-1,1].map(a=>C(.25,.05,a*w/4,h+.02,0,BLACK))]
}

for(const [k,,,,,,,,p] of CRIBS)SHAPES[k]=(w,d,h)=>p.map(([a,b,c,x,y,z,col])=>[a*w,b*h,c*d,x*w,y*h,z*d,col])
