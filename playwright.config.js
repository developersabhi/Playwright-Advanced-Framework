
import { defineConfig, devices } from '@playwright/test';
import dotenv from 'dotenv';
import path from 'path';

// Load root environment configuration
dotenv.config({
  path: path.resolve(process.cwd(), '.env'),
});

// Select environment
const environment = process.env.ENV || 'qa';

// Load selected environment
dotenv.config({
  path: path.resolve(
    process.cwd(),
    'config',
    'environments',
    `.env.${environment}`
  ),
});

export default defineConfig({

  // Test directory
  testDir: './tests',

  // Test file pattern
  testMatch: '**/*.spec.js',

  // Parallel execution
  fullyParallel: true,

  // CI configuration
  forbidOnly: !!process.env.CI,
  retries: process.env.CI ? 2 : 0,
  workers: process.env.CI ? 2 : undefined,

  // Timeout configuration
  timeout: 30 * 1000,

  expect: {
    timeout: 10 * 1000,
  },

  // Reporting
  reporter: [
    ['list'],
    [
      'html',
      {
        outputFolder: 'reports/html',
        open: 'never',
      },
    ],
    ['allure-playwright'],
  ],

  // Test results directory
  outputDir: './test-results',

  // Common browser settings
  use: {
    baseURL: process.env.BASE_URL || undefined,

    headless: true,

    viewport: {
      width: 1920,
      height: 1080,
    },

    actionTimeout: 15 * 1000,
    navigationTimeout: 30 * 1000,

    screenshot: 'only-on-failure',
    video: 'retain-on-failure',
    trace: 'retain-on-failure',
  },

  // Browser projects
  projects: [
    {
      name: 'chromium',
      use: {
        ...devices['Desktop Chrome'],
      },
    },

    {
      name: 'firefox',
      use: {
        ...devices['Desktop Firefox'],
      },
    },

    {
      name: 'webkit',
      use: {
        ...devices['Desktop Safari'],
      },
    },
  ],
});
