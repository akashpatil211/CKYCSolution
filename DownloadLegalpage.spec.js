import { test, expect } from '@playwright/test';
import * as XLSX from 'xlsx';
import path from 'path';
import fs from 'fs'; // Node.js File System module
import { LoginPage } from './Loginpage';
import { DownloadLegalpage } from './DownloadLegalpage';
import 'dotenv/config';

// ==========================================
//  DEFINE SINGLE SCREENSHOTS FOLDER
// ==========================================
// This creates a folder named 'AllScreenshots' in the root of your project
const SCREENSHOTS_DIR = path.join(process.cwd(), 'AllScreenshots');

// ==========================================
// 1. LOAD TEST DATA SYNCHRONOUSLY
// ==========================================
const excelPath = path.join(process.cwd(), 'testdata', 'DownloadLegaldata.xlsx');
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
  test(`Download CKYC number - row ${data.rowNumber}`, async ({ page }) => {
    const login = new LoginPage(page);
        const email = process.env.CKYC_EMAIL;
        const password = process.env.CKYC_PASSWORD;
        await login.goto();
        await login.fillEmail(email);
        await login.fillPassword(password);
        await login.signIn();
    
    if (data.Ckycnumber) {
         const Download = new DownloadLegalpage (page);
    
         await Download.DownloadLegalCkycnum(data);
         await Download.captureFullScrollablePage();
    }
    if (data.Ckycreferencenum){
      const Download = new DownloadLegalpage (page);
    
         await Download.DownloadLegalCkycreference (data);
         await Download.captureFullScrollablePage() 
    }
     
    //  const resultTable = page.locator('section.ldv2-panel.ldv2-journey:visible');

    //  await expect(resultTable).toBeVisible({timeout: 30000});

    // await expect(resultTable.locator('section.ldv2-panel.ldv2-journey:visible').toBeVisible({timeout: 30000}));

  });
  test.afterEach(async ({ page }) => {
      // Click profile/user menu if required
      await page.locator('#dropdown-basic').click();
      await page.getByText('Logout', { exact: true }).click();
      await page.getByRole('button',{ name : 'Sign out'}).click();
      await expect(page).toHaveURL("https://uat.ckyc.proteantech.me/login");
    });
});
   
