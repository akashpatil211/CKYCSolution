import { test, expect } from '@playwright/test';
import XLSX from 'xlsx';
import path from 'path';
import fs from 'fs'; // Node.js File System module\
import { LoginPage } from './Loginpage';
import { Searchbyovdpage } from './Searchbyovdpage';

// ======================================================
// READ EXCEL
// ======================================================
const excelPath = path.join(process.cwd(), 'testdata', 'SearchOVDdata.xlsx');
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
  }).filter(d => (d.run || '').toLowerCase() === 'yes');

// ======================================================
// PLAYWRIGHT TEST
// ======================================================

allTestData.forEach((data) => {
        test(`OVD Combination - row ${data.rowNumber}`, async ({ page }) => {
                const login = new LoginPage(page);
                await login.goto();
                await login.fillEmail(process.env.TEST_EMAIL || "rupesh.g@proteantech.in");
                await login.fillPassword(process.env.TEST_PASSWORD || "Pass@1234");
                await login.signIn();
                const ovdPage = new Searchbyovdpage (page);
                await ovdPage.LiveSearch.click();
// AADHAAR
        if (String(data.Aadhaar).toUpperCase() === 'Y') {
        await ovdPage.AadhaarOVD.click();
        await ovdPage.EnterAadhaarbox.fill(String(data.AadhaarLast4));
        await ovdPage.EnterFullname.fill(data.AadhaarName);
                }
//PAN
         if (String(data.pan).toUpperCase() === 'Y') {
         await ovdPage.Panovd.click();
         await ovdPage.enterPAN.fill(String(data.pannum));
                }

 // Passport 
    if (String(data.passport).toUpperCase() === 'Y') {
        await ovdPage.Passportovd.click();
        await ovdPage.EnterPassortnum.fill(data.passportnum);
                }
//VoterID
    if (String(data.Voter).toUpperCase() === 'Y') {
        await ovdPage.Voterovd.click();
        await ovdPage.Voternum.fill(data.Voternum);
                }
//DL
    if (String(data.DrivingLicense).toUpperCase() === 'Y') {
        await ovdPage.DrivingLicenseovd.click();
        await ovdPage.EnterDLnum.fill(data.DrivingLicensenum);
                }
//NREGA
     if (String(data.Nrega).toUpperCase() === 'Y') {
        await ovdPage.Nregaovd.click();
        await ovdPage.EnterNreganum.fill(data.Nreganum);
                }
//NPRletter
     if (String(data.Npr).toUpperCase() === 'Y') {
        await ovdPage.nprovd.click();
        await ovdPage.EnterNprnum.fill(data.NprNum);
                }
        await page.getByText('Search registry', { exact: true }).click();
        const resultTable = page.locator('table.ldv2-table');
        await expect(resultTable).toBeVisible({timeout: 30000});
         await resultTable.screenshot({path: `screenshots/ovdSearch-Result-of-Row-number${data.rowNumber}.png`
        });
            }
        );
    });



