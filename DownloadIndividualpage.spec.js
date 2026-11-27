import { test, expect } from '@playwright/test';
import * as XLSX from 'xlsx';
import path from 'path';
import fs from 'fs'; // Node.js File System module
import { LoginPage } from './Loginpage';
import { DownloadIndividualpage } from './DownloadIndividualpage';
import 'dotenv/config';

const { extractPdfText } = require('./utils/pdfUtils');

// ==========================================
//  DEFINE SINGLE SCREENSHOTS FOLDER
// ==========================================
// This creates a folder named 'AllScreenshots' in the root of your project
const SCREENSHOTS_DIR = path.join(process.cwd(), 'AllScreenshots');

// ==========================================
// 1. LOAD TEST DATA SYNCHRONOUSLY
// ==========================================
const excelPath = path.join(process.cwd(), 'testdata', 'Downloaddata.xlsx');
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

const normalizeText = (value = '') =>value.toString().replace(/\s+/g, ' ').replace(/[\r\n]+/g, ' ')
    .trim().toLowerCase();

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
    const Download = new DownloadIndividualpage(page);

    // Keep this download call and capture its returned path
    const pdfPath = await Download.DownloadIndividualCkycnum(data);

    await Download.captureFullScrollablePage();

    // await Download.VerifyDownloadpdfdata(data);
    const expected = {
        name: normalizeText(
            await page.locator(
                "//dt[normalize-space()='Name']/following-sibling::dd[1]"
            ).textContent()
        ),
        dob: normalizeText(
            await page.locator(
                "//dt[normalize-space()='DOB']/following-sibling::dd[1]"
            ).textContent()
        ),
        ckycNumber: normalizeText(data.Ckycnumber)
    };

    const pdfText = normalizeText(await extractPdfText(pdfPath));

    console.log("Expected CKYC Number:", expected.ckycNumber);
    console.log("PDF Text:", pdfText);
    console.log("CKYC found in PDF:", pdfText.includes(expected.ckycNumber));

    expect(pdfText).toContain(expected.ckycNumber);

    expect(pdfText).toContain(expected.ckycNumber);
    expect(pdfText).toContain(expected.name);
    expect(pdfText).toContain(expected.dob);

    const pdfCkycFound = pdfText.includes(expected.ckycNumber);
    const pdfnameFound = pdfText.includes(expected.name);

    console.log("Expected CKYC:", expected.ckycNumber);
    console.log("PDF contains expected CKYC:", pdfCkycFound);
    console.log("Expected Name", expected.name);
    console.log("PDF contains expected Name", pdfnameFound)

    await test.info().attach('CKYC Validation', {body: `Expected CKYC: ${expected.ckycNumber}
Found in PDF: ${pdfCkycFound}`,
    contentType: 'text/plain'
});
        await test.info().attach('Name Validation', {body: `Expected Name: ${expected.name}
Found in PDF: ${pdfnameFound}`,
    contentType: 'text/plain'
});

expect(pdfText).toContain(expected.ckycNumber);
expect(pdfText).toContain(expected.name);

}

if (data.Ckycreferencenum){
    const Download = new DownloadIndividualpage (page);
    await Download.DownloadIndividualckycreference (data);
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
   