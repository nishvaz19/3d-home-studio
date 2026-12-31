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

**Latest test run is under "Tested baseline" below.**

**Foundation: tested, do not re-test unless these files change.** Verified on 30 Dec 2026, before the backlog work: 16 unit and integration tests, 7 Playwright tests (standalone build and in-memory Postgres), seed and restart on real Postgres 16. Covers sign-in and roles, Postgres and file stores, seeding, standalone Vercel mode and the test scripts. Not covered: Docker, a real Vercel deploy.

**Backlog (62 items): built.** Covered by `tests/e2e/backlog.spec.js`.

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
**Round 2 (next 50, previously Partial): built.** IN-001, 005-007, 009, 012, 013, 023, 025, 026, 028, 032, 033, 036-039, 041-046, 049-053, 056, 060-063, 067-070, 072-076, 078, 079, 082-084, 086-088. Shapes are in `src/catalog/shapes.js`, placement advice in `src/utils/itemRules.js`, compass on plan and 3D. Script: `tests/e2e/partial.spec.js`.

**Round 3 (last 49 Partial plus IN-110): built.** IN-089, 091-098, 102-105, 107, 109, 111-120, 122, 125, 126, 128-135, 146, 152, 155, 162, 164, 171, 181, 182, 188, 192-194, 198, and opening gas lift shutters (110). Script: `tests/e2e/partial2.spec.js`.

**Still short of full scope:** AR (189) places a small model in your room but is untested on phones, translation (191) covers the toolbar and menu headings only, R-numbered rows marked Manual.

In the Glass roof sun room, walk mode climbs the stair to the right-hand gallery.

**Regional backlog (NX, 200 items): round 1, built.** 10 state house presets (001-008, 011, 015), 40 new 3D items (`src/catalog/desi.js`, `desiShapes.js`), teak main door, Gujarati toolbar, open-sky courtyard roof. Scripts: `tests/regional.test.js`, `tests/e2e/regional.spec.js`. Now: 52 built, 28 covered by earlier work, 14 partial, 106 todo ([sprint plan](docs/sprintplan.md)). Foundation above is unchanged, so do not re-test it.

**Purchase wizard, pricing and billing: built.** "Customise my home" walks through house, finishes, floor, door, kitchen, dining, pooja and add-on packs. `src/utils/pricing.js` is the only price source (wizard, 3D price bar, bill, documents). Totals include 5% design, 5% contingency and 18% GST. **All rates are placeholders: replace them before quoting a customer.** 1 year warranty, 4 × 25% over 3 months, Gantt, signatures, agreement and stage bills saved as PDF from the print dialog. Customers now receive price rates and discount from the server.

**NX round 2: 52 more items, built.** Totals: 104 built, untested, 12 partial, 56 todo, 28 covered by earlier work.

[Requirements](docs/requirements.md) · [Architecture](docs/architecture.md) · [Sprint plan](docs/sprintplan.md) · [Design component library](docs/design-component-library.md)

Rates are made up. Checks are indicative, not certification.

## Screenshots
![Editor](docs/screenshots/editor.webp) ![Roof and verandah](docs/screenshots/roof.webp)

## Reference images
Inspiration supplied for this project, not screenshots of the app. Get the owners' permission before publishing them.

![paddy-road](docs/reference/paddy-road.webp) ![gate](docs/reference/gate.webp) ![courtyard](docs/reference/courtyard.webp) ![paddy-field](docs/reference/paddy-field.webp) ![tiled-pavilion](docs/reference/tiled-pavilion.webp) ![dusk](docs/reference/dusk.webp) ![plan-a](docs/reference/plan-a.webp) ![plan-b](docs/reference/plan-b.webp) ![plan-c](docs/reference/plan-c.webp)

## Pre-renovation inspection (PR-001 to PR-200)
Home questions, then checks, then budget. "Needs repair" items join the bill and agreement through `priceHome()`; rates are placeholders.

## Tested baseline (31 Dec 2026)
Passed: 56 unit tests (91.6% line coverage) and all 30 browser slices of `scripts/e2e.sh`. Not run: Docker/Postgres stack, a real Vercel deploy, AR files on a phone. Passing tests do not prove every item works or looks right, so the sprint plan still says "untested" per item.

## Unit coverage
`npm run test:coverage` fails below 90% line coverage. Excluded: `src/main.jsx` and `src/components/3d/` (WebGL; left to Playwright). `tests/ui.test.js` only checks that controls do not crash.

## Signature designs

Concept pictures show the look we aim for. The app draws simpler 3D models.

- [Terracotta roof villa](public/designs/terracotta.webp)
- [Rooftop infinity pool and jacuzzi](public/designs/rooftop-infinity.webp)
- [Glass roof sun room](public/designs/glass-atrium.webp)
- [Concierge drive-through](public/designs/porte-cochere.webp)
- [Stone-hop stream garden](public/designs/zen-stream.webp)
- [California pool and glass lounge](public/designs/california-pool.webp)

### Requirements

1. Selecting **Terracotta roof villa** in the wizard shows its 3D model and adds it to the quote.
2. Selecting **Rooftop infinity pool and jacuzzi** in the wizard shows its 3D model and adds it to the quote.
3. Selecting **Glass roof sun room** in the wizard shows its 3D model and adds it to the quote.
4. Selecting **Concierge drive-through** in the wizard shows its 3D model and adds it to the quote.
5. Selecting **Stone-hop stream garden** in the wizard shows its 3D model and adds it to the quote.
6. Selecting **California pool and glass lounge** in the wizard shows its 3D model and adds it to the quote.
7. Selecting **Grand entrance arch** in the wizard shows its 3D model and adds it to the quote.
8. Selecting **Vertical green wall** in the wizard shows its 3D model and adds it to the quote.
9. Selecting **Sunken fire lounge** in the wizard shows its 3D model and adds it to the quote.
10. Selecting **Lotus reflecting pond** in the wizard shows its 3D model and adds it to the quote.
11. Selecting **Pergola dining pavilion** in the wizard shows its 3D model and adds it to the quote.
12. Selecting **Jali screen facade** in the wizard shows its 3D model and adds it to the quote.
13. Selecting **Butterfly flower garden** in the wizard shows its 3D model and adds it to the quote.
14. Selecting **Organic kitchen garden** in the wizard shows its 3D model and adds it to the quote.
15. Selecting **Treehouse play area** in the wizard shows its 3D model and adds it to the quote.
16. Selecting **Open-air cinema lawn** in the wizard shows its 3D model and adds it to the quote.
17. Selecting **Yoga pavilion** in the wizard shows its 3D model and adds it to the quote.
18. Selecting **Solar EV carport** in the wizard shows its 3D model and adds it to the quote.
19. Selecting **Hammock palm grove** in the wizard shows its 3D model and adds it to the quote.
20. Selecting **String-light barbecue deck** in the wizard shows its 3D model and adds it to the quote.
21. Selecting **Cantilever glass balcony** in the wizard shows its 3D model and adds it to the quote.

## Design gallery

Each reference image is wired to a selectable design-library entry. The studio generates a matching parametric 3D component for every gallery entry; these are editable scene objects, not flat image planes. The 3D geometry is an architectural concept preview, not a construction-ready BIM model.

### Grecian

[![grecian 3](public/designs/grecian-3.webp)](public/designs/grecian-3.webp)
[![grecian 4](public/designs/grecian-4.webp)](public/designs/grecian-4.webp)
[![grecian 7](public/designs/grecian-7.webp)](public/designs/grecian-7.webp)
[![grecian 16](public/designs/grecian-16.webp)](public/designs/grecian-16.webp)
[![grecian 21](public/designs/grecian-21.webp)](public/designs/grecian-21.webp)
[![grecian 28](public/designs/grecian-28.webp)](public/designs/grecian-28.webp)
[![grecian 30](public/designs/grecian-30.webp)](public/designs/grecian-30.webp)
[![grecian 32](public/designs/grecian-32.webp)](public/designs/grecian-32.webp)
[![grecian 36](public/designs/grecian-36.webp)](public/designs/grecian-36.webp)
[![grecian 38](public/designs/grecian-38.webp)](public/designs/grecian-38.webp)
[![grecian 41](public/designs/grecian-41.webp)](public/designs/grecian-41.webp)
[![grecian 43](public/designs/grecian-43.webp)](public/designs/grecian-43.webp)
[![grecian 44](public/designs/grecian-44.webp)](public/designs/grecian-44.webp)
[![grecian 48](public/designs/grecian-48.webp)](public/designs/grecian-48.webp)
[![grecian 49](public/designs/grecian-49.webp)](public/designs/grecian-49.webp)
[![grecian 55](public/designs/grecian-55.webp)](public/designs/grecian-55.webp)
[![grecian 65](public/designs/grecian-65.webp)](public/designs/grecian-65.webp)
[![grecian 70](public/designs/grecian-70.webp)](public/designs/grecian-70.webp)
[![grecian 73](public/designs/grecian-73.webp)](public/designs/grecian-73.webp)

### Spanish

[![spanish 1](public/designs/spanish-1.webp)](public/designs/spanish-1.webp)
[![spanish 2](public/designs/spanish-2.webp)](public/designs/spanish-2.webp)
[![spanish 6](public/designs/spanish-6.webp)](public/designs/spanish-6.webp)
[![spanish 8](public/designs/spanish-8.webp)](public/designs/spanish-8.webp)
[![spanish 15](public/designs/spanish-15.webp)](public/designs/spanish-15.webp)
[![spanish 18](public/designs/spanish-18.webp)](public/designs/spanish-18.webp)
[![spanish 20](public/designs/spanish-20.webp)](public/designs/spanish-20.webp)
[![spanish 37](public/designs/spanish-37.webp)](public/designs/spanish-37.webp)
[![spanish 45](public/designs/spanish-45.webp)](public/designs/spanish-45.webp)
[![spanish 46](public/designs/spanish-46.webp)](public/designs/spanish-46.webp)
[![spanish 50](public/designs/spanish-50.webp)](public/designs/spanish-50.webp)
[![spanish 52](public/designs/spanish-52.webp)](public/designs/spanish-52.webp)
[![spanish 56](public/designs/spanish-56.webp)](public/designs/spanish-56.webp)
[![spanish 57](public/designs/spanish-57.webp)](public/designs/spanish-57.webp)
[![spanish 63](public/designs/spanish-63.webp)](public/designs/spanish-63.webp)
[![spanish 64](public/designs/spanish-64.webp)](public/designs/spanish-64.webp)
[![spanish 67](public/designs/spanish-67.webp)](public/designs/spanish-67.webp)
[![spanish 68](public/designs/spanish-68.webp)](public/designs/spanish-68.webp)
[![spanish 72](public/designs/spanish-72.webp)](public/designs/spanish-72.webp)
[![spanish 75](public/designs/spanish-75.webp)](public/designs/spanish-75.webp)

### London

[![london 9](public/designs/london-9.webp)](public/designs/london-9.webp)
[![london 10](public/designs/london-10.webp)](public/designs/london-10.webp)
[![london 12](public/designs/london-12.webp)](public/designs/london-12.webp)
[![london 19](public/designs/london-19.webp)](public/designs/london-19.webp)
[![london 23](public/designs/london-23.webp)](public/designs/london-23.webp)
[![london 25](public/designs/london-25.webp)](public/designs/london-25.webp)
[![london 27](public/designs/london-27.webp)](public/designs/london-27.webp)
[![london 34](public/designs/london-34.webp)](public/designs/london-34.webp)
[![london 39](public/designs/london-39.webp)](public/designs/london-39.webp)
[![london 40](public/designs/london-40.webp)](public/designs/london-40.webp)
[![london 47](public/designs/london-47.webp)](public/designs/london-47.webp)
[![london 51](public/designs/london-51.webp)](public/designs/london-51.webp)
[![london 53](public/designs/london-53.webp)](public/designs/london-53.webp)
[![london 58](public/designs/london-58.webp)](public/designs/london-58.webp)
[![london 60](public/designs/london-60.webp)](public/designs/london-60.webp)
[![london 61](public/designs/london-61.webp)](public/designs/london-61.webp)
[![london 74](public/designs/london-74.webp)](public/designs/london-74.webp)

### Luxury

[![luxury 0](public/designs/luxury-0.webp)](public/designs/luxury-0.webp)
[![luxury 11](public/designs/luxury-11.webp)](public/designs/luxury-11.webp)
[![luxury 13](public/designs/luxury-13.webp)](public/designs/luxury-13.webp)
[![luxury 14](public/designs/luxury-14.webp)](public/designs/luxury-14.webp)
[![luxury 24](public/designs/luxury-24.webp)](public/designs/luxury-24.webp)
[![luxury 26](public/designs/luxury-26.webp)](public/designs/luxury-26.webp)
[![luxury 29](public/designs/luxury-29.webp)](public/designs/luxury-29.webp)
[![luxury 42](public/designs/luxury-42.webp)](public/designs/luxury-42.webp)
[![luxury 54](public/designs/luxury-54.webp)](public/designs/luxury-54.webp)
[![luxury 59](public/designs/luxury-59.webp)](public/designs/luxury-59.webp)
[![luxury 62](public/designs/luxury-62.webp)](public/designs/luxury-62.webp)
[![luxury 66](public/designs/luxury-66.webp)](public/designs/luxury-66.webp)
[![luxury 69](public/designs/luxury-69.webp)](public/designs/luxury-69.webp)
[![luxury 71](public/designs/luxury-71.webp)](public/designs/luxury-71.webp)

### Requirements: home styles and estate ideas

1. Selecting **Grecian luxury home** in the wizard shows its 3D model and adds it to the quote.
2. Selecting **Spanish hacienda estate** in the wizard shows its 3D model and adds it to the quote.
3. Selecting **London aristocratic mansion** in the wizard shows its 3D model and adds it to the quote.
4. Selecting **Olive and lavender garden** in the wizard shows its 3D model and adds it to the quote.
5. Selecting **Bougainvillea blue-door terrace** in the wizard shows its 3D model and adds it to the quote.
6. Selecting **Private vineyard** in the wizard shows its 3D model and adds it to the quote.
7. Selecting **Orange tree orchard** in the wizard shows its 3D model and adds it to the quote.
8. Selecting **English rose parterre** in the wizard shows its 3D model and adds it to the quote.
9. Selecting **Wrought-iron estate gates** in the wizard shows its 3D model and adds it to the quote.
10. Selecting **Marble staircase with water channel** in the wizard shows its 3D model and adds it to the quote.
11. Selecting **Glasshouse orangery** in the wizard shows its 3D model and adds it to the quote.
12. Selecting **Guest casita** in the wizard shows its 3D model and adds it to the quote.
13. Selecting **Stables and paddock** in the wizard shows its 3D model and adds it to the quote.
14. Selecting **Glass supercar gallery** in the wizard shows its 3D model and adds it to the quote.
15. Selecting **Hammam pool pavilion** in the wizard shows its 3D model and adds it to the quote.
16. Selecting **Lagoon with grotto waterfall** in the wizard shows its 3D model and adds it to the quote.
17. Selecting **Luxury pool daybeds** in the wizard shows its 3D model and adds it to the quote.
18. Selecting **Chandelier lounge bar** in the wizard shows its 3D model and adds it to the quote.
19. Selecting **Croquet lawn** in the wizard shows its 3D model and adds it to the quote.

## Testing
See [docs/testing.md](docs/testing.md).

To check clickable cost table rows in Codespaces:

```bash
npm ci && npm run models
VITE_DATA_MODE=local npx vite build --outDir dist-local
npx playwright test -c playwright.static.config.js pick.spec.js
```

The test server reads `dist-local`, so build into that folder (`npm run build:local` writes to `dist`). If Playwright has no browser yet, run `./setup-playwright.sh` first.

**Quotation PDF:** Quote tab (or the wizard Review step), then Download quotation (PDF). It fills the editable quotation letter (`src/utils/merge.js`), adds 3D views, floor plans, the price from `priceHome()`, payment stages and terms. The quotation is a professionally laid out PDF document, not a JSON file. **Save project** exports a JSON project file, which is not the quotation.
