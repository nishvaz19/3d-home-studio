#!/usr/bin/env bash
set -Eeuo pipefail
cd "$(dirname "$0")"
npm test
echo "PASS: Unit tests"
