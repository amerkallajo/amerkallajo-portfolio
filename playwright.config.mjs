import { defineConfig } from '@playwright/test';

const externalUrl = process.env.PORTFOLIO_TEST_URL;
const executablePath = process.env.PORTFOLIO_CHROMIUM_PATH;

export default defineConfig({
  testDir: './tests/browser',
  timeout: 30_000,
  fullyParallel: false,
  reporter: [['list']],
  use: {
    baseURL: externalUrl || 'http://127.0.0.1:4173',
    launchOptions: executablePath ? { executablePath } : {},
    headless: true,
    screenshot: 'only-on-failure',
    trace: 'retain-on-failure',
  },
  webServer: externalUrl ? undefined : {
    command: 'npm run preview -- --config vite.pages.config.js --host 127.0.0.1 --port 4173',
    url: 'http://127.0.0.1:4173',
    reuseExistingServer: true,
  },
});
