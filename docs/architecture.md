# Architecture

## Product shape

3D Home Studio is a browser-based residential design workspace. The active project model is the source of truth for 3D geometry, room and opening data, 2D plan projection, presentation views and indicative pricing. The application is a design-development tool, not certified CAD/BIM or a construction-document system.

## Application layers

- **Presentation:** React/Vite workspace, 3D scene, 2D plan, design gallery, Mini-Drafter, estimate and RFQ panels.
- **Project/domain state:** walls, floors, rooms, openings, furniture/catalogue items, roof configuration, site infrastructure, project metadata and revisions.
- **Geometry and projection:** shared model geometry feeds plan/elevation/section views. Drawing annotations are stored under `home.drafter.annotations` separately from source geometry; annotation edits must not mutate walls, openings or catalogue items. The plan editor supports independent coordinate-based notes and pointer dragging; drag updates only the note's model-space anchor and never edits walls or placed objects.
- **Pricing:** `src/utils/pricing.js` is the shared price source for wizard, 3D price bar, bill and generated documents. Site-work pricing is part of the same estimate workflow. Rates are placeholders until configured.
- **Persistence and delivery:** standalone browser mode supports Vercel-style deployment; local full-stack mode uses the API and PostgreSQL when Docker/runtime services are available.

## Coordinated views

The floor plan and roof plan project active model geometry. Roof-zone engineering derives ridge/hip/eave coordination lines, flashing-detail records, slope areas and preliminary rational-method runoff from user-entered rainfall intensity and runoff coefficient. It does not yet produce fabrication-ready flashing folds, gutter gradients or verified downpipe capacities. Elevations project active-floor wall/opening geometry. Cross-sections expose wall intersections and floor datum; preliminary footings can be shown when enabled. The A–A/B–B marker direction and cut position are editable. Explicit MEP point links are persisted under `home.mep.connections`; only same-system endpoint pairs are accepted, and the plan/schedule show direct or orthogonal schematic routes and routed length. Points can carry explicit room IDs. Graph summaries expose branches, isolated points and connected components. Preliminary electrical conductor and water-bore estimators use explicit user inputs, but do not replace detailed circuit protection, derating, voltage-drop or hydraulic network calculations. The current print-set action assembles a floor plan, roof plan, four facade elevations and two section sheets. Named snapshots are stored in project state and compare indicative estimate deltas plus added/removed/changed summaries for walls, openings, placed items, annotations, MEP links and major configuration groups. Contractor bids are normalized against the same bill of quantities with exclusions and missing rates exposed; proposed awards require a named approver and saved revision ID. A self-contained HTML handover bundles the current eight drawing sheets, project JSON, schedules, indicative quote and model coordination findings. A3/A1 portrait and landscape settings are supported. Roof profiles follow roof-on/roof-off inspection state and the parametric roof envelope. Complex roof meshes, curved geometry, full stair detailing and reinforcement schedules are not fully represented as construction sections. Underground infrastructure remains a coordination model rather than a fully surveyed buried-services BIM network. Local survey-grid transforms, route waypoint coordinates, invert-level sequences, gradients and 3D service-clearance envelopes are stored and exported, but the entered CRS/datum/control must be verified by a surveyor.

## Workspace navigation

The Workspace landing point exposes four primary areas:

1. **Design & Roof** — model, floors, roof profile, terrace and outdoor features.
2. **Draft & Print** — plan, elevations, sections, layers, title blocks, scales and exports.
3. **Engineer & Services** — preliminary foundations, tanks, wastewater and utility routes.
4. **Estimate & RFQ** — itemised indicative costs, alternatives and contractor package.

All four areas operate on the same project state. Roof-on restores the roof; roof-off hides the roof while retaining walls; sectional cutaway additionally opens selected walls for interior inspection.

## Security and access

Use the existing server-side authentication, customer access-code and role checks for server-backed workflows. Do not treat hidden UI controls as authorization. Customer/server workflows should create customers and assign generated access codes through the admin interface. Development credentials must be changed before sharing or deployment.

## Engineering boundaries and safety

- Room detection requires connected wall endpoints forming closed loops; gaps, overlaps and duplicate edges can prevent detection.
- Current dimensions include individual wall/opening dimensions and overall footprint dimensions. Independent draggable text annotations, project title metadata, opening/wall schedules and measured/fallback utility route schedules are supported; professional editable chained dimensions remain incomplete.
- Visibility layers classify and show model objects; they do not design or certify electrical circuits, plumbing, HVAC or structural load paths.
- The lightweight model audit flags duplicate/zero-length walls, unjoined endpoints, orphaned openings and invalid opening dimensions. It does not repair geometry or establish engineering/code compliance. Foundation and underground utility inputs are preliminary RFQ allowances. Foundation concrete volumes use explicit assumptions (footing count, footing width/depth, strip perimeter, raft area or pile count/diameter/depth). Utility route waypoints may be entered as X,Z coordinate pairs; valid waypoint strings drive a schematic polyline and measured length. Invalid routes do not override a valid manual/perimeter allowance; the audit flags malformed routes and points outside the current model bounds. Without a route, the explicit length or perimeter-based fallback is used.
- Foundation grid nodes accept explicit service axial-load inputs and compare simplified bearing pressure with a user-entered allowable value. Beam, pile-cap and raft-zone records can be stored, but load take-down, soil/settlement analysis, structural capacity and reinforcement design are not implemented. Soil bearing, groundwater, flood/seismic conditions, footing sizing and retaining design require qualified local professionals.
- Utility invert gradients and 3D clearance envelopes are review aids only. Survey control, local utility standards, fire-water sizing, gas authority requirements, pipe hydraulic capacity, wastewater disposal and approvals require qualified local professionals.
- Contractor bid comparisons are arithmetic normalization against the current BOQ; they do not verify contractor credentials, scope quality, programme, insurance, technical compliance or legal procurement requirements.
- Printed scale must be checked at 100%/actual size with fit-to-page disabled and verified against a known dimension.
- Gallery imagery and concept models communicate design intent, not engineered or construction-ready BIM.

## Design system and visual assets

Signature designs and regional presets are defined in `src/catalog/signature.js`, with camera views in `src/catalog/views.js`. Catalogue shapes and placement rules live in `src/catalog/` and `src/utils/itemRules.js`. Visual references are in `public/designs/`; README screenshots are in `docs/screenshots/`. Treat supplied reference images as inspiration, and obtain permission before publishing third-party imagery.

## Key implementation files

| Concern | Primary location |
|---|---|
| Signature designs / presets | `src/catalog/signature.js` |
| Camera views | `src/catalog/views.js` |
| Shapes / regional catalogue | `src/catalog/shapes.js`, `src/catalog/desi.js`, `src/catalog/desiShapes.js` |
| Placement advice | `src/utils/itemRules.js` |
| Shared pricing | `src/utils/pricing.js` |
| Model integrity checks | `src/utils/modelAudit.js` |
| Named revisions, bid comparison and award records | `src/utils/revisions.js` |
| Roof geometry and runoff coordination | `src/utils/roofEngineering.js` |
| Utility survey, invert and clearance checks | `src/utils/utilityEngineering.js` |
| Foundation grid and structural input register | `src/utils/foundation.js` |
| MEP topology and preliminary sizing | `src/utils/mep.js` |
| Named project revisions | `src/utils/revisions.js` |
| Mini-Drafter and schedules | `src/components/2d/Drafter.jsx` |
| 3D scene | `src/components/3d/` |
| 2D plan | `src/components/2d/Plan.jsx` |
| Test suites | `tests/`, `tests/e2e/` |

## Test runner and surgical testing
`scripts/golden.sh` splits the suite into short chunks and records each in `test-baseline/status.tsv`, keyed by a
hash of app code, e2e helpers and config. After a change, earlier browser passes become "carried" (not run on this
code); unit, build and failures become pending. Modes:

    ./run-all.sh golden openings                      # pending chunks of one spec
    ./run-all.sh golden only "prereno" "wizard.spec.js 1/"   # named chunks, carried or pending
    ./run-all.sh golden start smoke backlog           # unit, build, about 10% of chunks
    ./run-all.sh golden status

Carried results are not proof for a release. Rules and priorities: `CLAUDE.md`.

Critical carried chunks (api, services) come before low-risk pending ones (catalogue adds): `./run-all.sh golden only "api" "services" "visual.spec.js 2/" "visual.spec.js 3/"`

After the critical chunks, take catalogue chunks with electrical, structural or water items first: `./run-all.sh golden only "visual.spec.js 4/" "partial2.spec.js 11/" "partial2.spec.js 12/" "regional.spec.js 13/"`

### New feature routine
New feature: write its spec (sign in first), then `bash scripts/feature-check.sh <spec> ["chunk" ...]`. It runs unit, build, the new spec and 4 critical chunks (default: propagation, api, services, wizard step 1). About 4 minutes; run it in your own terminal. Carried chunks are unverified until the release-day full run.
