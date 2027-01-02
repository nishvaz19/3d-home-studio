# 3D Home Studio

**Design. Draft. Engineer. Estimate. Present.**

A browser-based residential design workspace for 3D home concepts, floor planning, roof and terrace exploration, coordinated 2D drawing views, preliminary site-engineering allowances and indicative contractor quotations.

[![3D Home Studio — luxury home preview](docs/screenshots/luxury.webp)](docs/screenshots/luxury.webp)

### On a phone: design and price together

<img src="docs/screenshots/phone-quote.webp" width="320" alt="3 BHK in evening light with the quotation total below the 3D model">

## The core workflow

The active project model is the shared source for 3D geometry, room/opening data, drawing projections and indicative pricing. The **Workspace** tab is the default landing point and brings four primary actions together:

1. **Design & Roof** — edit rooms, floors, openings, furnishings, roof profiles and outdoor spaces.
2. **Draft & Print** — create floor plans, elevations and sections; manage layers, independent draggable plan notes, title blocks, scales and exports.
3. **Engineer & Services** — configure preliminary foundation centre layouts, mixed roof zones, tank/wastewater scope, draggable utility routes and indicative utility separation warnings.
4. **Estimate & RFQ** — review itemised indicative costs and prepare contractor scope exports.

## Mini-Drafter

The Mini-Drafter projects the active model into 2D plans, **north/south/east/west exterior elevations** and **building cross-sections**. It includes room-region detection from closed wall loops, wall/opening symbols, room labels, furniture footprints, dimensions, independent visibility layers, A3/A1 sheets, selectable 1:50/1:75/1:100/1:125/1:200 scales, **per-view vector SVG export**, title blocks and browser print/PDF.

| Monochrome CAD | Vintage presentation |
|---|---|
| [![Monochrome CAD plan](docs/screenshots/mini-drafter-cad.webp)](docs/screenshots/mini-drafter-cad.webp) | [![Vintage plan](docs/screenshots/mini-drafter-vintage.webp)](docs/screenshots/mini-drafter-vintage.webp) |

These plan sheets are illustrative sample layouts, not measurements from a live customer project.

## Design gallery

| 3D editor | Roof and verandah |
|---|---|
| [![3D editor](docs/screenshots/editor.webp)](docs/screenshots/editor.webp) | [![Roof and verandah](docs/screenshots/roof.webp)](docs/screenshots/roof.webp) |

Signature design and regional catalogue assets are maintained under `src/catalog/` and `public/designs/`.

## Budget brief for officials and commercial sponsors

![From one home design to a programme budget range](docs/budget-flow.svg)

In the staff **Quote** tab, **Official budget brief** turns the priced home into a programme budget: number of homes, site works, escalation and a -20% / +30% range, downloadable as text. It is for early discussion before a project is approved. Rates are placeholders, and land and finance are excluded.

## Documentation map

| Need | Document |
|---|---|
| Architecture and boundaries | [docs/architecture.md](docs/architecture.md) |
| Requirements and status | [requirements](docs/requirements.md), [status](docs/requirement-status.md) |
| Design gallery | [docs/design-gallery.md](docs/design-gallery.md) |
| Testing | [coverage](docs/test-coverage.md), [latest status](TEST-STATUS.md) |
| Working rules | [CLAUDE.md](CLAUDE.md) |
| History and planning | [resume](resume.md), [sprint plan](sprint-plan.md), [feature checklist](feature-checklist.md), [audit log](audit-log.md) |

## Quick start

**Requirements:** Node.js 22 or later.

```bash
npm install
npm run dev
```

Open `http://localhost:5173`.

Other modes:

- `npm run dev:local` — standalone browser-only data mode.
- `./run.sh` — local full-stack mode with API and PostgreSQL where Docker/runtime prerequisites are available.
- **Vercel** — import as a Vite application; standalone mode stores projects in the browser and does not provide the server/database workflow.

Create `.env` from `.env.example` and change development credentials before sharing or deploying. For customer/server workflows, create customers and assign generated access codes through the admin interface.

## Verification

```bash
npm test
npm run build
npm run test:e2e
```

Use the relevant focused browser slices for the files changed; see the timeout guidance in `sprint-plan.md`. Current product boundaries are summarised in `resume.md`. The 250-scenario acceptance matrix is `feature-checklist.md`; the latest static review summary is `audit-log.md`.

## Canonical project documents

- [Project resume and implementation status](resume.md)
- [Architecture and engineering boundaries](docs/architecture.md)
- [Sprint plan and quality gates](sprint-plan.md)
- [250-scenario feature audit matrix](feature-checklist.md)

## Important scope notes

The Mini-Drafter is a design-development and presentation aid, not certified CAD/BIM or a construction-document system. Room detection depends on connected wall endpoints forming closed loops. Current dimensions are not a full professional chained-dimensioning system; independent plan notes can be edited and dragged without changing model geometry. Visibility layers do not design or certify MEP systems or structural load paths. Foundation and underground utility quantities are preliminary RFQ allowances and may use simplified assumptions. Roof/section projection is partial; underground infrastructure includes editable chambers and per-service burial-depth inputs with preliminary 3D route/footing clash screening, but remains schematic rather than a surveyed buried-services BIM network. Mixed roof zones derive coordination ridge/hip/eave members, junction candidates and flashing-detail lines, but do not certify roof framing, valley design, gutter gradients or downpipe hydraulic capacity. Generated foundation centre marks are placeholders, not column-grid-derived engineered locations. Utility separation checks are indicative warnings, not statutory compliance checks. Verify printed scale at 100%/actual size and check a known dimension. Pricing rates are placeholders. Qualified local professionals must review structural, geotechnical, fire-water, gas, utility, drainage and wastewater design before procurement or construction.


## Current implementation notes

The latest Mini-Drafter pass adds independent plan annotations, draggable utility-route waypoints, mixed hip/gable/flat roof zones with 3D and roof-plan display, editable grid-linked foundation objects, utility chambers and depth-aware route screening, roof junction/drainage candidates and downpipe markers, detailed procedural spiral stairs with helical railings, improved door/window frames and elevation symbols, A3/A1 portrait and landscape sheets, door/window/wall and MEP point schedule exports, trade-classified RFQ CSV and a coordinated eight-sheet print workflow including a roof plan. Roof-zone overlap/bounds checks, selected utility separation and utility-to-footing proximity warnings, preliminary foundation quantity assumptions, rainwater/stormwater allowances and basic model-integrity checks now feed the shared workspace. See `resume.md`, `docs/architecture.md`, `sprint-plan.md`, `feature-checklist.md` and `audit-log.md` for scope and verification boundaries.

## Engineering coordination update

The engineering workspace now includes derived roof ridge/hip/eave and flashing-detail schedules, configurable rational-method roof runoff estimates, room-tagged MEP points, indicative circuit/pipe sizing inputs, foundation beam/raft/load-input records, survey-grid coordinate transforms, invert/gradient schedules, 3D utility clearance envelopes, and normalized contractor bid capture with exclusions and revision-linked proposed awards. These are explicit design-development inputs and coordination checks. They do not certify structural capacity, hydraulic performance, electrical protection, survey control, statutory utility separation or contractor suitability.


## Automated regression testing

Run the API/unit suite and the Playwright browser suite together:

```bash
npm run test:all
```

The runner continues after individual test failures and writes a timestamped report
under `artifacts/test-runs/` containing `summary.md`, `flow-status.csv`,
`failure-backlog.md`, `error-log.md`, `api-tests.log`, `playwright.log`, and
`playwright-results.json`.

Playwright feature journeys should use stable IDs in their test titles
(`FLOW-001` through `FLOW-250`). The flow report distinguishes executed passes,
failures, skipped tests, unrun tests, and flows with no implementation. A flow is
not considered passed merely because its ID appears in source code.


## Diagnosing a runtime problem

The app keeps a step log (clicks, edits, undo/redo, errors, last design) in the browser. While you are signed in to a server, it also sends that log to `POST /api/diagnostics`. Only an admin can read it (`GET /api/diagnostics`). The server keeps it in memory, so a restart clears it.

1. Start the app (`npm run dev` or `./run.sh`), open it on any device, sign in and reproduce the problem.
2. Before restarting, run on the server: `CODE=<admin code> ./diagnostics.sh`
3. Share the file `diagnostics-logs/report-*.txt`. Check it for private details first.

The report holds the activity log plus `docker compose ls`, `ps` and `logs`. The Docker parts are only useful with `./run.sh`; `npm run dev` terminal output is not captured.

| Need | Command |
|---|---|
| `ADMIN_CODE` is set in `.env` | `./diagnostics.sh` |
| App on another address | `API=http://host:port CODE=<admin code> ./diagnostics.sh` |
| No server (static build) | In the app: File > Download activity log, then `./diagnostics.sh home-studio-log.txt` |
| Replay 3 BHK quotation on a test server | `./diagnostics.sh replay` |
| Click through yourself in a recorded browser (needs a screen) | `CODE=<code> ./diagnostics.sh watch <url>` |
