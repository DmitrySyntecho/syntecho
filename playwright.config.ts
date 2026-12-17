import { defineConfig, devices } from '@playwright/test'

/* ── Cross-device layout + performance checks for the homepage ────────────────
   Three real engines (Chromium, WebKit = Safari/iOS, Firefox) across the
   screen sizes people actually use, plus a throttled budget-Android profile.

     pnpm test:visual                              all devices
     pnpm test:visual --project=iphone-se          one device
     pnpm test:visual:report                       open the HTML report

   Uses the dev server on :3211 if it's running, otherwise starts one. */

const PORT = Number(process.env.PORT ?? 3211)

// Headless Chromium falls back to SwiftShader (WebGL on the CPU), which makes
// every WebGL page look slow. Ask for the real GPU so frame numbers mean something.
const GPU = { launchOptions: { args: ['--enable-gpu', '--ignore-gpu-blocklist', '--use-angle=d3d11', '--enable-unsafe-swiftshader'] } }

export default defineConfig({
  testDir: './tests/visual',
  outputDir: './test-results',
  timeout: 180_000,
  expect: { timeout: 15_000 },
  fullyParallel: false,
  // WebGL scenes are GPU-heavy; running many browsers at once skews the perf numbers
  workers: 1,
  reporter: [['list'], ['html', { open: 'never', outputFolder: 'playwright-report' }]],
  use: {
    baseURL: `http://localhost:${PORT}`,
    trace: 'retain-on-failure',
    screenshot: 'only-on-failure',
    navigationTimeout: 90_000,
  },
  webServer: {
    command: `pnpm dev --port ${PORT}`,
    url: `http://localhost:${PORT}`,
    reuseExistingServer: true,
    timeout: 240_000,
  },
  projects: [
    // desktop
    { name: 'laptop-1280', use: { ...devices['Desktop Chrome'], ...GPU, viewport: { width: 1280, height: 800 } } },
    { name: 'desktop-1440', use: { ...devices['Desktop Chrome'], ...GPU, viewport: { width: 1440, height: 900 } } },
    { name: 'wide-1920', use: { ...devices['Desktop Chrome'], ...GPU, viewport: { width: 1920, height: 1080 } } },
    { name: 'safari-desktop', use: { ...devices['Desktop Safari'], viewport: { width: 1440, height: 900 } } },
    { name: 'firefox-desktop', use: { ...devices['Desktop Firefox'], viewport: { width: 1440, height: 900 } } },
    // tablet
    { name: 'ipad-pro-11', use: { ...devices['iPad Pro 11'] } },
    // phones
    { name: 'iphone-se', use: { ...devices['iPhone SE'] } },
    { name: 'iphone-15-pro', use: { ...devices['iPhone 15 Pro'] } },
    { name: 'pixel-7', use: { ...devices['Pixel 7'], ...GPU } },
    // budget Android: small screen + 4x CPU throttle applied in the spec
    { name: 'budget-android', use: { ...devices['Moto G4'], ...GPU }, metadata: { cpuThrottle: 4 } },
  ],
})
