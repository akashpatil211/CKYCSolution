import { test, expect } from '@playwright/test';
import * as XLSX from 'xlsx';
import path from 'path';
import fs from 'fs'; // Node.js File System module
import { LoginPage } from './Loginpage';
import { BulkUpdateLegal } from './BulkUpdateLegal';
import 'dotenv/config';


const SCREENSHOTS_DIR = path.join(process.cwd(), 'AllScreenshots');

  test(`Positive flow Test of Bulk Update`, async ({ page }) => {
    const login = new LoginPage(page);
    const email = process.env.CKYC_EMAIL;
    const password = process.env.CKYC_PASSWORD;
    await login.goto();
    await login.fillEmail(email);
    await login.fillPassword(password);
    await login.signIn();

    const bulkupdateLegal = new BulkUpdateLegal (page);
    await bulkupdateLegal.BulkUpdateLegalFileUpload();
  });
        test.afterEach(async ({ page }) => {
      // Click profile/user menu if required
      await page.locator('#dropdown-basic').click();
      await page.getByText('Logout', { exact: true }).click();
      await page.getByRole('button',{ name : 'Sign out'}).click();
      await expect(page).toHaveURL("https://uat.ckyc.proteantech.me/login");
    });


