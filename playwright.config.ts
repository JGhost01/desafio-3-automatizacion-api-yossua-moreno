import { defineConfig } from '@playwright/test';

export default defineConfig({
  testDir: './tests',
  workers: 1,
  reporter: [
    ['list'],
    ['html', { open: 'never' }],
  ],
  use: {
    baseURL: 'https://rahulshettyacademy.com/Library/',
    extraHTTPHeaders: {
      'Content-Type': 'application/json',
    },
  },
});
