# Sprint plan

One task per requirement. `npm test` uses a 50 s timeout per test. Manual means not yet verified.

|Task|Requirement|Sprint|Check|
|-|-|-|-|
|T01 Draw walls|R01|1|Manual|
|T02 Right-angle walls|R02|1|Manual|
|T03 Wall lengths|R03|1|Manual|
|T04 Place doors|R04|1|Manual|
|T05 Place windows|R05|1|Manual|
|T06 Cut openings in walls|R06|1|Manual|
|T07 Delete objects|R07|1|Manual|
|T08 Rotate furniture|R08|1|Manual|
|T09 Undo|R09|1|Manual|
|T10 Redo|R10|1|Manual|
|T11 Drag furniture to plan|R11|1|Manual|
|T12 Drag furniture to 3D|R12|1|Manual|
|T13 Move in plan|R13|1|Manual|
|T14 Move in 3D|R14|1|Manual|
|T15 Snap to walls|R15|1|geometry.test.js|
|T16 Wall finishes|R16|1|Manual|
|T17 Floor finishes|R17|1|Manual|
|T18 Sun position|R18|1|Manual|
|T19 Shadows|R19|1|Manual|
|T20 Cutaway view|R20|1|Manual|
|T21 Overlap check|R21|1|geometry.test.js|
|T22 Wall collision check|R22|1|Manual|
|T23 Front clearance check|R23|1|Manual|
|T24 Door width check|R24|1|Manual|
|T25 Blocked doorway check|R25|1|Manual|
|T26 Wheelchair option|R26|1|Manual|
|T27 Material quantities|R27|1|geometry.test.js|
|T28 Enter own rates|R28|1|Manual|
|T29 Export CSV|R29|1|Manual|
|T30 Save project file|R30|1|Manual|
|T31 Open project file|R31|1|Manual|
|T32 Save picture|R32|1|Manual|
|T33 Upper floor|R33|2|Manual|
|T34 Switch floors|R34|2|geometry test|
|T35 Hip roof|R35|2|Manual|
|T36 Verandah|R36|2|Manual|
|T37 Walkthrough|R37|2|Manual|
|T38 Walls stop the walker|R38|2|geometry test|
|T39 Generated GLB furniture|R39|2|Manual|
|T40 Roof tile texture|R40|2|Manual|
|T41 Existing-house comparison|R41|2|Manual|
|T42 Save to and load from server|R42|2|api.test.js|
|T43 API health check|R43|2|Manual|
|T44 nginx site and /api on 0.0.0.0:8080|R44|2|Manual|
|T45 Codespaces start on the default image|R45|2|Manual|
|T46 Responsive layout|R46|2|Manual|
|T47 Swappable PBR material values and Draco-compressed models|R47|3|Manual|
|T48 Electrical, plumbing and HVAC layers|R48|3|Manual|
|T49 CRM and procurement|R49|3|Manual|
|T50 Dashboards|R50|3|Manual|
|T51 Sign in with a 6-digit code|R51|4|api.test.js|
|T52 Admin, designer and customer roles|R52|4|api.test.js|
|T53 Separate project per customer|R53|4|api.test.js|
|T54 Admin adds and removes users|R54|4|Manual|
|T55 Sign-in attempt limit|R55|4|api.test.js|
|T56 Single bed|R56|5|Manual|
|T57 Bunk bed|R57|5|Manual|
|T58 Crib|R58|5|Manual|
|T59 Armchair|R59|5|Manual|
|T60 Recliner|R60|5|Manual|
|T61 Coffee table|R61|5|Manual|
|T62 TV unit|R62|5|Manual|
|T63 Bookshelf|R63|5|Manual|
|T64 Shoe rack|R64|5|Manual|
|T65 Dresser|R65|5|Manual|
|T66 Nightstand|R66|5|Manual|
|T67 Dining chair|R67|5|Manual|
|T68 Office chair|R68|5|Manual|
|T69 Pooja unit|R69|5|Manual|
|T70 Kitchen island|R70|5|Manual|
|T71 Oven unit|R71|5|Manual|
|T72 Washing machine|R72|5|Manual|
|T73 Water heater|R73|5|Manual|
|T74 Shower cubicle|R74|5|Manual|
|T75 Bathtub|R75|5|Manual|
|T76 Duplicate|R76|5|Manual|
|T77 Arrow-key nudge|R77|5|Manual|
|T78 Keyboard undo and redo|R78|5|Manual|
|T79 Keyboard delete|R79|5|Manual|
|T80 Keyboard rotate|R80|5|Manual|
|T81 Escape to deselect|R81|5|Manual|
|T82 Copy furniture between floors|R82|5|Manual|
|T83 Clear floor furniture|R83|5|Manual|
|T84 Search catalogue|R84|5|Manual|
|T85 Plan zoom|R85|5|Manual|
|T86 Hide dimensions|R86|5|Manual|
|T87 Hide item names|R87|5|Manual|
|T88 Dark mode|R88|5|Manual|
|T89 Print|R89|5|Manual|
|T90 Labour percentage|R90|5|Manual|
|T91 Contingency|R91|5|Manual|
|T92 Contractor margin|R92|5|Manual|
|T93 Discount|R93|5|Manual|
|T94 GST|R94|5|Manual|
|T95 Cost per square foot|R95|5|Manual|
|T96 Budget comparison|R96|5|Manual|
|T97 Rates saved with project|R97|5|Manual|
|T98 Milestones|R98|5|Manual|
|T99 Site visits|R99|5|Manual|
|T100 Change requests|R100|5|Manual|
|T101 Defect log|R101|5|Manual|
|T102 Payments and outstanding|R102|5|Manual|
|T103 Warranty records|R103|5|Manual|
|T104 Service requests|R104|5|Manual|
|T105 Approval records|R105|5|Manual|
|T106 Export records CSV|R106|5|Manual|

Browser smoke test (`scripts/smoke.py`) also clicks through adding items, rates, quote, order, undo, redo, server save and load, drag to plan, roof view, floor switch and walk mode. It checks for errors, not for correct results.

## Indian homes tasks

|Task|Requirement|Sprint|Status|
|-|-|-|-|
|TI-001 Compass overlay|IN-001|6|Built, untested|
|TI-002 Cardinal alignment|IN-002|6|Built|
|TI-003 Vastu score|IN-003|6|Built|
|TI-004 NE pooja check|IN-004|6|Built|
|TI-005 SE stove and panel|IN-005|6|Built, untested|
|TI-006 SW bed and storage|IN-006|6|Built, untested|
|TI-007 NW zone advice|IN-007|6|Built, untested|
|TI-008 Main door direction|IN-008|6|Built|
|TI-009 Toilet and septic warnings|IN-009|6|Built, untested|
|TI-010 Headboard direction|IN-010|6|Built|
|TI-011 Pooja room sizes|IN-011|7|Built, untested|
|TI-012 Wall mandir with jaali|IN-012|7|Built, untested|
|TI-013 Floor mandir|IN-013|6|Built, untested|
|TI-014 Diya zones|IN-014|7|Built, untested|
|TI-015 Incense vent|IN-015|7|Built, untested|
|TI-016 Idol height|IN-016|7|Built, untested|
|TI-017 Bell hooks|IN-017|7|Built, untested|
|TI-018 Mandir backlight|IN-018|7|Built, untested|
|TI-019 Pooja drawers|IN-019|7|Built, untested|
|TI-020 Threshold brass strip|IN-020|7|Built, untested|
|TI-021 Layout presets|IN-021|7|Built, untested|
|TI-022 Wet kitchen zone|IN-022|7|Built, untested|
|TI-023 Gas cylinder and PNG|IN-023|6|Built, untested|
|TI-024 Twin tap sink|IN-024|7|Built, untested|
|TI-025 Water purifier|IN-025|6|Built, untested|
|TI-026 Chimney over hob|IN-026|6|Built, untested|
|TI-027 Grinder counter height|IN-027|7|Built, untested|
|TI-028 Spice pull-out|IN-028|6|Built, untested|
|TI-029 Thali baskets|IN-029|7|Built, untested|
|TI-030 Kitchen lofts|IN-030|7|Built, untested|
|TI-031 Main door designs|IN-031|7|Built, untested|
|TI-032 Shoe bench cabinet|IN-032|7|Built, untested|
|TI-033 Toran points|IN-033|7|Built, untested|
|TI-034 Nameplate zone|IN-034|7|Built, untested|
|TI-035 Threshold step|IN-035|7|Built, untested|
|TI-036 Video door phone|IN-036|7|Built, untested|
|TI-037 Foyer console|IN-037|6|Built, untested|
|TI-038 Umbrella niche|IN-038|7|Built, untested|
|TI-039 Partition screens|IN-039|6|Built, untested|
|TI-040 Door motifs|IN-040|7|Built, untested|
|TI-041 Baithak diwan|IN-041|6|Built, untested|
|TI-042 Jhula swing|IN-042|6|Built, untested|
|TI-043 TV panelling|IN-043|7|Built, untested|
|TI-044 Crockery showcase|IN-044|6|Built, untested|
|TI-045 L sectional sofa|IN-045|7|Built, untested|
|TI-046 Coffee table|IN-046|6|Built, untested|
|TI-047 Fan centring|IN-047|7|Built|
|TI-048 Chandelier height|IN-048|7|Built, untested|
|TI-049 Floor cushions|IN-049|7|Built, untested|
|TI-050 Festive sideboard|IN-050|7|Built, untested|
|TI-051 4 to 12 seat tables|IN-051|6|Built, untested|
|TI-052 Hand wash unit|IN-052|7|Built, untested|
|TI-053 Crockery and rack|IN-053|6|Built, untested|
|TI-054 Pass-through hatch|IN-054|8|Built, untested|
|TI-055 Pendant centring|IN-055|8|Built, untested|
|TI-056 Dining bench|IN-056|7|Built, untested|
|TI-057 Trivet drawer|IN-057|8|Built, untested|
|TI-058 Linen storage|IN-058|8|Built, untested|
|TI-059 Thali zone|IN-059|8|Built, untested|
|TI-060 Floor dining chawki|IN-060|6|Built, untested|
|TI-061 Storage beds|IN-061|6|Built, untested|
|TI-062 9 ft wardrobe|IN-062|6|Built, untested|
|TI-063 Dressing table|IN-063|6|Built, untested|
|TI-064 Locker drawer|IN-064|8|Built, untested|
|TI-065 Saree hangers|IN-065|8|Built, untested|
|TI-066 Bedside charging|IN-066|8|Built, untested|
|TI-067 SW bed check|IN-067|6|Built, untested|
|TI-068 Bedroom TV console|IN-068|7|Built, untested|
|TI-069 Work desk|IN-069|6|Built, untested|
|TI-070 Headboard panels|IN-070|7|Built, untested|
|TI-071 Elder layout preset|IN-071|8|Built, untested|
|TI-072 Twin beds|IN-072|6|Built, untested|
|TI-073 Bunk bed desk|IN-073|6|Built, untested|
|TI-074 Study unit|IN-074|6|Built, untested|
|TI-075 Kids wardrobe|IN-075|7|Built, untested|
|TI-076 Sofa-cum-bed|IN-076|7|Built, untested|
|TI-077 Mattress niche|IN-077|8|Built, untested|
|TI-078 Pin board|IN-078|7|Built, untested|
|TI-079 Window seat|IN-079|7|Built, untested|
|TI-080 Wheelchair clearance|IN-080|6|Built|
|TI-081 Wet and dry zones|IN-081|8|Built, untested|
|TI-082 Indian and western WC|IN-082|6|Built, untested|
|TI-083 Geyser point|IN-083|6|Built, untested|
|TI-084 Exhaust cutout|IN-084|6|Built, untested|
|TI-085 Health faucet|IN-085|8|Built, untested|
|TI-086 Washing machine niche|IN-086|6|Built, untested|
|TI-087 Vanity counter|IN-087|7|Built, untested|
|TI-088 Corner shelves|IN-088|7|Built, untested|
|TI-089 Dado niche|IN-089|7|Built, untested|
|TI-090 Anti-skid check|IN-090|8|Built, untested|
|TI-091 Drying rack|IN-091|7|Built, untested|
|TI-092 Stacked washer dryer|IN-092|7|Built, untested|
|TI-093 Balcony mesh|IN-093|7|Built, untested|
|TI-094 Plant wall|IN-094|7|Built, untested|
|TI-095 Inverter niche|IN-095|7|Built, untested|
|TI-096 Cylinder cage|IN-096|6|Built, untested|
|TI-097 Outdoor seating|IN-097|7|Built, untested|
|TI-098 Garden tap|IN-098|6|Built, untested|
|TI-099 Sliding mesh door|IN-099|8|Built, untested|
|TI-100 Waterproof markers|IN-100|8|Built, untested|
|TI-101 Loft modules|IN-101|9|Built, untested|
|TI-102 Under-stair storage|IN-102|7|Built, untested|
|TI-103 Trunk and almirah|IN-103|6|Built, untested|
|TI-104 DB disguise|IN-104|7|Built, untested|
|TI-105 Linen closet|IN-105|7|Built, untested|
|TI-106 Ironing board|IN-106|9|Built, untested|
|TI-107 Utility cabinet|IN-107|7|Built, untested|
|TI-108 Storage volume|IN-108|7|Built|
|TI-109 Bar unit|IN-109|7|Built, untested|
|TI-110 Gas lifts|IN-110|9|Built, untested|
|TI-111 Carved jhula|IN-111|6|Built, untested|
|TI-112 Diwan bolsters|IN-112|6|Built, untested|
|TI-113 Brass urli|IN-113|6|Built, untested|
|TI-114 Samai lamps|IN-114|6|Built, untested|
|TI-115 Jaali screens|IN-115|6|Built, untested|
|TI-116 Indian paintings|IN-116|7|Built, untested|
|TI-117 Indian carpets|IN-117|7|Built, untested|
|TI-118 Tulsi pot|IN-118|6|Built, untested|
|TI-119 Charpai|IN-119|6|Built, untested|
|TI-120 Wood presets|IN-120|6|Built, untested|
|TI-121 Fan snap to centre|IN-121|9|Built, untested|
|TI-122 AC indoor and outdoor|IN-122|6|Built, untested|
|TI-123 Switch heights|IN-123|9|Built, untested|
|TI-124 Inverter circuits|IN-124|9|Built, untested|
|TI-125 Footlights|IN-125|7|Built, untested|
|TI-126 False ceiling lights|IN-126|7|Built, untested|
|TI-127 Heavy socket check|IN-127|9|Built, untested|
|TI-128 Router placement|IN-128|6|Built, untested|
|TI-129 Wall sconces|IN-129|7|Built, untested|
|TI-130 MCB box|IN-130|6|Built, untested|
|TI-131 Indian granites and stone|IN-131|6|Built, untested|
|TI-132 Marbles|IN-132|6|Built, untested|
|TI-133 Tiles|IN-133|6|Built, untested|
|TI-134 Wood finishes|IN-134|6|Built, untested|
|TI-135 Wall finishes|IN-135|6|Built, untested|
|TI-136 Metals|IN-136|9|Built, untested|
|TI-137 Glass and mirrors|IN-137|9|Built, untested|
|TI-138 Backsplashes|IN-138|9|Built, untested|
|TI-139 Fabrics|IN-139|9|Built, untested|
|TI-140 Exterior finishes|IN-140|9|Built, untested|
|TI-141 Kothi presets|IN-141|9|Built, untested|
|TI-142 Courtyard house|IN-142|7|Built|
|TI-143 BHK presets|IN-143|7|Built|
|TI-144 Plot presets|IN-144|7|Built|
|TI-145 Chhajja|IN-145|9|Built, untested|
|TI-146 Verandah grills|IN-146|6|Built, untested|
|TI-147 Staircases|IN-147|9|Built, untested|
|TI-148 Terrace garden|IN-148|9|Built, untested|
|TI-149 Basement theatre|IN-149|9|Built, untested|
|TI-150 Servant quarter|IN-150|9|Built, untested|
|TI-151 Unit toggle|IN-151|6|Built|
|TI-152 Angle snapping|IN-152|6|Built, untested|
|TI-153 Wall thickness|IN-153|10|Built, untested|
|TI-154 CSG openings|IN-154|6|Built|
|TI-155 Columns and beams|IN-155|7|Built, untested|
|TI-156 Room labels|IN-156|7|Built|
|TI-157 Area calculations|IN-157|7|Built|
|TI-158 Ceiling height|IN-158|7|Built|
|TI-159 City sun path|IN-159|10|Built, untested|
|TI-160 Walkthrough|IN-160|6|Built|
|TI-161 Wall snapping|IN-161|6|Built|
|TI-162 Ceiling items|IN-162|6|Built, untested|
|TI-163 Floor collision check|IN-163|6|Built|
|TI-164 Clearance guides|IN-164|6|Built, untested|
|TI-165 Grouping|IN-165|10|Built, untested|
|TI-166 Mirror and rotate|IN-166|7|Built|
|TI-167 Duplicate|IN-167|6|Built|
|TI-168 Height offset|IN-168|7|Built|
|TI-169 Object lock|IN-169|7|Built|
|TI-170 Undo and redo|IN-170|6|Built|
|TI-171 Automatic BOM|IN-171|6|Built, untested|
|TI-172 Kitchen running foot|IN-172|7|Built|
|TI-173 Wardrobe sq ft|IN-173|7|Built|
|TI-174 Flooring with wastage|IN-174|7|Built|
|TI-175 Paint area|IN-175|6|Built|
|TI-176 False ceiling cost|IN-176|7|Built|
|TI-177 Point counts|IN-177|7|Built|
|TI-178 INR and regional factors|IN-178|7|Built|
|TI-179 CSV export|IN-179|6|Built|
|TI-180 Finish tiers|IN-180|7|Built|
|TI-181 WhatsApp summary|IN-181|6|Built, untested|
|TI-182 Plan image export|IN-182|6|Built, untested|
|TI-183 360 panorama|IN-183|10|Built, untested|
|TI-184 JSON save and load|IN-184|6|Built|
|TI-185 Contractor view|IN-185|6|Built|
|TI-186 Client view link|IN-186|10|Built, untested|
|TI-187 Watermark|IN-187|7|Built|
|TI-188 GLTF scene export|IN-188|6|Built, untested|
|TI-189 QR for AR|IN-189|10|Built, untested|
|TI-190 Print layout|IN-190|7|Built|
|TI-191 Eight languages|IN-191|10|Built, untested|
|TI-192 Responsive touch|IN-192|6|Built, untested|
|TI-193 Pinch gestures|IN-193|6|Built, untested|
|TI-194 Local draft|IN-194|6|Built, untested|
|TI-195 Draco loading|IN-195|6|Built|
|TI-196 PWA install|IN-196|10|Built, untested|
|TI-197 Low graphics mode|IN-197|10|Built, untested|
|TI-198 Regional terms|IN-198|6|Built, untested|
|TI-199 Onboarding|IN-199|10|Built, untested|
|TI-200 Light and dark|IN-200|6|Built|

## Regional and climate backlog (NX)

Numbers follow the 200-item list of 30 Dec 2026.

|Task|Requirement|Sprint|Status|
|-|-|-|-|
|TN-001 Kerala Nalukettu preset|NX-001|11|Built, untested|
|TN-002 Chettinad heritage preset|NX-002|11|Built, untested|
|TN-003 Maharashtrian Wada preset|NX-003|11|Built, untested|
|TN-004 Gujarati pol and jharokha preset|NX-004|11|Built, untested|
|TN-005 Bengali Rajbari preset|NX-005|11|Built, untested|
|TN-006 Punjabi kothi preset|NX-006|11|Built, untested|
|TN-007 Goan villa preset|NX-007|11|Built, untested|
|TN-008 Rajasthani haveli preset|NX-008|11|Built, untested|
|TN-009 Assam stilt house|NX-009|11|Built, untested|
|TN-010 Coorg estate house|NX-010|11|Built, untested|
|TN-011 Konkan coastal house preset|NX-011|11|Built, untested|
|TN-012 Deccan mansion|NX-012|11|Built, untested|
|TN-013 Metro high-rise flat presets|NX-013|11|Built, untested|
|TN-014 Builder floor units|NX-014|11|Built, untested|
|TN-015 Pondicherry colonial preset|NX-015|11|Built, untested|
|TN-016 Kashmiri house|NX-016|11|Built, untested|
|TN-017 Himalayan passive solar|NX-017|11|Built, untested|
|TN-018 Chhattisgarh art villa|NX-018|11|Built, untested|
|TN-019 Bihari courtyard house|NX-019|11|Built, untested|
|TN-020 Duplex penthouse|NX-020|11|Built, untested|
|TN-021 Floor to ceiling sliding glass|NX-021|12|Built, untested|
|TN-022 Cross-ventilation overlay|NX-022|12|Built, untested|
|TN-023 Skylights and light wells|NX-023|12|Built, untested|
|TN-024 Sun path daylight|NX-024|12|Covered by earlier work|
|TN-025 Clerestory windows|NX-025|12|Built, untested|
|TN-026 Double-height living|NX-026|12|Built, untested|
|TN-027 Open-plan wall removal|NX-027|12|Built, untested|
|TN-028 Indoor atrium|NX-028|12|Built, untested|
|TN-029 Louvred motor pergola|NX-029|12|Built, untested|
|TN-030 Light shelves|NX-030|12|Built, untested|
|TN-031 Frosted glass partition|NX-031|12|Built, untested|
|TN-032 Corner windows|NX-032|12|Built, untested|
|TN-033 Green wall|NX-033|12|Built, untested|
|TN-034 Mezzanine loft|NX-034|12|Built, untested|
|TN-035 Air-purifying plant spots|NX-035|12|Built, untested|
|TN-036 Solarium|NX-036|12|Built, untested|
|TN-037 Reflective ceiling paint|NX-037|12|Built, untested|
|TN-038 Jaali breeze walls|NX-038|12|Built, untested|
|TN-039 French casement windows|NX-039|12|Built, untested|
|TN-040 Pass-through bar window|NX-040|12|Built, untested|
|TN-041 Teak main door|NX-041|13|Built, untested|
|TN-042 Safety grill double door|NX-042|13|Built, untested|
|TN-043 Brass threshold|NX-043|13|Covered by earlier work|
|TN-044 Carved teak frame|NX-044|13|Built, untested|
|TN-045 Smart lock|NX-045|13|Covered by earlier work|
|TN-046 Toran snaps|NX-046|13|Covered by earlier work|
|TN-047 Sidelight panels|NX-047|13|Built, untested|
|TN-048 Shoe bench foyer|NX-048|13|Covered by earlier work|
|TN-049 Nameplate with spotlight|NX-049|13|Built, untested|
|TN-050 Video door phone|NX-050|13|Covered by earlier work|
|TN-051 Umbrella niche|NX-051|13|Covered by earlier work|
|TN-052 Key holder mirror|NX-052|13|Built, untested|
|TN-053 Brass urli spot|NX-053|13|Covered by earlier work|
|TN-054 Foyer jaali partition|NX-054|13|Covered by earlier work|
|TN-055 Auspicious door motifs|NX-055|13|Built, untested|
|TN-056 Brass hinges and bolts|NX-056|13|Built, untested|
|TN-057 Mortise lock detail|NX-057|13|Built, untested|
|TN-058 Zero-step entry|NX-058|13|Built, untested|
|TN-059 Door draft seal|NX-059|13|Built, untested|
|TN-060 Foyer accent wall|NX-060|13|Built, untested|
|TN-061 Ishanya mandir placement|NX-061|14|Built, untested|
|TN-062 Four mandir typologies|NX-062|14|Built, untested|
|TN-063 Deity eye-line height|NX-063|14|Built, untested|
|TN-064 Marble mandir|NX-064|14|Built, untested|
|TN-065 Teak mandir cabinet|NX-065|14|Built, untested|
|TN-066 Jaali folding door mandir|NX-066|14|Built, untested|
|TN-067 Diya smoke exhaust|NX-067|14|Covered by earlier work|
|TN-068 Door undercut air gap|NX-068|14|Built, untested|
|TN-069 Puja lighting layers|NX-069|14|Built, untested|
|TN-070 Diya heat shield|NX-070|14|Built, untested|
|TN-071 Brass bell array|NX-071|14|Covered by earlier work|
|TN-072 Puja storage drawers|NX-072|14|Covered by earlier work|
|TN-073 Onyx backdrop|NX-073|14|Built, untested|
|TN-074 Shared toilet wall warning|NX-074|14|Built, untested|
|TN-075 Under-stair mandir warning|NX-075|14|Built, untested|
|TN-076 Idol backing alignment|NX-076|14|Built, untested|
|TN-077 Gopuram mandir|NX-077|14|Built, untested|
|TN-078 Marble singhasan|NX-078|14|Built, untested|
|TN-079 Multi-faith setups|NX-079|14|Built, untested|
|TN-080 Puja MCB circuit|NX-080|14|Built, untested|
|TN-081 Teak jhula|NX-081|15|Covered by earlier work|
|TN-082 Masonry sopo bench|NX-082|15|Built, untested|
|TN-083 Monsoon roller blinds|NX-083|15|Built, untested|
|TN-084 Clay tile overhangs|NX-084|15|Built, untested|
|TN-085 Tea nook set|NX-085|15|Built, untested|
|TN-086 Cane easy chair|NX-086|15|Built, untested|
|TN-087 Railing heights and grills|NX-087|15|Built, untested|
|TN-088 Outdoor floor tiles|NX-088|15|Built, untested|
|TN-089 Courtyard water feature|NX-089|15|Built, untested|
|TN-090 Outdoor damp-proof fan|NX-090|15|Built, untested|
|TN-091 Potted plant shelves|NX-091|15|Built, untested|
|TN-092 Outdoor lantern sconces|NX-092|15|Built, untested|
|TN-093 Balcony mesh and grills|NX-093|15|Built, untested|
|TN-094 Barbecue counter|NX-094|15|Built, untested|
|TN-095 Fold-down table|NX-095|15|Built, untested|
|TN-096 Timber rafters|NX-096|15|Built, untested|
|TN-097 Sun loungers|NX-097|15|Built, untested|
|TN-098 Verandah steps|NX-098|15|Built, untested|
|TN-099 Pergola shade|NX-099|15|Built, untested|
|TN-100 Swing ceiling hooks|NX-100|15|Built, untested|
|TN-101 Pulley drying rack|NX-101|16|Built, untested|
|TN-102 Electric dryer rack|NX-102|16|Built, untested|
|TN-103 Washer dryer enclosure|NX-103|16|Covered by earlier work|
|TN-104 Two-line utility taps|NX-104|16|Built, untested|
|TN-105 Laundry sink|NX-105|16|Built, untested|
|TN-106 Detergent shelf|NX-106|16|Built, untested|
|TN-107 Pull-out ironing board|NX-107|16|Built, untested|
|TN-108 Laundry hamper|NX-108|16|Built, untested|
|TN-109 Raincoat drip stand|NX-109|16|Built, untested|
|TN-110 Retractable clothes line|NX-110|16|Built, untested|
|TN-111 Gas cylinder enclosure|NX-111|16|Covered by earlier work|
|TN-112 Broom and mop cabinet|NX-112|16|Covered by earlier work|
|TN-113 Inverter cabinet|NX-113|16|Covered by earlier work|
|TN-114 Floor drain trap|NX-114|16|Covered by earlier work|
|TN-115 Water softener|NX-115|16|Built, untested|
|TN-116 Louvred utility doors|NX-116|16|Built, untested|
|TN-117 Peg container|NX-117|16|Built, untested|
|TN-118 Rain downpipes|NX-118|16|Built, untested|
|TN-119 Segregation bins|NX-119|16|Built, untested|
|TN-120 Drying reach stick|NX-120|16|Built, untested|
|TN-121 Tulsi vrindavan|NX-121|17|Covered by earlier work|
|TN-122 Areca and snake plant corner|NX-122|17|Built, untested|
|TN-123 Railing planters|NX-123|17|Built, untested|
|TN-124 Green wall module|NX-124|17|Covered by earlier work|
|TN-125 Terracotta and brass planters|NX-125|17|Built, untested|
|TN-126 Vegetable raised beds|NX-126|17|Built, untested|
|TN-127 Drip irrigation lines|NX-127|17|Built, untested|
|TN-128 Hanging planters|NX-128|17|Built, untested|
|TN-129 Artificial turf|NX-129|17|Built, untested|
|TN-130 Window sill flower box|NX-130|17|Built, untested|
|TN-131 Bonsai pedestal|NX-131|17|Built, untested|
|TN-132 Terrace gazebo|NX-132|17|Built, untested|
|TN-133 Pebble bamboo bed|NX-133|17|Built, untested|
|TN-134 Creeper trellis|NX-134|17|Built, untested|
|TN-135 Plant grow lights|NX-135|17|Built, untested|
|TN-136 Garden tool shelf|NX-136|17|Built, untested|
|TN-137 Mogra balcony nook|NX-137|17|Built, untested|
|TN-138 Terrace drainage layers|NX-138|17|Built, untested|
|TN-139 Self-watering indicator|NX-139|17|Built, untested|
|TN-140 Flower bed presets|NX-140|17|Built, untested|
|TN-141 Mumbai compact furniture|NX-141|18|Built, untested|
|TN-142 Box balcony enclosure|NX-142|18|Built, untested|
|TN-143 Delhi winter sun layout|NX-143|18|Built, untested|
|TN-144 Dust airlock and HEPA slot|NX-144|18|Built, untested|
|TN-145 Bengaluru open balcony|NX-145|18|Built, untested|
|TN-146 Rainwater harvesting|NX-146|18|Built, untested|
|TN-147 Coastal rust-proof options|NX-147|18|Built, untested|
|TN-148 Overhead water tank|NX-148|18|Built, untested|
|TN-149 Kolkata heritage redesign|NX-149|18|Built, untested|
|TN-150 Kolkata grill patterns|NX-150|18|Built, untested|
|TN-151 Pune balcony louvres|NX-151|18|Built, untested|
|TN-152 Grand dining layout|NX-152|18|Built, untested|
|TN-153 Anti-fungal paint|NX-153|18|Built, untested|
|TN-154 Pump controller panel|NX-154|18|Built, untested|
|TN-155 EV charger outlets|NX-155|18|Built, untested|
|TN-156 Acoustic glazing|NX-156|18|Built, untested|
|TN-157 Stilt parking|NX-157|18|Built, untested|
|TN-158 Under-stair powder room|NX-158|18|Built, untested|
|TN-159 Passage closet niche|NX-159|18|Built, untested|
|TN-160 Servant room with toilet|NX-160|18|Built, untested|
|TN-161 BWP marine plywood spec|NX-161|19|Built, untested|
|TN-162 Kota and Jaisalmer floors|NX-162|19|Covered by earlier work|
|TN-163 Anti-skid tiles|NX-163|19|Covered by earlier work|
|TN-164 Anti-termite spec|NX-164|19|Built, untested|
|TN-165 Roof gutters|NX-165|19|Built, untested|
|TN-166 Cool roof tiles|NX-166|19|Built, untested|
|TN-167 Laterite cladding|NX-167|19|Covered by earlier work|
|TN-168 Fibre cement boards|NX-168|19|Built, untested|
|TN-169 Micro-cement walls|NX-169|19|Built, untested|
|TN-170 HPL cladding|NX-170|19|Built, untested|
|TN-171 Terracotta shingles|NX-171|19|Built, untested|
|TN-172 Waterproof membrane marker|NX-172|19|Covered by earlier work|
|TN-173 Powder-coated aluminium|NX-173|19|Built, untested|
|TN-174 Lime-wash texture|NX-174|19|Covered by earlier work|
|TN-175 SS 304 hardware|NX-175|19|Built, untested|
|TN-176 Tinted glass|NX-176|19|Built, untested|
|TN-177 Polycarbonate sheds|NX-177|19|Built, untested|
|TN-178 Countertop sealant|NX-178|19|Built, untested|
|TN-179 Expansion joint grout|NX-179|19|Built, untested|
|TN-180 Damp-proof course marker|NX-180|19|Built, untested|
|TN-181 Lighting scenes|NX-181|20|Built, untested|
|TN-182 Magnetic track lights|NX-182|20|Built, untested|
|TN-183 Cove LED strips|NX-183|20|Built, untested|
|TN-184 Fluted wall panels|NX-184|20|Built, untested|
|TN-185 Cane furniture accents|NX-185|20|Built, untested|
|TN-186 Floor baithak|NX-186|20|Built, untested|
|TN-187 2D and 3D sync|NX-187|20|Covered by earlier work|
|TN-188 Wall cutting engine|NX-188|20|Covered by earlier work|
|TN-189 Surface snapping|NX-189|20|Covered by earlier work|
|TN-190 Material swapping|NX-190|20|Built, untested|
|TN-191 Draco loading|NX-191|20|Covered by earlier work|
|TN-192 INR BOM export|NX-192|20|Covered by earlier work|
|TN-193 WhatsApp summary card|NX-193|20|Built, untested|
|TN-194 Client view link|NX-194|20|Covered by earlier work|
|TN-195 Eye-level walkthrough|NX-195|20|Covered by earlier work|
|TN-196 Undo and redo history|NX-196|20|Covered by earlier work|
|TN-197 Offline local save|NX-197|20|Covered by earlier work|
|TN-198 Multi-language UI|NX-198|20|Built, untested|
|TN-199 AR viewer|NX-199|20|Built, untested|
|TN-200 Contractor blueprint mode|NX-200|20|Built, untested|

## Pre-renovation checks
|Requirement|ID|Sprint|Status|
|---|---|---|---|
|PR-001 Efflorescence salt treatment|PR-001|21|Built, untested|
|PR-002 Rising damp DPC injection|PR-002|21|Built, untested|
|PR-003 Facade hairline crack grouting|PR-003|21|Built, untested|
|PR-004 Bathroom slab leak moisture audit|PR-004|21|Built, untested|
|PR-005 Overhead tank seepage fix|PR-005|21|Built, untested|
|PR-006 Parapet expansion joint sealing|PR-006|21|Built, untested|
|PR-007 Window sill waterproofing|PR-007|21|Built, untested|
|PR-008 Exterior waterproof coating|PR-008|21|Built, untested|
|PR-009 Shared wall moisture check|PR-009|21|Built, untested|
|PR-010 Terrace slope and ponding fix|PR-010|21|Built, untested|
|PR-011 Duct shaft leak inspection|PR-011|21|Built, untested|
|PR-012 Chhajja top waterproofing|PR-012|21|Built, untested|
|PR-013 Ceiling stain patch and primer|PR-013|21|Built, untested|
|PR-014 Basement negative-side waterproofing|PR-014|21|Built, untested|
|PR-015 Epoxy re-grouting of tiles|PR-015|21|Built, untested|
|PR-016 PU injection for active leaks|PR-016|21|Built, untested|
|PR-017 Planter box waterproofing|PR-017|21|Built, untested|
|PR-018 Rainwater downpipe repair|PR-018|21|Built, untested|
|PR-019 Skirting level seepage sealing|PR-019|21|Built, untested|
|PR-020 Monsoon seepage thermal audit|PR-020|21|Built, untested|
|PR-021 GI pipe replacement with CPVC/PEX|PR-021|21|Built, untested|
|PR-022 Hydrostatic pressure test of water lines|PR-022|21|Built, untested|
|PR-023 Floor trap replacement|PR-023|21|Built, untested|
|PR-024 Main shut-off valve audit|PR-024|21|Built, untested|
|PR-025 Drain slope 1:40 verification|PR-025|21|Built, untested|
|PR-026 Geyser relief valve routing|PR-026|21|Built, untested|
|PR-027 Kitchen sink drain inspection|PR-027|21|Built, untested|
|PR-028 Borewell and municipal line separation|PR-028|21|Built, untested|
|PR-029 Concealed flush tank leak test|PR-029|21|Built, untested|
|PR-030 Booster pump pipe strength check|PR-030|21|Built, untested|
|PR-031 Sewer vent stack clearing|PR-031|21|Built, untested|
|PR-032 Wall-hung WC bracket load test|PR-032|21|Built, untested|
|PR-033 Exposed CPVC UV protection|PR-033|21|Built, untested|
|PR-034 Angle cock and hose replacement|PR-034|21|Built, untested|
|PR-035 Air release valve fitting|PR-035|21|Built, untested|
|PR-036 Kitchen grease trap|PR-036|21|Built, untested|
|PR-037 Submersible pump panel service|PR-037|21|Built, untested|
|PR-038 Washing machine tap and outlet|PR-038|21|Built, untested|
|PR-039 PEX manifold inspection|PR-039|21|Built, untested|
|PR-040 Acoustic wrap on waste stacks|PR-040|21|Built, untested|
|PR-041 Aluminium to copper rewiring|PR-041|21|Built, untested|
|PR-042 Earth pit resistance test|PR-042|21|Built, untested|
|PR-043 RCCB 30mA fitting and trip test|PR-043|21|Built, untested|
|PR-044 Sanctioned load capacity audit|PR-044|21|Built, untested|
|PR-045 MCB phase balancing|PR-045|21|Built, untested|
|PR-046 Concealed conduit clearing|PR-046|21|Built, untested|
|PR-047 16A sockets for AC and geyser|PR-047|21|Built, untested|
|PR-048 Neutral-earth voltage test|PR-048|21|Built, untested|
|PR-049 Rusted switch box replacement|PR-049|21|Built, untested|
|PR-050 Distribution board upgrade|PR-050|21|Built, untested|
|PR-051 Inverter circuit isolation|PR-051|21|Built, untested|
|PR-052 Conduits above false ceiling|PR-052|21|Built, untested|
|PR-053 Bathroom socket IP44 rating|PR-053|21|Built, untested|
|PR-054 Hob and chimney power points|PR-054|21|Built, untested|
|PR-055 Neutral wire at switch boxes|PR-055|21|Built, untested|
|PR-056 Surge protection device|PR-056|21|Built, untested|
|PR-057 Sub-main wire gauge check|PR-057|21|Built, untested|
|PR-058 Insulation resistance test|PR-058|21|Built, untested|
|PR-059 EV charger dedicated line|PR-059|21|Built, untested|
|PR-060 Video door phone wiring|PR-060|21|Built, untested|
|PR-061 Column/beam spalling repair|PR-061|21|Built, untested|
|PR-062 Rebar anti-rust treatment|PR-062|21|Built, untested|
|PR-063 Structural crack epoxy grouting|PR-063|21|Built, untested|
|PR-064 Load-bearing wall engineer audit|PR-064|21|Built, untested|
|PR-065 Lintel crack helical bar repair|PR-065|21|Built, untested|
|PR-066 Balcony cantilever inspection|PR-066|21|Built, untested|
|PR-067 Floor slab load capacity check|PR-067|21|Built, untested|
|PR-068 Mortar joint repointing|PR-068|21|Built, untested|
|PR-069 Parapet stability test|PR-069|21|Built, untested|
|PR-070 Chhajja support anchoring|PR-070|21|Built, untested|
|PR-071 Staircase settlement audit|PR-071|21|Built, untested|
|PR-072 Tank support slab inspection|PR-072|21|Built, untested|
|PR-073 Infill to column crack repair|PR-073|21|Built, untested|
|PR-074 Column jacketing|PR-074|21|Built, untested|
|PR-075 Basement crack PU sealing|PR-075|21|Built, untested|
|PR-076 Loose ceiling plaster removal|PR-076|21|Built, untested|
|PR-077 Lift shaft dampness check|PR-077|21|Built, untested|
|PR-078 Expansion joint cover plate|PR-078|21|Built, untested|
|PR-079 Settlement crack monitoring|PR-079|21|Built, untested|
|PR-080 Honeycomb concrete void repair|PR-080|21|Built, untested|
|PR-081 Hollow plaster chipping|PR-081|21|Built, untested|
|PR-082 Wall plumb and level correction|PR-082|21|Built, untested|
|PR-083 Old paint stripping|PR-083|21|Built, untested|
|PR-084 Bonding agent before gypsum|PR-084|21|Built, untested|
|PR-085 Anti-fungal wall wash|PR-085|21|Built, untested|
|PR-086 Fibreglass mesh over chases|PR-086|21|Built, untested|
|PR-087 Efflorescence-resistant primer|PR-087|21|Built, untested|
|PR-088 Two-coat putty and sanding|PR-088|21|Built, untested|
|PR-089 Sealer over fresh gypsum|PR-089|21|Built, untested|
|PR-090 Stain blocker coat|PR-090|21|Built, untested|
|PR-091 Hacking for dado tiles|PR-091|21|Built, untested|
|PR-092 Corner beads|PR-092|21|Built, untested|
|PR-093 Plaster moisture test below 8%|PR-093|21|Built, untested|
|PR-094 Skirting chasing in plaster|PR-094|21|Built, untested|
|PR-095 Textured paint smoothing|PR-095|21|Built, untested|
|PR-096 Lime plaster neutralising wash|PR-096|21|Built, untested|
|PR-097 Wallpaper and glue removal|PR-097|21|Built, untested|
|PR-098 Anti-microbial acoustic wall prep|PR-098|21|Built, untested|
|PR-099 Exterior silane primer|PR-099|21|Built, untested|
|PR-100 Ceiling crack V-groove and fill|PR-100|21|Built, untested|
|PR-101 Door frame termite audit|PR-101|21|Built, untested|
|PR-102 Window perimeter silicone seal|PR-102|21|Built, untested|
|PR-103 Window squareness check|PR-103|21|Built, untested|
|PR-104 Main door holdfast check|PR-104|21|Built, untested|
|PR-105 Drip mould cutting|PR-105|21|Built, untested|
|PR-106 Sliding track weep hole clearing|PR-106|21|Built, untested|
|PR-107 Window grill anti-rust coating|PR-107|21|Built, untested|
|PR-108 Balcony door sill barrier|PR-108|21|Built, untested|
|PR-109 Door rebate compatibility check|PR-109|21|Built, untested|
|PR-110 Window gasket replacement|PR-110|21|Built, untested|
|PR-111 Safety door frame grouting|PR-111|21|Built, untested|
|PR-112 Ventilator louver servicing|PR-112|21|Built, untested|
|PR-113 Exterior blind anchor pull test|PR-113|21|Built, untested|
|PR-114 Threshold stone leveling|PR-114|21|Built, untested|
|PR-115 Warped sash repair|PR-115|21|Built, untested|
|PR-116 Mosquito track alignment|PR-116|21|Built, untested|
|PR-117 Chhajja concrete spalling repair|PR-117|21|Built, untested|
|PR-118 Architrave wall truing|PR-118|21|Built, untested|
|PR-119 Fire door anchor check|PR-119|21|Built, untested|
|PR-120 French door hinge reinforcement|PR-120|21|Built, untested|
|PR-121 Floor level laser audit|PR-121|21|Built, untested|
|PR-122 Old tile demolition|PR-122|21|Built, untested|
|PR-123 Wet area coba or membrane|PR-123|21|Built, untested|
|PR-124 Sunken slab 48-hour flood test|PR-124|21|Built, untested|
|PR-125 Hollow tile sounding|PR-125|21|Built, untested|
|PR-126 Balcony waterproofing membrane|PR-126|21|Built, untested|
|PR-127 Tile-over-tile bonding prep|PR-127|21|Built, untested|
|PR-128 Marble underside sealing|PR-128|21|Built, untested|
|PR-129 Large tile spacer alignment|PR-129|21|Built, untested|
|PR-130 Self-levelling underlayment|PR-130|21|Built, untested|
|PR-131 Floor chasing and backfill|PR-131|21|Built, untested|
|PR-132 Underlay surface cleaning|PR-132|21|Built, untested|
|PR-133 Granite threshold leveling|PR-133|21|Built, untested|
|PR-134 Terrazzo grinding and sealing|PR-134|21|Built, untested|
|PR-135 Vapour barrier under wood|PR-135|21|Built, untested|
|PR-136 Slab dehumidification|PR-136|21|Built, untested|
|PR-137 Skirting recess cutting|PR-137|21|Built, untested|
|PR-138 Floor drain collar sealing|PR-138|21|Built, untested|
|PR-139 Slab check for heavy stone|PR-139|21|Built, untested|
|PR-140 Floor heating conduit prep|PR-140|21|Built, untested|
|PR-141 Anti-termite soil injection|PR-141|21|Built, untested|
|PR-142 Termite mud tube removal|PR-142|21|Built, untested|
|PR-143 Woodwork beetle inspection|PR-143|21|Built, untested|
|PR-144 Termiticide on joinery backs|PR-144|21|Built, untested|
|PR-145 Borer fumigation|PR-145|21|Built, untested|
|PR-146 Drain trap mesh|PR-146|21|Built, untested|
|PR-147 Rodent mesh on openings|PR-147|21|Built, untested|
|PR-148 Bird spikes|PR-148|21|Built, untested|
|PR-149 Bird netting|PR-149|21|Built, untested|
|PR-150 Mould sterilisation|PR-150|21|Built, untested|
|PR-151 Wasp hive removal and sealing|PR-151|21|Built, untested|
|PR-152 Mosquito mesh door repair|PR-152|21|Built, untested|
|PR-153 Timber moisture below 12%|PR-153|21|Built, untested|
|PR-154 Void and under-stair pest check|PR-154|21|Built, untested|
|PR-155 Garbage chute disinfection|PR-155|21|Built, untested|
|PR-156 Sewer non-return flap|PR-156|21|Built, untested|
|PR-157 Anti-pest coat in sink cabinet|PR-157|21|Built, untested|
|PR-158 Plywood borate treatment|PR-158|21|Built, untested|
|PR-159 Attic bat and pest clearing|PR-159|21|Built, untested|
|PR-160 WC pan gasket sealing|PR-160|21|Built, untested|
|PR-161 Rebar scan before core cutting|PR-161|21|Built, untested|
|PR-162 Props for wall demolition|PR-162|21|Built, untested|
|PR-163 Controlled wall chasing|PR-163|21|Built, untested|
|PR-164 No shear wall or column cutting|PR-164|21|Built, untested|
|PR-165 Partition tooth bonding|PR-165|21|Built, untested|
|PR-166 Drywall track anchoring|PR-166|21|Built, untested|
|PR-167 Temporary lintel for wider opening|PR-167|21|Built, untested|
|PR-168 Kitchen window sill modification|PR-168|21|Built, untested|
|PR-169 Parapet raise to 1100 mm|PR-169|21|Built, untested|
|PR-170 Lightweight sunken slab backfill|PR-170|21|Built, untested|
|PR-171 Debris chute setup|PR-171|21|Built, untested|
|PR-172 AAC niche cutting|PR-172|21|Built, untested|
|PR-173 Ceiling hook anchoring|PR-173|21|Built, untested|
|PR-174 Core-hole puddle flange sleeve|PR-174|21|Built, untested|
|PR-175 Drywall ceiling joint mesh|PR-175|21|Built, untested|
|PR-176 Handrail anchor blocks|PR-176|21|Built, untested|
|PR-177 Kitchen pass-through opening|PR-177|21|Built, untested|
|PR-178 Stone counter steel brackets|PR-178|21|Built, untested|
|PR-179 Bathroom door sill raising|PR-179|21|Built, untested|
|PR-180 Mesh over brick-concrete joints|PR-180|21|Built, untested|
|PR-181 AC copper pipe nitrogen test|PR-181|21|Built, untested|
|PR-182 AC drain slope test|PR-182|21|Built, untested|
|PR-183 Chimney duct core cut|PR-183|21|Built, untested|
|PR-184 PNG gas leak audit|PR-184|21|Built, untested|
|PR-185 Gas isolation valve access|PR-185|21|Built, untested|
|PR-186 Bathroom exhaust cutout|PR-186|21|Built, untested|
|PR-187 AC outdoor bracket load test|PR-187|21|Built, untested|
|PR-188 ERV duct prep|PR-188|21|Built, untested|
|PR-189 Gas cylinder cage line check|PR-189|21|Built, untested|
|PR-190 AC pipe insulation|PR-190|21|Built, untested|
|PR-191 Chimney non-return flap|PR-191|21|Built, untested|
|PR-192 Ducted AC grille framing|PR-192|21|Built, untested|
|PR-193 Door undercut for return air|PR-193|21|Built, untested|
|PR-194 Fan hook load test|PR-194|21|Built, untested|
|PR-195 Gas geyser exhaust venting|PR-195|21|Built, untested|
|PR-196 Duct fan access hatch|PR-196|21|Built, untested|
|PR-197 AC drain pipe insulation|PR-197|21|Built, untested|
|PR-198 Air purifier point and niche|PR-198|21|Built, untested|
|PR-199 Chimney socket height check|PR-199|21|Built, untested|
|PR-200 AC compressor isolation pads|PR-200|21|Built, untested|
