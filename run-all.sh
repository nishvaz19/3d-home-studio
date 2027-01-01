#!/usr/bin/env bash
#
# run-all.sh — resilient API + 250-flow Playwright test runner
#
# Runs the full suites without stopping on individual test failures, then
# produces a per-flow status matrix and a consolidated failure backlog.
#
# Playwright test title convention:
#   test('[FLOW-001] Create a basic floor plan', async ({ page }) => { ... })
#
# Status meanings:
#   PASS             tagged Playwright flow executed and passed
#   FAIL             tagged Playwright flow executed and failed
#   SKIPPED          tagged Playwright flow was discovered but skipped
#   NOT IMPLEMENTED  no tagged Playwright test was discovered for the flow
#
# Usage:
#   ./run-all.sh
#   API_TEST_CMD="npm run test:api" PLAYWRIGHT_TEST_CMD="npx playwright test" ./run-all.sh
#
set -Eeuo pipefail

ROOT_DIR="$(cd "$(dirname "${BASH_SOURCE[0]}")" && pwd)"
cd "$ROOT_DIR"

# "./run-all.sh golden" runs the resumable sharded baseline (see TEST-STATUS.md).
if [[ "${1:-}" == golden ]]; then shift; exec bash scripts/golden.sh "$@"; fi

RUN_ID="$(date -u +%Y%m%dT%H%M%SZ)"
REPORT_DIR="${REPORT_DIR:-artifacts/test-runs/${RUN_ID}}"
mkdir -p "$REPORT_DIR"

API_TEST_CMD="${API_TEST_CMD:-npm test}"
PLAYWRIGHT_TEST_CMD="${PLAYWRIGHT_TEST_CMD:-npx playwright test tests/e2e}"
FLOW_TEST_DIRS="${FLOW_TEST_DIRS:-tests e2e}"
FLOW_COUNT="${FLOW_COUNT:-250}"
FLOW_STATUS_CSV="$REPORT_DIR/flow-status.csv"
FAILURE_BACKLOG="$REPORT_DIR/failure-backlog.md"
ERROR_LOG="$REPORT_DIR/error-log.md"
PLAYWRIGHT_JSON="$REPORT_DIR/playwright-results.json"
SUMMARY="$REPORT_DIR/summary.md"
API_LOG="$REPORT_DIR/api-tests.log"
PLAYWRIGHT_LOG="$REPORT_DIR/playwright.log"
COVERAGE_LOG="$REPORT_DIR/flow-coverage.log"

API_STATUS="NOT_RUN"
PW_STATUS="NOT_RUN"
START_EPOCH="$(date +%s)"

say() { printf '\n[%s] %s\n' "$(date '+%H:%M:%S')" "$*"; }

command -v bash >/dev/null 2>&1 || { echo "bash is required"; exit 2; }
command -v node >/dev/null 2>&1 || { echo "Node.js is required"; exit 2; }
command -v npm >/dev/null 2>&1 || { echo "npm is required"; exit 2; }
[[ -f package.json ]] || { echo "package.json not found in $ROOT_DIR"; exit 2; }

cat > "$SUMMARY" <<EOF
# 3D Home Studio — Automated Test Run

- Run ID: \`$RUN_ID\`
- Node: \`$(node --version)\`
- npm: \`$(npm --version)\`
- API command: \`$API_TEST_CMD\`
- Playwright command: \`$PLAYWRIGHT_TEST_CMD\`
- Expected feature flows: $FLOW_COUNT

EOF

# Validate the configured API npm script before running it.
if [[ "$API_TEST_CMD" == "npm run "* ]]; then
  API_SCRIPT="${API_TEST_CMD#npm run }"
  API_SCRIPT="${API_SCRIPT%% *}"
  if ! node -e "const p=require('./package.json'); process.exit(p.scripts?.['${API_SCRIPT}'] ? 0 : 1)"; then
    echo "API npm script '${API_SCRIPT}' is missing." | tee -a "$SUMMARY"
    API_STATUS="CONFIG_ERROR"
  fi
fi

say "1/3 — API and contract tests"
if [[ "$API_STATUS" != "CONFIG_ERROR" ]]; then
  set +e
  bash -o pipefail -c "$API_TEST_CMD" 2>&1 | tee "$API_LOG"
  API_RC=${PIPESTATUS[0]}
  set -e
  if [[ "$API_RC" -eq 0 ]]; then API_STATUS="PASS"; else API_STATUS="FAIL (exit $API_RC)"; fi
fi

say "2/3 — Playwright browser suite"
# Do not use --max-failures. Playwright's default is to continue after failed
# tests; retries and workers remain controlled by playwright.config.*.
# JSON output is retained for machine-readable per-flow triage.
set +e
if [[ "$PLAYWRIGHT_TEST_CMD" == "npx playwright test tests/e2e" ]]; then
  PLAYWRIGHT_JSON_OUTPUT_NAME="$PLAYWRIGHT_JSON" \
    npx playwright test --reporter=line,json 2>&1 | tee "$PLAYWRIGHT_LOG"
  PW_RC=${PIPESTATUS[0]}
else
  # Custom commands should honour PLAYWRIGHT_JSON_OUTPUT_NAME and emit a
  # Playwright JSON report (or the flow matrix will show missing evidence).
  PLAYWRIGHT_JSON_OUTPUT_NAME="$PLAYWRIGHT_JSON" \
    bash -o pipefail -c "$PLAYWRIGHT_TEST_CMD" 2>&1 | tee "$PLAYWRIGHT_LOG"
  PW_RC=${PIPESTATUS[0]}
fi
set -e
if [[ "$PW_RC" -eq 0 ]]; then PW_STATUS="PASS"; else PW_STATUS="FAIL (exit $PW_RC)"; fi

say "3/3 — Building per-flow status and repair backlog"

# Find discovered test files for a source-level coverage inventory.
mapfile -t TEST_FILES < <(
  for dir in $FLOW_TEST_DIRS; do
    [[ -d "$dir" ]] && find "$dir" -type f \( \
      -name '*.spec.ts' -o -name '*.spec.js' -o -name '*.spec.mjs' -o \
      -name '*.spec.cjs' -o -name '*.test.ts' -o -name '*.test.js' \) -print
  done | sort -u
)

# Convert Playwright JSON into a normalized per-flow report. A flow is PASS
# only if at least one tagged test ran and all its final results passed.
node - "$PLAYWRIGHT_JSON" "$FLOW_COUNT" "$FLOW_STATUS_CSV" "$FAILURE_BACKLOG" "$ERROR_LOG" "$API_LOG" "$PLAYWRIGHT_LOG" "${TEST_FILES[@]}" <<'NODE'
const fs = require('fs');
const [jsonPath, countArg, csvPath, backlogPath, errorLogPath, apiLogPath, pwLogPath, ...testFiles] = process.argv.slice(2);
const count = Number(countArg);
const source = testFiles.map(f => {
  try { return fs.readFileSync(f, 'utf8'); } catch { return ''; }
}).join('\n');

function csv(v) {
  return '"' + String(v ?? '').replace(/"/g, '""').replace(/\r?\n/g, ' ') + '"';
}
function flattenSuites(suite, out = []) {
  for (const spec of suite.specs || []) {
    const title = [suite.title, spec.title].filter(Boolean).join(' ');
    const m = title.match(/\bFLOW-(\d{3})\b/);
    if (!m) continue;
    const id = Number(m[1]);
    for (const test of spec.tests || []) {
      const results = test.results || [];
      const final = results.length ? results[results.length - 1] : null;
      let status = final?.status || test.status || 'skipped';
      if (status === 'expected') status = 'passed';
      if (status === 'unexpected') status = 'failed';
      if (status === 'interrupted' || status === 'timedOut') status = 'failed';
      const errors = [
        ...(final?.errors || []),
        ...(final?.error ? [final.error] : [])
      ];
      const errorText = errors.map(e => [
        e.message,
        e.stack,
        e.snippet,
        e.location ? `at ${e.location.file}:${e.location.line}:${e.location.column}` : ''
      ].filter(Boolean).join('\n')).filter(Boolean).join('\n\n');
      out.push({
        id, title, status,
        error: errorText || (status === 'failed' ? 'Test failed; no structured error message was emitted.' : ''),
        file: spec.file || test.location?.file || '',
        line: test.location?.line || '',
        duration: final?.duration,
        retry: test.results?.length ? test.results.length - 1 : 0,
        attachments: (final?.attachments || []).map(a => ({
          name: a.name, contentType: a.contentType, path: a.path, body: a.body
        }))
      });
    }
  }
  for (const child of suite.suites || []) flattenSuites(child, out);
  return out;
}

let executions = [];
let jsonError = '';
if (fs.existsSync(jsonPath)) {
  try {
    const report = JSON.parse(fs.readFileSync(jsonPath, 'utf8'));
    for (const suite of report.suites || []) flattenSuites(suite, executions);
  } catch (e) { jsonError = `Could not parse Playwright JSON report: ${e.message}`; }
} else {
  jsonError = 'Playwright JSON report was not generated; execution outcomes cannot be verified.';
}

const rows = [];
for (let n = 1; n <= count; n++) {
  const id = `FLOW-${String(n).padStart(3, '0')}`;
  const matches = executions.filter(x => x.id === n);
  const sourceMapped = new RegExp(`\\b${id}\\b`).test(source);
  let status = 'NOT IMPLEMENTED';
  let detail = '';
  let file = '';

  if (matches.length) {
    const failed = matches.filter(x => x.status === 'failed');
    const passed = matches.filter(x => x.status === 'passed');
    const skipped = matches.filter(x => x.status === 'skipped');
    if (failed.length) {
      status = 'FAIL';
      detail = failed.map(x => x.error || x.title).join(' | ');
      file = failed[0].file;
    } else if (passed.length) {
      status = 'PASS';
      detail = `${passed.length} test(s) passed`;
      file = passed[0].file;
    } else if (skipped.length) {
      status = 'SKIPPED';
      detail = skipped.map(x => x.title).join(' | ');
      file = skipped[0].file;
    } else {
      status = 'NOT RUN';
      detail = 'No final execution result in report';
    }
  } else if (sourceMapped) {
    status = 'NOT RUN';
    detail = 'ID exists in test source but no execution result was reported';
  } else {
    detail = 'No Playwright test tagged with this flow ID';
  }
  rows.push({ id, status, detail, file });
}

fs.writeFileSync(csvPath,
  'flow_id,status,detail,test_file\n' +
  rows.map(r => [r.id, r.status, r.detail, r.file].map(csv).join(',')).join('\n') + '\n'
);

const counts = Object.fromEntries(
  ['PASS', 'FAIL', 'SKIPPED', 'NOT RUN', 'NOT IMPLEMENTED'].map(s => [s, rows.filter(r => r.status === s).length])
);
let md = `# Consolidated Feature-Flow Failure Backlog\n\n`;
md += `Generated: ${new Date().toISOString()}\n\n`;
md += `| Status | Count |\n|---|---:|\n`;
for (const [k, v] of Object.entries(counts)) md += `| ${k} | ${v} |\n`;
md += `\n## Failed flows\n\n`;
const failures = rows.filter(r => r.status === 'FAIL');
if (!failures.length) md += `No failed Playwright flows were reported.\n`;
for (const r of failures) {
  const items = executions.filter(x => x.id === Number(r.id.slice(-3)) && x.status === 'failed');
  md += `### ${r.id}\n\n- Test file: ${r.file || 'Unknown'}\n`;
  for (const item of items) {
    md += `- Test: ${item.title}\n- Duration: ${item.duration ?? 'unknown'} ms\n- Retries: ${item.retry}\n`;
    md += `\n\`\`\`text\n${item.error || 'No structured error message.'}\n\`\`\`\n\n`;
    if (item.attachments.length) {
      md += `Attachments:\n`;
      for (const a of item.attachments) md += `- ${a.name} (${a.contentType || 'unknown type'}): ${a.path || (a.body ? 'embedded in Playwright JSON' : 'no path')}\n`;
      md += '\n';
    }
  }
}

md += `## Skipped, unrun, or unimplemented flows\n\n`;
for (const r of rows.filter(r => ['SKIPPED', 'NOT RUN', 'NOT IMPLEMENTED'].includes(r.status))) {
  md += `- **${r.id} — ${r.status}:** ${r.detail}\n`;
}
if (jsonError) md += `\n## Reporting warning\n\n${jsonError}\n`;
fs.writeFileSync(backlogPath, md);

// A single chronological troubleshooting log: API failures + browser failures.
// Full raw suite logs remain available separately for context.
let errorLog = `# Troubleshooting Error Log\n\nGenerated: ${new Date().toISOString()}\n\n`;
errorLog += `This file collects actionable failure evidence. Full raw output is in api-tests.log and playwright.log.\n\n`;
const apiLog = fs.existsSync(apiLogPath) ? fs.readFileSync(apiLogPath, 'utf8') : '';
const apiLines = apiLog.split(/\r?\n/);
const apiHits = apiLines.map((line, i) => ({ line, i }))
  .filter(x => /\b(error|failed|failure|exception|fatal|not found|ECONN|EADDRINUSE|timeout|timed out)\b/i.test(x.line));
errorLog += `## API / contract errors\n\n`;
if (!apiHits.length) errorLog += `No matching error lines detected in API output. Check the full API log if the suite failed.\n\n`;
else {
  errorLog += `\`\`\`text\n`;
  const included = new Set();
  for (const hit of apiHits) {
    for (let i = Math.max(0, hit.i - 2); i <= Math.min(apiLines.length - 1, hit.i + 3); i++) {
      if (!included.has(i)) { errorLog += `${String(i + 1).padStart(5)} | ${apiLines[i]}\n`; included.add(i); }
    }
    errorLog += `-----\n`;
  }
  errorLog += `\`\`\`\n\n`;
}
errorLog += `## Playwright failed-flow errors\n\n`;
if (!failures.length) errorLog += `No failed tagged feature flows were found in the JSON report.\n\n`;
for (const r of failures) {
  for (const item of executions.filter(x => x.id === Number(r.id.slice(-3)) && x.status === 'failed')) {
    errorLog += `### ${r.id} — ${item.title}\n\n`;
    errorLog += `- File: ${item.file || 'unknown'}${item.line ? `:${item.line}` : ''}\n`;
    errorLog += `- Duration: ${item.duration ?? 'unknown'} ms\n- Retry index: ${item.retry}\n\n`;
    errorLog += `\`\`\`text\n${item.error || 'No structured error message.'}\n\`\`\`\n\n`;
    if (item.attachments.length) {
      errorLog += `Attachments / diagnostic artefacts:\n`;
      for (const a of item.attachments) errorLog += `- ${a.name}: ${a.path || (a.body ? 'embedded in JSON report' : 'not provided')}\n`;
      errorLog += '\n';
    }
  }
}
if (jsonError) errorLog += `## Reporting warning\n\n${jsonError}\n`;
const pwLog = fs.existsSync(pwLogPath) ? fs.readFileSync(pwLogPath, 'utf8') : '';
const pwHits = pwLog.split(/\r?\n/).filter(line => /\b(error|failed|failure|exception|fatal)\b/i.test(line));
if (pwHits.length) {
  errorLog += `## Additional Playwright runner errors\n\n\`\`\`text\n${pwHits.join('\n')}\n\`\`\`\n`;
}
fs.writeFileSync(errorLogPath, errorLog);

console.log('\nFeature-flow results:');
for (const [k, v] of Object.entries(counts)) console.log(`${k.padEnd(16)} ${v}`);
console.log(`Troubleshooting log: ${errorLogPath}`);
if (jsonError) console.log(`WARNING: ${jsonError}`);
NODE

# Coverage source inventory remains useful even when browser execution fails.
{
  echo "# Feature-flow source mapping"
  echo
  echo "The authoritative execution status is in \`flow-status.csv\`."
  echo
  if [[ -f "$FLOW_STATUS_CSV" ]]; then
    awk -F, 'NR>1 {gsub(/"/,"",$1); gsub(/"/,"",$2); counts[$2]++} END {for (s in counts) print s ": " counts[s]}' "$FLOW_STATUS_CSV" | sort
  fi
} > "$COVERAGE_LOG"

END_EPOCH="$(date +%s)"
DURATION=$((END_EPOCH - START_EPOCH))

# Build summary with API outcome and artefact pointers.
{
  echo "## Suite outcomes"
  echo
  echo "- API/contract suite: **$API_STATUS**"
  echo "- Playwright suite: **$PW_STATUS**"
  echo "- Duration: ${DURATION}s"
  echo
  echo "## Reports"
  echo
  echo "- [Per-flow CSV](flow-status.csv)"
  echo "- [Consolidated failure backlog](failure-backlog.md)"
  echo "- [Troubleshooting error log](error-log.md)"
  echo "- [API log](api-tests.log)"
  echo "- [Playwright log](playwright.log)"
  echo "- [Coverage inventory](flow-coverage.log)"
  echo
  echo "The runner continues after individual Playwright failures. A failed overall suite does not discard the remaining flow results."
} >> "$SUMMARY"

say "Run complete. Review:"
echo "  $SUMMARY"
echo "  $FLOW_STATUS_CSV"
echo "  $FAILURE_BACKLOG"

# Return failure for CI/release gating, but only after every configured suite
# and all report generation have completed.
if [[ "$API_STATUS" != "PASS" || "$PW_STATUS" != "PASS" ]]; then
  say "OVERALL: FAIL — test execution completed; see consolidated backlog."
  exit 1
fi

say "OVERALL: PASS — API and Playwright suites passed. Check per-flow report for skipped or unimplemented flows."
