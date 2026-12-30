// Parts for round 2. Same format as shapes.js; base at y=0, front is +z.
const WOOD='#8a5a36',DARK='#4e3020',BRASS='#c9a227',STEEL='#b9c0c9',CLOTH='#a3324a',CREAM='#efe9dc',WHITE='#f4f4f0',BLACK='#222428',GREEN='#3f7d3a',GLASS='#a9ccd6',STONE='#8d877c',CLAY='#c4673f',GLOW='#ffd27a'
const B=(sx,sy,sz,x,y,z,c=WOOD)=>[sx,sy,sz,x,y,z,c], C=(r,h,x,y,z,c=WOOD)=>['c',r,h,x,y,z,c]
const range=(n,f)=>Array.from({length:n},(_,i)=>f(i,n)).flat()
const spread=(n,len,i)=>-len/2+(i+.5)*len/n
const posts=(w,d,h,r,c)=>[-1,1].flatMap(a=>[-1,1].map(b=>C(r,h,a*(w/2-r),h/2,b*(d/2-r),c)))
const frame=(w,h,d,c,t=.05,z=0)=>[B(w,t,d,0,h-t/2,z,c),B(w,t,d,0,t/2,z,c),B(t,h,d,-w/2+t/2,h/2,z,c),B(t,h,d,w/2-t/2,h/2,z,c)]
const bush=(x,y,z,r=.1,c=GREEN)=>[C(r,r,x,y,z,c),C(r*.6,r*.8,x,y+r*.8,z,'#5f8f3a')]
const pot=(x,z,r,h,c=CLAY)=>[C(r,h,x,h/2,z,c),C(r*1.1,.03,x,h,z,c)]
export const DESI2_SHAPES={
 glass_slider:(w,d,h)=>[...frame(w,h,d,BLACK),...range(3,i=>[B(w/3-.04,h-.12,.015,spread(3,w,i),h/2,(i-1)*.025,GLASS),B(.03,h-.1,.03,spread(3,w,i)+w/6-.02,h/2,(i-1)*.025,BLACK)])],
 skylight:(w,d,h)=>[...[-1,1].flatMap(a=>[B(.1,h,d,a*(w/2-.05),h/2,0,STEEL),B(w,h,.1,0,h/2,a*(d/2-.05),STEEL)]),B(w-.2,.02,d-.2,0,h*.8,0,GLASS),B(.04,.03,d-.2,0,h*.85,0,STEEL)],
 clerestory:(w,d,h)=>[...frame(w,h,d,WHITE),B(w-.1,h-.1,.012,0,h/2,0,GLASS),...[-1,1].map(a=>B(.04,h,d,a*w/6,h/2,0,WHITE))],
 louvre_pergola:(w,d,h)=>[...posts(w,d,h-.1,.06,BLACK),...[-1,1].map(a=>B(w,.1,.08,0,h-.08,a*(d/2-.04),BLACK)),...range(12,i=>[B(w-.1,.025,d/14,0,h-.02+(i%2)*.012,spread(12,d,i),'#6b6e73')])],
 light_shelf:(w,d,h)=>[B(w,h*.6,d,0,h*.3,0,WHITE),B(w,.012,d,0,h*.75,0,STEEL),...[-1,1].map(a=>B(.04,.22,.04,a*w/3,-.11,-d/2+.02,STEEL))],
 frosted_partition:(w,d,h)=>[...frame(w,h,d,STEEL),B(w-.1,h-.1,.015,0,h/2,0,'#dfe7ea'),...range(3,i=>[B(w-.1,.012,.018,0,h*(.3+i*.2),0,WHITE)])],
 corner_window:(w,d,h)=>[B(w,h,.015,0,h/2,-d/2,GLASS),B(.015,h,d,-w/2,h/2,0,GLASS),...[0,1].flatMap(n=>[B(w,.05,.05,0,n*h,-d/2,BLACK),B(.05,.05,d,-w/2,n*h,0,BLACK)]),C(.012,h,-w/2,h/2,-d/2,BLACK)],
 mezzanine:(w,d,h)=>[...posts(w,d,h*.72,.05,BLACK),B(w,.1,d,0,h*.75,0),...range(14,i=>[B(.025,h*.2,.025,spread(14,w,i),h*.87,d/2-.02,BLACK)]),B(w,.05,.05,0,h*.97,d/2-.02),...range(8,i=>[B(.6,.05,.28,w/2+.35,h*.75*(i+1)/9,d/2-i*.24-.2,DARK)])],
 areca_corner:(w,d,h)=>[...pot(-w*.2,0,.18,.35),...range(7,i=>[C(.012,h*.55,-w*.2+Math.cos(i)*.08,.35+h*.27,Math.sin(i)*.08,GREEN),...bush(-w*.2+Math.cos(i*.9)*.18,h*(.62+(i%3)*.1),Math.sin(i*.9)*.14,.08)]),...pot(w*.28,.05,.13,.28,WHITE),...range(6,i=>[B(.04,h*(.25+(i%3)*.07),.012,w*.28+(i-2.5)*.035,.28+h*(.25+(i%3)*.07)/2,.05+(i%2)*.04,i%2?GREEN:'#5f8f3a')])],
 breeze_wall:(w,d,h)=>[...frame(w,h,d,CLAY,.1),...range(9,i=>[B(.04,h,d,spread(9,w,i)+w/18,h/2,0,CLAY)]),...range(9,i=>[B(w,.04,d,0,(i+1)*h/10,0,CLAY)]),...range(9,i=>range(9,j=>(i+j)%2?[]:[C(.03,d,spread(9,w,i),(j+1)*h/10-h/20,0,'#a94f32')]))],
 french_window:(w,d,h)=>[...frame(w,h,d*.6,WHITE,.07),...[-1,1].flatMap(a=>[B(w/2-.08,h-.14,.012,a*w/4,h/2,0,GLASS),B(.035,h-.1,.035,a*.03,h/2,d*.2,WHITE),B(w/2-.08,.025,.02,a*w/4,h/2,.012,WHITE),C(.01,.14,a*.08,h/2,d*.4,BRASS)])],
 safety_door:(w,d,h)=>[...frame(w,h,d,DARK,.09),...range(9,i=>[B(.02,h-.15,.02,spread(9,w-.18,i),h/2,0,BLACK)]),...[.25,.5,.75].map(y=>B(w-.15,.03,.025,0,h*y,0,BLACK)),...range(4,i=>[C(.03,.03,spread(4,w-.3,i),h*.625,.02,BRASS)])],
 smart_lock:(w,d,h)=>[B(w,h,d*.6,0,h/2,0,BLACK),B(w*.7,h*.35,.008,0,h*.72,d*.32,'#3a5f7f'),C(.018,.012,0,h*.45,d*.32,STEEL),B(w*2,.025,.03,w*.6,h*.2,d*.5,STEEL)],
 sidelight:(w,d,h)=>[...frame(w,h,d,DARK,.06),B(w-.1,h-.1,.012,0,h/2,0,'#dfe7ea'),...range(5,i=>[B(w-.1,.015,.02,0,h*(i+1)/6,0,DARK)])],
 accent_wall:(w,d,h)=>[B(w,h,d*.4,0,h/2,-d*.3,'#8f4430'),...range(12,j=>range(6,i=>[B(w/6-.015,h/12-.012,d*.5,spread(6,w,i)+(j%2?.05:-.02),spread(12,h,j)+h/2,d*.1,(i+j)%3?'#a5553a':'#b5664a')]))],
 tile_canopy:(w,d,h)=>[...range(4,j=>[B(w,.04,d/4+.03,0,h*(.85-j*.22),-d/2+(j+.5)*d/4,CLAY),...range(10,i=>[B(.04,.03,d/4,spread(10,w,i),h*(.85-j*.22)+.03,-d/2+(j+.5)*d/4,'#a94f32')])]),...[-1,1].map(a=>B(.07,h*.6,.07,a*w*.4,h*.35,-d/2+.04,DARK))],
 timber_rafters:(w,d,h)=>[...[-1,1].map(a=>B(w,h*.5,.1,0,h*.25,a*(d/2-.05),DARK)),...range(8,i=>[B(.09,h*.6,d,spread(8,w,i),h*.7,0,i%2?DARK:WOOD)])],
 swing_hooks:(w,d,h)=>[-1,1].flatMap(a=>[B(.14,.02,.14,a*(w/2-.07),h-.01,0,STEEL),C(.012,h*.6,a*(w/2-.07),h*.65,0,STEEL),C(.04,.025,a*(w/2-.07),h*.3,0,BRASS),C(.01,h*.25,a*(w/2-.07),h*.14,0,BRASS)]),
 two_tap_point:(w,d,h)=>[-1,1].flatMap(a=>[B(.07,.07,.02,a*w/4,h/2,-d/2+.01,STEEL),C(.018,.06,a*w/4,h*.4,d*.2,BRASS),B(.02,.02,d*.7,a*w/4,h/2,-d*.1,STEEL),B(.07,.025,.025,a*w/4,h*.7,d*.2,a<0?'#2474c4':GREEN)]),
 pullout_ironing:(w,d,h)=>[B(w*.55,h,d,-w*.22,h/2,0),...range(3,i=>[B(.14,.02,.02,-w*.22,h*(.25+i*.25),d/2+.01,BRASS)]),B(w*.4,.05,d+.6,w*.27,h-.03,.3,'#5f7f9f'),B(.03,h-.06,.03,w*.27,(h-.06)/2,d/2+.45,STEEL)],
 raincoat_stand:(w,d,h)=>[...[-1,1].map(a=>C(.02,h,a*(w/2-.03),h/2,0,STEEL)),B(w,.03,.03,0,h-.02,0,STEEL),B(w,.05,d,0,.03,0,BLACK),B(.32,h*.55,.06,-w*.2,h*.66,0,'#e8b42b'),B(.26,h*.45,.05,w*.2,h*.71,0,'#23466b')],
 louvre_door:(w,d,h)=>[...frame(w,h,d,DARK,.08),...range(16,i=>[B(w-.14,.04,d*.8,0,.12+i*(h-.24)/15,0,WOOD)]),C(.02,.05,w*.33,h*.48,d*.6,BRASS)],
 peg_box:(w,d,h)=>[B(w,h*.7,d,0,h*.35,0,'#2474c4'),...range(8,i=>[B(.014,h*.45,.012,spread(8,w*.85,i),h*.8,(i%3-1)*.025,[CLOTH,'#e8b42b',GREEN,WHITE][i%4])])],
 reach_stick:(w,d,h)=>[C(.015,h,0,h/2,0,STEEL),B(.07,.02,.02,.02,h-.01,0,STEEL),B(.02,.05,.02,.05,h-.04,0,STEEL),B(.06,.05,d,0,h*.7,-.01,BLACK)],
 planter_set:(w,d,h)=>[...pot(-w*.3,0,.14,.32),...bush(-w*.3,.42,0,.12),...pot(0,.03,.1,.22,BRASS),...bush(0,.3,.03,.09),...pot(w*.3,-.02,.16,.45),...bush(w*.3,.58,-.02,.15)],
 drip_line:(w,d,h)=>[B(w,.02,.02,0,h*.8,0,BLACK),...range(9,i=>[C(.008,h*.5,spread(9,w,i),h*.55,0,BLACK),C(.015,.025,spread(9,w,i),h*.28,0,GREEN)]),C(.035,.08,-w/2,h*.8,0,'#2474c4')],
 sill_flower_box:(w,d,h)=>[B(w+.1,.05,d+.05,0,.025,0,STONE),B(w,h*.45,d*.8,0,h*.28,0,CLAY),...range(9,i=>[...bush(spread(9,w,i),h*.6,0,.06),C(.025,.02,spread(9,w,i),h*.85,.04,i%2?'#e8892b':'#d0348a')])],
 tool_shelf:(w,d,h)=>[...[0,h*.55].map(y=>B(w,.025,d,0,y+.012,0)),...[-1,1].map(a=>B(.025,h,d,a*(w/2-.012),h/2,0,DARK)),C(.08,.14,-w*.25,h*.55+.1,0,'#2474c4'),B(.04,.26,.02,.05,.16,0,STEEL),B(.04,.22,.02,.17,.14,0,CLOTH),...pot(w*.3,0,.07,.12)],
 mogra_nook:(w,d,h)=>[B(w,h*.3,d,0,h*.15,0,CLAY),...range(6,i=>[...bush(spread(6,w,i),h*(.5+(i%2)*.12),0,.13),C(.02,.015,spread(6,w,i),h*(.66+(i%2)*.12),.08,WHITE),C(.018,.015,spread(6,w,i)+.07,h*(.55+(i%2)*.12),.1,WHITE)])],
 flower_bed:(w,d,h)=>[...frame(w,.001,d,STONE),...[-1,1].flatMap(a=>[B(w,h*.45,.06,0,h*.22,a*(d/2-.03),STONE),B(.06,h*.45,d,a*(w/2-.03),h*.22,0,STONE)]),B(w-.1,.04,d-.1,0,h*.35,0,'#4a3222'),...range(10,i=>range(3,j=>[C(.015,h*.35,spread(10,w-.1,i),h*.55,spread(3,d-.1,j),GREEN),C(.045,.035,spread(10,w-.1,i),h*.78,spread(3,d-.1,j),['#e8892b','#d0348a','#d0342c'][(i+j)%3])]))],
 hepa_unit:(w,d,h)=>[C(w/2,h,0,h/2,0,WHITE),...range(6,i=>[C(w/2+.006,.012,0,h*(.12+i*.07),0,STEEL)]),C(w*.35,.015,0,h+.008,0,BLACK),C(.02,.01,0,h*.8,w/2,GREEN)],
 balcony_louvres:(w,d,h)=>[...[-1,1].map(a=>B(w,.06,d,0,h/2+a*(h/2-.03),0,DARK)),...range(10,i=>[B(.07,h-.1,d*.8,spread(10,w,i),h/2,0,i%2?WOOD:'#6b3a22')])],
 pump_panel:(w,d,h)=>[B(w,h,d,0,h/2,0,'#777f84'),B(w*.7,h*.25,.008,0,h*.72,d/2,BLACK),C(.025,.015,-w*.2,h*.4,d/2,GREEN),C(.025,.015,w*.2,h*.4,d/2,'#d0342c'),B(.1,.04,.03,0,h*.18,d/2,BLACK)],
 stilt_bay:(w,d,h)=>[...posts(w,d,h-.2,.13,STONE),B(w,.2,d,0,h-.1,0,STONE),...[-1,1].map(a=>B(.08,.012,d-.4,a*(w/2-.3),.006,0,WHITE)),B(w*.7,.1,.14,0,.05,-d/2+.5,'#e8b42b')],
 powder_room:(w,d,h)=>[B(w,h,.06,0,h/2,-d/2+.03,CREAM),B(.06,h*.6,d,-w/2+.03,h*.3,0,CREAM),B(.06,h,d,w/2-.03,h/2,0,CREAM),B(.34,.38,.48,-w*.2,.19,-d*.2,WHITE),B(.38,.35,.16,-w*.2,.55,-d/2+.14,WHITE),C(.17,.1,w*.22,.82,-d*.3,WHITE),C(.03,.76,w*.22,.38,-d*.3,WHITE),B(.4,.5,.015,w*.22,1.35,-d/2+.07,GLASS)],
 roof_gutter:(w,d,h)=>[B(w,.02,d,0,.01,0,STONE),...[-1,1].map(a=>B(w,h,.02,0,h/2,a*(d/2-.01),STONE)),C(.04,h*2,w/2-.08,-h,0,STONE)],
 cove_led:(w,d,h)=>[B(w,h*.5,d,0,h*.75,0,WHITE),B(w-.05,h*.4,d*.5,0,h*.3,d*.15,GLOW),B(w,h,.015,0,h/2,d/2,WHITE)],
 fluted_panel:(w,d,h)=>[B(w,h,d*.3,0,h/2,-d*.35,BLACK),...range(20,i=>[C(w/44,h,spread(20,w,i),h/2,-d*.1,i%2?'#3a3d40':'#4a4d50')]),B(w,.03,d,0,h-.015,0,BRASS)],
 cane_chair:(w,d,h)=>[...posts(w,d,.42,.025,DARK),B(w,.06,d,0,.44,0,'#d8c49a'),...[-1,1].map(a=>C(.022,h-.4,a*(w/2-.04),(h+.4)/2,-d/2+.04,DARK)),B(w-.04,.06,.05,0,h-.03,-d/2+.04,DARK),...range(7,i=>[B(.012,h-.55,.012,spread(7,w-.1,i),(h+.45)/2,-d/2+.04,'#d8c49a')]),...range(4,i=>[B(w-.1,.012,.014,0,.55+i*.07,-d/2+.045,'#d8c49a')])]
}
