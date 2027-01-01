# Sprint plan

Requirements and their build status are in `docs/requirements.md`. This file is the delivery plan. The 250-scenario acceptance audit is in `feature-checklist.md`.

## Where things stand (1 Jan 2027)

- Requirements: listed as built. "Built" or "Built, untested" does not mean accepted in a browser, and some items are only a box model or colour.
- Acceptance audit: 3 Pass, 15 Partial, 232 Not run. The sprint exit criteria below are therefore not yet met.
- Automated baseline: 76 chunks passed. Changes made after that run (pinch fix, activity log and diagnostics, quotation summary and grouped cost list) are outside it; only the unit tests and selected browser specs were run on them.
- Open defect: quotation PDF fails to print on the owner's setup. Not reproduced; the app now shows and logs the reason.

## Delivery objective

Raise 3D Home Studio from a capable concept modeller to a dependable, coordinated design-development and contractor-RFQ workspace. Preserve the existing React/Vite architecture and current local/Vercel workflows. Prefer surgical changes and reuse existing geometry, pricing and persistence patterns; avoid unnecessary infrastructure.

## Sprint 1 — Documentation and audit foundation

- Consolidate project documentation into `README.md`, `resume.md`, `docs/architecture.md`, `sprint-plan.md` and `feature-checklist.md`.
- Establish the 250-scenario catalogue as a traceable audit matrix with explicit status and evidence fields.
- Keep scenario language outcome-based and distinguish an interaction scenario from proof of implementation.
- Add the documentation cleanup script with safe preview and explicit apply mode.

**Exit criteria:** canonical documents exist; old duplicate documents are safely removable; all 250 audit scenarios are represented exactly once; no scenario is marked passed without evidence.

## Sprint 2 — Coordinated design and drafting

- Verify geometry-to-plan/elevation/section synchronisation after wall, opening, floor and roof edits.
- Improve room-loop diagnostics for gaps, overlaps, duplicate edges and unenclosed regions.
- Complete independent annotation editing without mutating 3D geometry. Coordinate-based plan notes with dragging on the plan are implemented; browser validation remains.
- Validate section markers/cut positions, editable project title, layer visibility, door/window/wall schedule CSV, roof plan and eight-sheet drawing-set export.
- Verify A3/A1 and supported scales with physical print checks; inspect exported SVG/PDF output.
- Improve roof projection and clearly label unsupported construction-detail projections.

**Exit criteria:** critical model-to-drawing scenarios pass with evidence; scale and sheet checks are recorded; known unsupported drawing features remain explicit.

## Sprint 3 — Engineering allowances, RFQ and release audit

- Validate preliminary foundation, tank, wastewater, rainwater/stormwater and utility inputs. Explicit footing/pile assumptions and waypoint-derived utility lengths are implemented; engineering verification remains required.
- Add utility/foundation clash warnings and service-route separation displays; current waypoint routing is schematic and does not yet enforce separation or gradients.
- Verify all model/site-work selections flow to itemised quote lines and named revision estimate deltas; complete object-level revision comparison and handover packaging.
- Validate configurable rates, tax/fee calculations, CSV/PDF exports and contractor RFQ package.
- Complete scenario audit; resolve critical failures and record deferred items.

**Exit criteria:** no critical cross-view or quote-sync failures; all critical scenarios have evidence; rates and engineering caveats are visible; release summary reports tested and untested coverage separately.

## Cross-sprint quality gates

| Gate | Acceptance rule |
|---|---|
| Discoverability | User can find the relevant primary action without hunting through unrelated panels. |
| Execution | Control performs the advertised action and provides useful validation/error feedback. |
| Synchronisation | Shared project changes update every dependent view and estimate. |
| Independence | Annotation-only edits do not alter source geometry. |
| Recovery | Invalid input, conflicts and failed exports can be corrected without corrupting project state. |
| Evidence | Every Pass has a reproducible step and evidence reference. |
| Engineering boundary | Preliminary allowances are not presented as certified designs. |

## Working constraints

- Keep the existing application architecture; no redesign or new infrastructure without a demonstrated need.
- Keep commands and test slices within the repository's documented timeout policy (under 50 seconds).
- Run unit tests and only the critical browser slices affected by a change; do not repeat slices already recorded as passing unless relevant source changed.
- Full Docker/PostgreSQL/browser integration remains an external Codespaces validation unless actually executed in the current environment.
- Exclude `node_modules`, build output, caches, local secrets and transient Playwright state from release ZIPs.
- Record exact test command, result and date. A static check is not a runtime test.

## Definition of done

A sprint item is complete only when the implementation exists, expected behaviour is described, relevant tests pass, and evidence is recorded. Otherwise mark it Built/Untested, Partial, Blocked or Deferred in `feature-checklist.md` and `resume.md`.


## Test execution protocol (consolidated from the former testing guide)

- Keep every test/server command below 50 seconds; use the repository's existing short timeout wrappers (normally 45–48 seconds).
- Run `npm test` after a code change, then only the Playwright slices relevant to changed files. Do not repeat recorded passing slices unless the relevant source changed.
- `scripts/e2e.sh list` lists slices; `scripts/e2e.sh status` shows saved progress; `scripts/e2e.sh next` advances to the next slice. Run a single slice with `scripts/e2e.sh <number>`.
- The static Playwright config serves the built `dist-local`; the API slice uses the full config. On a fresh checkout, install dependencies first and let the relevant first slice build the static bundle.
- Do not run browser suites concurrently on a one-CPU Codespaces machine. The E2E script handles a stale server on port 4173; do not combine a broad `pkill -f playwright` with a Playwright command in one shell line.
- For catalogue changes, run only the shard containing the changed item. For design/view changes, run the corresponding visual slice and compare the resulting screenshot by eye. A passing page-error check does not prove visual fidelity.
- If Playwright's browser download is blocked, use the previously documented temporary npm Chromium fallback only in the external Codespaces environment; keep temporary config outside the committed repository and delete it after use.
- Full Docker/PostgreSQL/production deployment validation is not implied by unit or static checks. Record these as external validation where they have not been run.

## Audit governance

The 250-scenario feature checklist is an acceptance specification, not implementation evidence. Execute against a versioned baseline, attach evidence to every Pass, and keep Blocked/Deferred separate from Fail. Release gates and the professional-design boundary are defined in `feature-checklist.md`.


## Engineering coordination completion pass

- Roof zone geometry derives ridge/hip/eave coordination lines and flashing-detail records; preliminary roof runoff uses editable rainfall intensity and runoff coefficient inputs. Next validation: compare geometry against representative roof junction details and verify catchment/drainage assumptions.
- MEP point-to-room associations, graph topology, indicative circuit conductor selection and velocity-based water-bore sizing are present. Next validation: add code-specific installation tables, fault/protection checks, voltage-drop/pressure-loss calculations and branch-specific design inputs.
- Foundation grid nodes accept explicit axial loads; bearing-pressure screening, beam records and raft-zone records are present, with pile-cap validation. Next validation: column/load take-down, beam continuity, pile group design, soil settlement and reinforcement schedules by qualified structural engineer.
- Survey transform, invert sequence, gradient audit and 3D service-envelope clearances are present. Next validation: survey-control import, vertical datum reconciliation, chamber-to-route snapping and construction tolerance envelopes.
- Contractor bids can be entered against a common BOQ with exclusions, missing rates, tax/contingency and revision-linked proposed awards. Next validation: contractor qualification evidence, bid addenda, clarification register, scope normalization and signed award workflow.

**Exit boundary:** implementation and focused unit coverage do not constitute certified engineering or end-to-end acceptance. Full build, browser checks and the 250-scenario Codespaces acceptance remain outstanding.

## Pre-launch testing (1 Jan 2027)
- Now, per change: new or edited spec, then 4 critical chunks with `./run-all.sh golden only <names>`.
- Priority: money, saved work, customer screens, then files shared with the change.
- Before customer launch: `./run-all.sh golden reset`, then `./run-all.sh golden start`, with no failures.
- Critical carried chunks (api, services) come before low-risk pending ones (catalogue adds): `./run-all.sh golden only "api" "services" "visual.spec.js 2/" "visual.spec.js 3/"`
- After the critical chunks, take catalogue chunks with electrical, structural or water items first: `./run-all.sh golden only "visual.spec.js 4/" "partial2.spec.js 11/" "partial2.spec.js 12/" "regional.spec.js 13/"`
- Status at checkpoint 23: pass 64 (of which carried from earlier code: 11), fail 0, pending 11
- Status at checkpoint 24: pass 68 (of which carried from earlier code: 11), fail 0, pending 7
- Status at checkpoint 25: pass 75 (of which carried from earlier code: 0), fail 0, pending 0
- Checkpoint 26: automated 75/75 pass; checklist 3 Pass, 14 Partial; owner reports Codespaces and phone tests passed on checkpoint 23.
- New feature: write its spec (sign in first), then `bash scripts/feature-check.sh <spec> ["chunk" ...]`. It runs unit, build, the new spec and 4 critical chunks (default: propagation, api, services, wizard step 1). About 4 minutes; run it in your own terminal. Carried chunks are unverified until the release-day full run.
- Checkpoint 28: door-blocking warning added and checked with the new feature routine.
