#!/usr/bin/env bash
# One short browser-test chunk: clears stale servers, caps wall time, prints a compact result.
# Usage: scripts/e2e-chunk.sh studio.spec -g "saved project"
cd "$(dirname "$0")/.." || exit 1
for p in $(pgrep -f '[n]ode tests/e2e|[n]ode_modules/.bin/vite|[n]ode_modules/.bin/playwright|[h]eadless-shell'); do kill "$p" 2>/dev/null; done
sleep 1
log=/tmp/e2e-chunk.log
limit=${LIMIT:-46}
timeout -k 2 $limit npx playwright test "$@" --workers=1 --reporter=line --global-timeout=$(( (limit-3)*1000 )) >$log 2>&1
rc=$?
tr -d '\000' <$log | grep -aE '^\s+[0-9]+\) \[|passed|failed|did not run|Error:|^\s+>\s+[0-9]+ \||waiting for' | cut -c1-180 | head -30
echo "exit $rc, full log $log"
exit $rc
