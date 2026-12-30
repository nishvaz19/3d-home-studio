#!/usr/bin/env bash
set -Eeuo pipefail
cd "$(dirname "$0")"
if ! npm ls @playwright/test --depth=0 >/dev/null 2>&1; then
  echo 'ERROR: Playwright is not installed. Run: ./setup-playwright.sh'; exit 1
fi
# No-op when the matching browser is already present.
npx playwright install chromium
npm run models
npx playwright test "$@"
