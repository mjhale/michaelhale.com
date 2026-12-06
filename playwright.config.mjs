import { defineConfig } from '@playwright/test';

// A dedicated port keeps the suite from attaching to another project's dev
// server on the default 3000.
const port = Number(process.env.E2E_PORT || 3100);
const baseURL = `http://localhost:${port}`;
// `E2E_TARGET=production` serves an existing `pnpm build` instead of dev.
const production = process.env.E2E_TARGET === 'production';
// Use the installed CLI directly; asdf may prepend a Corepack shim in child shells.
const next = 'node node_modules/next/dist/bin/next';

export default defineConfig({
  testDir: './tests/e2e',
  fullyParallel: false,
  forbidOnly: Boolean(process.env.CI),
  retries: process.env.CI ? 2 : 0,
  reporter: process.env.CI ? 'github' : 'list',
  workers: 1,
  use: {
    baseURL,
    trace: 'on-first-retry',
  },
  webServer: {
    command: production
      ? `${next} start -p ${port}`
      : `node scripts/sync-assets.mjs && ${next} dev -p ${port}`,
    reuseExistingServer: !production && !process.env.CI,
    timeout: 120_000,
    url: baseURL,
  },
});
