# Project resume

**3D Home Studio — Design. Draft. Engineer. Estimate. Present.**

## Product baseline

A browser-based residential design workspace. One saved project model drives 3D design, floor plans, elevations, sections, preliminary engineering coordination, schedules, indicative pricing and contractor handover.

Primary workflows: **Design & Roof**, **Draft & Print**, **Engineer & Services**, **Estimate & RFQ**.

## Implemented engineering coordination

- **Roof:** mixed hip/gable/flat zones; derived 3D ridge, hip and eave members; valley/shared-edge candidates; flashing-detail strips; gutter/downpipe coordination geometry; editable downpipe positions; configurable rational-method runoff estimate using entered rainfall intensity and runoff coefficient. Junction candidates are not a substitute for engineered roof details or drainage design.
- **MEP:** direct/orthogonal schematic connections, network components/branches/isolated points, explicit room IDs, room schedule, indicative single-phase conductor selection and velocity-based water-bore estimate. These do not provide full circuit protection, cable derating, voltage-drop or hydraulic pressure-loss design.
- **Foundation:** named grid axes and editable grid-linked footing/pile objects; user-entered service axial loads and preliminary bearing-pressure screening; beam, pile-cap and raft-zone records with plan representation and handover schedules. No inferred column loads, soil/settlement calculations or reinforcement design.
- **Survey and underground utilities:** editable chambers and route depths; local project-to-survey grid transform; CRS and vertical datum labels; per-route invert sequences and gradient checks; 3D service-envelope clearance warnings; survey coordinate, invert and clash data included in handover. Survey control must be verified by a qualified surveyor.
- **Contractor procurement:** common-BOQ bid entry, line rates, taxes/contingency, missing prices and exclusions; complete-scope normalized ranking; proposed awards pinned to a saved design revision and named approver. This is not automated contractor due diligence or a signed procurement workflow.
- **Handover:** self-contained HTML with drawing sheets, project JSON, estimate and CSV schedules for roof geometry/runoff/details, survey coordinates, utility inverts, foundation inputs/elements, MEP room/sizing and contractor bid comparison.

## Core application and drafting

- Shared project state drives 3D model, Mini-Drafter plan/elevation/section projections and pricing.
- Mini-Drafter supports A3/A1 portrait/landscape, 1:50/1:75/1:100/1:125/1:200, SVG export, browser print/PDF, independent plan annotations, layer visibility and coordinated drawing-set export.
- Spiral stair geometry, railings, door/window frames and opening symbols are procedurally represented; detailed site-specific code review remains required.
- Named revisions capture snapshots and compare object-level changes and priced work deltas.

## Verification status

- Focused command: `node --test tests/engineering-marvel.test.js tests/roof-zones-routes.test.js tests/mep.test.js tests/revisions.test.js tests/handover.test.js tests/model-audit.test.js` — **28 passed, 0 failed**.
- Static TypeScript transpile syntax check — **83 JavaScript/JSX files, 0 diagnostics**.
- Full `npm test` — **93 passed, 7 test files blocked** by unavailable packages including `three`, `esbuild`, `zustand`, `jsdom` and PGlite.
- Full dependency-complete Vite build, browser visual tests and Codespaces acceptance have not been run.
- The 250-scenario acceptance matrix remains **Not run**. No scenario is marked Pass without end-to-end evidence.

## Engineering boundary / next validation

This is a design-development and preliminary coordination MVP, not a certified structural, geotechnical, electrical, hydraulic, survey or statutory-compliance package. Qualified local professionals must verify actual loads, soil, reinforcement, roof junctions, rainfall criteria, pipe/cable sizing, fault protection, pressure losses, utility separation, invert levels, disposal and approvals. Next validation is dependency-complete build plus visual and interaction checks in Codespaces, followed by the 250-scenario evidence-based acceptance run.
