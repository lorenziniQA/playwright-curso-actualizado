import { defineConfig, devices } from '@playwright/test';
import dotenv from 'dotenv';
import path from 'path';
import 'dotenv/config';

// Cargar explícitamente el archivo .env
dotenv.config({
    path: path.resolve(__dirname, '.env')
});

const sesion = 'session/.auth/usuario.json';

/**
 * Read environment variables from file.
 * https://github.com/motdotla/dotenv
 */
// import dotenv from 'dotenv';
// import path from 'path';
// dotenv.config({ path: path.resolve(__dirname, '.env') });

/**
 * See https://playwright.dev/docs/test-configuration.
 */
export default defineConfig({
 testDir: '.',
  testMatch: [
    'tests/**/*.spec.ts',
    'sauceDemo/tests/**/*.spec.ts',
  ],
  fullyParallel: true,
  workers: 4,
  retries: 0,
  reporter: 'html',
  use: {
    baseURL: 'https://www.saucedemo.com', 
    trace: 'retain-on-failure',
    screenshot: 'only-on-failure',
  },
  /* Configure projects for major browsers */
  projects: [
    { name: 'setup', testMatch: /.*\.setup\.ts/ },
     {
      // Pruebas de API: sin navegador y sin login de Sauce Demo
      
      // Pruebas de API: sin navegador y sin login de Sauce Demo
      name: 'api',
      testDir: './api/tests',
      testMatch: '**/*.spec.ts',
      use: { baseURL: 'https://dummyjson.com' },
  
    },
    {
      
      name: 'chromium',
      use: { ...devices['Desktop Chrome'], storageState: sesion, },
      dependencies: ['setup'],
    },

    {
      name: 'firefox',
      use: { ...devices['Desktop Firefox'], storageState: sesion, },
      dependencies: ['setup'],
    },

    {
      name: 'webkit',
      use: { ...devices['Desktop Edge'], storageState: sesion, },
      dependencies: ['setup'],
    },

    /* Test against mobile viewports. */
    // {
    //   name: 'Mobile Chrome',
    //   use: { ...devices['Pixel 5'] },
    // },
    // {
    //   name: 'Mobile Safari',
    //   use: { ...devices['iPhone 12'] },
    // },

    /* Test against branded browsers. */
    // {
    //   name: 'Microsoft Edge',
    //   use: { ...devices['Desktop Edge'], channel: 'msedge' },
    // },
    // {
    //   name: 'Google Chrome',
    //   use: { ...devices['Desktop Chrome'], channel: 'chrome' },
    // },
  ],

  /* Run your local dev server before starting the tests */
  // webServer: {
  //   command: 'npm run start',
  //   url: 'http://localhost:3000',
  //   reuseExistingServer: !process.env.CI,
  // },
});
