// Run `npm run build` first, then `npm test`.
import { defineConfig } from '@playwright/test';

export default defineConfig({
    testDir: 'tests',
    timeout: 90_000,
    retries: process.env.CI ? 1 : 0,
    use: { baseURL: 'http://localhost:3100', screenshot: 'only-on-failure' },
    webServer: {
        command: 'npm start -- -p 3100',
        url: 'http://localhost:3100',
        reuseExistingServer: !process.env.CI,
        env: { NEXTAUTH_SECRET: 'tests-only', NEXTAUTH_URL: 'http://localhost:3100' },
    },
});
