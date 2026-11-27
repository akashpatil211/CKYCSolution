import { test, expect } from '@playwright/test';
import * as XLSX from 'xlsx';
import path from 'path';
import fs from 'fs'; // Node.js File System module
import { LoginPage } from './Loginpage';
import { IdentityDetails } from './IdentityDetails';

// ==========================================
//  DEFINE SINGLE SCREENSHOTS FOLDER
// ==========================================
// This creates a folder named 'AllScreenshots' in the root of your project
const SCREENSHOTS_DIR = path.join(process.cwd(), 'AllScreenshots');

// ==========================================
// 1. LOAD TEST DATA SYNCHRONOUSLY
// ==========================================

const excelPath = path.join(process.cwd(), 'testData_create V1.10.xlsx');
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

allTestData.forEach((data) => {
  test(`Identity photo upload test - row ${data.rowNumber}`, async ({ page }) => {
    const login = new LoginPage(page);
    await login.goto();
    await login.fillEmail(process.env.CKYC_EMAIL);
    await login.fillPassword(process.env.CKYC_PASSWORD);
    await login.signIn();
    await login.expectCreateRecordVisible();
    await login.clickCreateRecord();
    await login.clickProceed();

    const identity = new IdentityDetails(page);
    await identity.verifyAccountypeselection(data);
    await identity.verifyValidPhotoUploadValidation(data);
    await identity.verifyValidTitlevalidation(data);
    await identity.verifyValidApplicantNameValidation(data);
    await identity.verifyValidFNTitlevalidation(data);
    await identity.verifyValidFatherNameValidation(data);
   // await identity.verifyValidMNTitlevalidation(data);
   // await identity.verifyValidMotherNameValidation(data);
    await identity.verifyRadioButtons(data);
    await identity.verifyGenderselection(data);
    await identity.verifyTaxIdentityDocument(data);
    await identity.verifyResidentialstatus(data);
    await identity.verifyNationality(data);
    await identity.DisabledStatus(data);
    await identity.verifyDOBselection(data);
    await identity.SaveandNext();
    })
});

test.afterEach(async ({ page }) => {
  // Click profile/user menu if required
  await page.locator('#dropdown-basic');
  await page.getByText('Logout', { exact: true }).click();
  await page.getByRole('button',{ name : 'Sign out'}).click();
  
});