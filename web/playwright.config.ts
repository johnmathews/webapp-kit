import { defineConfig, devices } from '@playwright/test'

// Two servers: the development one, which has the gallery, and the built app. `npm run test:e2e`
// builds first. `--strictPort` stops a server of another checkout from being tested by mistake.
const GALLERY = 'http://localhost:5311'
const APP = 'http://localhost:5312'

export default defineConfig({
  testDir: './e2e',
  timeout: 30_000,
  expect: { timeout: 5_000 },
  forbidOnly: !!process.env.CI,
  fullyParallel: true,
  workers: 4,
  reporter: process.env.CI ? [['list'], ['html', { open: 'never' }]] : 'list',
  use: { trace: 'retain-on-failure', locale: 'en-GB', timezoneId: 'Europe/Amsterdam' },
  projects: [
    { name: 'gallery', testMatch: /(gallery|frame)\.spec\.ts/, use: chrome(GALLERY) },
    { name: 'gallery-webkit', testMatch: /(gallery|frame)\.spec\.ts/, use: safari(GALLERY) },
    { name: 'app', testMatch: 'app.spec.ts', use: chrome(APP) },
  ],
  webServer: [
    { command: 'npx vite --port 5311 --strictPort', url: `${GALLERY}/gallery.html` },
    { command: 'npx vite preview --port 5312 --strictPort', url: APP },
  ],
})

function chrome(baseURL: string) {
  return { ...devices['Desktop Chrome'], baseURL }
}

function safari(baseURL: string) {
  return { ...devices['Desktop Safari'], baseURL }
}
