import { test } from '@playwright/test';
import * as XLSX from 'xlsx';
import path from 'path';
import { LoginPage } from './Loginpage.js';
import IdentityDetailsTC from './IdentityDetailsTC';
import 'dotenv/config';

// Load Excel test data


const excelPath = path.join(process.cwd(), 'testdata', 'testData_create V1.10.xlsx');
const workbook = XLSX.readFile(excelPath);
const worksheet = workbook.Sheets['Demographic details'];
const rawData = XLSX.utils.sheet_to_json(worksheet, { header: 1, defval: '' });
const headers = rawData[0].map(h => String(h).trim().toLowerCase());

const runIndex = headers.indexOf('run');

if (runIndex === -1) {
    throw new Error('Run column not found in Excel sheet');
}

const allTestData = rawData.slice(1)
    .map((row, idx) => {
        const data = {};
        headers.forEach((h, i) => data[h] = String(row[i] ?? '').trim());
        return { rowNumber: idx + 2, ...data };
    })
    .filter(data => data.run.toLowerCase() === 'yes');

console.log('Total test cases marked YES:', allTestData.length);
console.log('Executing:', allTestData.map(data => data.test_case_id));



// Login before every test case
test.beforeEach(async ({ page }) => {
    const login = new LoginPage(page);

    await login.goto();
    await login.fillEmail(process.env.CKYC_EMAIL);
    await login.fillPassword(process.env.CKYC_PASSWORD);
    await login.signIn();
    await login.expectCreateRecordVisible();
});

// Verify Create Record Menu
// TC_KYC_DD_04
test('TC_KYC_DD_04 - Verify Create Record Menu is visible under Dashboard', async ({ page }) => {
    const identity = new IdentityDetailsTC(page);
    await identity.TC_KYC_DD_04();
});

// TC_KYC_DD_03
test('TC_KYC_DD_03 - Verify Create Record Menu is visible and enabled under Dashboard', async ({ page }) => {
    const identity = new IdentityDetailsTC(page);
    await identity.TC_KYC_DD_03();
});


// Logout after every test

test.afterEach(async ({ page }, testInfo) => {

    // Screenshot after each test
    if (!page.isClosed()) {
        await page.screenshot({
            path: `screenshots/${testInfo.title.replace(/[^a-zA-Z0-9]/g, '_')}.png`,
            fullPage: true
        });

        await testInfo.attach('Test Screenshot', {
            path: `screenshots/${testInfo.title.replace(/[^a-zA-Z0-9]/g, '_')}.png`,
            contentType: 'image/png'
        });
    }

    // Logout after screenshot
    const profileMenu = page.locator('#dropdown-basic');

    if (await profileMenu.isVisible()) {
        await profileMenu.click();
        await page.getByText('Logout', { exact: true }).click();
        await page.getByRole('button', { name: 'Sign out' }).click();
    }
});