#!/usr/bin/env bash
set -euo pipefail

# Run from the repository root. Default is a dry run; pass --apply to delete.
MODE="${1:---dry-run}"
if [[ "$MODE" != "--dry-run" && "$MODE" != "--apply" ]]; then
  echo "Usage: $0 [--dry-run|--apply]" >&2
  exit 2
fi

required=(README.md resume.md docs/architecture.md sprint-plan.md feature-checklist.md)
for file in "${required[@]}"; do
  [[ -s "$file" ]] || { echo "Required consolidated document missing/empty: $file" >&2; exit 1; }
done

# These documents' useful content has been merged into the five canonical documents.
# Images, screenshots, source, tests and runtime configuration are never removed.
redundant=(
  CLAUDE.md
  HANDOFF.md
  RELEASE_NOTES.md
  docs/requirements.md
  docs/sprintplan.md
  docs/implementation-status.md
  docs/design-component-library.md
  docs/design-gallery.md
  docs/testing.md
)

printf 'Documentation cleanup (%s):\n' "$MODE"
for file in "${redundant[@]}"; do
  if [[ -f "$file" ]]; then
    if [[ "$MODE" == "--apply" ]]; then
      rm -- "$file"
      echo "removed  $file"
    else
      echo "would remove  $file"
    fi
  fi
done

if [[ "$MODE" == "--dry-run" ]]; then
  echo "Preview only. Review the list, then run: $0 --apply"
else
  echo "Cleanup complete. Review with: git status --short"
fi
