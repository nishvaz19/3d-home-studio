// MTV Cribs pack. One row per feature: key, name, group, rate in ₹ (PLACEHOLDER), outdoor?, width, depth, height, parts.
// A part is [sx,sy,sz, x,y,z, colour] as fractions of width, height and depth.
const G='#c9a227',K='#1d1e22',W='#f4f4f0',S='#b9c0c9',T='#8a5a36',R='#a3324a',A='#29b6d8',N='#3f7d3a',P='#d946ef'
const slab=c=>[[1,1,1,0,.5,0,c]]
const basin=(water,rim=W)=>[[1,.6,1,0,.3,0,rim],[.9,.1,.85,0,.65,0,water]]
const posts=(roof,post=T)=>[[1,.08,1,0,.96,0,roof],...[-.45,.45].flatMap(x=>[-.45,.45].map(z=>[.04,.92,.05,x,.46,z,post]))]
const shelves=(c,goods)=>[[1,1,.2,0,.5,-.4,c],...[.2,.45,.7,.92].flatMap(y=>[[.96,.02,.8,0,y,0,G],...[-.35,-.12,.12,.35].map(x=>[.14,.12,.4,x,y+.07,0,goods])])]
const car=c=>[[.55,.05,.9,0,.08,0,S],[.3,.2,.75,0,.3,0,c],[.25,.18,.35,0,.48,-.05,K]]
const seats=c=>[-.34,0,.34].flatMap(x=>[[.3,.4,.7,x,.2,0,c],[.3,.6,.2,x,.7,-.35,c]])
export const CRIBS=[
 ['infinity_pool','Infinity pool','Resort',1800000,1,7,3.5,.5,basin(A)],
 ['hot_tub','Jacuzzi','Resort',350000,1,2.2,2.2,.7,basin(A,T)],
 ['fire_pit','Sunken fire pit','Resort',180000,1,3,3,.5,[[1,.6,.15,0,.3,-.42,S],[1,.6,.15,0,.3,.42,S],[.15,.6,.7,-.42,.3,0,S],[.25,.5,.25,0,.25,0,K],[.14,.6,.14,0,.8,0,'#ff7a18']]],
 ['cabana','Palapa cabana','Resort',260000,1,3,3,2.6,posts('#b08d4f')],
 ['swim_bar','Pool bar','Resort',300000,1,3,1,1.1,[[1,.9,.6,0,.45,0,T],[1,.1,1,0,.95,0,K],...[-.3,0,.3].map(x=>[.1,.6,.25,x,.3,.8,S])]],
 ['outdoor_kitchen','Outdoor grill kitchen','Resort',420000,1,3.2,.8,1,[[1,.9,1,0,.45,0,'#8d8a84'],[.3,.25,.8,-.25,1.02,0,S],[.2,.3,.7,.3,1.05,0,R]]],
 ['pool_cinema','Poolside cinema screen','Resort',240000,1,4,.3,2.8,[[1,.65,.3,0,.65,0,W],[.04,1,1,-.5,.5,0,K],[.04,1,1,.5,.5,0,K]]],
 ['turntable_car','Supercar turntable','Estate',900000,1,5,5,1.6,car(R)],
 ['ev_supercar','EV hypercar and charger','Estate',1500000,1,4,5,1.5,[...car(G),[.08,.9,.08,.42,.45,0,W],[.09,.15,.09,.42,.8,0,A]]],
 ['helipad','Helipad','Estate',750000,1,7,7,.08,[[1,.5,1,0,.25,0,'#55585e'],[.06,.6,.5,-.15,.4,0,W],[.06,.6,.5,.15,.4,0,W],[.3,.6,.07,0,.4,0,W]]],
 ['sport_court','Pickleball court','Estate',650000,1,6,11,1,[[1,.04,1,0,.02,0,'#2f6f9f'],[.95,.05,.01,0,.03,0,W],[1,.8,.01,0,.4,0,K]]],
 ['putting_green','Putting green','Estate',220000,1,4,3,.3,[[1,.2,1,0,.1,0,N],[.02,3,.02,.2,1.5,0,W],[.1,.5,.02,.26,2.8,0,R]]],
 ['fountain','Entry fountain','Estate',280000,1,2.4,2.4,1.5,[...basin(A,S),[.15,1,.15,0,.5,0,S],[.4,.1,.4,0,1,0,A]]],
 ['pergola_lounge','Pergola lounge','Estate',320000,1,4,3,2.5,[...posts(N),[.7,.18,.3,0,.09,-.25,W]]],
 ['pivot_door','14 ft pivot door','Statement',450000,0,1.8,.2,3,[[1,1,.5,0,.5,0,T],[.04,.6,.2,.25,.5,.35,G]]],
 ['onyx_wall','Backlit onyx wall','Statement',380000,0,2.4,.15,2.6,[[1,1,.6,0,.5,0,'#f0a94a'],[.04,.95,.1,-.2,.5,.4,'#ffd89a'],[.03,.9,.1,.25,.5,.4,'#fff0cc']]],
 ['wine_vault','Glass wine vault','Statement',520000,0,1.8,.6,2.4,shelves(K,'#5b1030')],
 ['sneaker_wall','Sneaker and watch vault','Statement',260000,0,1.8,.45,2.2,shelves(K,W)],
 ['feature_stair','Floating staircase','Statement',850000,0,1.2,3,3,[0,1,2,3,4,5,6,7].map(i=>[1,.04,.11,0,.06+i*.12,.44-i*.125,T])],
 ['grand_piano','Grand piano','Statement',900000,0,1.5,1.8,1,[[1,.3,.8,0,.75,-.1,K],[.9,.05,.15,0,.7,.38,W],...[-.4,.4].map(x=>[.06,.6,.06,x,.3,0,K])]],
 ['theatre_row','Dolby theatre recliners','VIP',680000,0,2.7,1,1.1,seats(R)],
 ['bar_counter','Cocktail bar','VIP',340000,0,2.4,.7,1.1,[[1,.92,.8,0,.46,0,K],[1,.08,1,0,.96,0,G],[.8,.05,.1,0,.5,.45,P]]],
 ['dj_booth','DJ booth','VIP',290000,0,1.6,.7,1.2,[[1,.8,1,0,.4,0,K],[.3,.06,.5,-.25,.84,0,S],[.3,.06,.5,.25,.84,0,S],[.9,.3,.05,0,.45,.52,P]]],
 ['arcade','Arcade and pinball','VIP',210000,0,1.6,.8,1.8,[-.28,.28].flatMap(x=>[[.4,1,.8,x,.5,-.1,x<0?P:A],[.32,.25,.05,x,.72,.32,K]])],
 ['poker_table','Poker table','VIP',120000,0,1.6,1.1,.8,[[1,.1,1,0,.95,0,T],[.88,.04,.85,0,1.02,0,N],[.2,.9,.2,0,.45,0,K]]],
 ['barber_chair','Barber station','VIP',160000,0,.9,1,1.4,[[.6,.4,.6,0,.2,0,S],[.8,.15,.7,0,.45,0,K],[.8,.55,.15,0,.75,-.3,K]]],
 ['sauna','Cedar sauna','Wellness',480000,0,1.8,1.5,2.2,[[1,1,.08,0,.5,-.46,T],[.06,1,1,-.47,.5,0,T],[.06,1,1,.47,.5,0,T],[.9,.08,.4,0,.25,-.25,'#c98b5b']]],
 ['soak_tub','Marble soaking tub','Wellness',230000,0,1.7,.8,.6,basin(A)],
 ['show_island','Waterfall kitchen island','Chef',390000,0,2.4,1,.92,[[1,.08,1,0,.96,0,W],[.04,.92,1,-.48,.46,0,W],[.04,.92,1,.48,.46,0,W],[.85,.9,.8,0,.45,0,T]]],
 ['espresso_bar','Espresso bar','Chef',140000,0,1,.6,1.4,[[1,.65,1,0,.32,0,T],[.6,.3,.7,0,.8,0,S],[.1,.08,.1,0,.7,.4,K]]],
]

// Compact rows: name, rate in ₹ thousands (PLACEHOLDER), width, depth, height, shape, colour. '*' means outdoors.
const box=(c)=>slab(c)
const SHAPES_BY={
 b:box,
 p:c=>basin(c),
 r:c=>posts(c,S),
 h:c=>shelves(K,c),
 e:c=>seats(c),
 v:c=>car(c),
 t:c=>[[1,.08,1,0,.96,0,c],...[-.42,.42].flatMap(x=>[-.4,.4].map(z=>[.06,.92,.08,x,.46,z,K]))],
 w:c=>[[1,1,.5,0,.5,0,c],...[-.33,0,.33].map(x=>[.02,.96,.2,x,.5,.3,G])],
 m:c=>[[1,.9,1,0,.45,0,c],[.7,.3,.05,0,.65,.52,K],[.5,.05,.05,0,.3,.52,G]],
 f:c=>[[1,.02,1,0,.01,0,c],[.02,.03,1,0,.02,0,W],[1,.03,.02,0,.02,0,W]],
 l:c=>[[.3,.05,.6,0,.03,0,K],[.12,.85,.2,0,.45,0,K],[.7,.12,1,0,.93,0,c]],
 d:c=>[[1,.45,1,0,.22,0,c],[.96,.12,.95,0,.5,0,W],[1,1,.06,0,.5,-.47,K]],
}
const MORE={
 Entrance:`Glass curtain wall,650,3,.15,3,w,#9fd0e0
Motorised gate with camera*,240,3.4,.2,2.2,w,#1d1e22
Porte-cochere*,700,6,5,3.4,r,#7a2e1d
Louvre partition,95,1.8,.15,2.6,w,#8a5a36
Sculpture alcove,85,1,.35,2.2,h,#f4f4f0
Guard kiosk*,210,2,2,2.6,m,#d8cdb8
Fluted marble fireplace,320,2,.45,2.4,w,#e8e8e4
Glass lift shaft,1400,1.6,1.6,3,r,#9fd0e0
Hidden bookshelf door,110,1.2,.35,2.4,h,#5b1030`,
 Resort:`Glass pocket doors*,900,9,.2,3,w,#9fd0e0
Glass-bottom pool panel*,400,2,2,.1,b,#29b6d8
Sun shelf loungers*,120,2.4,2,.5,d,#d9cbb4
Fire bowls*,90,.8,.8,.7,p,#ff7a18
Pool cover roll*,160,3.6,.5,.5,b,#2f6f9f
Cascade waterfall wall*,380,4,.6,2.4,w,#29b6d8
Bollard and tree lights*,75,6,.2,.6,h,#ffd89a
Cypress privacy wall*,95,8,.8,2.4,b,#2f5d34
Cantilever patio roof*,480,5,3,3,r,#f4f4f0
Teak pool deck*,260,6,4,.06,b,#8a5a36
Outdoor sofa set*,185,3,2,.8,e,#d9cbb4
Outdoor shower*,85,1.2,1.2,2.4,r,#8a5a36
Raised spa*,420,2.5,2.5,1,p,#29b6d8
Misting system*,70,6,.1,2.8,r,#b9c0c9`,
 Estate:`Formal French garden*,340,7,5,.4,p,#3f7d3a
Sunken lounge pit*,290,4,4,.5,p,#d9cbb4
Motor court fountain*,520,5,5,1,p,#29b6d8
Security camera post*,45,.4,.4,3,l,#f4f4f0
Conservatory*,780,5,4,3,r,#9fd0e0
Amphitheatre seating*,360,7,4,1,e,#8d8a84
Ivy privacy wall*,90,8,.4,2.4,b,#3f7d3a
Gas torch drive*,65,6,.2,1.8,h,#ff7a18
Rooftop lounge deck*,640,6,5,.2,t,#8a5a36
Golf cart garage*,310,3,3,2.6,r,#55585e
Lake dock and jet ski*,850,6,3,.5,t,#8a5a36
Tennis court*,1400,12,24,.05,f,#3f7d3a
Basketball half court*,750,9,8,.05,f,#c98b5b
Facade uplights*,80,8,.2,.3,h,#ffd89a`,
 Garage:`Glass car showroom*,1200,8,6,3,r,#9fd0e0
Four-post car lift*,450,3,5,2.8,r,#d6a400
Hypercar*,2500,2.2,4.6,1.3,v,#f47b20
Epoxy race floor*,180,6,6,.03,f,#55585e
Chassis wall art,240,3,.3,1.4,w,#a3324a
Bi-fold glass garage door*,320,4,.2,3,w,#b9c0c9
Motorbike pedestal,160,2,1,1.2,v,#1d1e22
Trophy wall,95,2,.4,2.2,h,#c9a227
Guitar gallery,120,2,.3,2,h,#a3324a
Jersey frames,60,2,.1,1.6,w,#2f6f9f
Vault door,380,1.2,.3,2.2,m,#55585e
Chesterfield lounge,210,2.4,.9,.85,e,#6e3b1f`,
 VIP:`Cinema screen,150,3,.15,2,w,#f4f4f0
Bowling lane,1100,1.6,6,.3,t,#c98b5b
Music recording booth,420,2.2,2,2.4,r,#55585e
Golf simulator,650,3,2.5,2.6,r,#3f7d3a
Nightclub moving lights,230,3,.4,2.8,l,#d946ef
Concession popcorn stand,85,1.2,.6,1.6,m,#a3324a
Screening snack fridge,90,1,.6,1.2,m,#1d1e22
Neon sign wall,45,1.6,.1,1.8,w,#ff2bd6`,
 Primary:`Fireplace sitting lounge,260,2.6,1,.9,e,#efe9dc
Jewellery island,230,1.6,.8,1,t,#9fd0e0
Shoe carousel,310,1.4,1.4,2.2,h,#f4f4f0
Biometric jewel safe,95,.6,.5,.9,m,#1d1e22
Floating LED king bed,190,2,2.2,.6,d,#29b6d8
TV lift footboard,120,1.6,.4,.9,m,#1d1e22
His and hers vanity,180,2.4,.6,.9,m,#e8e8e4
Steam shower,240,1.8,1.4,2.4,r,#9fd0e0
Privacy glass partition,130,2,.1,2.6,w,#cfe8ef
Morning bar,90,1.2,.5,1,m,#8a5a36
Motorised drapes,85,2.4,.2,2.7,w,#5b1030
Hollywood vanity,75,1.2,.5,1.7,m,#ffd89a
Cedar closet,160,1.8,.6,2.4,w,#c98b5b
Towel warmer rack,35,.7,.2,1.2,h,#b9c0c9
Padded headboard wall,110,2.6,.12,2,w,#6e3b5c`,
 Chef:`Eight-burner range and hood,380,1.5,.7,1.9,m,#b9c0c9
Glass fridge columns,520,1.8,.7,2.2,h,#9fd0e0
Hidden pantry,220,1.4,.6,2.4,w,#efe9dc
Dual dishwashers,160,1.2,.6,.85,m,#b9c0c9
Wine drawers,95,.9,.6,.85,h,#5b1030
Teppanyaki island,240,1.8,.9,.9,t,#55585e
Copper pot rack,40,1.4,.4,2.4,l,#b87333
Meat ageing cabinet,280,1,.7,2,h,#a3324a
Wood-fired pizza oven,210,1.4,1,1.8,m,#a8482c
Recycling and compactor,70,.9,.6,.85,m,#3f7d3a
Prep sink alkaline tap,65,.9,.6,.9,m,#cfd4d6`,
 Wellness:`Ice plunge tub,190,1.6,.9,.8,p,#9fe3f0
Cryotherapy chamber,900,1.2,1.2,2.3,m,#f4f4f0
Infrared sauna,320,1.4,1.2,2.1,w,#c98b5b
Massage stone table,120,2,.8,.75,d,#8d8a84
Yoga mirror and barre,110,3,.15,2.4,w,#cfe8ef`,
}
SHAPES_BY.s=c=>Array.from({length:14},(_,i)=>[.45,.04,.18,Math.cos(i*.55)*.25,.05+i*.068,Math.sin(i*.55)*.35,c])
SHAPES_BY.c=c=>[[.04,.4,.04,0,.8,0,G],[.8,.05,.05,0,.6,0,G],[.05,.05,.8,0,.6,0,G],...[[-.4,0],[.4,0],[0,-.4],[0,.4],[0,0]].map(([x,z])=>[.12,.18,.12,x,.5,z,c])]
MORE.Extras=`Spiral staircase,950,2.2,2.2,3,s,#f4f4f0
Crystal chandelier,280,1.4,1.4,3,c,#cfe8ef
Acoustic velvet wall,140,3,.1,2.6,w,#5b1030
Fog machine and speakers,90,1.6,.5,1.2,m,#1d1e22
Exhaust hose reel,30,.6,.3,2,l,#d6a400
Squash court,900,6,8,.05,f,#c98b5b
Garment lift wardrobe,190,1.6,.6,2.4,w,#8a5a36
Luggage bench,35,1.2,.5,.5,t,#8a5a36
Fragrance diffuser,18,.3,.3,1.2,l,#efe9dc
Pot filler and spice pull-outs,55,.9,.4,1.4,h,#8a5a36
Popup power towers,30,.3,.3,1.1,l,#b9c0c9
Floating LED shelves,45,1.6,.3,1.8,h,#cfe8ef
Plate warming drawers,75,.6,.6,.85,m,#b9c0c9
Koi pond*,260,3,2,.3,p,#29b6d8
Climbing rose wall*,70,6,.4,2.2,b,#a3324a
Wisteria pergola*,240,4,3,2.6,r,#8b5cf6
Private concert stage*,420,6,4,.6,t,#1d1e22
Boxwood hedges*,60,7,.6,.8,b,#3f7d3a
Stone statues*,110,.8,.8,2,l,#d8cdb8
Stone entry pillars*,130,4,.6,3,r,#d8cdb8
ATV bay*,180,3,3,1.4,v,#3f7d3a
Kayak berth*,90,4,1.2,.4,b,#f47b20
Windsock*,12,.6,.6,3,l,#f47b20
Outdoor TV bar*,230,3,.8,1.8,m,#8a5a36`
for(const [group,text] of Object.entries(MORE))for(const line of text.split('\n')){
 const [label,rate,w,d,h,shape,col]=line.split(','), out=label.endsWith('*'), name=label.replace('*','')
 CRIBS.push([name.toLowerCase().replace(/\W+/g,'_'),name,group,rate*1000,out?1:0,+w,+d,+h,SHAPES_BY[shape](col)])
}
