import { defineConfig } from '@playwright/test'

export default defineConfig({
  testDir: './tests',
  fullyParallel: true,
  workers: 3,
  webServer: process.env.PLAYWRIGHT_BASE_URL ? undefined : {
    command: 'pnpm dev --host 127.0.0.1 --port 3400',
    url: 'http://127.0.0.1:3400/',
    env: { NUXT_PUBLIC_GESTION_CONTENIDO: 'false' },
    reuseExistingServer: !process.env.CI,
    timeout: 120_000,
  },
  use: {
    baseURL: process.env.PLAYWRIGHT_BASE_URL ?? 'http://127.0.0.1:3400',
    browserName: 'chromium',
    channel: 'chrome',
    trace: 'retain-on-failure',
  },
})
