# Rules for working on this project

## Never block, never hang
- Every command finishes in under 50 seconds. Never write a wait loop or `sleep` longer than 40 seconds.
- Long work runs in the background: `./run-all.sh golden start`, then `./run-all.sh golden status` (returns at once).
- Do not run `./run-all.sh` (full report), `npm run test:all` or a foreground `./run-all.sh golden` in an
  agent session: each takes far longer than 50 seconds.
- Limits in code: test 45s, browser run 43s, chunk 46-48s. A new test or spec stays inside them.
- A chunk ending "did not run" or exit 124 is too big, not broken: lower `per` in `scripts/golden.sh`.
- Give a short progress line between checks.

## Test only what is needed
- Read `TEST-STATUS.md` first. Do not re-run a chunk that shows PASS.
- No subagents.
- Checkpoint (status file, then zip without installed or built files) before starting long work.

## Browser tests: sign in first (port 4173 build)
A new spec that skips this sits on the sign-in screen and times out looking for the side tabs:

    await page.goto('/')
    await page.getByLabel('6-digit code').fill('123456')
    await page.getByRole('button',{name:'Sign in'}).click()

## After a small change
`./run-all.sh golden start smoke <prefixes of the specs nearest the change>` runs unit, build and about 10% of
chunks. Earlier browser passes stay, marked "carried". Run the new or edited spec too. Keep fixes to docs
(`*.md`) separate from code: editing app code or an e2e helper turns passes into carried.

## Surgical testing (little time, small change)
1. Run the new or edited spec: `BUDGET=1 ./run-all.sh golden openings`
2. Run 4 or 5 critical chunks by name (works on carried and pending, skips passes on this code):

       ./run-all.sh golden only "propagation" "prereno" "partial2.spec.js 13/" "wizard.spec.js 6/"
       ./run-all.sh golden status

   About 30-45s a chunk. In an agent session pass one name per command to stay near the 50s rule.
3. Priority: money (propagation, prereno, bill of materials, pick), saved work (studio, services),
   customer screens (wizard), then whatever shares a file with the change.
4. Which shard holds a test (3 per chunk in partial*/regional): shard = position / 3, rounded up:

       npx playwright test partial2.spec.js --list | grep '›' | grep -niE "price|bill|budget|quot"

5. Before customer launch run everything: `./run-all.sh golden reset` then `./run-all.sh golden start`.
6. Exception to the 50s rule: `wizard.spec.js 1/6` to `3/6` get 90s (set in `scripts/golden.sh`).
7. Critical carried chunks (api, services) come before low-risk pending ones (catalogue adds): `./run-all.sh golden only "api" "services" "visual.spec.js 2/" "visual.spec.js 3/"`
8. After the critical chunks, take catalogue chunks with electrical, structural or water items first: `./run-all.sh golden only "visual.spec.js 4/" "partial2.spec.js 11/" "partial2.spec.js 12/" "regional.spec.js 13/"`

## New feature routine
New feature: write its spec (sign in first), then `bash scripts/feature-check.sh <spec> ["chunk" ...]`. It runs unit, build, the new spec and 4 critical chunks (default: propagation, api, services, wizard step 1). About 4 minutes; run it in your own terminal. Carried chunks are unverified until the release-day full run.

## Standing baseline rules
- Documentation images are WebP; diagrams are SVG. Each picture appears once in `README.md` and shows something new.
- Each topic has one home (see the README documentation map). Do not copy long text between files.
- After a documentation or image change run `./scripts/cleanup.sh` and fix what it reports.
- Claim "tested" only for behaviour a test actually exercised.
- Estimates shown to customers or officials state their range, exclusions and that rates are placeholders.
