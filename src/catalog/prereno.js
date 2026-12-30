// PR-001..PR-200, 20 per category. title|unit (j job,a m²,m metre,n each)|placeholder ₹|flags
// c critical before woodwork, p licensed pro, b per bathroom; shown only if home has: B basement,T terrace/top floor,L lift,W borewell,G gas,E EV,H independent house
export const CATEGORIES=['Seepage and dampness','Plumbing and drainage','Electrical safety','Structure and masonry','Plaster and paint prep','Doors, windows and envelope','Floors and waterproofing','Pest and biological','Civil modifications','HVAC, ventilation and gas']
const DATA=`Efflorescence salt treatment|a|180
Rising damp DPC injection|m|900|c
Facade hairline crack grouting|m|150
Bathroom slab leak moisture audit|j|2500|cb
Overhead tank seepage fix|j|12000|cT
Parapet expansion joint sealing|m|220|T
Window sill waterproofing|m|250
Exterior waterproof coating|a|130|H
Shared wall moisture check|j|1500
Terrace slope and ponding fix|a|750|T
Duct shaft leak inspection|j|1500|c
Chhajja top waterproofing|a|350
Ceiling stain patch and primer|a|160
Basement negative-side waterproofing|a|650|cB
Epoxy re-grouting of tiles|a|220|b
PU injection for active leaks|j|8000|cp
Planter box waterproofing|n|3500
Rainwater downpipe repair|m|450
Skirting level seepage sealing|m|180
Monsoon seepage thermal audit|j|4000
GI pipe replacement with CPVC/PEX|m|450|cp
Hydrostatic pressure test of water lines|j|3500|cp
Floor trap replacement|n|1200|b
Main shut-off valve audit|j|1500
Drain slope 1:40 verification|j|2000|c
Geyser relief valve routing|n|900|b
Kitchen sink drain inspection|j|800
Borewell and municipal line separation|j|2000|cW
Concealed flush tank leak test|n|600|b
Booster pump pipe strength check|j|1500
Sewer vent stack clearing|j|2500
Wall-hung WC bracket load test|n|1000|b
Exposed CPVC UV protection|m|90
Angle cock and hose replacement|n|700|b
Air release valve fitting|n|1500
Kitchen grease trap|n|3500
Submersible pump panel service|j|2500|p
Washing machine tap and outlet|n|1800
PEX manifold inspection|j|2000
Acoustic wrap on waste stacks|m|350
Aluminium to copper rewiring|a|900|cp
Earth pit resistance test|j|2500|cp
RCCB 30mA fitting and trip test|n|3500|cp
Sanctioned load capacity audit|j|3000|p
MCB phase balancing|j|2500|p
Concealed conduit clearing|m|80
16A sockets for AC and geyser|n|1200|p
Neutral-earth voltage test|j|800|p
Rusted switch box replacement|n|450
Distribution board upgrade|j|14000|cp
Inverter circuit isolation|j|6000|p
Conduits above false ceiling|m|120|c
Bathroom socket IP44 rating|n|600|cb
Hob and chimney power points|n|1200
Neutral wire at switch boxes|j|1500
Surge protection device|n|4500|p
Sub-main wire gauge check|j|1500|p
Insulation resistance test|j|2000|cp
EV charger dedicated line|j|18000|pE
Video door phone wiring|j|3500
Column/beam spalling repair|a|2800|cp
Rebar anti-rust treatment|a|900|cp
Structural crack epoxy grouting|m|1200|cp
Load-bearing wall engineer audit|j|8000|cp
Lintel crack helical bar repair|m|1500|p
Balcony cantilever inspection|j|4000|cp
Floor slab load capacity check|j|6000|p
Mortar joint repointing|a|250
Parapet stability test|j|3000|pT
Chhajja support anchoring|n|3000
Staircase settlement audit|j|3000|p
Tank support slab inspection|j|4000|pT
Infill to column crack repair|m|300
Column jacketing|n|25000|cp
Basement crack PU sealing|m|1400|cpB
Loose ceiling plaster removal|a|320|c
Lift shaft dampness check|j|2000|L
Expansion joint cover plate|m|650
Settlement crack monitoring|n|800|p
Honeycomb concrete void repair|a|2500|cp
Hollow plaster chipping|a|220
Wall plumb and level correction|a|200
Old paint stripping|a|45
Bonding agent before gypsum|a|40
Anti-fungal wall wash|a|35
Fibreglass mesh over chases|m|60
Efflorescence-resistant primer|a|35
Two-coat putty and sanding|a|90
Sealer over fresh gypsum|a|30
Stain blocker coat|a|60
Hacking for dado tiles|a|70
Corner beads|m|110
Plaster moisture test below 8%|j|1000
Skirting chasing in plaster|m|90
Textured paint smoothing|a|110
Lime plaster neutralising wash|a|40
Wallpaper and glue removal|a|55
Anti-microbial acoustic wall prep|a|50
Exterior silane primer|a|55|H
Ceiling crack V-groove and fill|m|90
Door frame termite audit|n|300
Window perimeter silicone seal|m|110
Window squareness check|n|150
Main door holdfast check|n|600
Drip mould cutting|m|120
Sliding track weep hole clearing|n|200
Window grill anti-rust coating|a|220
Balcony door sill barrier|m|700
Door rebate compatibility check|n|150
Window gasket replacement|m|130
Safety door frame grouting|n|1200
Ventilator louver servicing|n|450|b
Exterior blind anchor pull test|j|1500
Threshold stone leveling|n|1500
Warped sash repair|n|900
Mosquito track alignment|n|350
Chhajja concrete spalling repair|a|1800|c
Architrave wall truing|m|80
Fire door anchor check|n|500
French door hinge reinforcement|n|900
Floor level laser audit|j|1500
Old tile demolition|a|130
Wet area coba or membrane|a|750|cb
Sunken slab 48-hour flood test|j|3500|cb
Hollow tile sounding|j|1200
Balcony waterproofing membrane|a|450
Tile-over-tile bonding prep|a|60
Marble underside sealing|a|120
Large tile spacer alignment|a|30
Self-levelling underlayment|a|420
Floor chasing and backfill|m|160
Underlay surface cleaning|a|20
Granite threshold leveling|n|1800
Terrazzo grinding and sealing|a|380
Vapour barrier under wood|a|45
Slab dehumidification|j|5000
Skirting recess cutting|m|80
Floor drain collar sealing|n|700|cb
Slab check for heavy stone|j|5000|p
Floor heating conduit prep|a|900
Anti-termite soil injection|a|140|cpH
Termite mud tube removal|j|3500|cp
Woodwork beetle inspection|j|1200
Termiticide on joinery backs|a|60|c
Borer fumigation|j|6000|p
Drain trap mesh|n|150|b
Rodent mesh on openings|j|2500
Bird spikes|m|180
Bird netting|a|120
Mould sterilisation|a|80
Wasp hive removal and sealing|j|1200
Mosquito mesh door repair|n|600
Timber moisture below 12%|j|800
Void and under-stair pest check|j|700
Garbage chute disinfection|j|2000
Sewer non-return flap|n|900
Anti-pest coat in sink cabinet|n|800
Plywood borate treatment|a|50
Attic bat and pest clearing|j|2500|H
WC pan gasket sealing|n|350|b
Rebar scan before core cutting|j|3500|cp
Props for wall demolition|j|6000|cp
Controlled wall chasing|m|130
No shear wall or column cutting|j|0|cp
Partition tooth bonding|m|200
Drywall track anchoring|m|120
Temporary lintel for wider opening|n|6500|cp
Kitchen window sill modification|n|4500
Parapet raise to 1100 mm|m|1400|T
Lightweight sunken slab backfill|a|600|b
Debris chute setup|j|7000
AAC niche cutting|n|900
Ceiling hook anchoring|n|1200
Core-hole puddle flange sleeve|n|800
Drywall ceiling joint mesh|m|60
Handrail anchor blocks|n|700
Kitchen pass-through opening|n|9000|p
Stone counter steel brackets|n|900
Bathroom door sill raising|n|1500|b
Mesh over brick-concrete joints|m|70
AC copper pipe nitrogen test|n|900|p
AC drain slope test|n|300
Chimney duct core cut|n|1500
PNG gas leak audit|j|1200|cpG
Gas isolation valve access|j|600|cG
Bathroom exhaust cutout|n|1200|b
AC outdoor bracket load test|n|500
ERV duct prep|m|700
Gas cylinder cage line check|j|900|pG
AC pipe insulation|m|110
Chimney non-return flap|n|600
Ducted AC grille framing|n|1200
Door undercut for return air|n|250
Fan hook load test|n|250
Gas geyser exhaust venting|n|1500|cbpG
Duct fan access hatch|n|900
AC drain pipe insulation|m|90
Air purifier point and niche|n|900
Chimney socket height check|n|400
AC compressor isolation pads|n|350`
export const PRERENO=DATA.split('\n').map((l,i)=>{const [title,u,rate,flags='']=l.split('|');return {code:'PR-'+String(i+1).padStart(3,'0'),title,unit:{j:'job',a:'m²',m:'m',n:'nos'}[u],rate:+rate,flags,cat:Math.floor(i/20)}})
export const PR=Object.fromEntries(PRERENO.map(x=>[x.code,x]))
export const HAS={B:'Basement',T:'Terrace or top floor',L:'Lift',W:'Borewell',G:'Gas line or geyser',E:'EV charging',H:'Independent house'}
export const relevant=has=>PRERENO.filter(x=>[...x.flags].every(f=>!HAS[f]||has[f]))
export const defaultQty=(x,baths)=>x.flags.includes('b')&&x.unit==='nos'?baths:1
