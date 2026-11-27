import {expect,test} from '@playwright/test';

export class SearchLegalpage {
    constructor(page) {
    this.page = page;

    this.LiveSearch=page.getByRole('link', { name: 'Live Search' });
    this.selectentitytype=page.getByText('Legal Entity', { exact: true }).nth(0);
    this.MobileNumberbox=page.getByText('Mobile Number', { exact: true }).nth(0);
    this.EnterMobileNumber=page.getByPlaceholder('10-digit mobile number', { exact: true });
    this.Searchbutton=page.getByText('Search registry', { exact: true });
    this.Ckycnumberoption = page.locator("div[aria-label='Other search criteria'] button:nth-child(1)");
    this.EnterCKYCnumber = page.locator("//input[@id='ldv2-ckycno']");

    }

    async SearchByMobileNumber (data) {
        await this.LiveSearch.click();
        await this.selectentitytype.click();
        await this.MobileNumberbox.click();
        await this.EnterMobileNumber.fill(data.mobilenumber);
        await this.Searchbutton.click();
        await this.page.locator('table.ldv2-table').waitFor({state: 'visible',timeout : 10000});  

    }

    async SearchByCKYCnumber (data) {
          await this.LiveSearch.click();
          await this.selectentitytype.click();
          await this.Ckycnumberoption.click();
          await this.EnterCKYCnumber.fill(data.Ckycnumber);
          await this.Searchbutton.click();
          await this.page.locator('table.ldv2-table').waitFor({state: 'visible',timeout : 20000});  

    }
    
}