#!/usr/bin/env bash
set -Eeuo pipefail
cd "$(dirname "$0")"
npm run build:local
npm run build
echo "PASS: Build (standalone and server)"
