# Testing

Rule: no test, server or command may run for 50 seconds or more. Current limits are 45s or lower.

| What | Command | Notes |
|---|---|---|
| Unit | `timeout 45 npm test` | Fast. Run after every change. |
| Browser | `timeout 48 scripts/e2e.sh next` | Repeat until it says all slices passed. |
| One slice | `timeout 48 scripts/e2e.sh 39` | `scripts/e2e.sh list` shows the numbers. |
| Progress | `scripts/e2e.sh status` | Kept in `.e2e-state`, cleared when sources change. |
| Look check | run the `visual.spec` slices | Writes `screenshots/visual-*.webp`. |

## How it stays inside the limit
- `playwright.static.config.js` serves the built `dist-local`, so a slice does not rebuild. Only `api.spec` uses the full `playwright.config.js`.
- Large spec files are split with `--shard`. A new long test must be split, never given a longer `test.setTimeout`. Wizard steps 1 and 2 are single tests on software WebGL, so each has its own slice with a 38 s limit, still under 45 s.
- Sharding: `partial.spec`, `partial2.spec` and `regional.spec` run as 9 shards each (`--fully-parallel --shard=k/9`), 39 slices in all. On a 2-CPU machine with software WebGL one of these tests takes about 5.2s, so 8 per slice (6 shards) hit the 42s cap. Keep at most 6 tests per slice; raise the shard count, not the timeout.
- A killed run can leave a server on port 4173. `scripts/e2e.sh` stops it first. Do not `pkill -f playwright` in the same shell line as a playwright command: it kills that shell.
- Test machines may have one CPU. Do not run two browser runs at once.

## Matching the reference pictures
- Pictures are in `public/designs/`. Designs are built in `src/catalog/signature.js`, camera angles in `src/catalog/views.js`.
- The visual tests only fail on page errors. Compare each screenshot with its picture by eye.

## Glass roof sun room (hall, gallery, stair)
- Target picture: `public/designs/glass-atrium.webp`. `tests/atrium.test.js` checks even risers, no slab through the stair, and that the top step lands on the gallery. Keep it passing.
- The stair turns left (toward the hall), mirrored from the picture, so it lands on the gallery with headroom under the slab.
- The reference camera sees the turn mostly from under the gallery. To inspect it, point `VIEWS.glassroof` at the stair for one run (eye `[b.x2-6.2,1.7,5.6]`, target `[b.x2-1.1,1.8,1]`), then put it back.
- Walking the hall (`src/utils/atriumWalk.js`) is unit-tested in `tests/atrium.test.js`. Camera AR needs a real phone: `tests/ar.test.js` only checks device detection and failure handling.

## What to run (from 2026-12-31)
- Do not repeat the full browser suite. Run unit tests, then only the critical slices that cover what changed (`timeout 48 scripts/e2e.sh <number>`).
- On a fresh copy: `timeout 48 npm ci`, then run the slice once to build and again to test.

| Changed | Slices |
|---|---|
| Sign-in, studio shell | 1 |
| API, server, database | 2 |
| Repairs panel or repair billing (`PreReno.jsx`, `pricing.js`, `quote.js`) | `timeout 45 node --test tests/prereno*.test.js`, then slice 5 |
| Wizard | 3, 4, 5, 39 |
| Catalog items | only the shard holding that item (partial 8-16, partial2 17-25, regional 26-34) |
| Designs, views, 3D look | the matching visual slice, 35-38 |

## Status on 2026-12-31 (do not re-run unless that code changes)
- Passed: 1-7 (earlier session), 8-30 and 33-39 (this copy).
- Skipped on purpose: 31-32 (regional "item can be added" repeats). The owner may run them in Codespaces.
- Visual slices 35-38 passed (no page errors). Proportions are checked by eye, separately.

## Proportion check on 2026-12-31 (by eye, after fixes)
- Fixed: california framing and house size, terracotta framing and front gables, grecian two-storey portico (blue domes removed; new camera), porte wider and lower opening.
- Still short of the pictures: materials, lighting and planting (all designs); california lounge seating reads as white blocks; porte car still boxy; zen bamboo and rocks; glassroof palm crowns.
- Not compared: infinity (no matching camera), london (picture is an interior).
- After these edits: unit 61/61, visual slices 35-38 passed.

## Next steps (saved at pit stop, 2026-12-31)
- Rating by eye: about 6/10; target 9/10.
- Start with Grecian and California: fluted columns with capitals, raised side wing, readable sofas, leafier palms and shrubs, warmer light.
- Then terracotta timber detail and garden, porte car and planting.
- Method: edit `src/catalog/signature.js` / `views.js`, run unit tests, run only the matching visual slice (35-38), compare by eye. No subagents; every timeout under 50 s.

## Progress after pit stop (2026-12-31)
- Done: fluted grecian columns with capitals, narrower portico, side wings; california sofas; fuller palms (all designs using them) and shrubs.
- Unit 61/61; visual slices 35-38 passed.
- Still to do: warmer light (not started), water and glass finish, gate low in the grecian view, terracotta timber and garden, porte car and planting.

## Repair quote fix, 2027-01-01
- Fixed: repairs have their own section in the quotation PDF (were under furniture); the panel's amounts come from the bill's own lines; repairs with no quantity are flagged as not billed; quantity capped at 9999; the panel shows what repairs add with fees and GST.
- Passed: unit 70/70; `prereno.spec` 2/2.
- Not run: the other browser slices, including the wizard tests in slice 5; a PDF was not opened by eye.

## Browser tests when the Playwright download is blocked
In Codespaces, try the normal way first: `npx playwright install --with-deps chromium`, then `scripts/e2e.sh`.
If the download fails but the npm registry is reachable (Linux x64), use Chromium from npm. This ran `prereno.spec` 2/2 on 2027-01-01.

1. Fetch the browser outside the project, so `package.json` stays unchanged. It unpacks to `/tmp/chromium`.
   ```bash
   mkdir -p /tmp/cr && (cd /tmp/cr && timeout 45 npm i @sparticuz/chromium@141 && timeout 45 node --input-type=module -e "import c from '@sparticuz/chromium'; console.log(await c.executablePath())")
   ```
2. Build `dist-local`: `timeout 48 scripts/e2e.sh 5` builds and stops if the sources changed.
3. Create a temporary `pw.tmp.config.js` in the project root:
   ```js
   import s from './playwright.static.config.js'
   export default {...s,projects:[{name:'chromium',use:{...s.projects[0].use,launchOptions:{executablePath:'/tmp/chromium',args:['--no-sandbox','--use-gl=swiftshader','--enable-unsafe-swiftshader','--ignore-gpu-blocklist']}}}]}
   ```
4. Run only the specs that cover the change: `timeout 48 npx playwright test -c pw.tmp.config.js prereno.spec`
5. Delete `pw.tmp.config.js` before zipping.

This route does not update `.e2e-state`, and it does not cover `api.spec`, which uses `playwright.config.js`.
