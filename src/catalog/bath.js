// Luxury bathroom range: sanitary ware, bath equipment, fittings and ceramic wall tiles.
// Rates are placeholders in rupees, supplied and fitted, not market quotations.
// key|name|group|layer ('' floor)|w|d|h|y|colour|rate
const ROWS=`lux_wall_wc|Wall-hung rimless WC|Sanitary ware|Plumbing|.38|.55|.35|.4|#f8f8f6|42000
lux_smart_wc|Smart WC with bidet seat|Sanitary ware||.42|.72|.5|0|#f8f8f6|145000
lux_bidet|Designer bidet|Sanitary ware||.38|.58|.4|0|#f8f8f6|28000
lux_urinal|Concealed-trap urinal|Sanitary ware|Plumbing|.34|.32|.6|.8|#f8f8f6|22000
lux_counter_basin|Stone countertop basin|Sanitary ware|Plumbing|.55|.4|.16|.93|#e4ded2|18000
lux_pedestal_basin|Freestanding pedestal basin|Sanitary ware||.5|.5|.88|0|#f8f8f6|48000
lux_double_vanity|Double-basin vanity|Sanitary ware||1.5|.55|.9|0|#6b3a22|125000
lux_freestanding_tub|Freestanding soaking tub|Bath equipment||1.75|.8|.6|0|#f8f8f6|165000
lux_whirlpool|Whirlpool jet bath|Bath equipment||1.8|.9|.62|0|#f8f8f6|235000
lux_walkin_shower|Walk-in glass shower|Bath equipment||1.4|.9|2.1|0|#a9ccd6|85000
lux_steam_cabin|Steam shower cabin|Bath equipment||1.2|1.2|2.2|0|#a9ccd6|285000
lux_sauna|Sauna cabin|Bath equipment||1.5|1.3|2.1|0|#b08d4f|320000
lux_rain_shower|Ceiling rain shower|Fittings|Plumbing|.4|.4|.12|2.35|#c9a227|26000
lux_shower_panel|Thermostatic shower panel with body jets|Fittings|Plumbing|.25|.1|1.4|1.3|#b9c0c9|38000
lux_hand_shower|Hand shower on slide rail|Fittings|Plumbing|.12|.1|.8|1.4|#c9a227|9500
lux_basin_mixer|Tall basin mixer, brushed gold|Fittings|Plumbing|.08|.18|.32|1.08|#c9a227|14000
lux_tub_filler|Floor-mounted tub filler|Fittings|Plumbing|.18|.28|1.1|.55|#c9a227|34000
lux_flush_plate|Concealed cistern flush plate|Fittings|Plumbing|.25|.03|.17|1.05|#b9c0c9|12000
lux_led_mirror|Backlit LED anti-fog mirror|Accessories|Electrical|1|.05|.75|1.55|#a9ccd6|22000
lux_mirror_cabinet|Mirror cabinet|Accessories|Wall|.8|.15|.7|1.55|#a9ccd6|19000
lux_towel_warmer|Heated towel rail|Accessories|Electrical|.5|.1|.9|1.2|#b9c0c9|18000
lux_accessory_set|Towel ring, robe hook and soap set|Accessories|Wall|.6|.12|.3|1.2|#c9a227|8500
lux_niche_shelf|Lit shower niche|Accessories|Wall|.6|.12|.35|1.35|#ffd27a|11000
lux_teak_bench|Teak shower bench|Accessories||.8|.35|.45|0|#8b5a2b|12000
lux_linen_tower|Tall linen tower|Accessories||.45|.4|1.9|0|#6b3a22|28000`.split('\n').map(l=>l.split('|'))
export const BATH_GROUPS=['Sanitary ware','Bath equipment','Fittings','Accessories']
export const BATH_LIST=ROWS.map(([key,name,group,layer,w,d,h,y,color,rate])=>({key,name,group,layer,w:+w,d:+d,h:+h,y:+y,color,rate:+rate}))
export const BATH_ITEMS=Object.fromEntries(BATH_LIST.map(({key,name,layer,w,d,h,y,color})=>[key,layer?{name,layer,w,d,h,y,color,clear:0}:{name,w,d,h,color,clear:.6}]))
// Ceramic and porcelain wall tiles: colour, grout, tile size in metres, rate per m².
const T=(name,color,grout,tw,th,rate)=>({name,color,grout,tw,th,rate})
export const BATH_TILES={
 gloss_white:T('Gloss white ceramic 300 × 600','#f4f4f1','#c9c9c4',.6,.3,1100), subway:T('White subway ceramic 75 × 150','#fafaf7','#8d9096',.15,.075,1400),
 carrara:T('Carrara marble-look porcelain 600 × 1200','#e9e7e3','#c4c1ba',.6,1.2,2600), statuario_gold:T('Statuario gold-vein porcelain','#f1ede4','#c9a227',.6,1.2,3400),
 nero:T('Nero black marble-look porcelain','#1f2023','#b08d4f',.6,1.2,3200), emerald:T('Emerald glazed ceramic 75 × 300','#1f5c4a','#d9d2c0',.075,.3,2200),
 navy_fish:T('Navy glazed mosaic','#1d3461','#dfe7ea',.1,.1,2400), terrazzo:T('Terrazzo porcelain 600 × 600','#d8d0c3','#b7ac9b',.6,.6,1900),
 wood_look:T('Wood-look porcelain plank','#9a6b43','#6b4a2e',1.2,.2,1800), travertine:T('Travertine-look ceramic 300 × 600','#d8c7a6','#b59f7c',.6,.3,1700)
}
