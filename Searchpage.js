import {expect,test} from '@playwright/test';

export class Searchpage {
    constructor(page) {
    this.page = page;

    this.LiveSearch=page.getByRole('link', { name: 'Live Search' });
    this.MobileNumberbox=page.getByText('Mobile Number', { exact: true }).nth(0);
    this.EnterMobileNumber=page.getByPlaceholder('10-digit mobile number', { exact: true });
    this.Searchbutton=page.getByText('Search registry', { exact: true });
    //VC
    this.Vcbox = page.getByText('Verifiable Credential', { exact: true });
    this.EnterVCBox = page.getByLabel('CKYC alias * (required)', { exact: true });
    //Ckycnumber
    this.Ckycnumber = page.getByRole('radio', { name: 'CKYC Number' });
    this.EnterCKycbox= page.locator("//input[@id='ldv2-ckycno']");
    this.demographicbox = page.getByText('Demographic', { exact: true });

    //Aadhaar
    this.AadhaarOVD=page.locator('span').filter({ hasText: 'Aadhaar' }).first();
    this.EnterAadhaarbox=page.getByPlaceholder('Last 4 digits', { exact: true });
    this.EnterFullname=page.getByPlaceholder('Name as on Aadhaar', { exact: true });

    //PAN 
    this.Panovd=page.getByText('PAN', { exact: true }).nth(0);
    this.enterPAN =page.getByRole('textbox', { name: 'PAN * (required)' });
    
    //Demographic details
    this.ApplicantFN= page.locator('#ldv2-firstname');
    this.ApplicantMN = page.locator('#ldv2-middlename');
    this.ApplicantLN= page.locator('#ldv2-lastname');
    this.gender=page.getByRole('button', { name: /Gender/i });
    this.Dob= page.locator('input[type="date"]');
    this.RelationDropdown = page.locator('#ldv2-relation');
    this.RelativeFN= page.locator('#ldv2-rel-first');
    this.RelativeMN =page.locator('#ldv2-rel-middle');
    this.RelativeLN= page.locator('#ldv2-rel-last');

    }

    async SearchByMobileNumber (data) {
        await this.LiveSearch.click();
        await this.MobileNumberbox.click();
        await this.EnterMobileNumber.fill(data.mobilenumber);
        await this.Searchbutton.click();
        await this.page.locator('table.ldv2-table').waitFor({state: 'visible',timeout : 20000});  

    }
    async SearchByVC (data) {
         await this.LiveSearch.click();
         await this.Vcbox.click();
         await this.EnterVCBox.fill(data.vc);
         await this.Searchbutton.click();
         await this.page.locator('table.ldv2-table').waitFor({state: 'visible',timeout : 20000});
    }
    async SearchByckycnumber (data) {
        await this.LiveSearch.click();
        await this.Ckycnumber.click();
        await this.EnterCKycbox.fill(data.Ckycnumber);
        await this.Searchbutton.click();
        await this.page.locator('table.ldv2-table').waitFor({state: 'visible',timeout : 20000});
    }
    async SearchbyDemographicDetails (data) {
        await this.LiveSearch.click();
        await this.demographicbox.click();
        if (data.FirstName) {
        await this.ApplicantFN.fill(data.FirstName);
        }
        if (data.MiddleName) {
        await this.ApplicantMN.fill(data.MiddleName);
        }
        if (data.LastName) {
        await this.ApplicantLN.fill(data.LastName);
        }
        await this.gender.click();
        await this.page.getByTitle(data.Gender, { exact: true }).click();
        await this.Dob.fill(data.Dob);
        await this.RelationDropdown.click();
        await this.page.getByTitle(data.Relation, { exact: true }).click();
        if (data.RelativeFirstname) {
        await this.RelativeFN.fill(data.RelativeFirstname);
        }
        if (data.RelativeMiddlename) {
        await this.RelativeMN.fill(data.RelativeMiddlename);
        }
        if (data.RelativeLastname) {
        await this.RelativeLN.fill(data.RelativeLastname);
        }
        await this.Searchbutton.click();
        await this.page.locator('table.ldv2-table').waitFor({state: 'visible',timeout : 20000});
        

    }
    }