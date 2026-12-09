import { defineConfig } from '@playwright/test'

const hosted = process.env.EXPECT_BASE_URL
export default defineConfig({
  testDir: './tests/browser', testMatch: 'what-to-expect.spec.ts',
  timeout: 30_000, expect: { timeout: 5_000 }, workers: 1,
  reporter: [['list'], ['json', { outputFile: process.env.EXPECT_REPORT ?? 'evidence/what-to-expect/results.json' }]],
  outputDir: 'evidence/what-to-expect/artifacts',
  use: { channel: 'chromium', baseURL: hosted ?? 'http://127.0.0.1:4188', screenshot: 'only-on-failure', trace: 'retain-on-failure' },
  projects: [
    { name: 'mobile', use: { viewport: { width: 390, height: 844 }, reducedMotion: 'reduce' } },
    { name: 'desktop', use: { viewport: { width: 1280, height: 900 } } },
  ],
  webServer: hosted ? undefined : {
    command: `npm run ${process.env.EXPECT_BUILT ? 'preview' : 'dev'} -- --host 127.0.0.1 --port 4188 --strictPort`,
    url: 'http://127.0.0.1:4188', reuseExistingServer: false,
  },
})
