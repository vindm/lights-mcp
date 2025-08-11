import { defineConfig, devices } from '@playwright/test';
import { config } from './src/utils/config';

export default defineConfig({
  testDir: './src/tests',
  timeout: config.defaultTestTime,
  retries: config.rerunTimes,
  workers: config.parallelExecutions,
  expect: { timeout: config.defaultExpectTime },
  use: {
    contextOptions: {
      permissions: ['clipboard-read', 'clipboard-write']
    },
    actionTimeout: config.defaultActionTimeout,
    navigationTimeout: config.defaultNavigationTimeout,
    headless: config.headless,
    screenshot: 'only-on-failure',
    video: 'retain-on-failure',
    baseURL: config.previewURL,
    extraHTTPHeaders: {
      'x-vercel-protection-bypass': process.env.VERCEL_AUTOMATION_BYPASS_SECRET || ''
    }
  },
  reporter: [['list'], ['html', { open: 'never' }]],
  globalSetup: 'src/utils/globalSetup.ts',
  globalTeardown: 'src/utils/globalTeardown.ts',
  projects: [
    {
      name: 'chromium',
      use: {
        ...devices['Desktop chromium'],
        channel: 'chromium'
      }
    }
    // {
    //   name: 'Firefox',
    //   use: { ...devices['Desktop Firefox'] },
    // },
    // {
    //   name: 'WebKit',
    //   use: { ...devices['Desktop Safari'] },
    // },
  ]
});
