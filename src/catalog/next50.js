// Second backlog batch (NX ids). Objects, finishes and advice. Untested in a browser.
// nx|name|layer ('' floor)|w|d|h|colour|y
const O=`028|Atrium planter||1.5|1.5|1.2|#4f7a3a
033|Green wall|Wall|1.8|.15|2|#3f7d34|.3
036|Solarium glazing|Wall|2.4|.08|2.2|#bfe3ee|.2
040|Pass-through bar window|Wall|1.5|.35|.9|#9a6236|1.05
044|Carved teak frame|Wall|1.2|.12|2.25|#7a4a22|0
049|Nameplate with spotlight|Wall|.5|.05|.25|#c9a227|1.5
056|Brass hinges and bolts|Wall|.06|.03|.3|#c9a227|1.1
057|Mortise lock|Wall|.12|.05|.22|#b9c0c9|1
059|Door draft seal|Wall|.9|.04|.05|#333333|0
069|Puja layered lighting|Electrical|.9|.05|.08|#ffd27a|2.2
080|Puja MCB circuit|Electrical|.2|.09|.3|#d9d9d9|1.6
085|Tea nook set||1.2|.7|.75|#a8794a
087|Balcony railing 1100 mm|Wall|2|.08|1.1|#555b63|0
090|Damp-proof outdoor fan|HVAC|1.2|1.2|.25|#e5e7ea|2.4
093|Balcony safety mesh|Wall|2|.03|2.1|#8d949c|.1
101|Pulley drying rack|Wall|1.8|.6|.15|#b9c0c9|2.2
138|Terrace drainage layers||2|2|.2|#6b7d5a
139|Self-watering indicator||.15|.15|.4|#2f8fbf
142|Box balcony enclosure|Wall|2.4|.6|2.1|#aebfc9|.1
146|Rainwater harvesting tank||1.2|1.2|1.5|#2f6f9f
150|Kolkata pattern grill|Wall|1.5|.05|1.2|#1f4d3a|.9
180|Damp-proof course marker|Wall|2|.03|.08|#d9342b|.15
079|Prayer mat corner||1.2|.8|.05|#2f6b4f
079b|Cross and altar shelf|Wall|.6|.25|.7|#7a4a22|1
079c|Gurbani stand||.8|.6|.9|#d9a441
156|Acoustic double glazing|Wall|1.5|.1|1.2|#cfe8ee|.9
159|Passage closet niche||1.2|.45|2.1|#8b6a45`
export const NX_ITEMS=Object.fromEntries(O.split('\n').map(l=>{const [n,name,layer,w,d,h,color,y]=l.split('|');return ['nx'+n,layer?{name,layer,w:+w,d:+d,h:+h,color,y:+y,clear:0}:{name,w:+w,d:+d,h:+h,color,clear:.6}]}))
const M=(color,roughness,metalness=0)=>({color,roughness,metalness,opacity:1,transparent:false})
export const NX_MATERIALS={powder_coated_alu:M('#4a4f55',.45,.6),ss304:M('#c4c9ce',.25,.85),polycarbonate:{color:'#dbeaf0',roughness:.2,metalness:0,opacity:.55,transparent:true},tinted_glass:{color:'#3f5a63',roughness:.05,metalness:0,opacity:.5,transparent:true},reflective_ceiling:M('#fbfbf7',.15),outdoor_tile:M('#9b8f80',.9),marine_coating:M('#5d6b70',.4,.5),antifungal_paint:M('#eef3e8',.8),
 bwp_plywood:M('#b98d57',.6),jaisalmer_stone:M('#d2a94f',.7),antiskid_tile:M('#8f9296',1),antitermite_wood:M('#80603c',.6),cool_roof_tile:M('#f2f2ee',.35)}
// [requirement, room name pattern, advice]
export const NX_ADVICE=[
 ['178','kitchen','seal countertop joints and the sink edge.'],
 ['179','bath|terrace|balcony','use flexible grout at expansion joints.'],
 ['022','bed|living|hall','keep openings on two walls for cross-ventilation.'],
 ['026','living','a double-height space needs a structural check of the slab cut-out.'],
 ['027','living|dining|kitchen','confirm a wall is not load-bearing before opening the plan.'],
 ['055','entr|foyer','auspicious door motifs can be carved on the main door.'],
 ['058','entr|foyer|bath','plan a zero-step threshold, 10 mm at most.'],
 ['061','puja|pooja|mandir','the north-east (Ishanya) is the usual mandir corner.'],
 ['063','puja|pooja|mandir','set the deity near seated eye level, about 0.9 to 1.2 m.'],
 ['068','puja|pooja|bath','leave a 12 to 15 mm door undercut for air.'],
 ['074','puja|pooja|mandir','avoid a wall shared with a toilet.'],
 ['075','stair','avoid placing a mandir under the stairs.'],
 ['076','puja|pooja|mandir','back the idol against a solid wall, not a window.'],
 ['079','puja|pooja|prayer','prayer space can be set up for more than one faith.'],
 ['143','living|balcony','in Delhi, south-facing glazing gains winter sun.'],
 ['145','balcony','in Bengaluru an open balcony usually works without enclosure.'],
 ['149','living|veranda','for Kolkata heritage homes, keep louvred shutters and red oxide floors.'],
 ['160','servant|utility','a servant room needs its own toilet and ventilation.']]
