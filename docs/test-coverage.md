# Requirement test coverage

Mapped from test names and catalogue IDs against the 76-chunk run and unit tests. No tests were re-run, and assertions were not reviewed line by line.

- **Behaviour:** a test checks what the feature does.
- **Add/load only:** a browser test adds the item or loads the preset; its rules, size and price are not checked.
- **Data only:** a unit test checks the catalogue or price data; the screen is not exercised.
- **Pending:** no test could be tied to it. A smoke test may still touch it.

|Group|Behaviour|Add/load only|Data only|Pending|
|-|-|-|-|-|
|R|27|0|0|79|
|IN|22|82|0|96|
|NX|0|60|25|115|
|PR|1|0|199|0|

## Pending and covered

### R

|ID|Requirement|Coverage|Evidence|
|-|-|-|-|
|R01|Draw walls|Pending||
|R02|Right-angle walls|Pending||
|R03|Wall lengths|Pending||
|R04|Place doors|Pending||
|R05|Place windows|Pending||
|R07|Delete objects|Pending||
|R08|Rotate furniture|Pending||
|R11|Drag furniture to plan|Pending||
|R12|Drag furniture to 3D|Pending||
|R13|Move in plan|Pending||
|R14|Move in 3D|Pending||
|R16|Wall finishes|Pending||
|R17|Floor finishes|Pending||
|R18|Sun position|Pending||
|R19|Shadows|Pending||
|R22|Wall collision check|Pending||
|R23|Front clearance check|Pending||
|R24|Door width check|Pending||
|R26|Wheelchair option|Pending||
|R28|Enter own rates|Pending||
|R32|Save picture|Pending||
|R35|Hip roof|Pending||
|R36|Verandah|Pending||
|R37|Walkthrough|Pending||
|R40|Roof tile texture|Pending||
|R41|Existing-house comparison|Pending||
|R43|API health check|Pending||
|R44|nginx site and /api on 0.0.0.0:8080|Pending||
|R45|Codespaces start on the default image|Pending||
|R48|Electrical, plumbing and HVAC layers|Pending||
|R49|CRM and procurement|Pending||
|R50|Dashboards|Pending||
|R55|Sign-in attempt limit|Pending||
|R56|Single bed|Pending||
|R57|Bunk bed|Pending||
|R58|Crib|Pending||
|R59|Armchair|Pending||
|R60|Recliner|Pending||
|R61|Coffee table|Pending||
|R62|TV unit|Pending||
|R63|Bookshelf|Pending||
|R64|Shoe rack|Pending||
|R65|Dresser|Pending||
|R66|Nightstand|Pending||
|R67|Dining chair|Pending||
|R68|Office chair|Pending||
|R69|Pooja unit|Pending||
|R70|Kitchen island|Pending||
|R71|Oven unit|Pending||
|R72|Washing machine|Pending||
|R73|Water heater|Pending||
|R74|Shower cubicle|Pending||
|R75|Bathtub|Pending||
|R76|Duplicate|Pending||
|R77|Arrow-key nudge|Pending||
|R78|Keyboard undo and redo|Pending||
|R79|Keyboard delete|Pending||
|R80|Keyboard rotate|Pending||
|R81|Escape to deselect|Pending||
|R82|Copy furniture between floors|Pending||
|R83|Clear floor furniture|Pending||
|R84|Search catalogue|Pending||
|R85|Plan zoom|Pending||
|R86|Hide dimensions|Pending||
|R87|Hide item names|Pending||
|R88|Dark mode|Pending||
|R89|Print|Pending||
|R95|Cost per square foot|Pending||
|R96|Budget comparison|Pending||
|R97|Rates saved with project|Pending||
|R98|Milestones|Pending||
|R99|Site visits|Pending||
|R100|Change requests|Pending||
|R101|Defect log|Pending||
|R102|Payments and outstanding|Pending||
|R103|Warranty records|Pending||
|R104|Service requests|Pending||
|R105|Approval records|Pending||
|R106|Export records CSV|Pending||
|R06|Cut openings in walls|Behaviour|unit: window removes masonry by exact area|
|R09|Undo|Behaviour|e2e propagation: undo restores plan and price; unit store helpers|
|R10|Redo|Behaviour|e2e propagation: undo restores plan and price; unit store helpers|
|R15|Snap to walls|Behaviour|unit: furniture snaps flush to a wall|
|R20|Cutaway view|Behaviour|e2e pick: quote line cuts away the roof|
|R21|Overlap check|Behaviour|unit: overlap is blocked|
|R25|Blocked doorway check|Behaviour|unit + e2e doorclash: item in front of door|
|R27|Material quantities|Behaviour|unit: openings deducted; estimate adds up|
|R29|Export CSV|Behaviour|unit: CSV escaping|
|R30|Save project file|Behaviour|e2e studio: saved project reopens after reload|
|R31|Open project file|Behaviour|e2e studio: saved project reopens after reload|
|R33|Upper floor|Behaviour|unit: floors are kept apart|
|R34|Switch floors|Behaviour|unit: floors are kept apart|
|R38|Walls stop the walker|Behaviour|unit: walls stop the walker|
|R39|Generated GLB furniture|Behaviour|e2e studio: compressed 3D models load|
|R42|Save to and load from server|Behaviour|e2e api: designer saves to database|
|R46|Responsive layout|Behaviour|e2e wizard + partial2: phone layout|
|R47|Swappable PBR material values and Draco-compressed models|Behaviour|e2e studio: compressed 3D models load|
|R51|Sign in with a 6-digit code|Behaviour|e2e studio/api: access code|
|R52|Admin, designer and customer roles|Behaviour|unit api: roles; e2e api: admin adds a user|
|R53|Separate project per customer|Behaviour|unit api: roles; e2e api: admin adds a user|
|R54|Admin adds and removes users|Behaviour|unit api: roles; e2e api: admin adds a user|
|R90|Labour percentage|Behaviour|unit: estimate and pricing|
|R91|Contingency|Behaviour|unit: estimate and pricing|
|R92|Contractor margin|Behaviour|unit: margin, discount and GST order|
|R93|Discount|Behaviour|unit: margin, discount and GST order|
|R94|GST|Behaviour|unit: margin, discount and GST order|

### IN

|ID|Requirement|Coverage|Evidence|
|-|-|-|-|
|IN-001|Compass overlay|Pending||
|IN-005|SE stove and panel|Pending||
|IN-006|SW bed and storage|Pending||
|IN-007|NW zone advice|Pending||
|IN-008|Main door direction|Pending||
|IN-010|Headboard direction|Pending||
|IN-011|Pooja room sizes|Pending||
|IN-015|Incense vent|Pending||
|IN-016|Idol height|Pending||
|IN-017|Bell hooks|Pending||
|IN-018|Mandir backlight|Pending||
|IN-019|Pooja drawers|Pending||
|IN-020|Threshold brass strip|Pending||
|IN-021|Layout presets|Pending||
|IN-022|Wet kitchen zone|Pending||
|IN-024|Twin tap sink|Pending||
|IN-027|Grinder counter height|Pending||
|IN-029|Thali baskets|Pending||
|IN-030|Kitchen lofts|Pending||
|IN-034|Nameplate zone|Pending||
|IN-047|Fan centring|Pending||
|IN-053|Crockery and rack|Pending||
|IN-055|Pendant centring|Pending||
|IN-057|Trivet drawer|Pending||
|IN-058|Linen storage|Pending||
|IN-059|Thali zone|Pending||
|IN-064|Locker drawer|Pending||
|IN-065|Saree hangers|Pending||
|IN-066|Bedside charging|Pending||
|IN-067|SW bed check|Pending||
|IN-071|Elder layout preset|Pending||
|IN-077|Mattress niche|Pending||
|IN-080|Wheelchair clearance|Pending||
|IN-081|Wet and dry zones|Pending||
|IN-085|Health faucet|Pending||
|IN-090|Anti-skid check|Pending||
|IN-099|Sliding mesh door|Pending||
|IN-100|Waterproof markers|Pending||
|IN-101|Loft modules|Pending||
|IN-106|Ironing board|Pending||
|IN-108|Storage volume|Pending||
|IN-120|Wood presets|Pending||
|IN-121|Fan snap to centre|Pending||
|IN-123|Switch heights|Pending||
|IN-124|Inverter circuits|Pending||
|IN-131|Indian granites and stone|Pending||
|IN-132|Marbles|Pending||
|IN-133|Tiles|Pending||
|IN-134|Wood finishes|Pending||
|IN-135|Wall finishes|Pending||
|IN-136|Metals|Pending||
|IN-137|Glass and mirrors|Pending||
|IN-139|Fabrics|Pending||
|IN-140|Exterior finishes|Pending||
|IN-141|Kothi presets|Pending||
|IN-142|Courtyard house|Pending||
|IN-143|BHK presets|Pending||
|IN-144|Plot presets|Pending||
|IN-145|Chhajja|Pending||
|IN-149|Basement theatre|Pending||
|IN-150|Servant quarter|Pending||
|IN-151|Unit toggle|Pending||
|IN-154|CSG openings|Pending||
|IN-156|Room labels|Pending||
|IN-158|Ceiling height|Pending||
|IN-160|Walkthrough|Pending||
|IN-162|Ceiling items|Pending||
|IN-164|Clearance guides|Pending||
|IN-165|Grouping|Pending||
|IN-166|Mirror and rotate|Pending||
|IN-167|Duplicate|Pending||
|IN-168|Height offset|Pending||
|IN-169|Object lock|Pending||
|IN-172|Kitchen running foot|Pending||
|IN-173|Wardrobe sq ft|Pending||
|IN-174|Flooring with wastage|Pending||
|IN-175|Paint area|Pending||
|IN-176|False ceiling cost|Pending||
|IN-177|Point counts|Pending||
|IN-178|INR and regional factors|Pending||
|IN-180|Finish tiers|Pending||
|IN-181|WhatsApp summary|Pending||
|IN-182|Plan image export|Pending||
|IN-183|360 panorama|Pending||
|IN-184|JSON save and load|Pending||
|IN-185|Contractor view|Pending||
|IN-187|Watermark|Pending||
|IN-188|GLTF scene export|Pending||
|IN-189|QR for AR|Pending||
|IN-190|Print layout|Pending||
|IN-193|Pinch gestures|Pending||
|IN-194|Local draft|Pending||
|IN-195|Draco loading|Pending||
|IN-196|PWA install|Pending||
|IN-199|Onboarding|Pending||
|IN-200|Light and dark|Pending||
|IN-002|Cardinal alignment|Behaviour|unit: compass bearing, mandir north-east|
|IN-003|Vastu score|Behaviour|unit: compass bearing, mandir north-east|
|IN-004|NE pooja check|Behaviour|unit: compass bearing, mandir north-east|
|IN-009|Toilet and septic warnings|Add/load only|e2e partial: Septic tank|
|IN-012|Wall mandir with jaali|Add/load only|e2e partial: Wall mandir|
|IN-013|Floor mandir|Add/load only|e2e partial: Mandir|
|IN-014|Diya zones|Add/load only|e2e backlog: Diya shelf|
|IN-023|Gas cylinder and PNG|Add/load only|e2e partial: Gas cylinder|
|IN-025|Water purifier|Add/load only|e2e partial: Water purifier|
|IN-026|Chimney over hob|Add/load only|e2e partial: Chimney hood|
|IN-028|Spice pull-out|Add/load only|e2e partial: Spice pull out|
|IN-031|Main door designs|Behaviour|e2e backlog: door design, threshold|
|IN-032|Shoe bench cabinet|Add/load only|e2e partial: Shoe bench|
|IN-033|Toran points|Add/load only|e2e partial: Toran hook rail|
|IN-035|Threshold step|Behaviour|e2e backlog: door design, threshold|
|IN-036|Video door phone|Add/load only|e2e partial: Video door phone|
|IN-037|Foyer console|Add/load only|e2e partial: Foyer console|
|IN-038|Umbrella niche|Add/load only|e2e partial: Umbrella stand|
|IN-039|Partition screens|Add/load only|e2e partial: Jaali partition|
|IN-040|Door motifs|Behaviour|e2e backlog: door design and motif|
|IN-041|Baithak diwan|Add/load only|e2e partial: Diwan|
|IN-042|Jhula swing|Add/load only|e2e partial: Jhula swing|
|IN-043|TV panelling|Add/load only|e2e partial: TV wall panel|
|IN-044|Crockery showcase|Add/load only|e2e partial: Crockery unit|
|IN-045|L sectional sofa|Add/load only|e2e partial: L sectional sofa|
|IN-046|Coffee table|Add/load only|e2e partial: Coffee table|
|IN-048|Chandelier height|Add/load only|e2e backlog: Chandelier|
|IN-049|Floor cushions|Add/load only|e2e partial: Floor cushion|
|IN-050|Festive sideboard|Add/load only|e2e partial: Festive sideboard|
|IN-051|4 to 12 seat tables|Add/load only|e2e partial: Ten seater dining|
|IN-052|Hand wash unit|Add/load only|e2e partial: Hand wash unit|
|IN-054|Pass-through hatch|Behaviour|e2e backlog: pass-through hatch|
|IN-056|Dining bench|Add/load only|e2e partial: Dining bench|
|IN-060|Floor dining chawki|Add/load only|e2e partial: Chawki table|
|IN-061|Storage beds|Add/load only|e2e partial: King storage bed|
|IN-062|9 ft wardrobe|Add/load only|e2e partial: Loft wardrobe|
|IN-063|Dressing table|Add/load only|e2e partial: Dressing table|
|IN-068|Bedroom TV console|Add/load only|e2e partial: Bedroom TV console|
|IN-069|Work desk|Add/load only|e2e partial: Study desk|
|IN-070|Headboard panels|Add/load only|e2e partial: Headboard panel|
|IN-072|Twin beds|Add/load only|e2e partial: Single bed|
|IN-073|Bunk bed desk|Add/load only|e2e partial: Bunk over study desk|
|IN-074|Study unit|Add/load only|e2e partial: Study unit|
|IN-075|Kids wardrobe|Add/load only|e2e partial: Kids wardrobe|
|IN-076|Sofa-cum-bed|Add/load only|e2e partial: Sofa cum bed|
|IN-078|Pin board|Add/load only|e2e partial: Pin board|
|IN-079|Window seat|Add/load only|e2e partial: Window seat|
|IN-082|Indian and western WC|Add/load only|e2e partial: Indian WC|
|IN-083|Geyser point|Add/load only|e2e partial: Geyser point|
|IN-084|Exhaust cutout|Add/load only|e2e partial: Exhaust fan|
|IN-086|Washing machine niche|Add/load only|e2e partial: Washing machine niche|
|IN-087|Vanity counter|Add/load only|e2e partial: Vanity counter|
|IN-088|Corner shelves|Add/load only|e2e partial: Corner shelf|
|IN-089|Dado niche|Add/load only|e2e partial2: Dado niche|
|IN-091|Drying rack|Add/load only|e2e partial2: Drying rack|
|IN-092|Stacked washer dryer|Add/load only|e2e partial2: Washer dryer stack|
|IN-093|Balcony mesh|Add/load only|e2e partial2: Balcony mesh|
|IN-094|Plant wall|Add/load only|e2e partial2: Plant wall|
|IN-095|Inverter niche|Add/load only|e2e partial2: Inverter unit|
|IN-096|Cylinder cage|Add/load only|e2e partial2: Cylinder cage|
|IN-097|Outdoor seating|Add/load only|e2e partial2: Bistro set|
|IN-098|Garden tap|Add/load only|e2e partial2: Garden tap|
|IN-102|Under-stair storage|Add/load only|e2e partial2: Under stair storage|
|IN-103|Trunk and almirah|Add/load only|e2e partial2: Storage trunk|
|IN-104|DB disguise|Add/load only|e2e partial2: DB cover panel|
|IN-105|Linen closet|Add/load only|e2e partial2: Linen closet|
|IN-107|Utility cabinet|Add/load only|e2e partial2: Utility tall cabinet|
|IN-109|Bar unit|Add/load only|e2e partial2: Bar unit|
|IN-110|Gas lifts|Add/load only|e2e partial2: Gas lift shutter|
|IN-111|Carved jhula|Add/load only|e2e partial: Jhula swing|
|IN-112|Diwan bolsters|Add/load only|e2e partial: Diwan|
|IN-113|Brass urli|Add/load only|e2e partial2: Brass urli|
|IN-114|Samai lamps|Add/load only|e2e partial2: Samai lamp|
|IN-115|Jaali screens|Add/load only|e2e partial: Jaali partition|
|IN-116|Indian paintings|Add/load only|e2e partial2: Wall painting|
|IN-117|Indian carpets|Add/load only|e2e partial2: Dhurrie carpet|
|IN-118|Tulsi pot|Add/load only|e2e partial2: Tulsi vrindavan|
|IN-119|Charpai|Add/load only|e2e partial2: Charpai|
|IN-122|AC indoor and outdoor|Add/load only|e2e partial2: AC outdoor unit|
|IN-125|Footlights|Add/load only|e2e partial2: Footlight|
|IN-126|False ceiling lights|Add/load only|e2e partial2: False ceiling light|
|IN-127|Heavy socket check|Add/load only|e2e backlog: 16 A heavy socket|
|IN-128|Router placement|Add/load only|e2e partial2: WiFi router|
|IN-129|Wall sconces|Add/load only|e2e partial2: Wall sconce|
|IN-130|MCB box|Add/load only|e2e partial2: MCB box|
|IN-138|Backsplashes|Add/load only|e2e backlog: Backsplash|
|IN-146|Verandah grills|Behaviour|e2e partial2: grills and 45 degree walls|
|IN-147|Staircases|Add/load only|e2e backlog: Staircase|
|IN-148|Terrace garden|Add/load only|e2e backlog: Terrace planter|
|IN-152|Angle snapping|Behaviour|e2e partial2: grills and 45 degree walls|
|IN-153|Wall thickness|Behaviour|e2e backlog: wall thickness|
|IN-155|Columns and beams|Add/load only|e2e partial2: RCC beam|
|IN-157|Area calculations|Behaviour|unit: carpet area|
|IN-159|City sun path|Behaviour|e2e backlog: city sun|
|IN-161|Wall snapping|Behaviour|unit: snap to wall|
|IN-163|Floor collision check|Behaviour|unit: overlap is blocked|
|IN-170|Undo and redo|Behaviour|e2e propagation: undo|
|IN-171|Automatic BOM|Behaviour|e2e partial2: bill of materials rows|
|IN-179|CSV export|Behaviour|unit: CSV export|
|IN-186|Client view link|Behaviour|e2e backlog: client view link|
|IN-191|Eight languages|Behaviour|unit: eight languages; e2e backlog: toolbar language|
|IN-192|Responsive touch|Behaviour|e2e partial2: phone width|
|IN-197|Low graphics mode|Behaviour|e2e backlog: low graphics|
|IN-198|Regional terms|Behaviour|e2e partial2: regional terms|

### NX

|ID|Requirement|Coverage|Evidence|
|-|-|-|-|
|NX-021|Floor to ceiling sliding glass|Pending||
|NX-022|Cross-ventilation overlay|Pending||
|NX-023|Skylights and light wells|Pending||
|NX-024|Sun path daylight|Pending||
|NX-025|Clerestory windows|Pending||
|NX-026|Double-height living|Pending||
|NX-027|Open-plan wall removal|Pending||
|NX-029|Louvred motor pergola|Pending||
|NX-030|Light shelves|Pending||
|NX-031|Frosted glass partition|Pending||
|NX-032|Corner windows|Pending||
|NX-034|Mezzanine loft|Pending||
|NX-035|Air-purifying plant spots|Pending||
|NX-037|Reflective ceiling paint|Pending||
|NX-038|Jaali breeze walls|Pending||
|NX-039|French casement windows|Pending||
|NX-041|Teak main door|Pending||
|NX-042|Safety grill double door|Pending||
|NX-043|Brass threshold|Pending||
|NX-045|Smart lock|Pending||
|NX-046|Toran snaps|Pending||
|NX-047|Sidelight panels|Pending||
|NX-048|Shoe bench foyer|Pending||
|NX-050|Video door phone|Pending||
|NX-051|Umbrella niche|Pending||
|NX-053|Brass urli spot|Pending||
|NX-054|Foyer jaali partition|Pending||
|NX-055|Auspicious door motifs|Pending||
|NX-058|Zero-step entry|Pending||
|NX-060|Foyer accent wall|Pending||
|NX-061|Ishanya mandir placement|Pending||
|NX-062|Four mandir typologies|Pending||
|NX-063|Deity eye-line height|Pending||
|NX-067|Diya smoke exhaust|Pending||
|NX-068|Door undercut air gap|Pending||
|NX-071|Brass bell array|Pending||
|NX-072|Puja storage drawers|Pending||
|NX-074|Shared toilet wall warning|Pending||
|NX-075|Under-stair mandir warning|Pending||
|NX-076|Idol backing alignment|Pending||
|NX-081|Teak jhula|Pending||
|NX-084|Clay tile overhangs|Pending||
|NX-088|Outdoor floor tiles|Pending||
|NX-096|Timber rafters|Pending||
|NX-100|Swing ceiling hooks|Pending||
|NX-103|Washer dryer enclosure|Pending||
|NX-104|Two-line utility taps|Pending||
|NX-107|Pull-out ironing board|Pending||
|NX-109|Raincoat drip stand|Pending||
|NX-111|Gas cylinder enclosure|Pending||
|NX-112|Broom and mop cabinet|Pending||
|NX-113|Inverter cabinet|Pending||
|NX-114|Floor drain trap|Pending||
|NX-116|Louvred utility doors|Pending||
|NX-117|Peg container|Pending||
|NX-120|Drying reach stick|Pending||
|NX-121|Tulsi vrindavan|Pending||
|NX-122|Areca and snake plant corner|Pending||
|NX-124|Green wall module|Pending||
|NX-125|Terracotta and brass planters|Pending||
|NX-127|Drip irrigation lines|Pending||
|NX-130|Window sill flower box|Pending||
|NX-136|Garden tool shelf|Pending||
|NX-137|Mogra balcony nook|Pending||
|NX-140|Flower bed presets|Pending||
|NX-141|Mumbai compact furniture|Pending||
|NX-143|Delhi winter sun layout|Pending||
|NX-144|Dust airlock and HEPA slot|Pending||
|NX-145|Bengaluru open balcony|Pending||
|NX-147|Coastal rust-proof options|Pending||
|NX-149|Kolkata heritage redesign|Pending||
|NX-151|Pune balcony louvres|Pending||
|NX-152|Grand dining layout|Pending||
|NX-153|Anti-fungal paint|Pending||
|NX-154|Pump controller panel|Pending||
|NX-157|Stilt parking|Pending||
|NX-158|Under-stair powder room|Pending||
|NX-160|Servant room with toilet|Pending||
|NX-161|BWP marine plywood spec|Pending||
|NX-162|Kota and Jaisalmer floors|Pending||
|NX-163|Anti-skid tiles|Pending||
|NX-164|Anti-termite spec|Pending||
|NX-165|Roof gutters|Pending||
|NX-166|Cool roof tiles|Pending||
|NX-167|Laterite cladding|Pending||
|NX-168|Fibre cement boards|Pending||
|NX-169|Micro-cement walls|Pending||
|NX-170|HPL cladding|Pending||
|NX-171|Terracotta shingles|Pending||
|NX-172|Waterproof membrane marker|Pending||
|NX-173|Powder-coated aluminium|Pending||
|NX-174|Lime-wash texture|Pending||
|NX-175|SS 304 hardware|Pending||
|NX-176|Tinted glass|Pending||
|NX-177|Polycarbonate sheds|Pending||
|NX-178|Countertop sealant|Pending||
|NX-179|Expansion joint grout|Pending||
|NX-181|Lighting scenes|Pending||
|NX-183|Cove LED strips|Pending||
|NX-184|Fluted wall panels|Pending||
|NX-185|Cane furniture accents|Pending||
|NX-187|2D and 3D sync|Pending||
|NX-188|Wall cutting engine|Pending||
|NX-189|Surface snapping|Pending||
|NX-190|Material swapping|Pending||
|NX-191|Draco loading|Pending||
|NX-192|INR BOM export|Pending||
|NX-193|WhatsApp summary card|Pending||
|NX-194|Client view link|Pending||
|NX-195|Eye-level walkthrough|Pending||
|NX-196|Undo and redo history|Pending||
|NX-197|Offline local save|Pending||
|NX-198|Multi-language UI|Pending||
|NX-199|AR viewer|Pending||
|NX-200|Contractor blueprint mode|Pending||
|NX-001|Kerala Nalukettu preset|Add/load only|e2e regional: state preset loads|
|NX-002|Chettinad heritage preset|Add/load only|e2e regional: state preset loads|
|NX-003|Maharashtrian Wada preset|Add/load only|e2e regional: state preset loads|
|NX-004|Gujarati pol and jharokha preset|Add/load only|e2e regional: state preset loads|
|NX-005|Bengali Rajbari preset|Add/load only|e2e regional: state preset loads|
|NX-006|Punjabi kothi preset|Add/load only|e2e regional: state preset loads|
|NX-007|Goan villa preset|Add/load only|e2e regional: state preset loads|
|NX-008|Rajasthani haveli preset|Add/load only|e2e regional: state preset loads|
|NX-009|Assam stilt house|Add/load only|e2e regional: state preset loads|
|NX-010|Coorg estate house|Add/load only|e2e regional: state preset loads|
|NX-011|Konkan coastal house preset|Add/load only|e2e regional: state preset loads|
|NX-012|Deccan mansion|Add/load only|e2e regional: state preset loads|
|NX-013|Metro high-rise flat presets|Add/load only|e2e regional: state preset loads|
|NX-014|Builder floor units|Add/load only|e2e regional: state preset loads|
|NX-015|Pondicherry colonial preset|Add/load only|e2e regional: state preset loads|
|NX-016|Kashmiri house|Add/load only|e2e regional: state preset loads|
|NX-017|Himalayan passive solar|Add/load only|e2e regional: state preset loads|
|NX-018|Chhattisgarh art villa|Add/load only|e2e regional: state preset loads|
|NX-019|Bihari courtyard house|Add/load only|e2e regional: state preset loads|
|NX-020|Duplex penthouse|Add/load only|e2e regional: state preset loads|
|NX-028|Indoor atrium|Data only|unit: second batch is in the catalogue|
|NX-033|Green wall|Data only|unit: second batch is in the catalogue|
|NX-036|Solarium|Data only|unit: second batch is in the catalogue|
|NX-040|Pass-through bar window|Data only|unit: second batch is in the catalogue|
|NX-044|Carved teak frame|Data only|unit: second batch is in the catalogue|
|NX-049|Nameplate with spotlight|Data only|unit: second batch is in the catalogue|
|NX-052|Key holder mirror|Add/load only|e2e regional: item can be added|
|NX-056|Brass hinges and bolts|Data only|unit: second batch is in the catalogue|
|NX-057|Mortise lock detail|Data only|unit: second batch is in the catalogue|
|NX-059|Door draft seal|Data only|unit: second batch is in the catalogue|
|NX-064|Marble mandir|Add/load only|e2e regional: item can be added|
|NX-065|Teak mandir cabinet|Add/load only|e2e regional: item can be added|
|NX-066|Jaali folding door mandir|Add/load only|e2e regional: item can be added|
|NX-069|Puja lighting layers|Data only|unit: second batch is in the catalogue|
|NX-070|Diya heat shield|Add/load only|e2e regional: item can be added|
|NX-073|Onyx backdrop|Add/load only|e2e regional: item can be added|
|NX-077|Gopuram mandir|Add/load only|e2e regional: item can be added|
|NX-078|Marble singhasan|Add/load only|e2e regional: item can be added|
|NX-079|Multi-faith setups|Data only|unit: second batch is in the catalogue|
|NX-080|Puja MCB circuit|Data only|unit: second batch is in the catalogue|
|NX-082|Masonry sopo bench|Add/load only|e2e regional: item can be added|
|NX-083|Monsoon roller blinds|Add/load only|e2e regional: item can be added|
|NX-085|Tea nook set|Data only|unit: second batch is in the catalogue|
|NX-086|Cane easy chair|Add/load only|e2e regional: item can be added|
|NX-087|Railing heights and grills|Data only|unit: second batch is in the catalogue|
|NX-089|Courtyard water feature|Add/load only|e2e regional: item can be added|
|NX-090|Outdoor damp-proof fan|Data only|unit: second batch is in the catalogue|
|NX-091|Potted plant shelves|Add/load only|e2e regional: item can be added|
|NX-092|Outdoor lantern sconces|Add/load only|e2e regional: item can be added|
|NX-093|Balcony mesh and grills|Data only|unit: second batch is in the catalogue|
|NX-094|Barbecue counter|Add/load only|e2e regional: item can be added|
|NX-095|Fold-down table|Add/load only|e2e regional: item can be added|
|NX-097|Sun loungers|Add/load only|e2e regional: item can be added|
|NX-098|Verandah steps|Add/load only|e2e regional: item can be added|
|NX-099|Pergola shade|Add/load only|e2e regional: item can be added|
|NX-101|Pulley drying rack|Data only|unit: second batch is in the catalogue|
|NX-102|Electric dryer rack|Add/load only|e2e regional: item can be added|
|NX-105|Laundry sink|Add/load only|e2e regional: item can be added|
|NX-106|Detergent shelf|Add/load only|e2e regional: item can be added|
|NX-108|Laundry hamper|Add/load only|e2e regional: item can be added|
|NX-110|Retractable clothes line|Add/load only|e2e regional: item can be added|
|NX-115|Water softener|Add/load only|e2e regional: item can be added|
|NX-118|Rain downpipes|Add/load only|e2e regional: item can be added|
|NX-119|Segregation bins|Add/load only|e2e regional: item can be added|
|NX-123|Railing planters|Add/load only|e2e regional: item can be added|
|NX-126|Vegetable raised beds|Add/load only|e2e regional: item can be added|
|NX-128|Hanging planters|Add/load only|e2e regional: item can be added|
|NX-129|Artificial turf|Add/load only|e2e regional: item can be added|
|NX-131|Bonsai pedestal|Add/load only|e2e regional: item can be added|
|NX-132|Terrace gazebo|Add/load only|e2e regional: item can be added|
|NX-133|Pebble bamboo bed|Add/load only|e2e regional: item can be added|
|NX-134|Creeper trellis|Add/load only|e2e regional: item can be added|
|NX-135|Plant grow lights|Add/load only|e2e regional: item can be added|
|NX-138|Terrace drainage layers|Data only|unit: second batch is in the catalogue|
|NX-139|Self-watering indicator|Data only|unit: second batch is in the catalogue|
|NX-142|Box balcony enclosure|Data only|unit: second batch is in the catalogue|
|NX-146|Rainwater harvesting|Data only|unit: second batch is in the catalogue|
|NX-148|Overhead water tank|Add/load only|e2e regional: item can be added|
|NX-150|Kolkata grill patterns|Data only|unit: second batch is in the catalogue|
|NX-155|EV charger outlets|Add/load only|e2e regional: item can be added|
|NX-156|Acoustic glazing|Data only|unit: second batch is in the catalogue|
|NX-159|Passage closet niche|Data only|unit: second batch is in the catalogue|
|NX-180|Damp-proof course marker|Data only|unit: second batch is in the catalogue|
|NX-182|Magnetic track lights|Add/load only|e2e regional: item can be added|
|NX-186|Floor baithak|Add/load only|e2e regional: item can be added|

### PR

|ID|Requirement|Coverage|Evidence|
|-|-|-|-|
|PR-001|Efflorescence salt treatment|Behaviour|e2e prereno: repair reaches budget|
|PR-002|Rising damp DPC injection|Data only|unit: 200 checks, filtered and priced|
|PR-003|Facade hairline crack grouting|Data only|unit: 200 checks, filtered and priced|
|PR-004|Bathroom slab leak moisture audit|Data only|unit: 200 checks, filtered and priced|
|PR-005|Overhead tank seepage fix|Data only|unit: 200 checks, filtered and priced|
|PR-006|Parapet expansion joint sealing|Data only|unit: 200 checks, filtered and priced|
|PR-007|Window sill waterproofing|Data only|unit: 200 checks, filtered and priced|
|PR-008|Exterior waterproof coating|Data only|unit: 200 checks, filtered and priced|
|PR-009|Shared wall moisture check|Data only|unit: 200 checks, filtered and priced|
|PR-010|Terrace slope and ponding fix|Data only|unit: 200 checks, filtered and priced|
|PR-011|Duct shaft leak inspection|Data only|unit: 200 checks, filtered and priced|
|PR-012|Chhajja top waterproofing|Data only|unit: 200 checks, filtered and priced|
|PR-013|Ceiling stain patch and primer|Data only|unit: 200 checks, filtered and priced|
|PR-014|Basement negative-side waterproofing|Data only|unit: 200 checks, filtered and priced|
|PR-015|Epoxy re-grouting of tiles|Data only|unit: 200 checks, filtered and priced|
|PR-016|PU injection for active leaks|Data only|unit: 200 checks, filtered and priced|
|PR-017|Planter box waterproofing|Data only|unit: 200 checks, filtered and priced|
|PR-018|Rainwater downpipe repair|Data only|unit: 200 checks, filtered and priced|
|PR-019|Skirting level seepage sealing|Data only|unit: 200 checks, filtered and priced|
|PR-020|Monsoon seepage thermal audit|Data only|unit: 200 checks, filtered and priced|
|PR-021|GI pipe replacement with CPVC/PEX|Data only|unit: 200 checks, filtered and priced|
|PR-022|Hydrostatic pressure test of water lines|Data only|unit: 200 checks, filtered and priced|
|PR-023|Floor trap replacement|Data only|unit: 200 checks, filtered and priced|
|PR-024|Main shut-off valve audit|Data only|unit: 200 checks, filtered and priced|
|PR-025|Drain slope 1:40 verification|Data only|unit: 200 checks, filtered and priced|
|PR-026|Geyser relief valve routing|Data only|unit: 200 checks, filtered and priced|
|PR-027|Kitchen sink drain inspection|Data only|unit: 200 checks, filtered and priced|
|PR-028|Borewell and municipal line separation|Data only|unit: 200 checks, filtered and priced|
|PR-029|Concealed flush tank leak test|Data only|unit: 200 checks, filtered and priced|
|PR-030|Booster pump pipe strength check|Data only|unit: 200 checks, filtered and priced|
|PR-031|Sewer vent stack clearing|Data only|unit: 200 checks, filtered and priced|
|PR-032|Wall-hung WC bracket load test|Data only|unit: 200 checks, filtered and priced|
|PR-033|Exposed CPVC UV protection|Data only|unit: 200 checks, filtered and priced|
|PR-034|Angle cock and hose replacement|Data only|unit: 200 checks, filtered and priced|
|PR-035|Air release valve fitting|Data only|unit: 200 checks, filtered and priced|
|PR-036|Kitchen grease trap|Data only|unit: 200 checks, filtered and priced|
|PR-037|Submersible pump panel service|Data only|unit: 200 checks, filtered and priced|
|PR-038|Washing machine tap and outlet|Data only|unit: 200 checks, filtered and priced|
|PR-039|PEX manifold inspection|Data only|unit: 200 checks, filtered and priced|
|PR-040|Acoustic wrap on waste stacks|Data only|unit: 200 checks, filtered and priced|
|PR-041|Aluminium to copper rewiring|Data only|unit: 200 checks, filtered and priced|
|PR-042|Earth pit resistance test|Data only|unit: 200 checks, filtered and priced|
|PR-043|RCCB 30mA fitting and trip test|Data only|unit: 200 checks, filtered and priced|
|PR-044|Sanctioned load capacity audit|Data only|unit: 200 checks, filtered and priced|
|PR-045|MCB phase balancing|Data only|unit: 200 checks, filtered and priced|
|PR-046|Concealed conduit clearing|Data only|unit: 200 checks, filtered and priced|
|PR-047|16A sockets for AC and geyser|Data only|unit: 200 checks, filtered and priced|
|PR-048|Neutral-earth voltage test|Data only|unit: 200 checks, filtered and priced|
|PR-049|Rusted switch box replacement|Data only|unit: 200 checks, filtered and priced|
|PR-050|Distribution board upgrade|Data only|unit: 200 checks, filtered and priced|
|PR-051|Inverter circuit isolation|Data only|unit: 200 checks, filtered and priced|
|PR-052|Conduits above false ceiling|Data only|unit: 200 checks, filtered and priced|
|PR-053|Bathroom socket IP44 rating|Data only|unit: 200 checks, filtered and priced|
|PR-054|Hob and chimney power points|Data only|unit: 200 checks, filtered and priced|
|PR-055|Neutral wire at switch boxes|Data only|unit: 200 checks, filtered and priced|
|PR-056|Surge protection device|Data only|unit: 200 checks, filtered and priced|
|PR-057|Sub-main wire gauge check|Data only|unit: 200 checks, filtered and priced|
|PR-058|Insulation resistance test|Data only|unit: 200 checks, filtered and priced|
|PR-059|EV charger dedicated line|Data only|unit: 200 checks, filtered and priced|
|PR-060|Video door phone wiring|Data only|unit: 200 checks, filtered and priced|
|PR-061|Column/beam spalling repair|Data only|unit: 200 checks, filtered and priced|
|PR-062|Rebar anti-rust treatment|Data only|unit: 200 checks, filtered and priced|
|PR-063|Structural crack epoxy grouting|Data only|unit: 200 checks, filtered and priced|
|PR-064|Load-bearing wall engineer audit|Data only|unit: 200 checks, filtered and priced|
|PR-065|Lintel crack helical bar repair|Data only|unit: 200 checks, filtered and priced|
|PR-066|Balcony cantilever inspection|Data only|unit: 200 checks, filtered and priced|
|PR-067|Floor slab load capacity check|Data only|unit: 200 checks, filtered and priced|
|PR-068|Mortar joint repointing|Data only|unit: 200 checks, filtered and priced|
|PR-069|Parapet stability test|Data only|unit: 200 checks, filtered and priced|
|PR-070|Chhajja support anchoring|Data only|unit: 200 checks, filtered and priced|
|PR-071|Staircase settlement audit|Data only|unit: 200 checks, filtered and priced|
|PR-072|Tank support slab inspection|Data only|unit: 200 checks, filtered and priced|
|PR-073|Infill to column crack repair|Data only|unit: 200 checks, filtered and priced|
|PR-074|Column jacketing|Data only|unit: 200 checks, filtered and priced|
|PR-075|Basement crack PU sealing|Data only|unit: 200 checks, filtered and priced|
|PR-076|Loose ceiling plaster removal|Data only|unit: 200 checks, filtered and priced|
|PR-077|Lift shaft dampness check|Data only|unit: 200 checks, filtered and priced|
|PR-078|Expansion joint cover plate|Data only|unit: 200 checks, filtered and priced|
|PR-079|Settlement crack monitoring|Data only|unit: 200 checks, filtered and priced|
|PR-080|Honeycomb concrete void repair|Data only|unit: 200 checks, filtered and priced|
|PR-081|Hollow plaster chipping|Data only|unit: 200 checks, filtered and priced|
|PR-082|Wall plumb and level correction|Data only|unit: 200 checks, filtered and priced|
|PR-083|Old paint stripping|Data only|unit: 200 checks, filtered and priced|
|PR-084|Bonding agent before gypsum|Data only|unit: 200 checks, filtered and priced|
|PR-085|Anti-fungal wall wash|Data only|unit: 200 checks, filtered and priced|
|PR-086|Fibreglass mesh over chases|Data only|unit: 200 checks, filtered and priced|
|PR-087|Efflorescence-resistant primer|Data only|unit: 200 checks, filtered and priced|
|PR-088|Two-coat putty and sanding|Data only|unit: 200 checks, filtered and priced|
|PR-089|Sealer over fresh gypsum|Data only|unit: 200 checks, filtered and priced|
|PR-090|Stain blocker coat|Data only|unit: 200 checks, filtered and priced|
|PR-091|Hacking for dado tiles|Data only|unit: 200 checks, filtered and priced|
|PR-092|Corner beads|Data only|unit: 200 checks, filtered and priced|
|PR-093|Plaster moisture test below 8%|Data only|unit: 200 checks, filtered and priced|
|PR-094|Skirting chasing in plaster|Data only|unit: 200 checks, filtered and priced|
|PR-095|Textured paint smoothing|Data only|unit: 200 checks, filtered and priced|
|PR-096|Lime plaster neutralising wash|Data only|unit: 200 checks, filtered and priced|
|PR-097|Wallpaper and glue removal|Data only|unit: 200 checks, filtered and priced|
|PR-098|Anti-microbial acoustic wall prep|Data only|unit: 200 checks, filtered and priced|
|PR-099|Exterior silane primer|Data only|unit: 200 checks, filtered and priced|
|PR-100|Ceiling crack V-groove and fill|Data only|unit: 200 checks, filtered and priced|
|PR-101|Door frame termite audit|Data only|unit: 200 checks, filtered and priced|
|PR-102|Window perimeter silicone seal|Data only|unit: 200 checks, filtered and priced|
|PR-103|Window squareness check|Data only|unit: 200 checks, filtered and priced|
|PR-104|Main door holdfast check|Data only|unit: 200 checks, filtered and priced|
|PR-105|Drip mould cutting|Data only|unit: 200 checks, filtered and priced|
|PR-106|Sliding track weep hole clearing|Data only|unit: 200 checks, filtered and priced|
|PR-107|Window grill anti-rust coating|Data only|unit: 200 checks, filtered and priced|
|PR-108|Balcony door sill barrier|Data only|unit: 200 checks, filtered and priced|
|PR-109|Door rebate compatibility check|Data only|unit: 200 checks, filtered and priced|
|PR-110|Window gasket replacement|Data only|unit: 200 checks, filtered and priced|
|PR-111|Safety door frame grouting|Data only|unit: 200 checks, filtered and priced|
|PR-112|Ventilator louver servicing|Data only|unit: 200 checks, filtered and priced|
|PR-113|Exterior blind anchor pull test|Data only|unit: 200 checks, filtered and priced|
|PR-114|Threshold stone leveling|Data only|unit: 200 checks, filtered and priced|
|PR-115|Warped sash repair|Data only|unit: 200 checks, filtered and priced|
|PR-116|Mosquito track alignment|Data only|unit: 200 checks, filtered and priced|
|PR-117|Chhajja concrete spalling repair|Data only|unit: 200 checks, filtered and priced|
|PR-118|Architrave wall truing|Data only|unit: 200 checks, filtered and priced|
|PR-119|Fire door anchor check|Data only|unit: 200 checks, filtered and priced|
|PR-120|French door hinge reinforcement|Data only|unit: 200 checks, filtered and priced|
|PR-121|Floor level laser audit|Data only|unit: 200 checks, filtered and priced|
|PR-122|Old tile demolition|Data only|unit: 200 checks, filtered and priced|
|PR-123|Wet area coba or membrane|Data only|unit: 200 checks, filtered and priced|
|PR-124|Sunken slab 48-hour flood test|Data only|unit: 200 checks, filtered and priced|
|PR-125|Hollow tile sounding|Data only|unit: 200 checks, filtered and priced|
|PR-126|Balcony waterproofing membrane|Data only|unit: 200 checks, filtered and priced|
|PR-127|Tile-over-tile bonding prep|Data only|unit: 200 checks, filtered and priced|
|PR-128|Marble underside sealing|Data only|unit: 200 checks, filtered and priced|
|PR-129|Large tile spacer alignment|Data only|unit: 200 checks, filtered and priced|
|PR-130|Self-levelling underlayment|Data only|unit: 200 checks, filtered and priced|
|PR-131|Floor chasing and backfill|Data only|unit: 200 checks, filtered and priced|
|PR-132|Underlay surface cleaning|Data only|unit: 200 checks, filtered and priced|
|PR-133|Granite threshold leveling|Data only|unit: 200 checks, filtered and priced|
|PR-134|Terrazzo grinding and sealing|Data only|unit: 200 checks, filtered and priced|
|PR-135|Vapour barrier under wood|Data only|unit: 200 checks, filtered and priced|
|PR-136|Slab dehumidification|Data only|unit: 200 checks, filtered and priced|
|PR-137|Skirting recess cutting|Data only|unit: 200 checks, filtered and priced|
|PR-138|Floor drain collar sealing|Data only|unit: 200 checks, filtered and priced|
|PR-139|Slab check for heavy stone|Data only|unit: 200 checks, filtered and priced|
|PR-140|Floor heating conduit prep|Data only|unit: 200 checks, filtered and priced|
|PR-141|Anti-termite soil injection|Data only|unit: 200 checks, filtered and priced|
|PR-142|Termite mud tube removal|Data only|unit: 200 checks, filtered and priced|
|PR-143|Woodwork beetle inspection|Data only|unit: 200 checks, filtered and priced|
|PR-144|Termiticide on joinery backs|Data only|unit: 200 checks, filtered and priced|
|PR-145|Borer fumigation|Data only|unit: 200 checks, filtered and priced|
|PR-146|Drain trap mesh|Data only|unit: 200 checks, filtered and priced|
|PR-147|Rodent mesh on openings|Data only|unit: 200 checks, filtered and priced|
|PR-148|Bird spikes|Data only|unit: 200 checks, filtered and priced|
|PR-149|Bird netting|Data only|unit: 200 checks, filtered and priced|
|PR-150|Mould sterilisation|Data only|unit: 200 checks, filtered and priced|
|PR-151|Wasp hive removal and sealing|Data only|unit: 200 checks, filtered and priced|
|PR-152|Mosquito mesh door repair|Data only|unit: 200 checks, filtered and priced|
|PR-153|Timber moisture below 12%|Data only|unit: 200 checks, filtered and priced|
|PR-154|Void and under-stair pest check|Data only|unit: 200 checks, filtered and priced|
|PR-155|Garbage chute disinfection|Data only|unit: 200 checks, filtered and priced|
|PR-156|Sewer non-return flap|Data only|unit: 200 checks, filtered and priced|
|PR-157|Anti-pest coat in sink cabinet|Data only|unit: 200 checks, filtered and priced|
|PR-158|Plywood borate treatment|Data only|unit: 200 checks, filtered and priced|
|PR-159|Attic bat and pest clearing|Data only|unit: 200 checks, filtered and priced|
|PR-160|WC pan gasket sealing|Data only|unit: 200 checks, filtered and priced|
|PR-161|Rebar scan before core cutting|Data only|unit: 200 checks, filtered and priced|
|PR-162|Props for wall demolition|Data only|unit: 200 checks, filtered and priced|
|PR-163|Controlled wall chasing|Data only|unit: 200 checks, filtered and priced|
|PR-164|No shear wall or column cutting|Data only|unit: 200 checks, filtered and priced|
|PR-165|Partition tooth bonding|Data only|unit: 200 checks, filtered and priced|
|PR-166|Drywall track anchoring|Data only|unit: 200 checks, filtered and priced|
|PR-167|Temporary lintel for wider opening|Data only|unit: 200 checks, filtered and priced|
|PR-168|Kitchen window sill modification|Data only|unit: 200 checks, filtered and priced|
|PR-169|Parapet raise to 1100 mm|Data only|unit: 200 checks, filtered and priced|
|PR-170|Lightweight sunken slab backfill|Data only|unit: 200 checks, filtered and priced|
|PR-171|Debris chute setup|Data only|unit: 200 checks, filtered and priced|
|PR-172|AAC niche cutting|Data only|unit: 200 checks, filtered and priced|
|PR-173|Ceiling hook anchoring|Data only|unit: 200 checks, filtered and priced|
|PR-174|Core-hole puddle flange sleeve|Data only|unit: 200 checks, filtered and priced|
|PR-175|Drywall ceiling joint mesh|Data only|unit: 200 checks, filtered and priced|
|PR-176|Handrail anchor blocks|Data only|unit: 200 checks, filtered and priced|
|PR-177|Kitchen pass-through opening|Data only|unit: 200 checks, filtered and priced|
|PR-178|Stone counter steel brackets|Data only|unit: 200 checks, filtered and priced|
|PR-179|Bathroom door sill raising|Data only|unit: 200 checks, filtered and priced|
|PR-180|Mesh over brick-concrete joints|Data only|unit: 200 checks, filtered and priced|
|PR-181|AC copper pipe nitrogen test|Data only|unit: 200 checks, filtered and priced|
|PR-182|AC drain slope test|Data only|unit: 200 checks, filtered and priced|
|PR-183|Chimney duct core cut|Data only|unit: 200 checks, filtered and priced|
|PR-184|PNG gas leak audit|Data only|unit: 200 checks, filtered and priced|
|PR-185|Gas isolation valve access|Data only|unit: 200 checks, filtered and priced|
|PR-186|Bathroom exhaust cutout|Data only|unit: 200 checks, filtered and priced|
|PR-187|AC outdoor bracket load test|Data only|unit: 200 checks, filtered and priced|
|PR-188|ERV duct prep|Data only|unit: 200 checks, filtered and priced|
|PR-189|Gas cylinder cage line check|Data only|unit: 200 checks, filtered and priced|
|PR-190|AC pipe insulation|Data only|unit: 200 checks, filtered and priced|
|PR-191|Chimney non-return flap|Data only|unit: 200 checks, filtered and priced|
|PR-192|Ducted AC grille framing|Data only|unit: 200 checks, filtered and priced|
|PR-193|Door undercut for return air|Data only|unit: 200 checks, filtered and priced|
|PR-194|Fan hook load test|Data only|unit: 200 checks, filtered and priced|
|PR-195|Gas geyser exhaust venting|Data only|unit: 200 checks, filtered and priced|
|PR-196|Duct fan access hatch|Data only|unit: 200 checks, filtered and priced|
|PR-197|AC drain pipe insulation|Data only|unit: 200 checks, filtered and priced|
|PR-198|Air purifier point and niche|Data only|unit: 200 checks, filtered and priced|
|PR-199|Chimney socket height check|Data only|unit: 200 checks, filtered and priced|
|PR-200|AC compressor isolation pads|Data only|unit: 200 checks, filtered and priced|
