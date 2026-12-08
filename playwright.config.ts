import { defineConfig, devices } from '@playwright/test';

// Uses the installed Edge, so no browser download is needed.
export default defineConfig({
  testDir: 'tests/e2e',
  // Right after a database reset the first requests can take over 5 seconds.
  expect: { timeout: 15_000 },
  use: { baseURL: 'http://localhost:3100', channel: 'msedge' },
  webServer: {
    command: 'npm run build && npx next start -p 3100',
    url: 'http://localhost:3100',
    timeout: 180_000,
  },
  projects: [
    { name: 'mobile', use: { ...devices['Pixel 7'], channel: 'msedge' } },
    { name: 'desktop', use: { viewport: { width: 1366, height: 800 } } },
  ],
});
