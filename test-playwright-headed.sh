#!/usr/bin/env bash
set -Eeuo pipefail
cd "$(dirname "$0")"
./test-playwright.sh --headed "$@"
