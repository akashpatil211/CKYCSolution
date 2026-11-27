import { test, expect } from '@playwright/test';
import * as XLSX from 'xlsx';
import path from 'path';
import fs from 'fs'; // Node.js File System module
import { LoginPage } from './Loginpage';
import { SearchLegalpage } from './SearchLegalpage';


// ==========================================
//  DEFINE SINGLE SCREENSHOTS FOLDER
// ==========================================
// This creates a folder named 'AllScreenshots' in the root of your project
const SCREENSHOTS_DIR = path.join(process.cwd(), 'AllScreenshots');

// ==========================================
// 1. LOAD TEST DATA SYNCHRONOUSLY
// ==========================================
const excelPath = path.join(process.cwd(), 'testdata', 'SearchLegaldata.xlsx');
const workbook = XLSX.readFile(excelPath);
const sheetName = workbook.SheetNames[0];
const worksheet = workbook.Sheets[sheetName];
const rawData = XLSX.utils.sheet_to_json(worksheet, { header: 1, defval: '' });
const headers = rawData[0];

const allTestData = rawData.slice(1)
  .map((row, idx) => {
    const data = {};
    headers.forEach((h, i) => data[String(h).trim()] = row[i] !== undefined ? String(row[i]).trim() : '');
    return { rowNumber: idx + 2, ...data };
  })
  .filter(d => (d.run || '').toLowerCase() === 'yes');

allTestData.forEach((data) => {
  test(`Search Mobile Number and CKYC number - row ${data.rowNumber}`, async ({ page }) => {
    const login = new LoginPage(page);
    await login.goto();
    await login.fillEmail(process.env.TEST_EMAIL || "rupesh.g@proteantech.in");
    await login.fillPassword(process.env.TEST_PASSWORD || "Pass@1234");
    await login.signIn();
    
     if (data.mobilenumber) {
     const SearchLegal = new  SearchLegalpage(page);
     await SearchLegal.SearchByMobileNumber(data);
     const resultTable = page.locator('table.ldv2-table');
     await expect(resultTable).toBeVisible({timeout: 30000});
     await expect(resultTable.locator('tbody tr').first()).toBeVisible({timeout: 30000});
     await resultTable.screenshot({path: `screenshots/search-result-Legal-MobileNumber-${data.rowNumber}.png`});
  } else if (data.Ckycnumber) {
    const SearchLegal = new  SearchLegalpage(page);
    await SearchLegal.SearchByCKYCnumber(data);
    const resultTable = page.locator('table.ldv2-table');
    await expect(resultTable).toBeVisible({timeout: 30000});
    await expect(resultTable.locator('tbody tr').first()).toBeVisible({timeout: 30000});
    await resultTable.screenshot({path: `screenshots/search-result-Legal-CKYCNUM-${data.rowNumber}.png`});
}
  });
});

  test.afterEach(async ({ page }) => {
  // Click profile/user menu if required
  await page.locator('#dropdown-basic').click();
  await page.getByText('Logout', { exact: true }).click();
  await page.getByRole('button',{ name : 'Sign out'}).click();
  await expect(page).toHaveURL("https://uat.ckyc.proteantech.me/login");
});