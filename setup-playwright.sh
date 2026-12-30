#!/usr/bin/env bash
set -Eeuo pipefail
cd "$(dirname "$0")"
npm install --no-audit --no-fund
npx playwright install --with-deps chromium
