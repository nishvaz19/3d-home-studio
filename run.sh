#!/usr/bin/env sh
set -e
cd "$(dirname "$0")"
touch .env; chmod 600 .env
[ -z "$(tail -c1 .env)" ] || echo >> .env
grep -q '^POSTGRES_PASSWORD=' .env || echo "POSTGRES_PASSWORD=$(od -An -N12 -tx1 /dev/urandom | tr -d ' \n')" >> .env
for name in ADMIN_CODE DEMO_CODE DESIGNER_CODE; do
  grep -q "^$name=" .env || echo "$name=$(od -An -N4 -tu4 /dev/urandom | awk '{printf "%06d", $1 % 1000000}')" >> .env
done
docker compose up --build -d
echo "Open port 8080 and sign in with one of these codes:"
grep -E '^(ADMIN|DEMO|DESIGNER)_CODE=' .env
