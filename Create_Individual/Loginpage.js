import { expect } from '@playwright/test';
import 'dotenv/config';

export class LoginPage {
  constructor(page) {
    this.page = page;
   //this.url= 'https://uat.ckyc.proteantech.me/login';
    this.url = 'https://qa2.ckyc.proteantech.me/login';
    this.emailid = page.getByRole('textbox', { name: 'Email, mobile or username *' });
  }

  async login() {
    const email = process.env.CKYC_EMAIL;
    const password = process.env.CKYC_PASSWORD;
    await this.page.goto(this.url);
    await this.emailid.fill(email);
    await this.fillPassword(password);
    await this.fillcaptcha('00000');
    await this.signIn();
    await this.expectCreateRecordVisible();
  }

  async fillEmail(email) {
    await this.page.getByRole('textbox', { name: 'Email, mobile or username *' }).fill(email);
  }

  async fillPassword(password) {
    await this.page.getByRole('textbox', { name: 'Password*' }).fill(password);
  }

  async fillcaptcha(captcha = '00000') {
    await this.page.locator("//input[@id='captcha']").fill(captcha);
  }

  //async signIn(waitMs = 15000) {
    //await this.page.waitForTimeout(waitMs);
    async signIn (){
    await this.page.getByRole('button', { name: 'Sign In' }).click();
  }

  async expectCreateRecordVisible() {
    await expect(this.page.getByRole('link', { name: 'Create Record' })).toBeVisible();
  }
}

export default LoginPage;