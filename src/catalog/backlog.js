import {NX_ITEMS,NX_MATERIALS} from './next50.js'
// Backlog catalogue: [key, IN id, name, layer ('' = floor object), w, d, h, colour, y]
const ROWS=[
 ['diya_zone','014','Diya shelf','Wall',.6,.25,.05,'#c58b2a',1],
 ['incense_vent','015','Incense vent','HVAC',.3,.08,.3,'#9aa3a6',2.4],
 ['bell_hooks','017','Bell hooks','Wall',.6,.08,.1,'#c9a227',2.1],
 ['mandir_backlight','018','Mandir backlight','Electrical',.9,.04,1.2,'#ffd27a',1.6],
 ['pooja_drawers','019','Pooja drawers','',.9,.45,.6,'#9a6236'],
 ['twin_tap_sink','024','Twin tap sink','',1,.6,.9,'#b9c0c9'],
 ['grinder_counter','027','Grinder counter','',.9,.6,.75,'#7d857f'],
 ['thali_baskets','029','Thali baskets','',.6,.55,.7,'#b9c0c9'],
 ['kitchen_loft','030','Kitchen loft','Wall',2.4,.6,.6,'#6e4a34',2.45],
 ['nameplate_zone','034','Nameplate zone','Wall',.7,.04,.35,'#b08a5a',1.6],
 ['chandelier','048','Chandelier','Electrical',.8,.8,.5,'#ffe08a',2.45],
 ['pendant','055','Pendant light','Electrical',.4,.4,.5,'#ffd27a',2.1],
 ['trivet_drawer','057','Trivet drawer','',.45,.6,.9,'#8a6a4f'],
 ['dining_linen','058','Dining linen unit','',.9,.45,.9,'#8a6a4f'],
 ['thali_zone','059','Thali stack zone','',.6,.45,.9,'#b9c0c9'],
 ['locker_drawer','064','Locker drawer','',.6,.5,.45,'#3a3d40'],
 ['saree_hanger','065','Saree hanger unit','',1.2,.6,2.1,'#6e4a34'],
 ['bedside_charging','066','Bedside charging point','Electrical',.25,.06,.12,'#e0a100',.65],
 ['mattress_niche','077','Mattress niche','',1.9,.45,1.2,'#8a6a4f'],
 ['health_faucet','085','Health faucet','Plumbing',.1,.1,.35,'#b9c0c9',.55],
 ['loft_module','101','Loft module','Wall',1.2,.6,.6,'#6e4a34',2.45],
 ['ironing_board','106','Ironing board','',1.2,.4,.85,'#5f7f9a'],
 ['gas_lift_shutter','110','Gas lift shutter','Wall',.9,.35,.45,'#a9bca0',1.7],
 ['backsplash','138','Backsplash','Wall',2.4,.03,.6,'#d8d2c4',1.2],
 ['switch_board','123','Switch board','Electrical',.25,.05,.12,'#f2f2ee',1.2],
 ['inverter_socket','124','Inverter circuit point','Electrical',.2,.08,.2,'#2f9d55',1.2],
 ['heavy_socket','127','16 A heavy socket','Electrical',.2,.08,.2,'#d0342c',1.2],
 ['waterproof_marker','100','Waterproofing marker','Plumbing',.3,.3,.02,'#14a3c7',.01],
 ['staircase','147','Staircase','',1,3,3,'#a8a29a'],
 ['planter','148','Terrace planter','',1.2,.4,.45,'#3f7d3a'],
 ['ten_seater_dining','051','Ten seater dining','',3,1.6,.75,'#9a6236'],
 ['twelve_seater_dining','051','Twelve seater dining','',3.6,1.6,.75,'#9a6236'],
 ['bunk_study','073','Bunk over study desk','',1,2,1.8,'#6e4a34'],
 ['study_unit','074','Study unit','',1.4,.6,1.8,'#8a5a36'],
 ['geyser_point','083','Geyser point','Electrical',.15,.04,.15,'#d0342c',1.8],
 ['washer_niche','086','Washing machine niche','',.75,.7,2.1,'#6e4a34'],
 ['septic_tank','009','Septic tank','',2,1.2,.2,'#8d877c'],
 ['cylinder_cage','096','Cylinder cage','',.9,.45,.9,'#b9c0c9'],
 ['garden_tap','098','Garden tap','',.3,.25,.7,'#c9a227'],
 ['ac_outdoor','122','AC outdoor unit','HVAC',.85,.32,.6,'#dfe3e3',2.2],
 ['rcc_beam','155','RCC beam','Wall',3,.23,.3,'#a8a29a',2.75],
 ['theatre_screen','149','Theatre screen','Wall',3,.08,1.7,'#16181c',.8]
]
export const BACKLOG_ITEMS=Object.fromEntries(ROWS.map(([k,,name,layer,w,d,h,color,y])=>[k,layer?{name,layer,w,d,h,color,y,clear:0}:{name,w,d,h,color,clear:.6}]))
Object.assign(BACKLOG_ITEMS,NX_ITEMS)
export const BACKLOG_IDS=Object.fromEntries(ROWS.map(r=>[r[0],'IN-'+r[1]]))
const M=(color,roughness,metalness=0,opacity=1)=>({color,roughness,metalness,opacity,transparent:opacity<1})
export const BACKLOG_MATERIALS={...NX_MATERIALS,
 // IN-136 metals, IN-137 glass and mirrors, IN-138 backsplashes, IN-139 fabrics, IN-140 exterior
 brass:M('#c9a227',.3,.9), copper:M('#b87333',.3,.9), stainless:M('#b9c0c9',.3,.75), black_iron:M('#2b2b2e',.6,.7),
 clear_glass:M('#cfe8ee',.05,0,.3), frosted_glass:M('#e8f0f2',.8,0,.6), mirror:M('#eef2f4',.02,1),
 subway_tile:M('#eef0ee',.15), granite_splash:M('#2a2b2e',.2,.1), mosaic:M('#3f7f8f',.25),
 cotton:M('#e8e0cf',1), silk:M('#a3324a',.45,.1), velvet:M('#3b2a5e',.95), jute:M('#b59a6a',1), leather:M('#5a3426',.55),
 teak_wood:M('#8b5a2b',.5), sheesham:M('#6b3a22',.5), rosewood:M('#4a1f1a',.45), mango_wood:M('#b07d46',.6), sandalwood:M('#c99a63',.55),
 exposed_brick:M('#a5553a',.95), stone_cladding:M('#8d877c',.9), texture_paint:M('#d9a441',.85), wpc_louvre:M('#7a5230',.7)
}
