# 3D Home Studio

## What you can build

[![2 BHK with porch, gate lights, garden and garage](docs/screenshots/luxury.webp)](docs/screenshots/luxury.webp)

An earlier preview of the luxury options.

## Run it

Start (Codespaces default image or local, Node 20+): `npm install && npm run dev`, then open port 5173.
nginx site, `/api` and seeded Postgres on port 8080: `./run.sh` (prints the sign-in codes).
Standalone on Vercel (no server or database; projects stay in the browser): import the repo and set `ACCESS_CODE` to 6 digits.
Tests: `./test-all.sh`, or `./test-unit.sh`, `./test-build.sh`, `./test-playwright.sh` (first time: `./setup-playwright.sh`; report: `./test-playwright-report.sh`). Browser smoke test (dev server running, Python Playwright installed): `python3 scripts/smoke.py`.
The dev container is switched off for faster startup; drop the `_` prefix in `.devcontainer` to use it again.

Sign-in: `npm run dev` creates `.env` with the demo admin code `246810`. Change it before sharing. As admin, add a customer, note the code shown, then choose that customer and Save to server.

## Status

**Foundation: tested, do not re-test unless these files change.** Verified on 30 Dec 2026, before the backlog work: 16 unit and integration tests, 7 Playwright tests (standalone build and in-memory Postgres), seed and restart on real Postgres 16. Covers sign-in and roles, Postgres and file stores, seeding, standalone Vercel mode and the test scripts. Not covered: Docker, a real Vercel deploy.

**Backlog (62 items): built, compiles, not tested.** `tests/e2e/backlog.spec.js` has not been run.

|IN|Where|
|-|-|
|011, 016, 022, 081, 090, 100, 123, 124, 127|Indian home advice panel|
|014, 015, 017-019, 024, 027, 029, 030, 034, 048, 055, 057-059, 064-066, 077, 085, 101, 106, 110, 147|Catalogue items|
|020, 031, 035, 040, 054, 099|Doors and windows panel|
|021, 071, 141, 148-150|Preset, Kitchen layout, Add terrace garden|
|121, 145, 153, 165|Centre fans and lights, Chhajja, Wall thickness, Start group|
|136-140|Material list (select an item)|
|159, 197, 199|City sun, Low graphics, start-here bar|
|183, 186, 189, 196|Panorama, client view link, QR, installable app|
|191|Language (main toolbar only)|

Limits: QR opens the 3D view on a phone, not camera AR. A client link holds the whole design, so anyone with it can view it. City sun uses solar time. 
**Round 2 (next 50, previously Partial): built, not built or tested.** IN-001, 005-007, 009, 012, 013, 023, 025, 026, 028, 032, 033, 036-039, 041-046, 049-053, 056, 060-063, 067-070, 072-076, 078, 079, 082-084, 086-088. Shapes are in `src/catalog/shapes.js`, placement advice in `src/utils/itemRules.js`, compass on plan and 3D. Script: `tests/e2e/partial.spec.js`.

**Round 3 (last 49 Partial plus IN-110): not built or tested.** IN-089, 091-098, 102-105, 107, 109, 111-120, 122, 125, 126, 128-135, 146, 152, 155, 162, 164, 171, 181, 182, 188, 192-194, 198, and opening gas lift shutters (110). Script: `tests/e2e/partial2.spec.js`.

**Next:** every IN row is now coded. First run `npm run build`, `npm test`, `./test-playwright.sh` and fix what fails. Still short of full scope: true AR (189), whole-app translation (191), R-numbered rows marked Manual.

**Regional backlog (NX, 200 items): round 1, not built or tested.** 10 state house presets (001-008, 011, 015), 40 new 3D items (`src/catalog/desi.js`, `desiShapes.js`), teak main door, Gujarati toolbar, open-sky courtyard roof. Scripts: `tests/regional.test.js`, `tests/e2e/regional.spec.js`. Now: 52 built, 28 covered by earlier work, 14 partial, 106 todo ([sprint plan](docs/sprintplan.md)). Foundation above is unchanged, so do not re-test it.

**Purchase wizard, pricing and billing: not built or tested.** "Customise my home" walks through house, finishes, floor, door, kitchen, dining, pooja and add-on packs. `src/utils/pricing.js` is the only price source (wizard, 3D price bar, bill, documents). Totals include 5% design, 5% contingency and 18% GST. **All rates are placeholders: replace them before quoting a customer.** 1 year warranty, 4 × 25% over 3 months, Gantt, signatures, agreement and stage bills saved as PDF from the print dialog. Customers now receive price rates and discount from the server.

**NX round 2: 52 more items, not built or tested.** Totals: 104 built, untested, 12 partial, 56 todo, 28 covered by earlier work.

[Requirements](docs/requirements.md) · [Architecture](docs/architecture.md) · [Sprint plan](docs/sprintplan.md)

Rates are made up. Checks are indicative, not certification.

## Screenshots
![Editor](docs/screenshots/editor.webp) ![Roof and verandah](docs/screenshots/roof.webp)

## Reference images
Inspiration supplied for this project, not screenshots of the app. Get the owners' permission before publishing them.

![paddy-road](docs/reference/paddy-road.webp) ![gate](docs/reference/gate.webp) ![courtyard](docs/reference/courtyard.webp) ![paddy-field](docs/reference/paddy-field.webp) ![tiled-pavilion](docs/reference/tiled-pavilion.webp) ![dusk](docs/reference/dusk.webp) ![plan-a](docs/reference/plan-a.webp) ![plan-b](docs/reference/plan-b.webp) ![plan-c](docs/reference/plan-c.webp)

## Pre-renovation inspection (PR-001 to PR-200)
Home questions, then checks, then budget. "Needs repair" items join the bill and agreement through `priceHome()`; rates are placeholders. Built, not yet browser-tested.

## Tested baseline (30 Dec 2026)
Passed: 27 unit tests, standalone and server builds, 3D model files, 158 Playwright tests (run in parts). Not run: Docker/Postgres stack, AR files on a phone. Passing specs do not cover every item, including the Upgrades and AR panel.

## Unit coverage
`npm run test:coverage` fails below 90% line coverage. Excluded: `src/main.jsx` and `src/components/3d/` (WebGL; left to Playwright). `tests/ui.test.js` only checks that controls do not crash.
