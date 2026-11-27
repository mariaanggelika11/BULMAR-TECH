import { defineConfig, devices } from '@playwright/test';

const baseURL = process.env.PLAYWRIGHT_BASE_URL ?? 'http://localhost:3000';
const contactURL =
  process.env.PLAYWRIGHT_CONTACT_URL ?? 'http://localhost:3001';

export default defineConfig({
  testDir: './tests',
  testMatch: '**/*.spec.ts',
  fullyParallel: true,
  forbidOnly: Boolean(process.env.CI),
  retries: process.env.CI ? 1 : 0,
  workers: 2,
  reporter: [['list'], ['html', { open: 'never' }]],
  use: {
    baseURL,
    trace: 'retain-on-failure',
    screenshot: 'only-on-failure',
  },
  projects: [
    {
      name: 'chromium',
      use: {
        ...devices['Desktop Chrome'],
        ...(process.env.PLAYWRIGHT_CHROME_CHANNEL === 'chrome'
          ? { channel: 'chrome' }
          : {}),
      },
    },
  ],
  webServer: [
    ...(process.env.PLAYWRIGHT_EXTERNAL_SERVER === '1'
      ? []
      : [
          {
            command: 'corepack pnpm start',
            url: baseURL,
            reuseExistingServer: !process.env.CI,
            timeout: 120_000,
            env: { CONTACT_ENABLED: 'false' },
          },
        ]),
    ...(process.env.PLAYWRIGHT_CONTACT_EXTERNAL_SERVER === '1'
      ? []
      : [
          {
            command: 'corepack pnpm start --port 3001',
            url: contactURL,
            reuseExistingServer: !process.env.CI,
            timeout: 120_000,
            env: {
              CONTACT_ENABLED: 'true',
              SITE_URL: contactURL,
              SMTP_HOST: '127.0.0.1',
              SMTP_PORT: '1025',
              SMTP_SECURE: 'false',
              SMTP_USER: 'local-qa-only',
              SMTP_PASSWORD: 'synthetic-test-value',
              CONTACT_FROM_EMAIL: 'no-reply@example.test',
              CONTACT_TO_EMAIL: 'qa@example.test',
            },
          },
        ]),
  ],
});
