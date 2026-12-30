#!/usr/bin/env bash
set -Eeuo pipefail
cd "$(dirname "$0")"
[[ -f playwright-report/index.html ]] || { echo "No report yet. Run ./test-playwright.sh first."; exit 1; }
npx playwright show-report playwright-report
