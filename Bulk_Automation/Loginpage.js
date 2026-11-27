import { expect } from '@playwright/test';

export class LoginPage {
  constructor(page) {
    this.page = page;
    this.url = 'https://uat.ckyc.proteantech.me/login';
  }

  async goto() {
    await this.page.goto(this.url);
  }

  async fillEmail(email) {
    await this.page.getByRole('textbox', { name: 'Email, mobile or username *' }).fill('rupesh.g@proteantech.in');
  }

  async fillPassword(password) {
    await this.page.getByRole('textbox', { name: 'Password*' }).fill('Pass@1234');
  }

  async signIn(waitMs = 15000) {
    await this.page.waitForTimeout(waitMs);
    await this.page.getByRole('button', { name: 'Sign In' }).click();
  }

  async clickCreateRecord() {
    await this.page.getByRole('link', { name: 'Create Record' }).click();
  }
  async selectLegal () {
    await this.page.getByRole('button', { name: 'Legal Entity' }).click();

  }
  async clickProceed() {
    await this.page.getByRole('button', { name: 'Proceed' }).click();
  }

 async expectCreateRecordVisible() {
    await expect(this.page.getByRole('link', { name: 'Create Record' })).toBeVisible();
  }
  

}

export default LoginPage;