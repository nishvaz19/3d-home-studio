#!/usr/bin/env bash
# Golden baseline: unit, build, then every browser spec in ~1 minute shards. Resumable.
#   ./run-all.sh golden            run all pending chunks
#   ./run-all.sh golden regional   run only chunks whose name starts with this
#   ./run-all.sh golden start      run all pending chunks in the background
#   ./run-all.sh golden status     instant progress (safe while running)
#   ./run-all.sh golden stop       stop a background run
#   ./run-all.sh golden reset      forget results
#   ./run-all.sh golden start smoke [prefix...]  after a small change: unit, build, 10% of chunks
# BUDGET=<seconds> stops starting new chunks after that long (BUDGET=1 runs one chunk).
cd "$(dirname "$0")/.." || exit 1
dir=test-baseline; state=$dir/status.tsv; report=$dir/STATUS.md; mkdir -p $dir; touch $state
source_hash(){ { find src server api public index.html package.json vite.config.js playwright*.config.js -type f -not -path 'public/models/*' -not -path 'public/draco/*' -print0
  find tests/e2e -type f -not -name '*.spec.js' -print0; } | sort -z | xargs -0 sha1sum | sha1sum | cut -c1-12; }
log=$dir/run.log; pidfile=$dir/run.pid
running(){ [ -f $pidfile ] && kill -0 "$(cat $pidfile)" 2>/dev/null; }
# status never starts Playwright or touches results, so it returns at once.
if [ "$1" = status ]; then
  [ "$(cat $dir/source.hash 2>/dev/null)" = "$(source_hash)" ] || echo "NOTE: code changed since these results; the next run marks earlier passes as carried"
  echo "pass $(grep -c '| PASS |' $report 2>/dev/null) (of which carried from earlier code: $(grep -c '| carried' $report 2>/dev/null)), fail $(grep -c '| FAIL |' $report 2>/dev/null), pending $(grep -c '| PENDING |' $report 2>/dev/null)"
  if running; then echo "running: $(grep '^>>' $log | tail -1)"; else echo "not running"; fi; exit; fi
if [ "$1" = stop ]; then running && kill -- -"$(cat $pidfile)" 2>/dev/null; rm -f $pidfile; echo stopped; exit; fi
running && [ "$(cat $pidfile)" != $$ ] && { echo "already running: ./run-all.sh golden status"; exit 1; }
if [ "$1" = start ]; then shift; setsid nohup bash scripts/golden.sh "$@" > $log 2>&1 < /dev/null & echo $! > $pidfile; echo "started; check with: ./run-all.sh golden status"; exit; fi
[ "$1" = reset ] && { rm -rf $dir; echo reset; exit; }
[ -f public/manifest.webmanifest ] && npm run -s models >/dev/null 2>&1

# An app, e2e helper or config change turns browser passes into "carried". A spec edit only re-runs that spec,
# and a unit-test edit only re-runs the unit chunk.
hash=$(source_hash)
# A code change keeps earlier browser passes, marked as carried. Failures, unit and build become pending.
if [ "$(cat $dir/source.hash 2>/dev/null)" != "$hash" ]; then
  awk -F'\t' -v OFS='\t' '{last[$1]=$0}END{for(k in last){split(last[k],f,"\t");if(f[2]=="PASS"&&k!="unit"&&k!="build")print k,"PASS","carried (not run on this code)",f[4]}}' $state > $state.tmp
  mv $state.tmp $state; echo $hash > $dir/source.hash
fi

# Plan is rediscovered each run. Tests per shard reflects how heavy a spec is.
list=$(timeout 40 npx playwright test --list 2>/dev/null | grep -oE '› [^ ]*\.spec\.js' | awk '{print $2}' | sed 's#.*/##' | sort | uniq -c)
[ -n "$list" ] || { echo "no browser tests discovered"; exit 1; }
plan=('unit|npm test' 'build|npm run build:local')
while read -r count spec; do
  case $spec in wizard*) per=1;; backlog*|visual*) per=2;; *) per=3;; esac
  n=$(( (count+per-1)/per ))
  for i in $(seq $n); do plan+=("$spec $i/$n|bash scripts/e2e-chunk.sh $spec --fully-parallel --shard=$i/$n"); done
done <<<"$list"

spec_hash(){ case $1 in *.spec.js\ *) sha1sum "tests/e2e/${1%% *}" | cut -c1-12;; unit) cat tests/*.test.js tests/support/* | sha1sum | cut -c1-12;; *) echo -;; esac; }
passed(){ local l r h; l=$(grep -F "$1"$'\t' $state | tail -1); IFS=$'\t' read -r _ r _ h <<<"$l"; [ "$r" = PASS ] && [ "$h" = "$(spec_hash "$1")" ]; }
write_report(){
  { echo "# Golden baseline status"; echo; echo "Source \`$hash\`, updated $(date -u '+%F %T') UTC"; echo
    echo "| Chunk | Result | Seconds | Command |"; echo "|---|---|---:|---|"
    for entry in "${plan[@]}"; do id=${entry%%|*}; line=$(grep -F "$id"$'\t' $state | tail -1)
      IFS=$'\t' read -r _ res secs h <<<"$line"; [ "$h" = "$(spec_hash "$id")" ] || { res=; secs=; }
      echo "| $id | ${res:-PENDING} | ${secs:--} | \`${entry#*|}\` |"; done
  } > $report
}
summary(){ write_report; echo "chunks: $(grep -c '| PASS |' $report) pass, $(grep -c '| FAIL |' $report) fail, $(grep -c '| PENDING |' $report) pending of ${#plan[@]} ($report)"; }

# smoke [prefix...]: unit, build, and 10% of all chunks taken from the carried ones, named prefixes first.
smoke=; picks=
if [ "$1" = smoke ]; then
  shift; smoke=1; n=$(( (${#plan[@]}+9)/10 ))
  n=$(( n - $(awk -F'\t' '{r[$1]=$2" "$3}END{for(k in r)if(k!="unit"&&k!="build"&&r[k]~/^PASS [0-9]/)c++;print c+0}' $state) )); [ $n -lt 0 ] && n=0
  carried=$(awk -F'\t' '{r[$1]=$3}END{for(k in r)if(r[k]~/^carried/)print k}' $state | sort)
  first=$(for p in "$@"; do grep -E "^${p//./\\.}" <<<"$carried"; done)
  picks=$(printf '%s\n%s\n' "$first" "$carried" | awk 'NF&&!seen[$0]++' | head -n $n)
  echo "smoke picks:"; echo "$picks"
fi
# only <prefix...>: run exactly these chunks, carried or pending; skips ones already passed on this code.
if [ "$1" = only ]; then
  shift; smoke=1
  picks=$(for e in "${plan[@]}"; do id=${e%%|*}; for p in "$@"; do
    [[ $id == "$p"* ]] && ! grep -F "$id"$'\t' $state | tail -1 | grep -q $'\tPASS\t[0-9]' && echo "$id"; done; done)
fi
shots=$(mktemp -d); cp -r screenshots "$shots/" 2>/dev/null
start=$SECONDS
for entry in "${plan[@]}"; do
  id=${entry%%|*}; cmd=${entry#*|}
  if [ -n "$smoke" ]; then
    case $id in unit|build) passed "$id" && continue;; *) grep -qxF "$id" <<<"$picks" || continue;; esac
  else passed "$id" && continue; [ -n "$1" ] && [[ $id != $1* ]] && continue; fi
  [ -n "$BUDGET" ] && [ $((SECONDS-start)) -ge "$BUDGET" ] && break
  echo ">> $id  ($(grep -c . $state) recorded of ${#plan[@]}, $(date +%T))"; t=$SECONDS
  unset LIMIT # the three wizard steps take about 45s in software rendering
  case $id in "wizard.spec.js "[123]/*) export LIMIT=90; cmd="$cmd --timeout=80000";; esac
  if timeout -k 2 $(( ${LIMIT:-46}+2 )) $cmd > /tmp/golden-chunk.log 2>&1 && ! grep -q 'did not run' /tmp/golden-chunk.log; then res=PASS
  else res=FAIL; tail -25 /tmp/golden-chunk.log; cp /tmp/golden-chunk.log "$dir/fail-${id//[ \/]/_}.log"; fi
  [ $res = PASS ] && rm -f "$dir/fail-${id//[ \/]/_}.log"
  printf '%s\t%s\t%s\t%s\n' "$id" $res $((SECONDS-t)) "$(spec_hash "$id")" >> $state; echo "   $res $((SECONDS-t))s"; write_report
done
# Browser tests overwrite the committed screenshots: put them back.
[ -d "$shots/screenshots" ] && cp "$shots"/screenshots/* screenshots/; rm -rf "$shots"
summary
! grep -q '| FAIL |\|| PENDING |' $report
