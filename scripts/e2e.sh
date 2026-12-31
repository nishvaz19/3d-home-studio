#!/usr/bin/env bash
# Browser tests in slices that each finish inside 45s. See docs/testing.md.
# Usage: scripts/e2e.sh next | <slice number> | list | status | reset
cd "$(dirname "$0")/.." || exit 1
STATE=.e2e-state
S="-c playwright.static.config.js"
SPLIT="--fully-parallel"
SLICES=(
 "$S studio.spec"
 "api.spec --reporter=line"
 "$S wizard.spec -g step.1 --timeout=38000"
 "$S wizard.spec -g step.3|maximizes"
 "$S wizard.spec prereno.spec -g furnish|phone|repair"
 "$S backlog.spec $SPLIT --shard=1/2"
 "$S backlog.spec $SPLIT --shard=2/2"
)
for f in 'partial\.spec' 'partial2\.spec' 'regional\.spec'; do
 for k in 1 2 3 4 5 6 7 8 9; do SLICES+=("$S $f $SPLIT --shard=$k/9"); done
done
for g in 'glassroof|porte' 'zen|california' 'terracotta|infinity' 'grecian|london'; do
 SLICES+=("$S visual.spec -g visual.($g)")
done
SLICES+=("$S wizard.spec -g step.2 --timeout=38000")
build(){ VITE_DATA_MODE=local timeout 30 npx vite build --outDir dist-local >/tmp/e2e-build.log 2>&1 || { tail -20 /tmp/e2e-build.log; exit 1; }; }
# A source change makes the build and every earlier pass out of date.
stale(){ [ ! -f dist-local/index.html ] || [ -n "$(find src public index.html tests/e2e -newer dist-local/index.html -type f -print -quit)" ]; }
case "${1:-next}" in
 list) for i in "${!SLICES[@]}"; do echo "$((i+1)): ${SLICES[$i]}"; done; exit;;
 status) echo "passed $(sort -u $STATE 2>/dev/null | grep -c .) of ${#SLICES[@]} slices"; exit;;
 reset) rm -f $STATE; exit;;
esac
if stale; then rm -f $STATE; npm run models >/dev/null && build; echo "built; earlier results cleared. Run again."; exit; fi
n=$1
if [ "${n:-next}" = next ]; then n=1; while grep -qx "$n" $STATE 2>/dev/null; do n=$((n+1)); done; fi
[ "$n" -gt "${#SLICES[@]}" ] && { echo "all ${#SLICES[@]} slices passed"; exit; }
pkill -f 'node tests/e2e/(static|api)\.js'; pkill -f 'vite --host 127.0.0.1'; sleep 1
read -ra args <<< "${SLICES[$((n-1))]}"
echo "slice $n/${#SLICES[@]}: ${args[*]}"
if timeout 42 npx playwright test "${args[@]}" >/tmp/e2e-$n.log 2>&1; then echo "$n" >> $STATE; grep -E "passed|flaky|skipped" /tmp/e2e-$n.log | tail -3
else echo "FAILED (exit $?, 124 = over time). Log: /tmp/e2e-$n.log"; grep -E "passed|failed|Error|^ +[0-9]+\) " /tmp/e2e-$n.log | tail -8; exit 1; fi
