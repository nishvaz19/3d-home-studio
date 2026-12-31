# Working notes
- Read `docs/testing.md` before running tests. Every timeout stays under 50 seconds.
- Make surgical changes; matching the pictures in `public/designs/` is required.
- Browser check before handing over: run only the critical slices for what changed (see "What to run" and "Status" in `docs/testing.md`); do not repeat passed slices. Then zip without `node_modules`, `dist*`, `test-results`, `.env`, `.e2e-state`.
- Hard limit: no command or timeout over 50 s (current limits are 45 s or lower).
- Checkpoint: hand over the zip after each finished chunk of work, before long test runs, so files and notes are not lost.
