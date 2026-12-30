#!/usr/bin/env bash
set -Eeuo pipefail
cd "$(dirname "$0")"
START=$(date +%s); PASSED=0; FAILED=0; SKIPPED=0
mkdir -p test-reports; SUMMARY=test-reports/test-summary.txt; : > "$SUMMARY"
log(){ echo "$*" | tee -a "$SUMMARY"; }
run_stage(){
  local name="$1"; shift
  log ""; log "=== $name ==="
  if "$@"; then log "PASS: $name"; PASSED=$((PASSED+1)); else log "FAIL: $name"; FAILED=$((FAILED+1)); fi
}
validate_models(){
  node --input-type=module -e "
    import {statSync} from 'node:fs'; import {CATALOG} from './src/catalog/items.js'
    for(const k of Object.keys(CATALOG))if(statSync('public/models/'+k+'.glb').size<100)throw new Error('Bad model '+k)
    console.log('Validated '+Object.keys(CATALOG).length+' models.')"
}
log "3D HOME STUDIO - COMPLETE TEST SUITE"; log "Date: $(date -Is)  Node: $(node --version)"
run_stage "Dependency installation" npm ci --no-audit --no-fund
[[ $FAILED -eq 0 ]] || { log "Cannot continue without dependencies."; exit 1; }
run_stage "Unit and integration tests" npm test
run_stage "Standalone (Vercel) build" npm run build:local
run_stage "Server build" npm run build
run_stage "3D asset validation" validate_models
if command -v docker >/dev/null 2>&1; then
  run_stage "Docker Compose configuration" env POSTGRES_PASSWORD=x docker compose config -q
else log "SKIP: Docker unavailable"; SKIPPED=$((SKIPPED+1)); fi
run_stage "Playwright E2E tests" ./test-playwright.sh
log ""; log "Passed: $PASSED  Failed: $FAILED  Skipped: $SKIPPED  Duration: $(($(date +%s)-START))s"
[[ $FAILED -eq 0 ]] || { log "RESULT: FAILED"; exit 1; }
[[ $SKIPPED -eq 0 ]] || { log "RESULT: INCOMPLETE"; exit 2; }
log "RESULT: ALL TESTS PASSED"
