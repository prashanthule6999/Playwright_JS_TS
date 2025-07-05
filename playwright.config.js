import { chromium, defineConfig, devices } from '@playwright/test';
import { trace } from 'console';
import { permission } from 'process';
import { path } from 'path'; 
console.log('Snapshot Path:',path.resolve(__dirname, '../__snapshots__/'));

const config = ({
  testDir: './tests',
  retries: 1,
  workers: 5,
  headless: false,
  timeout: 30 * 1000,
  expect: {
    timeout: 5000
  },
  reporter: 'html',
  //reporter: [
  //  ['line'], 
  //  ['allure-playwright', {
  //   resultsDir: 'allure-results', // Optional: specify directory for allure results
  //  }],
  // ],
  projects: [
    {
      name: 'chrome',
      testDir: './tests',
      use: {
        browserName: 'chromium',
        headless: true,
        screenshot: 'on',
        trace: 'retain-on-failure', //'retain-on-failure'
        //viewport: { width: 720, height: 720 },
        //...devices['Pixel 7'],
        permissions: ['geolocation'],
        ignoreHttpsErrors: true,
        video: 'retain-on-failure',
        snapshotPathTemplate: '{testDir}/__snapshots__/{testFilePath}-{arg}{ext}'
      }
    },
    {
      name: 'safari',
      use: {
        browserName: 'webkit',
        headless: true,
        screenshot: 'off',
        trace: 'on'//'retain-on-failure'
      }
    }
  ]
});

module.exports = config
