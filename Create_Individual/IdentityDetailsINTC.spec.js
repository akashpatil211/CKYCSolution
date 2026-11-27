
import { test } from '@playwright/test';
import IdentityDetailsINTC from './IdentityDetailsINTC.js';
import * as XLSX from 'xlsx';
import path from 'path';
import fs from 'fs';
import { LoginPage } from './Loginpage.js';
import 'dotenv/config';

const SCREENSHOTS_DIR = path.join(
    process.cwd(),
    'AllScreenshots_DemographicDetails'
);

// ================= EXCEL TEST DATA =================

console.time('Excel Loading');

const excelPath = path.join(
    process.cwd(),
    'testdata',
    'testData_create V1.10.xlsx'
);

const workbook = XLSX.readFile(excelPath);
const worksheet = workbook.Sheets['Demographic details'];

if (!worksheet || !worksheet['!ref']) {
    throw new Error('Excel sheet "Demographic details" is missing or empty');
}

const lastDataRow = Object.keys(worksheet).reduce((lastRow, address) => {
    if (address.startsWith('!')) return lastRow;

    const cell = worksheet[address];

    if (cell.v === undefined || cell.v === null || cell.v === '') {
        return lastRow;
    }

    return Math.max(lastRow, XLSX.utils.decode_cell(address).r);
}, -1);

const worksheetRange = XLSX.utils.decode_range(worksheet['!ref']);

const rawData = XLSX.utils.sheet_to_json(worksheet, {
    header: 1,
    defval: '',
    range: {
        s: { r: 0, c: 0 },
        e: { r: lastDataRow, c: worksheetRange.e.c }
    }
});

const headers = rawData[0].map(header =>
    String(header).trim().toLowerCase()
);

const allTestData = rawData.slice(1)
    .map((row, idx) => {
        const rowData = {};

        headers.forEach((header, i) => {
            rowData[header] = String(row[i] ?? '').trim();
        });

        return {
            rowNumber: idx + 2,
            ...rowData
        };
    })
    .filter(rowData =>
        String(rowData.run).trim().toLowerCase() === 'yes'
    );

console.timeEnd('Excel Loading');

console.log('Total YES Test Cases:', allTestData.length);

if (allTestData.length === 0) {
    throw new Error('No test cases marked YES in Excel');
}

// ================= LOGIN BEFORE EVERY TEST =================

test.beforeEach(async ({ page }, testInfo) => {
    console.time(`Login: ${testInfo.title}`);

    const login = new LoginPage(page);
    await login.login();

    console.timeEnd(`Login: ${testInfo.title}`);
});

// ================= EXCEL-DRIVEN TEST EXECUTION =================

for (const data of allTestData) {
    const testCaseId = data.test_case_id;

    const description =
        data.testdescription ||
        data.test_description ||
        data.description ||
        'No description';

    if (!testCaseId) {
        console.warn(`Skipping Excel row ${data.rowNumber}: test_case_id is missing`);
        continue;
    }

    console.log('Executing TC:', testCaseId);
    console.log('Excel Row:', data.rowNumber);

    test(`${testCaseId} - ${description}`, async ({ page }) => {
        const identity = new IdentityDetailsINTC(page);

        // IMPORTANT: Pass the complete Excel row as the second argument.
        await identity.executeTestCase(testCaseId, data);
    });
}

// ================= SCREENSHOT AND LOGOUT =================

test.afterEach(async ({ page }, testInfo) => {
    if (page.isClosed()) return;

    fs.mkdirSync(SCREENSHOTS_DIR, { recursive: true });

    const fileName =
        `${testInfo.title.replace(/[^a-zA-Z0-9]/g, '_')}_${testInfo.retry}.png`;

    const filePath = path.join(SCREENSHOTS_DIR, fileName);

    try {
        await page.screenshot({
            path: filePath,
            fullPage: true
        });

        await testInfo.attach('Test Screenshot', {
            path: filePath,
            contentType: 'image/png'
        });
    } finally {
        if (!page.isClosed()) {
            const profileMenu = page.locator('#dropdown-basic');

            if (await profileMenu.isVisible()) {
                await profileMenu.click();
                await page.getByText('Logout', { exact: true }).click();
                await page.getByRole('button', { name: 'Sign out' }).click();
            }
        }
    }
});
