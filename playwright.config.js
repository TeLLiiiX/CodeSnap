import { defineConfig, devices } from '@playwright/test'

/**
 * Smoke-E2E: Dev-Server wird gestartet, Chromium gegen localhost.
 * Browser-Binary: npx playwright install chromium
 */
export default defineConfig({
  testDir: 'e2e',
  /** IDB + große Karten-Bank: erste Session braucht auf schwächerer HW länger */
  timeout: 120_000,
  fullyParallel: true,
  forbidOnly: !!process.env.CI,
  retries: process.env.CI ? 2 : 0,
  workers: process.env.CI ? 1 : undefined,
  reporter: 'list',
  use: {
    baseURL: 'http://127.0.0.1:5173',
    trace: 'on-first-retry',
  },
  expect: { timeout: 30_000 },
  projects: [{ name: 'chromium', use: { ...devices['Desktop Chrome'] } }],
  webServer: {
    command: 'npm run dev -- --host 127.0.0.1 --port 5173 --strictPort --mode e2e',
    url: 'http://127.0.0.1:5173',
    reuseExistingServer: !process.env.CI,
    timeout: 120_000,
  },
})
