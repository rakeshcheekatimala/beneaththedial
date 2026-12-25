import { defineConfig } from '@playwright/test'
export default defineConfig({
  testDir: 'tests',
  workers: 3,
  timeout: 25000,
  use: { baseURL: 'https://beneaththedial.test', reducedMotion: 'reduce', actionTimeout: 3500 },
  projects: [
    { name: 'desktop', use: { browserName: 'chromium', viewport: { width: 1366, height: 825 } } },
    {
      name: 'mobile',
      use: {
        browserName: 'webkit',
        viewport: { width: 390, height: 844 },
        isMobile: true,
        hasTouch: true,
      },
    },
    { name: 'tablet', use: { browserName: 'firefox', viewport: { width: 820, height: 900 } } },
  ],
})
