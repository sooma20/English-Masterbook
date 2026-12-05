import {defineConfig,devices} from '@playwright/test';
export default defineConfig({
 testDir:'./e2e',timeout:90000,expect:{timeout:10000},fullyParallel:true,
 // The paired performance benchmark is sensitive to concurrent browser workloads.
 // When an immutable baseline is supplied, serialize the entire browser suite.
 workers:process.env.EM_VISUAL_BASELINE?1:2,retries:0,
 reporter:[['list'],['html',{open:'never'}],['json',{outputFile:'test-results/results.json'}]],
 use:{baseURL:'http://127.0.0.1:4173',actionTimeout:15000,navigationTimeout:20000,trace:'retain-on-failure',screenshot:'only-on-failure',serviceWorkers:'allow'},
 projects:[{name:'chromium-desktop',use:{...devices['Desktop Chrome']}},{name:'firefox-desktop',use:{...devices['Desktop Firefox'],launchOptions:{firefoxUserPrefs:{'media.cubeb.backend':'null','media.autoplay.default':0}}}},{name:'webkit-iphone',use:{...devices['iPhone 13'],defaultBrowserType:'webkit'}}],
 webServer:[{command:'npm exec -- vite preview --host 127.0.0.1 --port 4173 --strictPort',url:'http://127.0.0.1:4173',reuseExistingServer:false,timeout:30000},...(process.env.EM_VISUAL_BASELINE?[{command:'npm exec -- vite preview --host 127.0.0.1 --port 4174 --strictPort',cwd:process.env.EM_VISUAL_BASELINE,url:'http://127.0.0.1:4174',reuseExistingServer:false,timeout:30000}]:[])]
});
