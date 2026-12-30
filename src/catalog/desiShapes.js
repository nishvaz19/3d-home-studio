// Composed 3D parts for the regional items. Same part format as shapes.js; base at y=0, front is +z.
const WOOD='#8a5a36',DARK='#4e3020',BRASS='#c9a227',STEEL='#b9c0c9',CLOTH='#a3324a',CREAM='#efe9dc',WHITE='#f4f4f0',BLACK='#222428',GREEN='#3f7d3a',GLASS='#a9ccd6',MARBLE='#f0efea',STONE='#8d877c',CLAY='#c4673f',SOIL='#4a3222',GLOW='#ffd27a'
const B=(sx,sy,sz,x,y,z,c=WOOD)=>[sx,sy,sz,x,y,z,c], C=(r,h,x,y,z,c=WOOD)=>['c',r,h,x,y,z,c]
const range=(n,f)=>Array.from({length:n},(_,i)=>f(i,n)).flat()
const spread=(n,len,i)=>-len/2+(i+.5)*len/n
const posts=(w,d,h,r,c)=>[-1,1].flatMap(a=>[-1,1].map(b=>C(r,h,a*(w/2-r),h/2,b*(d/2-r),c)))
const lattice=(w,h,z,x=0,y0=0,c=DARK)=>[...range(Math.round(w/.11)+1,(i,n)=>[B(.015,h,.015,x-w/2+i*w/(n-1),y0+h/2,z,c)]),...range(Math.round(h/.18)+1,(i,n)=>[B(w,.015,.015,x,y0+i*h/(n-1),z,c)])]
const temple=(w,d,h,c,trim)=>[B(w,h*.3,d,0,h*.15,0,c),B(w+.04,.05,d+.04,0,h*.31,0,trim),...[-1,1].map(a=>C(.04,h*.4,a*(w/2-.08),h*.53,d/2-.08,trim)),B(w,h*.4,.04,0,h*.53,-d/2+.02,c),B(w,.07,d,0,h*.76,0,c),C(.05,.08,0,h*.38,0,BRASS)]
const bush=(x,y,z,r=.12,c=GREEN)=>[C(r,r,x,y,z,c),C(r*.6,r*.8,x,y+r*.8,z,'#5f8f3a')]

export const DESI_SHAPES={
 key_mirror:(w,d,h)=>[B(w,h*.75,.03,0,h*.6,-d/2+.02,DARK),B(w-.1,h*.65,.01,0,h*.6,-d/2+.045,GLASS),B(w,.03,d,0,h*.18,0),...range(4,i=>[C(.008,.06,spread(4,w*.8,i),h*.1,0,BRASS)])],
 marble_mandir:(w,d,h)=>[...temple(w,d,h,MARBLE,BRASS),...range(3,i=>[B(w*(.8-i*.22),h*.06,d*(.8-i*.2),0,h*(.82+i*.06),0,MARBLE)]),C(.03,.08,0,h-.04,0,BRASS),B(w*.6,h*.3,.01,0,h*.53,-d/2+.05,GLOW)],
 teak_mandir:(w,d,h)=>[...temple(w,d,h,WOOD,DARK),B(w+.08,.08,d+.08,0,h*.84,0,DARK),B(w*.5,h*.1,d*.5,0,h*.92,0),...[-1,1].flatMap(a=>[B(w/2-.05,h*.24,.02,a*w/4,h*.15,d/2,DARK),C(.015,.02,a*.05,h*.15,d/2+.02,BRASS)])],
 jaali_mandir:(w,d,h)=>[...temple(w,d,h,DARK,WOOD),...[-1,1].flatMap(a=>lattice(w/2-.08,h*.4,d/2,a*w/4,h*.33,WOOD)),B(w+.06,.1,d+.06,0,h*.84,0)],
 diya_slab:(w,d,h)=>[B(w,h,d,0,h/2,0,BLACK),...range(3,i=>[C(.035,.02,spread(3,w*.8,i),h+.01,0,BRASS),C(.008,.035,spread(3,w*.8,i),h+.035,0,'#ffb020')])],
 onyx_backdrop:(w,d,h)=>[B(w,h,d*.5,0,h/2,-d/4,'#f2c879'),...range(6,i=>[B(.012,h*.9,.005,spread(6,w,i)+(i%2)*.05,h/2,.004,'#d99a4e')]),...[-1,1].flatMap(a=>[B(.04,h,d,a*(w/2+.02),h/2,0,BRASS),B(w+.08,.04,d,0,h/2+a*h/2,0,BRASS)])],
 gopuram_mandir:(w,d,h)=>[...temple(w,d,h*.82,WOOD,BRASS),...range(5,i=>[B(w*(1-i*.14),h*.055,d*(1-i*.14),0,h*(.655+i*.06),0,i%2?DARK:WOOD),...range(5-i,j=>[C(.02,.03,spread(5-i,w*(1-i*.14),j),h*(.69+i*.06),d*(1-i*.14)/2,BRASS)])]),C(.05,.09,0,h-.05,0,BRASS)],
 singhasan:(w,d,h)=>[...posts(w,d,h*.35,.04,MARBLE),B(w,h*.12,d,0,h*.41,0,MARBLE),B(w*.8,h*.06,d*.8,0,h*.5,0,CLOTH),B(w*.8,h*.45,.05,0,h*.72,-d/2+.05,MARBLE),C(w*.16,.05,0,h*.97,-d/2+.05,BRASS)],
 sopo_bench:(w,d,h)=>[...[-1,0,1].map(a=>B(.18,h-.07,d-.08,a*(w/2-.1),(h-.07)/2,0,CREAM)),B(w,.07,d,0,h-.035,0,'#9d4b36'),B(w,.4,.1,0,h+.2,-d/2+.05,'#9d4b36')],
 rain_blind:(w,d,h)=>[C(d/2,.06,-w/2+.03,h-.06,0,STEEL),C(d/2,.06,w/2-.03,h-.06,0,STEEL),B(w,.1,.1,0,h-.06,0,STEEL),B(w-.08,h-.18,.008,0,(h-.18)/2+.06,0,GLASS),B(w,.05,.04,0,.05,0,STEEL),...[-1,1].map(a=>B(.02,h-.2,.02,a*w/3,(h-.2)/2+.06,.01,BLACK))],
 easy_chair:(w,d,h)=>[...[-1,1].flatMap(a=>[B(.05,.45,.05,a*(w/2-.03),.22,d*.2),B(.05,h,.05,a*(w/2-.03),h/2,-d/2+.1),B(.08,.04,d*.8,a*(w/2-.03),.6,0),B(.06,.04,d*.4,a*(w/2-.03),.4,d*.3)]),B(w-.14,.04,d*.45,0,.38,.02,CREAM),B(w-.14,h-.4,.04,0,(h+.4)/2-.05,-d/2+.16,CREAM)],
 lily_pond:(w,d,h)=>[...[-1,1].flatMap(a=>[B(.12,h,d,a*(w/2-.06),h/2,0,STONE),B(w,h,.12,0,h/2,a*(d/2-.06),STONE)]),B(w-.2,.02,d-.2,0,h*.7,0,GLASS),...range(5,i=>[C(.11,.012,Math.cos(i*1.26)*w*.28,h*.74,Math.sin(i*1.26)*d*.28,GREEN)]),...range(2,i=>[C(.04,.05,-.2+i*.4,h*.8,.1-i*.2,'#e86a9a')])],
 plant_stand:(w,d,h)=>[...[-1,1].map(a=>B(.04,h*.7,d,a*(w/2-.02),h*.35,0,DARK)),...range(3,j=>[B(w,.03,.16,0,h*(.2+j*.25),d/2-.1-j*.16),...range(4,i=>[C(.06,.1,spread(4,w*.9,i),h*(.2+j*.25)+.065,d/2-.1-j*.16,CLAY),...bush(spread(4,w*.9,i),h*(.2+j*.25)+.14,d/2-.1-j*.16,.06)])])],
 lantern_light:(w,d,h)=>[B(.05,.05,d/2,0,h*.95,-d/4,BLACK),B(w*.8,h*.55,d*.8,0,h*.45,0,GLOW),...posts(w*.86,d*.86,h*.6,.012,BRASS).map(p=>[...p.slice(0,4),p[4]+h*.15,p[5],p[6]]),B(w,.05,d,0,h*.76,0,BRASS),B(w*.6,.06,d*.6,0,h*.85,0,BRASS),B(w*.9,.04,d*.9,0,h*.15,0,BRASS)],
 bbq_counter:(w,d,h)=>[B(w,h-.05,d-.08,0,(h-.05)/2,0,CLAY),B(w+.06,.05,d,0,h-.025,0,BLACK),B(.6,.12,d*.6,-w/4,h+.06,0,BLACK),...range(6,i=>[B(.02,.01,d*.55,-w/4-.25+i*.1,h+.13,0,STEEL)]),B(.45,.02,.35,w/4,h+.01,0,STEEL),C(.015,.22,w/4,h+.11,-d/2+.12,STEEL)],
 fold_table:(w,d,h)=>[B(w,h,d,0,h/2,0),...[-1,1].flatMap(a=>[B(.03,.3,.03,a*(w/2-.1),-.15,-d/2+.03,BLACK),B(.03,.03,d*.6,a*(w/2-.1),-.015,-d*.2,BLACK)])],
 sun_lounger:(w,d,h)=>[...posts(w,d,.25,.03,DARK),B(w,.08,d*.65,0,.29,d*.175),B(w-.08,.08,d*.6,0,.37,d*.18,CREAM),...range(5,i=>[B(w,.08,d*.08,0,.33+i*.08,-d*.17-i*d*.07)]),B(w*.6,.1,.18,0,h-.02,-d/2+.12,CLOTH)],
 verandah_steps:(w,d,h)=>range(3,i=>[B(w,h/3*(i+1),d/3,0,h/6*(i+1),d/2-(i+.5)*d/3,'#6b6e73'),B(w+.02,.015,.04,0,h/3*(i+1),d/2-i*d/3-.02,BLACK)]),
 pergola:(w,d,h)=>[...posts(w,d,h-.16,.07,DARK),...[-1,1].map(a=>B(w+.3,.12,.1,0,h-.14,a*(d/2-.07),DARK)),...range(9,i=>[B(.08,.1,d+.3,spread(9,w,i),h-.04,0,WOOD)]),...range(6,i=>bush(spread(6,w,i),h+.04,(i%2-.5)*d*.6,.14))],
 electric_dryer:(w,d,h)=>[...[-1,1].flatMap(a=>[B(.03,h,.03,a*(w/2-.02),h/2,-d/4,STEEL),B(.03,h,.03,a*(w/2-.02),h/2,d/4,STEEL)]),...[.45,.7,.95].flatMap(y=>range(5,i=>[B(w,.02,.02,0,h*y,spread(5,d,i),STEEL)])),B(w*.5,.45,.02,-w*.2,h*.72,d*.3,CLOTH),B(w*.3,.35,.02,w*.25,h*.77,-d*.1,GLASS),B(w,.1,d*.6,0,.12,0,WHITE),C(.02,.02,w/3,.14,d*.31,'#d0342c')],
 laundry_sink:(w,d,h)=>[...posts(w,d,h-.35,.035,STEEL),B(w,.05,d,0,h-.33,0,STONE),...[-1,1].flatMap(a=>[B(.05,.33,d,a*(w/2-.025),h-.165,0,STONE),B(w,.33,.05,0,h-.165,a*(d/2-.025),STONE)]),B(w-.12,.03,.14,0,h-.1,d/4,CREAM),C(.015,.22,0,h+.11,-d/2+.06,STEEL),B(.03,.03,.14,0,h+.22,-d/2+.12,STEEL)],
 detergent_shelf:(w,d,h)=>[...[0,h*.55].map(y=>B(w,.025,d,0,y+.015,0,WHITE)),...[-1,1].map(a=>B(.025,h,d,a*(w/2-.012),h/2,0,WHITE)),...range(4,i=>[B(.11,.2,.08,spread(4,w*.85,i),.13,0,['#2474c4','#e8892b',GREEN,CLOTH][i]),C(.05,.14,spread(4,w*.85,i),h*.55+.1,0,CREAM)])],
 laundry_hamper:(w,d,h)=>[C(w/2,h*.82,0,h*.41,0,'#b59a6a'),...range(4,i=>[C(w/2+.008,.02,0,h*(.15+i*.2),0,WOOD)]),C(w/2+.015,.06,0,h*.86,0,WOOD),C(.04,h*.1,0,h*.94,0,DARK)],
 clothes_line:(w,d,h)=>[...[-1,1].map(a=>B(.06,h,d,a*(w/2-.03),h/2,0,STEEL)),...range(4,i=>[B(w-.1,.008,.008,0,h/2,spread(4,d*.8,i),WHITE)]),B(.5,.4,.01,-w/5,h/2-.2,d*.3,CLOTH),B(.35,.3,.01,w/5,h/2-.15,-d*.1,GLASS)],
 water_softener:(w,d,h)=>[C(w/2,h*.8,0,h*.4,0,'#3f7f9f'),B(w*.7,h*.14,d*.7,0,h*.87,0,BLACK),B(w*.35,.05,.01,0,h*.89,d*.36,GREEN),...[-1,1].map(a=>C(.02,h*.12,a*w*.25,h*.95,-d*.2,STEEL))],
 downpipe:(w,d,h)=>[C(w*.4,h-.2,0,h/2+.05,0,STONE),C(w*.6,.12,0,h-.06,0,STONE),...[.25,.55,.85].map(y=>B(w,.03,d,0,h*y,0,BLACK)),B(w*.7,w*.7,d*1.6,0,.1,d*.4,STONE)],
 waste_bins:(w,d,h)=>[-1,1].flatMap(a=>[B(w/2-.05,h-.08,d,a*w/4,(h-.08)/2,0,a<0?'#2474c4':GREEN),B(w/2-.03,.06,d+.02,a*w/4,h-.04,0,BLACK),B(.14,.14,.008,a*w/4,h*.5,d/2+.004,WHITE)]),
 railing_planter:(w,d,h)=>[B(w,h*.55,d,0,h*.275,0,CLAY),B(w-.04,.02,d-.04,0,h*.56,0,SOIL),...[-1,1].map(a=>B(.02,h*.9,.03,a*w/3,h*.45,-d/2-.015,BLACK)),...range(6,i=>bush(spread(6,w*.9,i),h*.68,0,.07))],
 veg_bed:(w,d,h)=>[...[-1,1].flatMap(a=>[B(.06,h*.8,d,a*(w/2-.03),h*.4,0),B(w,h*.8,.06,0,h*.4,a*(d/2-.03))]),B(w-.12,.05,d-.12,0,h*.68,0,SOIL),...range(3,j=>range(7,i=>bush(spread(7,w-.2,i),h*.8,spread(3,d-.2,j),.07,j===1?'#7aa83a':GREEN)))],
 hanging_planter:(w,d,h)=>[...[-1,1].map(a=>C(.005,h*.6,a*w*.2,h*.65,0,CREAM)),C(.02,.03,0,h-.015,0,BRASS),C(w*.35,h*.18,0,h*.28,0,CLAY),...bush(0,h*.42,0,w*.4),...range(5,i=>[C(.015,h*.22,Math.cos(i*1.26)*w*.42,h*.2,Math.sin(i*1.26)*d*.42,GREEN)])],
 turf_mat:(w,d,h)=>[B(w,h,d,0,h/2,0,'#4f9a3f'),...range(8,i=>[B(.04,.003,d,spread(8,w,i),h+.002,0,'#438a36')])],
 bonsai_stand:(w,d,h)=>[B(w,.04,d,0,.02,0,DARK),B(w*.5,h*.6,d*.5,0,h*.32,0,DARK),B(w,.04,d,0,h*.64,0,DARK),B(w*.8,.08,d*.6,0,h*.7,0,'#23466b'),C(.025,h*.18,0,h*.82,0,DARK),...bush(-.07,h*.9,0,.1),...bush(.08,h*.86,.03,.08)],
 gazebo:(w,d,h)=>[...posts(w,d,h*.75,.08,DARK),B(w+.3,.1,d+.3,0,h*.77,0),...range(4,i=>[B(w*(.95-i*.22),h*.05,d*(.95-i*.22),0,h*(.82+i*.05),0,CLAY)]),C(.05,.12,0,h-.02,0,BRASS),B(w*.6,.06,.45,0,.45,-d/2+.35),...[-1,1].map(a=>B(.08,.45,.4,a*w*.25,.22,-d/2+.35,DARK))],
 pebble_garden:(w,d,h)=>[B(w,.08,d,0,.04,0,STONE),...range(14,i=>[C(.04+(i%3)*.012,.03,spread(14,w-.1,i),.095,((i*7)%5-2)*d*.17,[CREAM,STEEL,WHITE][i%3])]),...range(5,i=>[C(.018,h*(.6+(i%3)*.15),-w*.25+i*.09,h*(.3+(i%3)*.075)+.08,-d*.15,'#6f9a3a'),...bush(-w*.25+i*.09,h*(.6+(i%3)*.15)+.06,-d*.15,.05)]),B(.12,.05,.08,w*.35,.1,d*.25,GLOW)],
 trellis:(w,d,h)=>[...lattice(w,h,-d/2+.02,0,0,WOOD),...range(18,i=>[C(.07,.04,spread(6,w,i%6),h*(.2+Math.floor(i/6)*.3)+(i%2)*.1,0,i%5?GREEN:'#d0348a')])],
 grow_light:(w,d,h)=>[B(w,h*.5,d,0,h*.75,0,BLACK),B(w*.9,h*.2,d*.8,0,h*.4,0,'#d9a0ff'),...[-1,1].map(a=>C(.006,h*.5,a*w*.4,h*1.2,0,STEEL))],
 overhead_tank:(w,d,h)=>[...posts(w,d,h*.2,.05,STONE),B(w,.06,d,0,h*.22,0,STONE),C(w/2,h*.65,0,h*.575,0,BLACK),...range(3,i=>[C(w/2+.015,.03,0,h*(.4+i*.18),0,'#3a3d40')]),C(w*.3,h*.06,0,h*.93,0,BLACK),C(w*.14,h*.04,0,h*.98,0,'#3a3d40'),C(.03,h*.5,w/2+.02,h*.25,0,STEEL)],
 ev_charger:(w,d,h)=>[B(w,h,d*.6,0,h/2,-d*.2,WHITE),B(w*.7,h*.25,.01,0,h*.75,d*.11,BLACK),B(w*.2,.02,.012,0,h*.55,d*.11,GREEN),C(.05,d*.3,0,h*.3,d*.2,BLACK),C(.012,h*.5,w*.4,h*.15,d*.15,BLACK)],
 track_light:(w,d,h)=>[B(w,.03,d*.5,0,h-.015,0,BLACK),...range(4,i=>[C(.035,.09,spread(4,w*.9,i),h-.085,0,BLACK),C(.028,.012,spread(4,w*.9,i),h-.135,0,GLOW)])],
 floor_baithak:(w,d,h)=>[B(w,.12,d,0,.06,0,DARK),B(w-.05,.15,d-.05,0,.19,0,CLOTH),...range(3,i=>[B(w/3-.08,h-.3,.18,spread(3,w,i),.26+(h-.3)/2,-d/2+.12,i%2?CREAM:'#e8b42b')]),...[-1,1].map(a=>B(.2,.2,d-.3,a*(w/2-.12),.36,.08,'#2f5d47'))]
}
