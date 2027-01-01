# Requirement to code map

Static mapping, 1 Jan 2027. Nothing was run.

- **Implemented:** the requirement ID or its catalogue/data row is in the source. A data row can be only a box model or colour.
- **Keyword match:** a search hit related source. The line may not be the implementation, and the behaviour was not reviewed. Only a few were checked by hand.
- **Not found:** the search found nothing; check by hand.

Code added on 1 Jan 2027 after the mapping (none of it run):

- NX-112: broom and mop cabinet.
- R47: procedural wall textures, and grain or weave maps on furniture with a non-metal, opaque material.
- R48: friction loss (Hazen-Williams, fittings excluded) with a pipe length input; voltage drop now shown on screen.
- R49: extra contacts, follow-ups, PO numbers, order status, expected date, cancel, supplier totals and contacts.
- R50: all-customer dashboard (server mode, staff only, saved data).
- Catalogue: detailed 3D parts for items that were plain boxes (`src/catalog/shapes.js`).

Bathroom range (added on request, not run):

- 25 luxury sanitary ware, bath equipment, fitting and accessory items with 3D parts and placeholder rates: `src/catalog/bath.js`, `src/catalog/shapes.js`.
- 10 ceramic and porcelain wall tiles per labelled bathroom, at 1.2 m, 2.1 m or full height, in 3D and the estimate with 10% wastage: `src/utils/bathTiles.js`.
- "Bathroom studio" panel: `src/components/BathStudio.jsx`.
- Tiles follow the room's rectangular extent, so L-shaped bathrooms need checking. They are not drawn on the 2D plan.

Not complete in code:

- R48 routing and sizing are schematic. Fault protection, cable derating tables and certified hydraulic design need a qualified engineer.
- R49 keeps one customer project per customer account.
- Open defect: the quotation PDF print failure on the owner's setup is not reproduced or fixed.
- "Keyword match" rows have still not been reviewed one by one.

|Group|Implemented (catalogue/data entry)|Implemented (ID cited)|Keyword match|Not found|
|-|-|-|-|-|
|R|0|0|106|0|
|IN|109|0|91|0|
|NX|118|0|82|0|
|PR|200|0|0|0|

## R

|ID|Requirement|Code status|Where|Test coverage|
|-|-|-|-|-|
|R01|Draw walls|Keyword match|src/components/2d/Plan.jsx:56|Pending|
|R02|Right-angle walls|Keyword match|src/components/2d/Plan.jsx:56|Pending|
|R03|Wall lengths|Keyword match|src/components/2d/Plan.jsx:56|Pending|
|R04|Place doors|Keyword match|src/catalog/sample.js:6|Pending|
|R05|Place windows|Keyword match|src/catalog/sample.js:6|Pending|
|R06|Cut openings in walls|Keyword match|src/catalog/next50.js:38|Behaviour|
|R07|Delete objects|Keyword match|src/components/3d/Extras3D.jsx:14|Pending|
|R08|Rotate furniture|Keyword match|src/components/Extras.jsx:19|Pending|
|R09|Undo|Keyword match|src/store/useHome.js:8|Behaviour|
|R10|Redo|Keyword match|src/store/useHome.js:8|Behaviour|
|R11|Drag furniture to plan|Keyword match|src/store/useHome.js:13|Pending|
|R12|Drag furniture to 3D|Keyword match|src/components/2d/Drafter.jsx:161|Pending|
|R13|Move in plan|Keyword match|src/store/useHome.js:13|Pending|
|R14|Move in 3D|Keyword match|src/components/2d/Drafter.jsx:161|Pending|
|R15|Snap to walls|Keyword match|src/store/useHome.js:13|Behaviour|
|R16|Wall finishes|Keyword match|src/catalog/backlog.js:51|Pending|
|R17|Floor finishes|Keyword match|src/catalog/items.js|Pending|
|R18|Sun position|Keyword match|src/components/3d/Details.jsx:33|Pending|
|R19|Shadows|Keyword match|src/components/3d/Details.jsx:33|Pending|
|R20|Cutaway view|Keyword match|src/components/2d/Drafter.jsx:204|Behaviour|
|R21|Overlap check|Keyword match|src/components/2d/Drafter.jsx:212|Behaviour|
|R22|Wall collision check|Keyword match|src/components/2d/Drafter.jsx:212|Pending|
|R23|Front clearance check|Keyword match|src/components/2d/Drafter.jsx:50|Pending|
|R24|Door width check|Keyword match|src/components/2d/Drafter.jsx:50|Pending|
|R25|Blocked doorway check|Keyword match|src/components/2d/Drafter.jsx:212|Behaviour|
|R26|Wheelchair option|Keyword match|src/utils/geometry.js:39|Pending|
|R27|Material quantities|Keyword match|src/components/2d/Drafter.jsx:184|Behaviour|
|R28|Enter own rates|Keyword match|src/components/2d/Drafter.jsx:171|Pending|
|R29|Export CSV|Keyword match|src/main.jsx:149|Behaviour|
|R30|Save project file|Keyword match|src/main.jsx:83|Behaviour|
|R31|Open project file|Keyword match|src/main.jsx:83|Behaviour|
|R32|Save picture|Keyword match|src/components/3d/Details.jsx:180|Pending|
|R33|Upper floor|Keyword match|src/catalog/next50.js:44|Behaviour|
|R34|Switch floors|Keyword match|src/catalog/next50.js:44|Behaviour|
|R35|Hip roof|Keyword match|src/catalog/prereno.js:84|Pending|
|R36|Verandah|Keyword match|src/catalog/desi.js:21|Pending|
|R37|Walkthrough|Keyword match|src/catalog/signature.js:293|Pending|
|R38|Walls stop the walker|Keyword match|src/catalog/signature.js:293|Behaviour|
|R39|Generated GLB furniture|Keyword match|src/components/3d/Details.jsx:154|Behaviour|
|R40|Roof tile texture|Keyword match|src/components/3d/Details.jsx:25|Pending|
|R41|Existing-house comparison|Keyword match|src/catalog/next50.js:40|Pending|
|R42|Save to and load from server|Keyword match|server/app.js:11|Behaviour|
|R43|API health check|Keyword match|server/app.js:11|Pending|
|R44|nginx site and /api on 0.0.0.0:8080|Keyword match|compose.yaml:19|Pending|
|R45|Codespaces start on the default image|Keyword match|compose.yaml:19|Pending|
|R46|Responsive layout|Keyword match|src/utils/handover.js:32|Behaviour|
|R47|Swappable PBR material values and Draco-compressed models|Keyword match|src/components/3d/Scene.jsx:50|Behaviour|
|R48|Electrical, plumbing and HVAC layers|Keyword match|src/catalog/backlog.js:5|Pending|
|R49|CRM and procurement|Keyword match|src/components/Business.jsx:5|Pending|
|R50|Dashboards|Keyword match|src/components/Business.jsx:5|Pending|
|R51|Sign in with a 6-digit code|Keyword match|server/app.js:6|Behaviour|
|R52|Admin, designer and customer roles|Keyword match|src/components/Gate.jsx:26|Behaviour|
|R53|Separate project per customer|Keyword match|src/components/Gate.jsx:26|Behaviour|
|R54|Admin adds and removes users|Keyword match|src/components/Gate.jsx:26|Behaviour|
|R55|Sign-in attempt limit|Keyword match|server/app.js:6|Pending|
|R56|Single bed|Keyword match|src/catalog/items.js:8|Pending|
|R57|Bunk bed|Keyword match|src/catalog/items.js:8|Pending|
|R58|Crib|Keyword match|src/catalog/items.js:8|Pending|
|R59|Armchair|Keyword match|src/catalog/items.js:8|Pending|
|R60|Recliner|Keyword match|src/catalog/items.js:8|Pending|
|R61|Coffee table|Keyword match|src/catalog/items.js:8|Pending|
|R62|TV unit|Keyword match|src/catalog/items.js:8|Pending|
|R63|Bookshelf|Keyword match|src/catalog/items.js:8|Pending|
|R64|Shoe rack|Keyword match|src/catalog/items.js:8|Pending|
|R65|Dresser|Keyword match|src/catalog/items.js:8|Pending|
|R66|Nightstand|Keyword match|src/catalog/items.js:8|Pending|
|R67|Dining chair|Keyword match|src/catalog/items.js:8|Pending|
|R68|Office chair|Keyword match|src/catalog/items.js:8|Pending|
|R69|Pooja unit|Keyword match|src/catalog/items.js:8|Pending|
|R70|Kitchen island|Keyword match|src/catalog/items.js:8|Pending|
|R71|Oven unit|Keyword match|src/catalog/items.js:8|Pending|
|R72|Washing machine|Keyword match|src/catalog/items.js:8|Pending|
|R73|Water heater|Keyword match|src/catalog/items.js:8|Pending|
|R74|Shower cubicle|Keyword match|src/catalog/items.js:8|Pending|
|R75|Bathtub|Keyword match|src/catalog/items.js:8|Pending|
|R76|Duplicate|Keyword match|src/components/Extras.jsx:12|Pending|
|R77|Arrow-key nudge|Keyword match|src/components/3d/Scene.jsx:88|Pending|
|R78|Keyboard undo and redo|Keyword match|src/components/Extras.jsx:15|Pending|
|R79|Keyboard delete|Keyword match|src/main.jsx:90|Pending|
|R80|Keyboard rotate|Keyword match|src/components/Extras.jsx:19|Pending|
|R81|Escape to deselect|Keyword match|src/main.jsx:43|Pending|
|R82|Copy furniture between floors|Keyword match|src/components/Extras.jsx:27|Pending|
|R83|Clear floor furniture|Keyword match|src/components/Extras.jsx:28|Pending|
|R84|Search catalogue|Keyword match|src/components/Extras.jsx:25|Pending|
|R85|Plan zoom|Keyword match|src/components/2d/Plan.jsx:37|Pending|
|R86|Hide dimensions|Keyword match|src/components/2d/Drafter.jsx:39|Pending|
|R87|Hide item names|Keyword match|src/components/2d/Drafter.jsx:92|Pending|
|R88|Dark mode|Keyword match|src/components/2d/Plan.jsx:83|Pending|
|R89|Print|Keyword match|src/components/2d/Drafter.jsx:53|Pending|
|R90|Labour percentage|Keyword match|src/components/2d/Drafter.jsx:39|Behaviour|
|R91|Contingency|Keyword match|src/components/2d/Drafter.jsx:39|Behaviour|
|R92|Contractor margin|Keyword match|src/components/2d/Drafter.jsx:39|Behaviour|
|R93|Discount|Keyword match|src/components/2d/Drafter.jsx:39|Behaviour|
|R94|GST|Keyword match|src/components/2d/Drafter.jsx:39|Behaviour|
|R95|Cost per square foot|Keyword match|src/components/Extras.jsx:51|Pending|
|R96|Budget comparison|Keyword match|src/components/Extras.jsx:49|Pending|
|R97|Rates saved with project|Keyword match|src/components/2d/Drafter.jsx:171|Pending|
|R98|Milestones|Keyword match|src/components/Business.jsx:5|Pending|
|R99|Site visits|Keyword match|src/components/Business.jsx:5|Pending|
|R100|Change requests|Keyword match|src/components/Business.jsx:5|Pending|
|R101|Defect log|Keyword match|src/components/Business.jsx:5|Pending|
|R102|Payments and outstanding|Keyword match|src/components/Business.jsx:5|Pending|
|R103|Warranty records|Keyword match|src/components/Business.jsx:5|Pending|
|R104|Service requests|Keyword match|src/components/Business.jsx:5|Pending|
|R105|Approval records|Keyword match|src/components/Business.jsx:5|Pending|
|R106|Export records CSV|Keyword match|src/main.jsx:149|Pending|

## IN

|ID|Requirement|Code status|Where|Test coverage|
|-|-|-|-|-|
|IN-001|Compass overlay|Keyword match|src/components/2d/Plan.jsx:112|Pending|
|IN-002|Cardinal alignment|Keyword match|src/components/India.jsx:10|Behaviour|
|IN-003|Vastu score|Keyword match|src/components/India.jsx:10|Behaviour|
|IN-004|NE pooja check|Keyword match|src/components/India.jsx:10|Behaviour|
|IN-005|SE stove and panel|Implemented (catalogue/data entry)|src/utils/itemRules.js:15|Pending|
|IN-006|SW bed and storage|Implemented (catalogue/data entry)|src/utils/itemRules.js:16|Pending|
|IN-007|NW zone advice|Implemented (catalogue/data entry)|src/utils/itemRules.js:17|Pending|
|IN-008|Main door direction|Keyword match|src/catalog/next50.js:40|Pending|
|IN-009|Toilet and septic warnings|Implemented (catalogue/data entry)|src/catalog/backlog.js:40|Add/load only|
|IN-010|Headboard direction|Keyword match|src/catalog/cribs.js:131|Pending|
|IN-011|Pooja room sizes|Implemented (catalogue/data entry)|src/utils/indiaChecks.js:26|Pending|
|IN-012|Wall mandir with jaali|Implemented (catalogue/data entry)|src/utils/itemRules.js:20|Add/load only|
|IN-013|Floor mandir|Implemented (catalogue/data entry)|src/utils/itemRules.js:21|Add/load only|
|IN-014|Diya zones|Implemented (catalogue/data entry)|src/catalog/backlog.js:4|Add/load only|
|IN-015|Incense vent|Implemented (catalogue/data entry)|src/catalog/backlog.js:5|Pending|
|IN-016|Idol height|Implemented (catalogue/data entry)|src/utils/indiaChecks.js:38|Pending|
|IN-017|Bell hooks|Implemented (catalogue/data entry)|src/catalog/backlog.js:6|Pending|
|IN-018|Mandir backlight|Implemented (catalogue/data entry)|src/catalog/backlog.js:7|Pending|
|IN-019|Pooja drawers|Implemented (catalogue/data entry)|src/catalog/backlog.js:8|Pending|
|IN-020|Threshold brass strip|Keyword match|src/catalog/next50.js:42|Pending|
|IN-021|Layout presets|Implemented (catalogue/data entry)|src/utils/presets.js:7|Pending|
|IN-022|Wet kitchen zone|Implemented (catalogue/data entry)|src/utils/indiaChecks.js:33|Pending|
|IN-023|Gas cylinder and PNG|Implemented (catalogue/data entry)|src/utils/itemRules.js:22|Add/load only|
|IN-024|Twin tap sink|Implemented (catalogue/data entry)|src/catalog/backlog.js:9|Pending|
|IN-025|Water purifier|Implemented (catalogue/data entry)|src/utils/itemRules.js:23|Add/load only|
|IN-026|Chimney over hob|Implemented (catalogue/data entry)|src/utils/itemRules.js:24|Add/load only|
|IN-027|Grinder counter height|Implemented (catalogue/data entry)|src/catalog/backlog.js:10|Pending|
|IN-028|Spice pull-out|Implemented (catalogue/data entry)|src/utils/itemRules.js:25|Add/load only|
|IN-029|Thali baskets|Implemented (catalogue/data entry)|src/catalog/backlog.js:11|Pending|
|IN-030|Kitchen lofts|Implemented (catalogue/data entry)|src/catalog/backlog.js:12|Pending|
|IN-031|Main door designs|Implemented (catalogue/data entry)|src/components/3d/Details.jsx:15|Behaviour|
|IN-032|Shoe bench cabinet|Implemented (catalogue/data entry)|src/utils/itemRules.js:26|Add/load only|
|IN-033|Toran points|Implemented (catalogue/data entry)|src/utils/itemRules.js:27|Add/load only|
|IN-034|Nameplate zone|Implemented (catalogue/data entry)|src/catalog/backlog.js:13|Pending|
|IN-035|Threshold step|Keyword match|src/catalog/next50.js:42|Behaviour|
|IN-036|Video door phone|Implemented (catalogue/data entry)|src/utils/itemRules.js:28|Add/load only|
|IN-037|Foyer console|Implemented (catalogue/data entry)|src/utils/itemRules.js:29|Add/load only|
|IN-038|Umbrella niche|Implemented (catalogue/data entry)|src/utils/itemRules.js:30|Add/load only|
|IN-039|Partition screens|Implemented (catalogue/data entry)|src/utils/itemRules.js:31|Add/load only|
|IN-040|Door motifs|Implemented (catalogue/data entry)|src/components/3d/Details.jsx:15|Behaviour|
|IN-041|Baithak diwan|Keyword match|src/catalog/items.js:51|Add/load only|
|IN-042|Jhula swing|Implemented (catalogue/data entry)|src/utils/itemRules.js:32|Add/load only|
|IN-043|TV panelling|Implemented (catalogue/data entry)|src/utils/itemRules.js:33|Add/load only|
|IN-044|Crockery showcase|Implemented (catalogue/data entry)|src/utils/itemRules.js:34|Add/load only|
|IN-045|L sectional sofa|Keyword match|src/catalog/items.js:11|Add/load only|
|IN-046|Coffee table|Implemented (catalogue/data entry)|src/utils/itemRules.js:35|Add/load only|
|IN-047|Fan centring|Keyword match|src/catalog/items.js:103|Pending|
|IN-048|Chandelier height|Implemented (catalogue/data entry)|src/catalog/backlog.js:14|Add/load only|
|IN-049|Floor cushions|Keyword match|src/catalog/items.js:12|Add/load only|
|IN-050|Festive sideboard|Keyword match|src/catalog/items.js:13|Add/load only|
|IN-051|4 to 12 seat tables|Implemented (catalogue/data entry)|src/catalog/backlog.js:34|Add/load only|
|IN-052|Hand wash unit|Implemented (catalogue/data entry)|src/utils/itemRules.js:36|Add/load only|
|IN-053|Crockery and rack|Keyword match|src/catalog/items.js:58|Pending|
|IN-054|Pass-through hatch|Keyword match|src/catalog/items.js:58|Behaviour|
|IN-055|Pendant centring|Implemented (catalogue/data entry)|src/catalog/backlog.js:15|Pending|
|IN-056|Dining bench|Keyword match|src/catalog/items.js:15|Add/load only|
|IN-057|Trivet drawer|Implemented (catalogue/data entry)|src/catalog/backlog.js:16|Pending|
|IN-058|Linen storage|Implemented (catalogue/data entry)|src/catalog/backlog.js:17|Pending|
|IN-059|Thali zone|Implemented (catalogue/data entry)|src/catalog/backlog.js:18|Pending|
|IN-060|Floor dining chawki|Implemented (catalogue/data entry)|src/utils/itemRules.js:37|Add/load only|
|IN-061|Storage beds|Keyword match|src/catalog/items.js:61|Add/load only|
|IN-062|9 ft wardrobe|Keyword match|src/catalog/cribs.js:157|Add/load only|
|IN-063|Dressing table|Keyword match|src/catalog/items.js:63|Add/load only|
|IN-064|Locker drawer|Implemented (catalogue/data entry)|src/catalog/backlog.js:19|Pending|
|IN-065|Saree hangers|Implemented (catalogue/data entry)|src/catalog/backlog.js:20|Pending|
|IN-066|Bedside charging|Implemented (catalogue/data entry)|src/catalog/backlog.js:21|Pending|
|IN-067|SW bed check|Implemented (catalogue/data entry)|src/utils/itemRules.js:38|Pending|
|IN-068|Bedroom TV console|Implemented (catalogue/data entry)|src/utils/itemRules.js:39|Add/load only|
|IN-069|Work desk|Implemented (catalogue/data entry)|src/utils/itemRules.js:40|Add/load only|
|IN-070|Headboard panels|Implemented (catalogue/data entry)|src/utils/itemRules.js:41|Add/load only|
|IN-071|Elder layout preset|Implemented (catalogue/data entry)|src/utils/presets.js:21|Pending|
|IN-072|Twin beds|Implemented (catalogue/data entry)|src/utils/itemRules.js:42|Add/load only|
|IN-073|Bunk bed desk|Implemented (catalogue/data entry)|src/catalog/backlog.js:36|Add/load only|
|IN-074|Study unit|Implemented (catalogue/data entry)|src/catalog/backlog.js:37|Add/load only|
|IN-075|Kids wardrobe|Implemented (catalogue/data entry)|src/utils/itemRules.js:44|Add/load only|
|IN-076|Sofa-cum-bed|Keyword match|src/catalog/items.js:19|Add/load only|
|IN-077|Mattress niche|Implemented (catalogue/data entry)|src/catalog/backlog.js:22|Pending|
|IN-078|Pin board|Implemented (catalogue/data entry)|src/utils/itemRules.js:45|Add/load only|
|IN-079|Window seat|Implemented (catalogue/data entry)|src/utils/itemRules.js:46|Add/load only|
|IN-080|Wheelchair clearance|Keyword match|src/utils/geometry.js:39|Pending|
|IN-081|Wet and dry zones|Implemented (catalogue/data entry)|src/utils/indiaChecks.js:30|Pending|
|IN-082|Indian and western WC|Keyword match|src/catalog/items.js:66|Add/load only|
|IN-083|Geyser point|Implemented (catalogue/data entry)|src/catalog/backlog.js:38|Add/load only|
|IN-084|Exhaust cutout|Implemented (catalogue/data entry)|src/utils/itemRules.js:48|Add/load only|
|IN-085|Health faucet|Implemented (catalogue/data entry)|src/catalog/backlog.js:23|Pending|
|IN-086|Washing machine niche|Implemented (catalogue/data entry)|src/catalog/backlog.js:39|Add/load only|
|IN-087|Vanity counter|Implemented (catalogue/data entry)|src/utils/itemRules.js:50|Add/load only|
|IN-088|Corner shelves|Implemented (catalogue/data entry)|src/utils/itemRules.js:51|Add/load only|
|IN-089|Dado niche|Implemented (catalogue/data entry)|src/utils/itemRules.js:52|Add/load only|
|IN-090|Anti-skid check|Implemented (catalogue/data entry)|src/utils/indiaChecks.js:28|Pending|
|IN-091|Drying rack|Implemented (catalogue/data entry)|src/utils/itemRules.js:53|Add/load only|
|IN-092|Stacked washer dryer|Keyword match|src/catalog/items.js:26|Add/load only|
|IN-093|Balcony mesh|Keyword match|src/catalog/items.js:27|Add/load only|
|IN-094|Plant wall|Keyword match|src/catalog/items.js:28|Add/load only|
|IN-095|Inverter niche|Implemented (catalogue/data entry)|src/utils/itemRules.js:54|Add/load only|
|IN-096|Cylinder cage|Implemented (catalogue/data entry)|src/catalog/backlog.js:41|Add/load only|
|IN-097|Outdoor seating|Keyword match|src/catalog/items.js:30|Add/load only|
|IN-098|Garden tap|Implemented (catalogue/data entry)|src/catalog/backlog.js:42|Add/load only|
|IN-099|Sliding mesh door|Keyword match|src/catalog/prereno.js:155|Pending|
|IN-100|Waterproof markers|Implemented (catalogue/data entry)|src/catalog/backlog.js:31|Pending|
|IN-101|Loft modules|Implemented (catalogue/data entry)|src/catalog/backlog.js:24|Pending|
|IN-102|Under-stair storage|Keyword match|src/catalog/items.js:31|Add/load only|
|IN-103|Trunk and almirah|Keyword match|src/catalog/items.js:68|Add/load only|
|IN-104|DB disguise|Implemented (catalogue/data entry)|src/utils/itemRules.js:57|Add/load only|
|IN-105|Linen closet|Keyword match|src/catalog/items.js:33|Add/load only|
|IN-106|Ironing board|Implemented (catalogue/data entry)|src/catalog/backlog.js:25|Pending|
|IN-107|Utility cabinet|Keyword match|src/catalog/items.js:34|Add/load only|
|IN-108|Storage volume|Keyword match|src/components/Rooms.jsx:35|Pending|
|IN-109|Bar unit|Keyword match|src/catalog/items.js:35|Add/load only|
|IN-110|Gas lifts|Implemented (catalogue/data entry)|src/catalog/backlog.js:26|Add/load only|
|IN-111|Carved jhula|Keyword match|src/catalog/items.js:50|Add/load only|
|IN-112|Diwan bolsters|Keyword match|src/catalog/items.js:51|Add/load only|
|IN-113|Brass urli|Keyword match|src/catalog/items.js:54|Add/load only|
|IN-114|Samai lamps|Keyword match|src/catalog/items.js:55|Add/load only|
|IN-115|Jaali screens|Keyword match|src/catalog/desi.js:7|Add/load only|
|IN-116|Indian paintings|Keyword match|src/catalog/items.js:36|Add/load only|
|IN-117|Indian carpets|Implemented (catalogue/data entry)|src/utils/itemRules.js:58|Add/load only|
|IN-118|Tulsi pot|Keyword match|src/catalog/items.js:56|Add/load only|
|IN-119|Charpai|Keyword match|src/catalog/items.js:52|Add/load only|
|IN-120|Wood presets|Keyword match|src/catalog/backlog.js:57|Pending|
|IN-121|Fan snap to centre|Implemented (catalogue/data entry)|src/components/Backlog.jsx:39|Pending|
|IN-122|AC indoor and outdoor|Implemented (catalogue/data entry)|src/catalog/backlog.js:43|Add/load only|
|IN-123|Switch heights|Implemented (catalogue/data entry)|src/catalog/backlog.js:28|Pending|
|IN-124|Inverter circuits|Implemented (catalogue/data entry)|src/catalog/backlog.js:29|Pending|
|IN-125|Footlights|Implemented (catalogue/data entry)|src/utils/itemRules.js:60|Add/load only|
|IN-126|False ceiling lights|Keyword match|src/catalog/items.js:39|Add/load only|
|IN-127|Heavy socket check|Implemented (catalogue/data entry)|src/catalog/backlog.js:30|Add/load only|
|IN-128|Router placement|Implemented (catalogue/data entry)|src/utils/itemRules.js:61|Add/load only|
|IN-129|Wall sconces|Implemented (catalogue/data entry)|src/utils/itemRules.js:62|Add/load only|
|IN-130|MCB box|Implemented (catalogue/data entry)|src/utils/itemRules.js:63|Add/load only|
|IN-131|Indian granites and stone|Keyword match|src/catalog/backlog.js:55|Pending|
|IN-132|Marbles|Keyword match|src/catalog/cribs.js:66|Pending|
|IN-133|Tiles|Keyword match|src/catalog/backlog.js:55|Pending|
|IN-134|Wood finishes|Keyword match|src/catalog/backlog.js:57|Pending|
|IN-135|Wall finishes|Keyword match|src/catalog/backlog.js:58|Pending|
|IN-136|Metals|Implemented (catalogue/data entry)|src/catalog/backlog.js:52|Pending|
|IN-137|Glass and mirrors|Implemented (catalogue/data entry)|src/catalog/backlog.js:52|Pending|
|IN-138|Backsplashes|Implemented (catalogue/data entry)|src/catalog/backlog.js:27|Add/load only|
|IN-139|Fabrics|Implemented (catalogue/data entry)|src/catalog/backlog.js:52|Pending|
|IN-140|Exterior finishes|Implemented (catalogue/data entry)|src/catalog/backlog.js:52|Pending|
|IN-141|Kothi presets|Implemented (catalogue/data entry)|src/utils/presets.js:23|Pending|
|IN-142|Courtyard house|Keyword match|src/catalog/signature.js:246|Pending|
|IN-143|BHK presets|Keyword match|src/components/Rooms.jsx:25|Pending|
|IN-144|Plot presets|Keyword match|src/components/Rooms.jsx:25|Pending|
|IN-145|Chhajja|Implemented (catalogue/data entry)|src/components/3d/Details.jsx:59|Pending|
|IN-146|Verandah grills|Implemented (catalogue/data entry)|src/components/3d/Details.jsx:104|Behaviour|
|IN-147|Staircases|Implemented (catalogue/data entry)|src/catalog/backlog.js:32|Add/load only|
|IN-148|Terrace garden|Implemented (catalogue/data entry)|src/catalog/backlog.js:33|Add/load only|
|IN-149|Basement theatre|Implemented (catalogue/data entry)|src/catalog/backlog.js:45|Pending|
|IN-150|Servant quarter|Implemented (catalogue/data entry)|src/utils/presets.js:25|Pending|
|IN-151|Unit toggle|Keyword match|src/components/2d/Plan.jsx:37|Pending|
|IN-152|Angle snapping|Keyword match|src/catalog/backlog.js:8|Behaviour|
|IN-153|Wall thickness|Keyword match|src/components/2d/Drafter.jsx:46|Behaviour|
|IN-154|CSG openings|Keyword match|src/components/3d/Scene.jsx|Pending|
|IN-155|Columns and beams|Implemented (catalogue/data entry)|src/catalog/backlog.js:44|Add/load only|
|IN-156|Room labels|Keyword match|src/components/2d/Plan.jsx:106|Pending|
|IN-157|Area calculations|Keyword match|src/catalog/prereno.js:126|Behaviour|
|IN-158|Ceiling height|Keyword match|src/catalog/next50.js:39|Pending|
|IN-159|City sun path|Implemented (catalogue/data entry)|src/utils/sun.js:1|Behaviour|
|IN-160|Walkthrough|Keyword match|src/catalog/signature.js:293|Pending|
|IN-161|Wall snapping|Keyword match|src/store/useHome.js:13|Behaviour|
|IN-162|Ceiling items|Implemented (catalogue/data entry)|src/utils/itemRules.js:65|Pending|
|IN-163|Floor collision check|Keyword match|src/components/2d/Drafter.jsx:212|Behaviour|
|IN-164|Clearance guides|Keyword match|src/components/2d/Drafter.jsx:212|Pending|
|IN-165|Grouping|Implemented (catalogue/data entry)|src/components/Backlog.jsx:42|Pending|
|IN-166|Mirror and rotate|Keyword match|src/catalog/backlog.js:54|Pending|
|IN-167|Duplicate|Keyword match|src/components/Extras.jsx:12|Pending|
|IN-168|Height offset|Keyword match|src/components/2d/Drafter.jsx:190|Pending|
|IN-169|Object lock|Keyword match|src/catalog/backlog.js:19|Pending|
|IN-170|Undo and redo|Keyword match|src/components/Extras.jsx:8|Behaviour|
|IN-171|Automatic BOM|Keyword match|src/components/2d/Drafter.jsx:184|Behaviour|
|IN-172|Kitchen running foot|Keyword match|src/components/2d/Drafter.jsx:184|Pending|
|IN-173|Wardrobe sq ft|Keyword match|src/components/2d/Drafter.jsx:184|Pending|
|IN-174|Flooring with wastage|Keyword match|src/components/2d/Drafter.jsx:184|Pending|
|IN-175|Paint area|Keyword match|src/utils/pricing.js:33|Pending|
|IN-176|False ceiling cost|Keyword match|src/components/2d/Drafter.jsx:184|Pending|
|IN-177|Point counts|Keyword match|src/components/2d/Drafter.jsx:184|Pending|
|IN-178|INR and regional factors|Keyword match|src/components/2d/Drafter.jsx:205|Pending|
|IN-179|CSV export|Keyword match|src/main.jsx:149|Behaviour|
|IN-180|Finish tiers|Keyword match|src/catalog/desi.js:16|Pending|
|IN-181|WhatsApp summary|Keyword match|src/components/India.jsx:22|Pending|
|IN-182|Plan image export|Implemented (catalogue/data entry)|src/components/India.jsx:16|Pending|
|IN-183|360 panorama|Implemented (catalogue/data entry)|src/components/3d/Details.jsx:155|Pending|
|IN-184|JSON save and load|Keyword match|src/main.jsx:83|Pending|
|IN-185|Contractor view|Keyword match|src/components/2d/Drafter.jsx:161|Pending|
|IN-186|Client view link|Implemented (catalogue/data entry)|src/utils/share.js:1|Behaviour|
|IN-187|Watermark|Keyword match|src/components/Rooms.jsx:19|Pending|
|IN-188|GLTF scene export|Keyword match|src/components/3d/Details.jsx:154|Pending|
|IN-189|QR for AR|Keyword match|src/components/Backlog.jsx:38|Pending|
|IN-190|Print layout|Keyword match|src/utils/handover.js:32|Pending|
|IN-191|Eight languages|Implemented (catalogue/data entry)|src/utils/i18n.js:1|Behaviour|
|IN-192|Responsive touch|Keyword match|src/components/2d/Drafter.jsx:194|Behaviour|
|IN-193|Pinch gestures|Keyword match|src/components/2d/Drafter.jsx:194|Pending|
|IN-194|Local draft|Keyword match|src/components/India.jsx:11|Pending|
|IN-195|Draco loading|Keyword match|src/components/3d/Scene.jsx:50|Pending|
|IN-196|PWA install|Implemented (catalogue/data entry)|src/main.jsx:163|Pending|
|IN-197|Low graphics mode|Keyword match|src/components/Backlog.jsx:50|Behaviour|
|IN-198|Regional terms|Implemented (catalogue/data entry)|src/components/Backlog.jsx:15|Behaviour|
|IN-199|Onboarding|Keyword match|src/components/Backlog.jsx:46|Pending|
|IN-200|Light and dark|Keyword match|src/components/2d/Plan.jsx:83|Pending|

## NX

|ID|Requirement|Code status|Where|Test coverage|
|-|-|-|-|-|
|NX-001|Kerala Nalukettu preset|Implemented (catalogue/data entry)|src/utils/statePresets.js:1|Add/load only|
|NX-002|Chettinad heritage preset|Keyword match|src/utils/statePresets.js:19|Add/load only|
|NX-003|Maharashtrian Wada preset|Keyword match|src/utils/statePresets.js:21|Add/load only|
|NX-004|Gujarati pol and jharokha preset|Keyword match|src/utils/statePresets.js:23|Add/load only|
|NX-005|Bengali Rajbari preset|Keyword match|src/utils/statePresets.js:25|Add/load only|
|NX-006|Punjabi kothi preset|Keyword match|src/utils/statePresets.js:27|Add/load only|
|NX-007|Goan villa preset|Keyword match|src/utils/statePresets.js:29|Add/load only|
|NX-008|Rajasthani haveli preset|Keyword match|src/utils/statePresets.js:31|Add/load only|
|NX-009|Assam stilt house|Implemented (catalogue/data entry)|src/utils/statePresets2.js:1|Add/load only|
|NX-010|Coorg estate house|Keyword match|src/utils/statePresets2.js:17|Add/load only|
|NX-011|Konkan coastal house preset|Keyword match|src/utils/statePresets.js:33|Add/load only|
|NX-012|Deccan mansion|Keyword match|src/utils/statePresets2.js:18|Add/load only|
|NX-013|Metro high-rise flat presets|Keyword match|src/utils/statePresets2.js:19|Add/load only|
|NX-014|Builder floor units|Keyword match|src/utils/statePresets2.js:20|Add/load only|
|NX-015|Pondicherry colonial preset|Keyword match|src/utils/statePresets.js:35|Add/load only|
|NX-016|Kashmiri house|Keyword match|src/utils/statePresets2.js:21|Add/load only|
|NX-017|Himalayan passive solar|Keyword match|src/utils/statePresets2.js:22|Add/load only|
|NX-018|Chhattisgarh art villa|Keyword match|src/utils/statePresets2.js:23|Add/load only|
|NX-019|Bihari courtyard house|Keyword match|src/utils/statePresets2.js:24|Add/load only|
|NX-020|Duplex penthouse|Keyword match|src/components/Studio.jsx:8|Add/load only|
|NX-021|Floor to ceiling sliding glass|Implemented (catalogue/data entry)|src/catalog/desi2.js:3|Pending|
|NX-022|Cross-ventilation overlay|Implemented (catalogue/data entry)|src/utils/indiaChecks.js:23|Pending|
|NX-023|Skylights and light wells|Implemented (catalogue/data entry)|src/catalog/desi2.js:4|Pending|
|NX-024|Sun path daylight|Keyword match|src/catalog/backlog.js:50|Pending|
|NX-025|Clerestory windows|Implemented (catalogue/data entry)|src/catalog/desi2.js:5|Pending|
|NX-026|Double-height living|Keyword match|src/catalog/next50.js:39|Pending|
|NX-027|Open-plan wall removal|Keyword match|src/components/Upgrades.jsx:38|Pending|
|NX-028|Indoor atrium|Implemented (catalogue/data entry)|src/catalog/next50.js:3|Data only|
|NX-029|Louvred motor pergola|Implemented (catalogue/data entry)|src/catalog/desi2.js:6|Pending|
|NX-030|Light shelves|Implemented (catalogue/data entry)|src/catalog/desi2.js:7|Pending|
|NX-031|Frosted glass partition|Implemented (catalogue/data entry)|src/catalog/desi2.js:8|Pending|
|NX-032|Corner windows|Implemented (catalogue/data entry)|src/catalog/desi2.js:9|Pending|
|NX-033|Green wall|Implemented (catalogue/data entry)|src/catalog/next50.js:4|Data only|
|NX-034|Mezzanine loft|Implemented (catalogue/data entry)|src/catalog/desi2.js:10|Pending|
|NX-035|Air-purifying plant spots|Implemented (catalogue/data entry)|src/catalog/desi2.js:11|Pending|
|NX-036|Solarium|Implemented (catalogue/data entry)|src/catalog/next50.js:5|Data only|
|NX-037|Reflective ceiling paint|Keyword match|src/catalog/next50.js:32|Pending|
|NX-038|Jaali breeze walls|Implemented (catalogue/data entry)|src/catalog/desi2.js:12|Pending|
|NX-039|French casement windows|Implemented (catalogue/data entry)|src/catalog/desi2.js:13|Pending|
|NX-040|Pass-through bar window|Implemented (catalogue/data entry)|src/catalog/next50.js:6|Data only|
|NX-041|Teak main door|Keyword match|src/components/Studio.jsx:6|Pending|
|NX-042|Safety grill double door|Implemented (catalogue/data entry)|src/catalog/desi2.js:14|Pending|
|NX-043|Brass threshold|Keyword match|src/catalog/next50.js:42|Pending|
|NX-044|Carved teak frame|Implemented (catalogue/data entry)|src/catalog/next50.js:7|Data only|
|NX-045|Smart lock|Implemented (catalogue/data entry)|src/catalog/desi2.js:15|Pending|
|NX-046|Toran snaps|Keyword match|src/catalog/items.js:44|Pending|
|NX-047|Sidelight panels|Implemented (catalogue/data entry)|src/catalog/desi2.js:16|Pending|
|NX-048|Shoe bench foyer|Keyword match|src/catalog/items.js:59|Pending|
|NX-049|Nameplate with spotlight|Implemented (catalogue/data entry)|src/catalog/next50.js:8|Data only|
|NX-050|Video door phone|Keyword match|src/catalog/items.js:42|Pending|
|NX-051|Umbrella niche|Keyword match|src/catalog/items.js:43|Pending|
|NX-052|Key holder mirror|Implemented (catalogue/data entry)|src/catalog/desi.js:4|Add/load only|
|NX-053|Brass urli spot|Keyword match|src/catalog/items.js:54|Pending|
|NX-054|Foyer jaali partition|Keyword match|src/catalog/items.js:57|Pending|
|NX-055|Auspicious door motifs|Keyword match|src/catalog/next50.js:41|Pending|
|NX-056|Brass hinges and bolts|Implemented (catalogue/data entry)|src/catalog/next50.js:9|Data only|
|NX-057|Mortise lock detail|Implemented (catalogue/data entry)|src/catalog/next50.js:10|Data only|
|NX-058|Zero-step entry|Implemented (catalogue/data entry)|src/utils/indiaChecks.js:47|Pending|
|NX-059|Door draft seal|Implemented (catalogue/data entry)|src/catalog/next50.js:11|Data only|
|NX-060|Foyer accent wall|Implemented (catalogue/data entry)|src/catalog/desi2.js:17|Pending|
|NX-061|Ishanya mandir placement|Implemented (catalogue/data entry)|src/utils/upgrades.js:29|Pending|
|NX-062|Four mandir typologies|Keyword match|src/catalog/backlog.js:7|Pending|
|NX-063|Deity eye-line height|Implemented (catalogue/data entry)|src/utils/indiaChecks.js:48|Pending|
|NX-064|Marble mandir|Implemented (catalogue/data entry)|src/catalog/desi.js:5|Add/load only|
|NX-065|Teak mandir cabinet|Implemented (catalogue/data entry)|src/catalog/desi.js:6|Add/load only|
|NX-066|Jaali folding door mandir|Implemented (catalogue/data entry)|src/catalog/desi.js:7|Add/load only|
|NX-067|Diya smoke exhaust|Keyword match|src/catalog/backlog.js:4|Pending|
|NX-068|Door undercut air gap|Keyword match|src/catalog/next50.js:45|Pending|
|NX-069|Puja lighting layers|Implemented (catalogue/data entry)|src/catalog/next50.js:12|Data only|
|NX-070|Diya heat shield|Implemented (catalogue/data entry)|src/catalog/desi.js:8|Add/load only|
|NX-071|Brass bell array|Keyword match|src/catalog/backlog.js:6|Pending|
|NX-072|Puja storage drawers|Keyword match|src/catalog/backlog.js:8|Pending|
|NX-073|Onyx backdrop|Implemented (catalogue/data entry)|src/catalog/desi.js:9|Add/load only|
|NX-074|Shared toilet wall warning|Implemented (catalogue/data entry)|src/utils/indiaChecks.js:46|Pending|
|NX-075|Under-stair mandir warning|Implemented (catalogue/data entry)|src/utils/upgrades.js:30|Pending|
|NX-076|Idol backing alignment|Implemented (catalogue/data entry)|src/utils/upgrades.js:31|Pending|
|NX-077|Gopuram mandir|Implemented (catalogue/data entry)|src/catalog/desi.js:10|Add/load only|
|NX-078|Marble singhasan|Implemented (catalogue/data entry)|src/catalog/desi.js:11|Add/load only|
|NX-079|Multi-faith setups|Implemented (catalogue/data entry)|src/catalog/next50.js:25|Data only|
|NX-080|Puja MCB circuit|Implemented (catalogue/data entry)|src/catalog/next50.js:13|Data only|
|NX-081|Teak jhula|Keyword match|src/catalog/items.js:50|Pending|
|NX-082|Masonry sopo bench|Implemented (catalogue/data entry)|src/catalog/desi.js:12|Add/load only|
|NX-083|Monsoon roller blinds|Implemented (catalogue/data entry)|src/catalog/desi.js:13|Add/load only|
|NX-084|Clay tile overhangs|Implemented (catalogue/data entry)|src/catalog/desi2.js:18|Pending|
|NX-085|Tea nook set|Implemented (catalogue/data entry)|src/catalog/next50.js:14|Data only|
|NX-086|Cane easy chair|Implemented (catalogue/data entry)|src/catalog/desi.js:14|Add/load only|
|NX-087|Railing heights and grills|Implemented (catalogue/data entry)|src/catalog/next50.js:15|Data only|
|NX-088|Outdoor floor tiles|Keyword match|src/catalog/items.js:106|Pending|
|NX-089|Courtyard water feature|Implemented (catalogue/data entry)|src/catalog/desi.js:15|Add/load only|
|NX-090|Outdoor damp-proof fan|Implemented (catalogue/data entry)|src/catalog/next50.js:16|Data only|
|NX-091|Potted plant shelves|Implemented (catalogue/data entry)|src/catalog/desi.js:16|Add/load only|
|NX-092|Outdoor lantern sconces|Implemented (catalogue/data entry)|src/catalog/desi.js:17|Add/load only|
|NX-093|Balcony mesh and grills|Implemented (catalogue/data entry)|src/catalog/next50.js:17|Data only|
|NX-094|Barbecue counter|Implemented (catalogue/data entry)|src/catalog/desi.js:18|Add/load only|
|NX-095|Fold-down table|Implemented (catalogue/data entry)|src/catalog/desi.js:19|Add/load only|
|NX-096|Timber rafters|Implemented (catalogue/data entry)|src/catalog/desi2.js:19|Pending|
|NX-097|Sun loungers|Implemented (catalogue/data entry)|src/catalog/desi.js:20|Add/load only|
|NX-098|Verandah steps|Implemented (catalogue/data entry)|src/catalog/desi.js:21|Add/load only|
|NX-099|Pergola shade|Implemented (catalogue/data entry)|src/catalog/desi.js:22|Add/load only|
|NX-100|Swing ceiling hooks|Implemented (catalogue/data entry)|src/catalog/desi2.js:20|Pending|
|NX-101|Pulley drying rack|Implemented (catalogue/data entry)|src/catalog/next50.js:18|Data only|
|NX-102|Electric dryer rack|Implemented (catalogue/data entry)|src/catalog/desi.js:23|Add/load only|
|NX-103|Washer dryer enclosure|Keyword match|src/catalog/items.js:26|Pending|
|NX-104|Two-line utility taps|Implemented (catalogue/data entry)|src/catalog/desi2.js:21|Pending|
|NX-105|Laundry sink|Implemented (catalogue/data entry)|src/catalog/desi.js:24|Add/load only|
|NX-106|Detergent shelf|Implemented (catalogue/data entry)|src/catalog/desi.js:25|Add/load only|
|NX-107|Pull-out ironing board|Implemented (catalogue/data entry)|src/catalog/desi2.js:22|Pending|
|NX-108|Laundry hamper|Implemented (catalogue/data entry)|src/catalog/desi.js:26|Add/load only|
|NX-109|Raincoat drip stand|Implemented (catalogue/data entry)|src/catalog/desi2.js:23|Pending|
|NX-110|Retractable clothes line|Implemented (catalogue/data entry)|src/catalog/desi.js:27|Add/load only|
|NX-111|Gas cylinder enclosure|Keyword match|src/catalog/backlog.js:41|Pending|
|NX-112|Broom and mop cabinet|Implemented (catalogue/data entry)|src/catalog/desi2.js|Pending|
|NX-113|Inverter cabinet|Keyword match|src/catalog/backlog.js:29|Pending|
|NX-114|Floor drain trap|Keyword match|src/catalog/items.js:99|Pending|
|NX-115|Water softener|Implemented (catalogue/data entry)|src/catalog/desi.js:28|Add/load only|
|NX-116|Louvred utility doors|Implemented (catalogue/data entry)|src/catalog/desi2.js:24|Pending|
|NX-117|Peg container|Implemented (catalogue/data entry)|src/catalog/desi2.js:25|Pending|
|NX-118|Rain downpipes|Implemented (catalogue/data entry)|src/catalog/desi.js:29|Add/load only|
|NX-119|Segregation bins|Implemented (catalogue/data entry)|src/catalog/desi.js:30|Add/load only|
|NX-120|Drying reach stick|Implemented (catalogue/data entry)|src/catalog/desi2.js:26|Pending|
|NX-121|Tulsi vrindavan|Keyword match|src/catalog/items.js:56|Pending|
|NX-122|Areca and snake plant corner|Keyword match|src/catalog/desi2.js:11|Pending|
|NX-123|Railing planters|Implemented (catalogue/data entry)|src/catalog/desi.js:31|Add/load only|
|NX-124|Green wall module|Keyword match|src/catalog/next50.js:4|Pending|
|NX-125|Terracotta and brass planters|Implemented (catalogue/data entry)|src/catalog/desi2.js:27|Pending|
|NX-126|Vegetable raised beds|Implemented (catalogue/data entry)|src/catalog/desi.js:32|Add/load only|
|NX-127|Drip irrigation lines|Implemented (catalogue/data entry)|src/catalog/desi2.js:28|Pending|
|NX-128|Hanging planters|Implemented (catalogue/data entry)|src/catalog/desi.js:33|Add/load only|
|NX-129|Artificial turf|Implemented (catalogue/data entry)|src/catalog/desi.js:34|Add/load only|
|NX-130|Window sill flower box|Implemented (catalogue/data entry)|src/catalog/desi2.js:29|Pending|
|NX-131|Bonsai pedestal|Implemented (catalogue/data entry)|src/catalog/desi.js:35|Add/load only|
|NX-132|Terrace gazebo|Implemented (catalogue/data entry)|src/catalog/desi.js:36|Add/load only|
|NX-133|Pebble bamboo bed|Implemented (catalogue/data entry)|src/catalog/desi.js:37|Add/load only|
|NX-134|Creeper trellis|Implemented (catalogue/data entry)|src/catalog/desi.js:38|Add/load only|
|NX-135|Plant grow lights|Implemented (catalogue/data entry)|src/catalog/desi.js:39|Add/load only|
|NX-136|Garden tool shelf|Implemented (catalogue/data entry)|src/catalog/desi2.js:30|Pending|
|NX-137|Mogra balcony nook|Implemented (catalogue/data entry)|src/catalog/desi2.js:31|Pending|
|NX-138|Terrace drainage layers|Implemented (catalogue/data entry)|src/catalog/next50.js:19|Data only|
|NX-139|Self-watering indicator|Implemented (catalogue/data entry)|src/catalog/next50.js:20|Data only|
|NX-140|Flower bed presets|Implemented (catalogue/data entry)|src/catalog/desi2.js:32|Pending|
|NX-141|Mumbai compact furniture|Keyword match|src/utils/sun.js:2|Pending|
|NX-142|Box balcony enclosure|Implemented (catalogue/data entry)|src/catalog/next50.js:21|Data only|
|NX-143|Delhi winter sun layout|Keyword match|src/catalog/next50.js:50|Pending|
|NX-144|Dust airlock and HEPA slot|Implemented (catalogue/data entry)|src/catalog/desi2.js:33|Pending|
|NX-145|Bengaluru open balcony|Keyword match|src/catalog/next50.js:51|Pending|
|NX-146|Rainwater harvesting|Implemented (catalogue/data entry)|src/catalog/next50.js:22|Data only|
|NX-147|Coastal rust-proof options|Keyword match|src/catalog/prereno.js:52|Pending|
|NX-148|Overhead water tank|Implemented (catalogue/data entry)|src/catalog/desi.js:40|Add/load only|
|NX-149|Kolkata heritage redesign|Keyword match|src/catalog/next50.js:23|Pending|
|NX-150|Kolkata grill patterns|Implemented (catalogue/data entry)|src/catalog/next50.js:23|Data only|
|NX-151|Pune balcony louvres|Implemented (catalogue/data entry)|src/catalog/desi2.js:34|Pending|
|NX-152|Grand dining layout|Keyword match|src/catalog/backlog.js:35|Pending|
|NX-153|Anti-fungal paint|Keyword match|src/catalog/items.js:105|Pending|
|NX-154|Pump controller panel|Implemented (catalogue/data entry)|src/catalog/desi2.js:35|Pending|
|NX-155|EV charger outlets|Implemented (catalogue/data entry)|src/catalog/desi.js:41|Add/load only|
|NX-156|Acoustic glazing|Implemented (catalogue/data entry)|src/catalog/next50.js:28|Data only|
|NX-157|Stilt parking|Implemented (catalogue/data entry)|src/catalog/desi2.js:36|Pending|
|NX-158|Under-stair powder room|Implemented (catalogue/data entry)|src/catalog/desi2.js:37|Pending|
|NX-159|Passage closet niche|Implemented (catalogue/data entry)|src/catalog/next50.js:29|Data only|
|NX-160|Servant room with toilet|Implemented (catalogue/data entry)|src/utils/indiaChecks.js:49|Pending|
|NX-161|BWP marine plywood spec|Keyword match|src/utils/upgrades.js:8|Pending|
|NX-162|Kota and Jaisalmer floors|Keyword match|src/components/Wizard.jsx:19|Pending|
|NX-163|Anti-skid tiles|Keyword match|src/catalog/items.js:106|Pending|
|NX-164|Anti-termite spec|Keyword match|src/catalog/next50.js:33|Pending|
|NX-165|Roof gutters|Implemented (catalogue/data entry)|src/catalog/desi2.js:38|Pending|
|NX-166|Cool roof tiles|Keyword match|src/utils/upgrades.js:10|Pending|
|NX-167|Laterite cladding|Keyword match|src/catalog/items.js:105|Pending|
|NX-168|Fibre cement boards|Implemented (catalogue/data entry)|src/catalog/items.js|Pending|
|NX-169|Micro-cement walls|Keyword match|src/catalog/items.js:105|Pending|
|NX-170|HPL cladding|Implemented (catalogue/data entry)|src/catalog/items.js|Pending|
|NX-171|Terracotta shingles|Keyword match|src/catalog/desi2.js:12|Pending|
|NX-172|Waterproof membrane marker|Keyword match|src/catalog/backlog.js:31|Pending|
|NX-173|Powder-coated aluminium|Keyword match|src/catalog/next50.js:32|Pending|
|NX-174|Lime-wash texture|Keyword match|src/catalog/items.js:105|Pending|
|NX-175|SS 304 hardware|Keyword match|src/catalog/next50.js:32|Pending|
|NX-176|Tinted glass|Keyword match|src/catalog/next50.js:32|Pending|
|NX-177|Polycarbonate sheds|Keyword match|src/catalog/next50.js:32|Pending|
|NX-178|Countertop sealant|Keyword match|src/utils/upgrades.js:11|Pending|
|NX-179|Expansion joint grout|Keyword match|src/catalog/next50.js:37|Pending|
|NX-180|Damp-proof course marker|Implemented (catalogue/data entry)|src/catalog/next50.js:24|Data only|
|NX-181|Lighting scenes|Implemented (catalogue/data entry)|src/components/3d/Scene.jsx:24|Pending|
|NX-182|Magnetic track lights|Implemented (catalogue/data entry)|src/catalog/desi.js:42|Add/load only|
|NX-183|Cove LED strips|Implemented (catalogue/data entry)|src/catalog/desi2.js:39|Pending|
|NX-184|Fluted wall panels|Implemented (catalogue/data entry)|src/catalog/desi2.js:40|Pending|
|NX-185|Cane furniture accents|Implemented (catalogue/data entry)|src/catalog/desi2.js:41|Pending|
|NX-186|Floor baithak|Implemented (catalogue/data entry)|src/catalog/desi.js:43|Add/load only|
|NX-187|2D and 3D sync|Keyword match|src/components/2d/Drafter.jsx:161|Pending|
|NX-188|Wall cutting engine|Keyword match|src/components/3d/Scene.jsx|Pending|
|NX-189|Surface snapping|Keyword match|src/store/useHome.js:13|Pending|
|NX-190|Material swapping|Keyword match|src/catalog/backlog.js:51|Pending|
|NX-191|Draco loading|Keyword match|src/components/3d/Scene.jsx:50|Pending|
|NX-192|INR BOM export|Keyword match|src/main.jsx:149|Pending|
|NX-193|WhatsApp summary card|Keyword match|src/components/India.jsx:22|Pending|
|NX-194|Client view link|Keyword match|src/components/Backlog.jsx:66|Pending|
|NX-195|Eye-level walkthrough|Keyword match|src/catalog/signature.js:293|Pending|
|NX-196|Undo and redo history|Keyword match|src/components/Extras.jsx:8|Pending|
|NX-197|Offline local save|Keyword match|src/components/India.jsx:11|Pending|
|NX-198|Multi-language UI|Keyword match|src/utils/i18n.js|Pending|
|NX-199|AR viewer|Keyword match|src/utils/ar.js:2|Pending|
|NX-200|Contractor blueprint mode|Keyword match|src/components/2d/Plan.jsx:85|Pending|

## PR

|ID|Requirement|Code status|Where|Test coverage|
|-|-|-|-|-|
|PR-001|Efflorescence salt treatment|Implemented (catalogue/data entry)|src/catalog/prereno.js (entry by category and order)|Behaviour|
|PR-002|Rising damp DPC injection|Implemented (catalogue/data entry)|src/catalog/prereno.js (entry by category and order)|Data only|
|PR-003|Facade hairline crack grouting|Implemented (catalogue/data entry)|src/catalog/prereno.js (entry by category and order)|Data only|
|PR-004|Bathroom slab leak moisture audit|Implemented (catalogue/data entry)|src/catalog/prereno.js (entry by category and order)|Data only|
|PR-005|Overhead tank seepage fix|Implemented (catalogue/data entry)|src/catalog/prereno.js (entry by category and order)|Data only|
|PR-006|Parapet expansion joint sealing|Implemented (catalogue/data entry)|src/catalog/prereno.js (entry by category and order)|Data only|
|PR-007|Window sill waterproofing|Implemented (catalogue/data entry)|src/catalog/prereno.js (entry by category and order)|Data only|
|PR-008|Exterior waterproof coating|Implemented (catalogue/data entry)|src/catalog/prereno.js (entry by category and order)|Data only|
|PR-009|Shared wall moisture check|Implemented (catalogue/data entry)|src/catalog/prereno.js (entry by category and order)|Data only|
|PR-010|Terrace slope and ponding fix|Implemented (catalogue/data entry)|src/catalog/prereno.js (entry by category and order)|Data only|
|PR-011|Duct shaft leak inspection|Implemented (catalogue/data entry)|src/catalog/prereno.js (entry by category and order)|Data only|
|PR-012|Chhajja top waterproofing|Implemented (catalogue/data entry)|src/catalog/prereno.js (entry by category and order)|Data only|
|PR-013|Ceiling stain patch and primer|Implemented (catalogue/data entry)|src/catalog/prereno.js (entry by category and order)|Data only|
|PR-014|Basement negative-side waterproofing|Implemented (catalogue/data entry)|src/catalog/prereno.js (entry by category and order)|Data only|
|PR-015|Epoxy re-grouting of tiles|Implemented (catalogue/data entry)|src/catalog/prereno.js (entry by category and order)|Data only|
|PR-016|PU injection for active leaks|Implemented (catalogue/data entry)|src/catalog/prereno.js (entry by category and order)|Data only|
|PR-017|Planter box waterproofing|Implemented (catalogue/data entry)|src/catalog/prereno.js (entry by category and order)|Data only|
|PR-018|Rainwater downpipe repair|Implemented (catalogue/data entry)|src/catalog/prereno.js (entry by category and order)|Data only|
|PR-019|Skirting level seepage sealing|Implemented (catalogue/data entry)|src/catalog/prereno.js (entry by category and order)|Data only|
|PR-020|Monsoon seepage thermal audit|Implemented (catalogue/data entry)|src/catalog/prereno.js (entry by category and order)|Data only|
|PR-021|GI pipe replacement with CPVC/PEX|Implemented (catalogue/data entry)|src/catalog/prereno.js (entry by category and order)|Data only|
|PR-022|Hydrostatic pressure test of water lines|Implemented (catalogue/data entry)|src/catalog/prereno.js (entry by category and order)|Data only|
|PR-023|Floor trap replacement|Implemented (catalogue/data entry)|src/catalog/prereno.js (entry by category and order)|Data only|
|PR-024|Main shut-off valve audit|Implemented (catalogue/data entry)|src/catalog/prereno.js (entry by category and order)|Data only|
|PR-025|Drain slope 1:40 verification|Implemented (catalogue/data entry)|src/catalog/prereno.js (entry by category and order)|Data only|
|PR-026|Geyser relief valve routing|Implemented (catalogue/data entry)|src/catalog/prereno.js (entry by category and order)|Data only|
|PR-027|Kitchen sink drain inspection|Implemented (catalogue/data entry)|src/catalog/prereno.js (entry by category and order)|Data only|
|PR-028|Borewell and municipal line separation|Implemented (catalogue/data entry)|src/catalog/prereno.js (entry by category and order)|Data only|
|PR-029|Concealed flush tank leak test|Implemented (catalogue/data entry)|src/catalog/prereno.js (entry by category and order)|Data only|
|PR-030|Booster pump pipe strength check|Implemented (catalogue/data entry)|src/catalog/prereno.js (entry by category and order)|Data only|
|PR-031|Sewer vent stack clearing|Implemented (catalogue/data entry)|src/catalog/prereno.js (entry by category and order)|Data only|
|PR-032|Wall-hung WC bracket load test|Implemented (catalogue/data entry)|src/catalog/prereno.js (entry by category and order)|Data only|
|PR-033|Exposed CPVC UV protection|Implemented (catalogue/data entry)|src/catalog/prereno.js (entry by category and order)|Data only|
|PR-034|Angle cock and hose replacement|Implemented (catalogue/data entry)|src/catalog/prereno.js (entry by category and order)|Data only|
|PR-035|Air release valve fitting|Implemented (catalogue/data entry)|src/catalog/prereno.js (entry by category and order)|Data only|
|PR-036|Kitchen grease trap|Implemented (catalogue/data entry)|src/catalog/prereno.js (entry by category and order)|Data only|
|PR-037|Submersible pump panel service|Implemented (catalogue/data entry)|src/catalog/prereno.js (entry by category and order)|Data only|
|PR-038|Washing machine tap and outlet|Implemented (catalogue/data entry)|src/catalog/prereno.js (entry by category and order)|Data only|
|PR-039|PEX manifold inspection|Implemented (catalogue/data entry)|src/catalog/prereno.js (entry by category and order)|Data only|
|PR-040|Acoustic wrap on waste stacks|Implemented (catalogue/data entry)|src/catalog/prereno.js (entry by category and order)|Data only|
|PR-041|Aluminium to copper rewiring|Implemented (catalogue/data entry)|src/catalog/prereno.js (entry by category and order)|Data only|
|PR-042|Earth pit resistance test|Implemented (catalogue/data entry)|src/catalog/prereno.js (entry by category and order)|Data only|
|PR-043|RCCB 30mA fitting and trip test|Implemented (catalogue/data entry)|src/catalog/prereno.js (entry by category and order)|Data only|
|PR-044|Sanctioned load capacity audit|Implemented (catalogue/data entry)|src/catalog/prereno.js (entry by category and order)|Data only|
|PR-045|MCB phase balancing|Implemented (catalogue/data entry)|src/catalog/prereno.js (entry by category and order)|Data only|
|PR-046|Concealed conduit clearing|Implemented (catalogue/data entry)|src/catalog/prereno.js (entry by category and order)|Data only|
|PR-047|16A sockets for AC and geyser|Implemented (catalogue/data entry)|src/catalog/prereno.js (entry by category and order)|Data only|
|PR-048|Neutral-earth voltage test|Implemented (catalogue/data entry)|src/catalog/prereno.js (entry by category and order)|Data only|
|PR-049|Rusted switch box replacement|Implemented (catalogue/data entry)|src/catalog/prereno.js (entry by category and order)|Data only|
|PR-050|Distribution board upgrade|Implemented (catalogue/data entry)|src/catalog/prereno.js (entry by category and order)|Data only|
|PR-051|Inverter circuit isolation|Implemented (catalogue/data entry)|src/catalog/prereno.js (entry by category and order)|Data only|
|PR-052|Conduits above false ceiling|Implemented (catalogue/data entry)|src/catalog/prereno.js (entry by category and order)|Data only|
|PR-053|Bathroom socket IP44 rating|Implemented (catalogue/data entry)|src/catalog/prereno.js (entry by category and order)|Data only|
|PR-054|Hob and chimney power points|Implemented (catalogue/data entry)|src/catalog/prereno.js (entry by category and order)|Data only|
|PR-055|Neutral wire at switch boxes|Implemented (catalogue/data entry)|src/catalog/prereno.js (entry by category and order)|Data only|
|PR-056|Surge protection device|Implemented (catalogue/data entry)|src/catalog/prereno.js (entry by category and order)|Data only|
|PR-057|Sub-main wire gauge check|Implemented (catalogue/data entry)|src/catalog/prereno.js (entry by category and order)|Data only|
|PR-058|Insulation resistance test|Implemented (catalogue/data entry)|src/catalog/prereno.js (entry by category and order)|Data only|
|PR-059|EV charger dedicated line|Implemented (catalogue/data entry)|src/catalog/prereno.js (entry by category and order)|Data only|
|PR-060|Video door phone wiring|Implemented (catalogue/data entry)|src/catalog/prereno.js (entry by category and order)|Data only|
|PR-061|Column/beam spalling repair|Implemented (catalogue/data entry)|src/catalog/prereno.js (entry by category and order)|Data only|
|PR-062|Rebar anti-rust treatment|Implemented (catalogue/data entry)|src/catalog/prereno.js (entry by category and order)|Data only|
|PR-063|Structural crack epoxy grouting|Implemented (catalogue/data entry)|src/catalog/prereno.js (entry by category and order)|Data only|
|PR-064|Load-bearing wall engineer audit|Implemented (catalogue/data entry)|src/catalog/prereno.js (entry by category and order)|Data only|
|PR-065|Lintel crack helical bar repair|Implemented (catalogue/data entry)|src/catalog/prereno.js (entry by category and order)|Data only|
|PR-066|Balcony cantilever inspection|Implemented (catalogue/data entry)|src/catalog/prereno.js (entry by category and order)|Data only|
|PR-067|Floor slab load capacity check|Implemented (catalogue/data entry)|src/catalog/prereno.js (entry by category and order)|Data only|
|PR-068|Mortar joint repointing|Implemented (catalogue/data entry)|src/catalog/prereno.js (entry by category and order)|Data only|
|PR-069|Parapet stability test|Implemented (catalogue/data entry)|src/catalog/prereno.js (entry by category and order)|Data only|
|PR-070|Chhajja support anchoring|Implemented (catalogue/data entry)|src/catalog/prereno.js (entry by category and order)|Data only|
|PR-071|Staircase settlement audit|Implemented (catalogue/data entry)|src/catalog/prereno.js (entry by category and order)|Data only|
|PR-072|Tank support slab inspection|Implemented (catalogue/data entry)|src/catalog/prereno.js (entry by category and order)|Data only|
|PR-073|Infill to column crack repair|Implemented (catalogue/data entry)|src/catalog/prereno.js (entry by category and order)|Data only|
|PR-074|Column jacketing|Implemented (catalogue/data entry)|src/catalog/prereno.js (entry by category and order)|Data only|
|PR-075|Basement crack PU sealing|Implemented (catalogue/data entry)|src/catalog/prereno.js (entry by category and order)|Data only|
|PR-076|Loose ceiling plaster removal|Implemented (catalogue/data entry)|src/catalog/prereno.js (entry by category and order)|Data only|
|PR-077|Lift shaft dampness check|Implemented (catalogue/data entry)|src/catalog/prereno.js (entry by category and order)|Data only|
|PR-078|Expansion joint cover plate|Implemented (catalogue/data entry)|src/catalog/prereno.js (entry by category and order)|Data only|
|PR-079|Settlement crack monitoring|Implemented (catalogue/data entry)|src/catalog/prereno.js (entry by category and order)|Data only|
|PR-080|Honeycomb concrete void repair|Implemented (catalogue/data entry)|src/catalog/prereno.js (entry by category and order)|Data only|
|PR-081|Hollow plaster chipping|Implemented (catalogue/data entry)|src/catalog/prereno.js (entry by category and order)|Data only|
|PR-082|Wall plumb and level correction|Implemented (catalogue/data entry)|src/catalog/prereno.js (entry by category and order)|Data only|
|PR-083|Old paint stripping|Implemented (catalogue/data entry)|src/catalog/prereno.js (entry by category and order)|Data only|
|PR-084|Bonding agent before gypsum|Implemented (catalogue/data entry)|src/catalog/prereno.js (entry by category and order)|Data only|
|PR-085|Anti-fungal wall wash|Implemented (catalogue/data entry)|src/catalog/prereno.js (entry by category and order)|Data only|
|PR-086|Fibreglass mesh over chases|Implemented (catalogue/data entry)|src/catalog/prereno.js (entry by category and order)|Data only|
|PR-087|Efflorescence-resistant primer|Implemented (catalogue/data entry)|src/catalog/prereno.js (entry by category and order)|Data only|
|PR-088|Two-coat putty and sanding|Implemented (catalogue/data entry)|src/catalog/prereno.js (entry by category and order)|Data only|
|PR-089|Sealer over fresh gypsum|Implemented (catalogue/data entry)|src/catalog/prereno.js (entry by category and order)|Data only|
|PR-090|Stain blocker coat|Implemented (catalogue/data entry)|src/catalog/prereno.js (entry by category and order)|Data only|
|PR-091|Hacking for dado tiles|Implemented (catalogue/data entry)|src/catalog/prereno.js (entry by category and order)|Data only|
|PR-092|Corner beads|Implemented (catalogue/data entry)|src/catalog/prereno.js (entry by category and order)|Data only|
|PR-093|Plaster moisture test below 8%|Implemented (catalogue/data entry)|src/catalog/prereno.js (entry by category and order)|Data only|
|PR-094|Skirting chasing in plaster|Implemented (catalogue/data entry)|src/catalog/prereno.js (entry by category and order)|Data only|
|PR-095|Textured paint smoothing|Implemented (catalogue/data entry)|src/catalog/prereno.js (entry by category and order)|Data only|
|PR-096|Lime plaster neutralising wash|Implemented (catalogue/data entry)|src/catalog/prereno.js (entry by category and order)|Data only|
|PR-097|Wallpaper and glue removal|Implemented (catalogue/data entry)|src/catalog/prereno.js (entry by category and order)|Data only|
|PR-098|Anti-microbial acoustic wall prep|Implemented (catalogue/data entry)|src/catalog/prereno.js (entry by category and order)|Data only|
|PR-099|Exterior silane primer|Implemented (catalogue/data entry)|src/catalog/prereno.js (entry by category and order)|Data only|
|PR-100|Ceiling crack V-groove and fill|Implemented (catalogue/data entry)|src/catalog/prereno.js (entry by category and order)|Data only|
|PR-101|Door frame termite audit|Implemented (catalogue/data entry)|src/catalog/prereno.js (entry by category and order)|Data only|
|PR-102|Window perimeter silicone seal|Implemented (catalogue/data entry)|src/catalog/prereno.js (entry by category and order)|Data only|
|PR-103|Window squareness check|Implemented (catalogue/data entry)|src/catalog/prereno.js (entry by category and order)|Data only|
|PR-104|Main door holdfast check|Implemented (catalogue/data entry)|src/catalog/prereno.js (entry by category and order)|Data only|
|PR-105|Drip mould cutting|Implemented (catalogue/data entry)|src/catalog/prereno.js (entry by category and order)|Data only|
|PR-106|Sliding track weep hole clearing|Implemented (catalogue/data entry)|src/catalog/prereno.js (entry by category and order)|Data only|
|PR-107|Window grill anti-rust coating|Implemented (catalogue/data entry)|src/catalog/prereno.js (entry by category and order)|Data only|
|PR-108|Balcony door sill barrier|Implemented (catalogue/data entry)|src/catalog/prereno.js (entry by category and order)|Data only|
|PR-109|Door rebate compatibility check|Implemented (catalogue/data entry)|src/catalog/prereno.js (entry by category and order)|Data only|
|PR-110|Window gasket replacement|Implemented (catalogue/data entry)|src/catalog/prereno.js (entry by category and order)|Data only|
|PR-111|Safety door frame grouting|Implemented (catalogue/data entry)|src/catalog/prereno.js (entry by category and order)|Data only|
|PR-112|Ventilator louver servicing|Implemented (catalogue/data entry)|src/catalog/prereno.js (entry by category and order)|Data only|
|PR-113|Exterior blind anchor pull test|Implemented (catalogue/data entry)|src/catalog/prereno.js (entry by category and order)|Data only|
|PR-114|Threshold stone leveling|Implemented (catalogue/data entry)|src/catalog/prereno.js (entry by category and order)|Data only|
|PR-115|Warped sash repair|Implemented (catalogue/data entry)|src/catalog/prereno.js (entry by category and order)|Data only|
|PR-116|Mosquito track alignment|Implemented (catalogue/data entry)|src/catalog/prereno.js (entry by category and order)|Data only|
|PR-117|Chhajja concrete spalling repair|Implemented (catalogue/data entry)|src/catalog/prereno.js (entry by category and order)|Data only|
|PR-118|Architrave wall truing|Implemented (catalogue/data entry)|src/catalog/prereno.js (entry by category and order)|Data only|
|PR-119|Fire door anchor check|Implemented (catalogue/data entry)|src/catalog/prereno.js (entry by category and order)|Data only|
|PR-120|French door hinge reinforcement|Implemented (catalogue/data entry)|src/catalog/prereno.js (entry by category and order)|Data only|
|PR-121|Floor level laser audit|Implemented (catalogue/data entry)|src/catalog/prereno.js (entry by category and order)|Data only|
|PR-122|Old tile demolition|Implemented (catalogue/data entry)|src/catalog/prereno.js (entry by category and order)|Data only|
|PR-123|Wet area coba or membrane|Implemented (catalogue/data entry)|src/catalog/prereno.js (entry by category and order)|Data only|
|PR-124|Sunken slab 48-hour flood test|Implemented (catalogue/data entry)|src/catalog/prereno.js (entry by category and order)|Data only|
|PR-125|Hollow tile sounding|Implemented (catalogue/data entry)|src/catalog/prereno.js (entry by category and order)|Data only|
|PR-126|Balcony waterproofing membrane|Implemented (catalogue/data entry)|src/catalog/prereno.js (entry by category and order)|Data only|
|PR-127|Tile-over-tile bonding prep|Implemented (catalogue/data entry)|src/catalog/prereno.js (entry by category and order)|Data only|
|PR-128|Marble underside sealing|Implemented (catalogue/data entry)|src/catalog/prereno.js (entry by category and order)|Data only|
|PR-129|Large tile spacer alignment|Implemented (catalogue/data entry)|src/catalog/prereno.js (entry by category and order)|Data only|
|PR-130|Self-levelling underlayment|Implemented (catalogue/data entry)|src/catalog/prereno.js (entry by category and order)|Data only|
|PR-131|Floor chasing and backfill|Implemented (catalogue/data entry)|src/catalog/prereno.js (entry by category and order)|Data only|
|PR-132|Underlay surface cleaning|Implemented (catalogue/data entry)|src/catalog/prereno.js (entry by category and order)|Data only|
|PR-133|Granite threshold leveling|Implemented (catalogue/data entry)|src/catalog/prereno.js (entry by category and order)|Data only|
|PR-134|Terrazzo grinding and sealing|Implemented (catalogue/data entry)|src/catalog/prereno.js (entry by category and order)|Data only|
|PR-135|Vapour barrier under wood|Implemented (catalogue/data entry)|src/catalog/prereno.js (entry by category and order)|Data only|
|PR-136|Slab dehumidification|Implemented (catalogue/data entry)|src/catalog/prereno.js (entry by category and order)|Data only|
|PR-137|Skirting recess cutting|Implemented (catalogue/data entry)|src/catalog/prereno.js (entry by category and order)|Data only|
|PR-138|Floor drain collar sealing|Implemented (catalogue/data entry)|src/catalog/prereno.js (entry by category and order)|Data only|
|PR-139|Slab check for heavy stone|Implemented (catalogue/data entry)|src/catalog/prereno.js (entry by category and order)|Data only|
|PR-140|Floor heating conduit prep|Implemented (catalogue/data entry)|src/catalog/prereno.js (entry by category and order)|Data only|
|PR-141|Anti-termite soil injection|Implemented (catalogue/data entry)|src/catalog/prereno.js (entry by category and order)|Data only|
|PR-142|Termite mud tube removal|Implemented (catalogue/data entry)|src/catalog/prereno.js (entry by category and order)|Data only|
|PR-143|Woodwork beetle inspection|Implemented (catalogue/data entry)|src/catalog/prereno.js (entry by category and order)|Data only|
|PR-144|Termiticide on joinery backs|Implemented (catalogue/data entry)|src/catalog/prereno.js (entry by category and order)|Data only|
|PR-145|Borer fumigation|Implemented (catalogue/data entry)|src/catalog/prereno.js (entry by category and order)|Data only|
|PR-146|Drain trap mesh|Implemented (catalogue/data entry)|src/catalog/prereno.js (entry by category and order)|Data only|
|PR-147|Rodent mesh on openings|Implemented (catalogue/data entry)|src/catalog/prereno.js (entry by category and order)|Data only|
|PR-148|Bird spikes|Implemented (catalogue/data entry)|src/catalog/prereno.js (entry by category and order)|Data only|
|PR-149|Bird netting|Implemented (catalogue/data entry)|src/catalog/prereno.js (entry by category and order)|Data only|
|PR-150|Mould sterilisation|Implemented (catalogue/data entry)|src/catalog/prereno.js (entry by category and order)|Data only|
|PR-151|Wasp hive removal and sealing|Implemented (catalogue/data entry)|src/catalog/prereno.js (entry by category and order)|Data only|
|PR-152|Mosquito mesh door repair|Implemented (catalogue/data entry)|src/catalog/prereno.js (entry by category and order)|Data only|
|PR-153|Timber moisture below 12%|Implemented (catalogue/data entry)|src/catalog/prereno.js (entry by category and order)|Data only|
|PR-154|Void and under-stair pest check|Implemented (catalogue/data entry)|src/catalog/prereno.js (entry by category and order)|Data only|
|PR-155|Garbage chute disinfection|Implemented (catalogue/data entry)|src/catalog/prereno.js (entry by category and order)|Data only|
|PR-156|Sewer non-return flap|Implemented (catalogue/data entry)|src/catalog/prereno.js (entry by category and order)|Data only|
|PR-157|Anti-pest coat in sink cabinet|Implemented (catalogue/data entry)|src/catalog/prereno.js (entry by category and order)|Data only|
|PR-158|Plywood borate treatment|Implemented (catalogue/data entry)|src/catalog/prereno.js (entry by category and order)|Data only|
|PR-159|Attic bat and pest clearing|Implemented (catalogue/data entry)|src/catalog/prereno.js (entry by category and order)|Data only|
|PR-160|WC pan gasket sealing|Implemented (catalogue/data entry)|src/catalog/prereno.js (entry by category and order)|Data only|
|PR-161|Rebar scan before core cutting|Implemented (catalogue/data entry)|src/catalog/prereno.js (entry by category and order)|Data only|
|PR-162|Props for wall demolition|Implemented (catalogue/data entry)|src/catalog/prereno.js (entry by category and order)|Data only|
|PR-163|Controlled wall chasing|Implemented (catalogue/data entry)|src/catalog/prereno.js (entry by category and order)|Data only|
|PR-164|No shear wall or column cutting|Implemented (catalogue/data entry)|src/catalog/prereno.js (entry by category and order)|Data only|
|PR-165|Partition tooth bonding|Implemented (catalogue/data entry)|src/catalog/prereno.js (entry by category and order)|Data only|
|PR-166|Drywall track anchoring|Implemented (catalogue/data entry)|src/catalog/prereno.js (entry by category and order)|Data only|
|PR-167|Temporary lintel for wider opening|Implemented (catalogue/data entry)|src/catalog/prereno.js (entry by category and order)|Data only|
|PR-168|Kitchen window sill modification|Implemented (catalogue/data entry)|src/catalog/prereno.js (entry by category and order)|Data only|
|PR-169|Parapet raise to 1100 mm|Implemented (catalogue/data entry)|src/catalog/prereno.js (entry by category and order)|Data only|
|PR-170|Lightweight sunken slab backfill|Implemented (catalogue/data entry)|src/catalog/prereno.js (entry by category and order)|Data only|
|PR-171|Debris chute setup|Implemented (catalogue/data entry)|src/catalog/prereno.js (entry by category and order)|Data only|
|PR-172|AAC niche cutting|Implemented (catalogue/data entry)|src/catalog/prereno.js (entry by category and order)|Data only|
|PR-173|Ceiling hook anchoring|Implemented (catalogue/data entry)|src/catalog/prereno.js (entry by category and order)|Data only|
|PR-174|Core-hole puddle flange sleeve|Implemented (catalogue/data entry)|src/catalog/prereno.js (entry by category and order)|Data only|
|PR-175|Drywall ceiling joint mesh|Implemented (catalogue/data entry)|src/catalog/prereno.js (entry by category and order)|Data only|
|PR-176|Handrail anchor blocks|Implemented (catalogue/data entry)|src/catalog/prereno.js (entry by category and order)|Data only|
|PR-177|Kitchen pass-through opening|Implemented (catalogue/data entry)|src/catalog/prereno.js (entry by category and order)|Data only|
|PR-178|Stone counter steel brackets|Implemented (catalogue/data entry)|src/catalog/prereno.js (entry by category and order)|Data only|
|PR-179|Bathroom door sill raising|Implemented (catalogue/data entry)|src/catalog/prereno.js (entry by category and order)|Data only|
|PR-180|Mesh over brick-concrete joints|Implemented (catalogue/data entry)|src/catalog/prereno.js (entry by category and order)|Data only|
|PR-181|AC copper pipe nitrogen test|Implemented (catalogue/data entry)|src/catalog/prereno.js (entry by category and order)|Data only|
|PR-182|AC drain slope test|Implemented (catalogue/data entry)|src/catalog/prereno.js (entry by category and order)|Data only|
|PR-183|Chimney duct core cut|Implemented (catalogue/data entry)|src/catalog/prereno.js (entry by category and order)|Data only|
|PR-184|PNG gas leak audit|Implemented (catalogue/data entry)|src/catalog/prereno.js (entry by category and order)|Data only|
|PR-185|Gas isolation valve access|Implemented (catalogue/data entry)|src/catalog/prereno.js (entry by category and order)|Data only|
|PR-186|Bathroom exhaust cutout|Implemented (catalogue/data entry)|src/catalog/prereno.js (entry by category and order)|Data only|
|PR-187|AC outdoor bracket load test|Implemented (catalogue/data entry)|src/catalog/prereno.js (entry by category and order)|Data only|
|PR-188|ERV duct prep|Implemented (catalogue/data entry)|src/catalog/prereno.js (entry by category and order)|Data only|
|PR-189|Gas cylinder cage line check|Implemented (catalogue/data entry)|src/catalog/prereno.js (entry by category and order)|Data only|
|PR-190|AC pipe insulation|Implemented (catalogue/data entry)|src/catalog/prereno.js (entry by category and order)|Data only|
|PR-191|Chimney non-return flap|Implemented (catalogue/data entry)|src/catalog/prereno.js (entry by category and order)|Data only|
|PR-192|Ducted AC grille framing|Implemented (catalogue/data entry)|src/catalog/prereno.js (entry by category and order)|Data only|
|PR-193|Door undercut for return air|Implemented (catalogue/data entry)|src/catalog/prereno.js (entry by category and order)|Data only|
|PR-194|Fan hook load test|Implemented (catalogue/data entry)|src/catalog/prereno.js (entry by category and order)|Data only|
|PR-195|Gas geyser exhaust venting|Implemented (catalogue/data entry)|src/catalog/prereno.js (entry by category and order)|Data only|
|PR-196|Duct fan access hatch|Implemented (catalogue/data entry)|src/catalog/prereno.js (entry by category and order)|Data only|
|PR-197|AC drain pipe insulation|Implemented (catalogue/data entry)|src/catalog/prereno.js (entry by category and order)|Data only|
|PR-198|Air purifier point and niche|Implemented (catalogue/data entry)|src/catalog/prereno.js (entry by category and order)|Data only|
|PR-199|Chimney socket height check|Implemented (catalogue/data entry)|src/catalog/prereno.js (entry by category and order)|Data only|
|PR-200|AC compressor isolation pads|Implemented (catalogue/data entry)|src/catalog/prereno.js (entry by category and order)|Data only|
