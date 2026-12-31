# Handoff: clickable cost table rows

Changed: src/utils/pick.js, src/main.jsx, src/style.css, src/components/3d/Scene.jsx,
src/components/3d/Details.jsx, src/components/2d/Plan.jsx, tests/e2e/pick.spec.js

Verified: npm test 72/72; tests/e2e/pick.spec.js 2/2. The full Playwright suite was not run.

To check in Codespaces (the test server reads dist-local, so build into it):
  npm ci && npm run models
  VITE_DATA_MODE=local npx vite build --outDir dist-local
  npx playwright test -c playwright.static.config.js pick.spec.js
