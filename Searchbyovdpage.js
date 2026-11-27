import {expect,test} from '@playwright/test';
export class Searchbyovdpage {

    constructor(page) {
    this.page = page;

this.LiveSearch=page.getByRole('link', { name: 'Live Search' });   
// Aadhaar
this.AadhaarOVD = page.locator('span').filter({ hasText: 'Aadhaar' }).first();
this.EnterAadhaarbox = page.getByPlaceholder('Last 4 digits',{ exact: true });
this.EnterFullname = page.getByPlaceholder('Name as on Aadhaar',{ exact: true });
// PAN
this.Panovd = page.getByText('PAN', { exact: true }).nth(0);
this.enterPAN = page.getByLabel('PAN * (required)', { exact: true });
// Passport
this.Passportovd=page.getByText('Passport', { exact: true });
this.EnterPassortnum=page.getByRole('textbox', { name: 'Passport number * (required)' });
//VoterID
this.Voterovd=page.getByText('Voter ID', { exact: true });
//DrivingLicense
this.DrivingLicenseovd=page.locator('span').filter({ hasText: 'Driving Licence' }).first();
this.EnterDLnum=page.getByLabel('Driving licence number * (required)', { exact: true });
//NREGA
this.Nregaovd=page.getByText('NREGA Job Card', { exact: true });
this.EnterNreganum=page.getByLabel('NREGA job card number * (required)', { exact: true });
//NPR
this.nprovd=page.getByText('NPR Letter', { exact: true });
this.EnterNprnum=page.getByLabel('NPR letter number * (required)', { exact: true }); 
    }

    
}
