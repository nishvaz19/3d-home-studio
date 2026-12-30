import {defineConfig,devices} from '@playwright/test'
// Two servers: the standalone Vercel build (4173), and the dev UI (4175) on the real API with in-memory Postgres (4174).
export default defineConfig({
 testDir:'./tests/e2e', testMatch:'**/*.spec.js', forbidOnly:!!process.env.CI, workers:2,
 timeout:50_000, expect:{timeout:15_000},
 reporter:[['list'],['html',{outputFolder:'playwright-report',open:'never'}]], outputDir:'test-results/playwright',
 use:{screenshot:'only-on-failure'},
 projects:[{name:'chromium',use:{...devices['Desktop Chrome'],launchOptions:{args:['--use-gl=swiftshader','--enable-unsafe-swiftshader','--ignore-gpu-blocklist']}}}],
 webServer:[
  {command:'npx vite build --outDir dist-local && node tests/e2e/static.js',url:'http://127.0.0.1:4173',timeout:50_000,reuseExistingServer:false,env:{...process.env,VITE_DATA_MODE:'local',ACCESS_CODE:'123456'}},
  {command:'node tests/e2e/api.js',port:4174,timeout:50_000,reuseExistingServer:false},
  {command:'npx vite --host 127.0.0.1 --port 4175 --strictPort',url:'http://127.0.0.1:4175',timeout:50_000,reuseExistingServer:false,env:{...process.env,API_URL:'http://127.0.0.1:4174',VITE_DATA_MODE:'api'}}
 ]
})
