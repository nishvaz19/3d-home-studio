#!/usr/bin/env bash
# Surgical check for a new feature: unit, build, its own spec, then 4 critical chunks.
#   bash scripts/feature-check.sh <new-spec> [critical chunk ...]
cd "$(dirname "$0")/.." || exit 1
[ -n "$1" ] || { echo "usage: $0 <new-spec> [critical chunk ...]"; exit 2; }
spec=$1; shift
[ $# -gt 0 ] || set -- propagation api services "wizard.spec.js 1/"
for c in unit build "$spec"; do ./run-all.sh golden "$c" | grep -E "FAIL|^chunks"; done
./run-all.sh golden only "$@" | grep -E "FAIL|^chunks"
./run-all.sh golden status
