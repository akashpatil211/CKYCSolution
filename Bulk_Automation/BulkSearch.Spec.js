import { test, expect } from '@playwright/test';
import * as XLSX from 'xlsx';
import path from 'path';
import fs from 'fs'; // Node.js File System module
import { LoginPage } from './Loginpage';
import { BulkSearch } from './BulkSearch';
import 'dotenv/config';

// ==========================================
//   DEFINE SINGLE SCREENSHOTS FOLDER 
// ==========================================
// This creates a folder named 'AllScreenshots' in the root of your project

const SCREENSHOTS_DIR = path.join(process.cwd(), 'AllScreenshots');

  test(`Positive flow Test`, async ({ page }) => {
    const login = new LoginPage(page);
    const email = process.env.CKYC_EMAIL;
    const password = process.env.CKYC_PASSWORD;
    await login.goto();
    await login.fillEmail(email);
    await login.fillPassword(password);
    await login.signIn();

    const bulksearch = new BulkSearch (page);
    await bulksearch.verifyBulkSearchUpload();
    await bulksearch.captureFullScrollablePage();

  });
  test.afterEach(async ({ page }) => {
  // Click profile/user menu if required
  await page.locator('#dropdown-basic').click();
  await page.getByText('Logout', { exact: true }).click();
  await page.getByRole('button',{ name : 'Sign out'}).click();
  await expect(page).toHaveURL("https://uat.ckyc.proteantech.me/login");
});
