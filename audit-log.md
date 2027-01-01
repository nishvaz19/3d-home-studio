# Latest audit log

## Scope

Engineering coordination pass across roof geometry/drainage, MEP room topology and preliminary sizing, foundation structural inputs, surveyed utility coordination, contractor bids and revision-controlled awards.

## Implementation reviewed

- Roof: derived 3D ridge centre-lines, hip lines, eave edges, valley/shared-edge candidates, metal flashing strips, gutter channels and downpipe geometry, plus roof-plan overlays and rational-method runoff estimates from explicit rainfall intensity and runoff coefficient inputs.
- MEP: room-tagged points, network branch/isolated-point reporting, preliminary single-phase conductor selection and velocity-based water-bore sizing.
- Foundation: editable grid-node service axial loads, preliminary bearing-pressure screening, beam records, pile-cap validation and raft-zone records.
- Survey / utilities: local grid transform, CRS and vertical datum labels, waypoint Easting/Northing exports, invert sequences, segment gradients and 3D service-envelope clearance warnings.
- Procurement: common-BOQ contractor bid entry, taxes/contingency, explicit per-line exclusions and missing-price visibility, complete-scope bid ranking, named approver and saved-revision-linked proposed award.
- Handover: roof geometry/runoff/details, survey coordinates, utility inverts, foundation inputs/elements, MEP room/sizing and contractor comparison CSVs.

## Verification evidence

- Focused command: `node --test tests/engineering-marvel.test.js tests/roof-zones-routes.test.js tests/mep.test.js tests/revisions.test.js tests/handover.test.js tests/model-audit.test.js`
- Result: **28 passed, 0 failed**.
- Static syntax check: TypeScript transpile of **83 JavaScript/JSX files**, **0 diagnostics**.
- Full Vite build and browser/Codespaces acceptance: **not run** in this environment.
- Acceptance matrix: **250 scenarios remain Not run**; no scenario is marked Pass without end-to-end evidence.

## Open engineering limits

The new calculations are preliminary coordination aids, not certified structural, geotechnical, electrical, hydraulic, survey or code-compliance design. Roof junctions are coordination geometry and detail records, not fabrication-ready flashing solids or verified gutter/downpipe hydraulics. MEP sizing omits installation-specific derating, fault protection, full voltage-drop and hydraulic network pressure-loss checks. Foundation inputs do not calculate load paths, settlement or reinforcement. Survey transforms depend on verified control and datums. Bid ranking is not contractor due diligence or an automatic award recommendation.

Checkpoint 26: automated 75/75 pass; checklist 3 Pass, 14 Partial; owner reports Codespaces and phone tests passed on checkpoint 23.
