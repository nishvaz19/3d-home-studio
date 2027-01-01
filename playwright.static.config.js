// Fast, low-time-limit runs: serves the already built dist-local, no database servers. See docs/testing.md.
import base from './playwright.config.js'
export default {...base,workers:1,reporter:'line',timeout:45_000,
 webServer:[{command:'node tests/e2e/static.js',url:'http://127.0.0.1:4173',timeout:15_000,reuseExistingServer:false,env:{...process.env,ACCESS_CODE:'123456'}}]}
