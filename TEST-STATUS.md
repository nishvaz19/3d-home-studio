# Testing status (checkpoint 24, 1 Jan 2027)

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

## Record (checkpoint 24)
pass 68 (of which carried from earlier code: 11), fail 0, pending 7
Run on current code:  unit ; build ; api.spec.js 1/1 ; backlog.spec.js 1/5 ; backlog.spec.js 2/5 ; backlog.spec.js 3/5 ; backlog.spec.js 4/5 ; backlog.spec.js 5/5 ; geometry3d.spec.js 1/1 ; handover.spec.js 1/1 ; openings.spec.js 1/1 ; partial.spec.js 12/16 ; partial.spec.js 13/16 ; partial.spec.js 14/16 ; partial.spec.js 15/16 ; partial.spec.js 16/16 ; partial2.spec.js 1/15 ; partial2.spec.js 2/15 ; partial2.spec.js 3/15 ; partial2.spec.js 4/15 ; partial2.spec.js 5/15 ; partial2.spec.js 6/15 ; partial2.spec.js 7/15 ; partial2.spec.js 8/15 ; partial2.spec.js 9/15 ; partial2.spec.js 10/15 ; partial2.spec.js 11/15 ; partial2.spec.js 12/15 ; partial2.spec.js 13/15 ; partial2.spec.js 14/15 ; partial2.spec.js 15/15 ; pick.spec.js 1/1 ; prereno.spec.js 1/1 ; propagation.spec.js 1/1 ; regional.spec.js 2/17 ; regional.spec.js 7/17 ; regional.spec.js 9/17 ; regional.spec.js 10/17 ; regional.spec.js 12/17 ; regional.spec.js 13/17 ; regional.spec.js 14/17 ; regional.spec.js 15/17 ; regional.spec.js 16/17 ; regional.spec.js 17/17 ; services.spec.js 1/1 ; studio.spec.js 1/2 ; studio.spec.js 2/2 ; visual.spec.js 1/4 ; visual.spec.js 2/4 ; visual.spec.js 3/4 ; visual.spec.js 4/4 ; wizard.spec.js 1/6 ; wizard.spec.js 2/6 ; wizard.spec.js 3/6 ; wizard.spec.js 4/6 ; wizard.spec.js 5/6 ; wizard.spec.js 6/6 
wizard.spec.js 1/6 to 3/6 run with a 90s chunk limit (about 45s in software rendering).
Everything else marked "carried" passed on older code and was NOT re-run. Pending chunks have no carried result.
Before customer launch run the full set: `./run-all.sh golden reset` then `./run-all.sh golden start`.

New: door and window width and position (scenarios 229, 230) in More design options, Doors and windows.
Browser tests must sign in first (see CLAUDE.md). The reload-persistence of these edits is not tested.

## Small changes
`./run-all.sh golden start smoke <spec prefixes>`: unit, build, 10% of chunks; earlier browser passes are carried.

## Not done
1. The pending chunks: wizard, studio, visual, pick, prereno, regional, partial2, partial 12-16,
   backlog 3. Most passed on older code (before the `Drafter.jsx` and route changes), none on this code.
2. Full report (`npm run test:all`): not run.
3. 250 scenarios (`feature-checklist.md`): all "Not run". No test is tagged `[FLOW-xxx]`. A Pass needs the
   action, an invalid-input warning, persistence after reload and handover traceability; no current test
   does all of these. Next: close the gaps in 234 below, then 228-230.
   - 234 is covered by `tests/e2e/services.spec.js`. The two gaps found in it are now fixed. It is still not
     tagged `[FLOW-234]`: marking a Pass also needs the evidence record and review the checklist describes.
4. 3D tests do not cover roofs, upper floors, furniture, cutaway or changed storey height, or MEP clashes.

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
