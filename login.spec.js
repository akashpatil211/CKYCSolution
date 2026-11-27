import { test, expect } from '@playwright/test';
import { LoginPage } from './Loginpage';
import 'dotenv/config';

test('Login Test', async ({ page }) => {
    const login = new LoginPage(page);

    await login.goto();
    await login.fillEmail(process.env.CKYC_EMAIL);
    await login.fillPassword(process.env.CKYC_PASSWORD);
    await login.signIn();

    await login.expectCreateRecordVisible();
    await login.clickCreateRecord();
    await login.clickProceed();
});