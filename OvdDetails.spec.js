import { test, expect } from '@playwright/test';
import * as XLSX from 'xlsx';
import path from 'path';
import fs from 'fs'; // Node.js File System module
import { LoginPage } from './Loginpage';
import { IdentityDetails } from './IdentityDetails';
import { ContactDetails } from './ContactDetails';
import { AddressDetails } from './AddressDetails';
import {OvdDetails} from './OvdDetails';

// ==========================================
//  DEFINE SINGLE SCREENSHOTS FOLDER
// ==========================================
// This creates a folder named 'AllScreenshots' in the root of your project
const SCREENSHOTS_DIR = path.join(process.cwd(), 'AllScreenshots');

// ==========================================
// 1. LOAD TEST DATA SYNCHRONOUSLY
// ==========================================
const excelPath = path.join(process.cwd(), 'testdata', 'testData_create V1.10.xlsx');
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
  test(`Address Details page Test - row ${data.rowNumber}`, async ({ page }) => {
    const login = new LoginPage(page);
    await login.goto();
    await login.fillEmail(process.env.TEST_EMAIL || "rupesh.g@proteantech.in");
    await login.fillPassword(process.env.TEST_PASSWORD || "Pass@1234");
    await login.signIn();
    await login.expectCreateRecordVisible();
    await login.clickCreateRecord();
    await login.clickProceed();

    const identity = new IdentityDetails(page);

    await identity.verifyValidPhotoUploadValidation(data);
    await identity.verifyValidTitlevalidation(data);
    await identity.verifyValidApplicantNameValidation(data);
    await identity.verifyValidFNTitlevalidation(data);
    await identity.verifyValidFatherNameValidation(data);
    await identity.verifyValidFatherNameValidation(data);
    await identity.verifyRadioButtons(data);
    await identity.verifyDOBselection(data);
    await identity.verifyGenderselection(data);
    await identity.verifyTaxIdentityDocument(data);
    await identity.verifyResidentialstatus(data);
    await identity.verifyNationality(data);
    await identity.DisabledStatus(data);

    const Contact = new ContactDetails(page);

    //await Contact.verifyCountryCode(data);
    await Contact.verifyMobileNumber(data);
    await Contact.verifyMobileNoVerifiedOTPradio(data);
    await Contact.verifyMobileNoVerified3rdradio(data);
    await Contact.emailOtpVerifiedradio(data);
    await Contact.SubmitandNext();
 
    const Address = new AddressDetails (page);
    
    await Address.VerifyAddressDetails(data);

    const OVD=  new OvdDetails (page);
    await OVD.VerifyOVDselection(data);
    await OVD.VerifySaveandNextbutton();

    

  });
});

test.afterEach(async ({ page }) => {
  // Click profile/user menu if required
  await page.locator('#dropdown-basic');
  await page.getByText('Logout', { exact: true }).click();
  await page.getByRole('button',{ name : 'Sign out'}).click();
  await expect(page).toHaveURL("https://uat.ckyc.proteantech.me/login");
});