import { test, expect } from '@playwright/test';
import { LoginPage } from './Loginpage';
import 'dotenv/config';

test('Login Test', async ({ page }) => {
    const login = new LoginPage(page);
    const email = process.env.CKYC_EMAIL;
    const password = process.env.CKYC_PASSWORD;
    await login.goto();
    await login.fillEmail(email);
    await login.fillPassword(password);
    await login.fillcaptcha('00000');
    await login.signIn();
    // verify that 'Create Record' link is visible after login
    await login.expectCreateRecordVisible();
    
  });