
const { defineConfig, devices } = require('@playwright/test');
require('dotenv').config();

module.exports = defineConfig({
 testDir: './Create_Individual',
    timeout: 120 * 1000,

    expect: {
        timeout: 10000
    },

    fullyParallel: false,
    workers: 1,
    retries: 0,

    reporter: [['list'], ['html', { open: 'never' }]],

    use: {
        browserName: 'chromium',
        headless: false,
        viewport: { width: 1280, height: 800 },
        ignoreHTTPSErrors: true,

        actionTimeout: 15000,
        navigationTimeout: 30000,

        launchOptions: {
            timeout: 30000
        },

        screenshot: 'only-on-failure',
        video: 'retain-on-failure',
        trace: 'retain-on-failure'
    },

    projects: [
        {
            name: 'chromium',
            use: { ...devices['Desktop Chrome'] }
        }
    ]
});
