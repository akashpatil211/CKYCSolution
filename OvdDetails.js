import {expect,test} from '@playwright/test';

export class OvdDetails {
    constructor(page) {
    this.page = page;

this.AadhaarType = page.getByText('AADHAAR', { exact: true })
this.AadhaarNumber = page.getByRole('textbox', { name: 'Enter ID Number' });
this.AadhaarInputfile = page.getByText('Choose File');

//Passport

this.PassportNumber = page.getByRole('textbox', { name: 'Enter ID Number' });
this.PassportInputfile = page.getByText('Choose File');

//DL

this.DLnumber = page.getByPlaceholder('Enter ID Number', { exact: true });
this.DLInputfile = page.getByText('Choose File');

//Voter ID 
this.Voternumber = page.getByPlaceholder('Enter ID Number', { exact: true });
this.VoterInputfile = page.getByText('Choose File');

//NREGA CARD 

this.NREGAnumber = page.getByPlaceholder('Enter ID Number', { exact: true });
this.NREGAInputfile = page.getByText('Choose File');

//NPR 
this.NPRnumber = page.getByPlaceholder('Enter ID Number', { exact: true });
this.NPRInputfile = page.getByText('Choose File');


    }
    async VerifyOVDselection (data) {
      
     const OVDselection = String(data.OVD).trim();
      
     if (OVDselection === 'Aadhaar/VID') {
        
        await this.page.getByText('Select OVD Type', { exact: true }).click();
        await this.page.getByTitle(data.OVD, { exact: true }).click();
        await this.AadhaarType.click();
        await this.AadhaarNumber.fill(data.AadhaarNumber);
        await this.page.getByText('Select Mode of Aadhaar Verification', { exact: true }).click();
        await this.page.getByTitle('Proof of Possession of Aadhaar', { exact: true }).click();
        await this.page.getByText('Yes', { exact: true }).nth(0).click();
        await this.page.getByText('Yes', { exact: true }).nth(1).click();
        await this.page.getByText('Yes', { exact: true }).nth(2).click();
        await this.AadhaarInputfile.setInputFiles(data.OVDPath); 

    } else if (OVDselection === 'Passport') {
        await this.page.getByText('Select OVD Type', { exact: true }).click();
        await this.page.getByTitle(data.OVD, { exact: true }).click();
        await this.PassportNumber.fill(data.Passportnum);
        await this.page.getByRole('textbox', { name: 'Select Passport Expiry Date' }).click();
        await this.page.getByRole('button', { name: '30' }).click();
        await this.page.getByText('Yes', { exact: true }).nth(0).click();
        await this.PassportInputfile.setInputFiles(data.OVDPath); 

    }  else if (OVDselection === 'Driving License') {
        await this.page.getByText('Select OVD Type', { exact: true }).click();
        await this.page.getByTitle(data.OVD, { exact: true }).click();
        await this.DLnumber.fill(data.Dlnum);
        await this.page.getByPlaceholder('Select Driving License Expiry Date', { exact: true }).click();
        await this.page.getByRole('button', { name: '30' }).click();
        await this.page.getByText('Yes', { exact: true }).nth(0);
        await this.DLInputfile.setInputFiles(data.OVDPath); 

}      else if (OVDselection === 'Voter ID') {
        await this.page.getByText('Select OVD Type', { exact: true }).click();
        await this.page.getByTitle(data.OVD, { exact: true }).click();
        await this.Voternumber.fill(data.VoterNum);
        await this.page.getByText('Yes', { exact: true }).nth(0).click();
        await this.VoterInputfile.setInputFiles(data.OVDPath);

    }   else if (OVDselection === 'NREGA Job Card') {    
        await this.page.getByText('Select OVD Type', { exact: true }).click();
        await this.page.getByTitle(data.OVD, { exact: true }).click();
        await this.NREGAnumber.fill(data.NREGAnum);
        await this.page.getByText('Yes', { exact: true }).nth(0).click();
        await this.NREGAInputfile.setInputFiles(data.OVDPath);  

    } else if (OVDselection === 'NPR Letter') {    
        await this.page.getByText('Select OVD Type', { exact: true }).click();
        await this.page.getByTitle(data.OVD, { exact: true }).click();
        await this.NPRnumber.fill(data.NPRnum);
        await this.page.getByText('Yes', { exact: true }).nth(0).click();
        await this.NPRInputfile.setInputFiles(data.OVDPath); 
}


} async VerifySaveandNextbutton () {

    await this.page.getByText('Save & Next').click();

} 
}
export default OvdDetails;