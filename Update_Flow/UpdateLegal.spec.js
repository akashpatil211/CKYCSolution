import { test, expect } from '@playwright/test';
import * as XLSX from 'xlsx';
import path from 'path';
import fs from 'fs'; // Node.js File System module
import { LoginPage } from './Loginpage';
import { UpdateLegal } from './UpdateLegal';
import 'dotenv/config';


// ==========================================
//   DEFINE SINGLE SCREENSHOTS FOLDER 
// ==========================================
// This creates a folder named 'AllScreenshots' in the root of your project

const SCREENSHOTS_DIR = path.join(process.cwd(), 'AllScreenshots');

// ==========================================
// 1. LOAD TEST DATA SYNCHRONOUSLY
// ==========================================
const excelPath = path.join(process.cwd(), 'testdata', 'Update_Legal_v.1.1.xlsx');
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
    test(`Positive flow Test - row ${data.rowNumber}`, async ({ page }) => {
   const login = new LoginPage(page);
    const email = process.env.CKYC_EMAIL;
    const password = process.env.CKYC_PASSWORD;
    await login.goto();
    await login.fillEmail(email);
    await login.fillPassword(password);
    await login.signIn();
      
        const Updatelegal = new UpdateLegal (page);
        await Updatelegal.InternalRegistry();
        await Updatelegal.Openrecorddetails(data);
        await Updatelegal.editbutton.click();
        await Updatelegal.UpdateLegalDetails(data);
        await Updatelegal.captureFullScrollablePage();
        await Updatelegal.SubmitForm(data);
        await Updatelegal.StatusCompleted(data);        
})

});
test.afterEach(async ({ page }) => {
  // Click profile/user menu if required
  await page.locator('#dropdown-basic').click();
  await page.getByText('Logout', { exact: true }).click();
  await page.getByRole('button',{ name : 'Sign out'}).click();
  
});