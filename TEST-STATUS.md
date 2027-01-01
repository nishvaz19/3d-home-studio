# Testing status (checkpoint 28, 1 Jan 2027)

## Commands (agent-safe: each returns in under 50s)
    npm install && npm run models          # once
    ./run-all.sh golden status             # instant: pass / fail / pending, and what is running
    ./run-all.sh golden start              # all pending chunks, in the background
    ./run-all.sh golden stop
    BUDGET=1 ./run-all.sh golden           # exactly one pending chunk
    npm test                               # 158 unit tests, about 20s

## Rules (also in CLAUDE.md)
- No command or wait over 50s. Limits: test 45s, browser run 43s, chunk 46-48s.
- Never re-run a chunk that shows PASS. Record a result by running it once, through the runner.
- Do not run `./run-all.sh` (full report) in an agent session.

## Run only what the change needs
| Changed | Run |
|---|---|
| Any source file | `npm test` |
| Handover export, utility routes, audit | `golden handover` |
| 3D walls or openings | `golden geometry3d` |
| Design presets, price, plan, undo | `golden propagation` |
| Below-ground services, revision comparison, browser save | `golden services` |
| One spec file | `golden <spec>` |

An app, e2e helper or config change marks browser passes as carried; a spec edit re-runs that spec; a unit-test edit
re-runs only the unit chunk.

## Record (checkpoint 28)
New: furniture that blocks a door raises a warning (part of scenario 241). Source 615c28c215b1.
Run on this code: unit, build, doorclash, propagation, api, services, wizard step 1. All pass.
The other 69 passes are carried from checkpoint 26 code, as are the owner's Codespaces and phone checks (checkpoint 23).
Checklist: 3 Pass, 15 Partial, 232 Not run.

## Earlier full run
Automated: 75 of 75 chunks pass on source 71d70decd030, 0 fail, 0 pending, 0 carried. Openings edits are now tested through save and reload.
`npm run test:all` (single full report) was not run; the chunked suite is the automated evidence.
Manual, reported by the owner on checkpoint 23: Codespaces run and phone test both succeeded. App code is unchanged since.
Checklist: 3 Pass, 14 Partial, 233 Not run.
`wizard.spec.js 1/6` to `3/6` use a 90s chunk limit.

## Still open
- Checklist rows marked Partial or Not run.
- 3D tests do not cover roofs, upper floors, furniture, cutaway or changed storey height, or MEP clashes.

## Changes since checkpoint 6
- Handover states which saved revision it matches, or that the model has changed since.
- Revision comparison shows readable names and quantities; negative money prints as `-₹1,000`.
- Fixed: a utility route dragged on the plan did not reach the clash checks, invert schedule or handover
  survey coordinates; switched-off services stayed in them.
- New tests: handover package, 3D dimensions, 3 route-consistency unit tests.
- Runner: smaller chunks, hard time limits, background start and instant status; unit-test edits no longer
  clear browser results. `create_zip.sh` no longer folds an old zip into the new one.

## What went wrong once (do not repeat)
A 570s wait loop blocked the session with no status. Chunks of up to 7 tests hit the 55s cap, which looked
like a failure ("1 did not run"). Unit tests were run directly and then again to record them.
