#!/usr/bin/env bash
# Code backup: ./create_zip.sh writes backups/<folder>-<date>-<time>.zip
# Leaves out installed packages, build output, test results and secrets (.env).
set -euo pipefail
command -v zip >/dev/null || { echo "Please install zip first."; exit 1; }
out="3d-home-studio.zip"
zip -r "$out" . -x 'node_modules/*' '*/node_modules/*' '.git/*' 'dist/*' 'dist-local/*' \
  'backups/*' 'test-results/*' 'playwright-report/*' '.env' '.env.local' '.env.*.local' '.vercel/*' \
  'public/models/*' 'public/draco/*'
echo "Zip saved: $out ($(du -h "$out" | cut -f1))"
