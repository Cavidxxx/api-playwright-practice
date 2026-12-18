import { defineConfig, devices } from '@playwright/test'
import dotenv from 'dotenv'
import path from 'path'

dotenv.config({ path: path.resolve(__dirname, '.env') })


export default defineConfig({
  testDir: './tests',
  reporter: 'html',
  workers: 1,
  use: {
    baseURL: process.env.BASE_URL,
    trace: 'on-first-retry',
  },
  globalSetup: require.resolve('./global-setup.ts'),
  globalTeardown: require.resolve('./global-teardown.ts'),

  projects: [
    { name: 'setup', testMatch: /.*\.setup\.ts/ },
    { name: 'teardown', testMatch: /.*\.teardown\.ts/ },
    {
      name: 'smoke test',
      testMatch: 'smoke.spec.ts',
      teardown: 'teardown'
    },


    {
      name: 'regression',
      use: {
        ...devices['Desktop Chrome'],
        storageState: 'playwright/.auth/user.json',
      },
      dependencies: ['setup', 'smoke test'],

    },
  ],
});