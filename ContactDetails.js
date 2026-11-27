import {expect,test} from '@playwright/test';

export class ContactDetails {
    constructor(page) {
    this.page = page;

    // Country Code
this.countryCodeDropdown = page.locator('span').filter({ hasText: '(+91) India' }).first();

// Mobile Number
this.mobileNumberInput = page.getByPlaceholder('Enter Mobile Number').first();

// Email Address
this.emailAddressInput = page.getByPlaceholder('Enter Email Address').first();

// Mobile Number Verified Through OTP
this.mobileOtpVerifiedYesRadio = page.locator('label.upload-record-radio-pill').filter({ hasText: 'Yes' }).nth(0);
this.mobileOtpVerifiedNoRadio = page.locator('label.upload-record-radio-pill').filter({ hasText: 'No' }).nth(0);

// Mobile Number Verified Through 3rd Party
this.mobileThirdPartyVerifiedYesRadio = page.locator('label.upload-record-radio-pill').filter({ hasText: 'Yes' }).nth(1);
this.mobileThirdPartyVerifiedNoRadio = page.locator('label.upload-record-radio-pill').filter({ hasText: 'No' }).nth(1);

// Email Verified Through OTP
this.emailOtpVerifiedYesRadio = page.locator('label.upload-record-radio-pill').filter({ hasText: 'Yes' }).nth(2);
this.emailOtpVerifiedNoRadio = page.locator('label.upload-record-radio-pill').filter({ hasText: 'No' }).nth(2);

// Buttons
this.backButton = page.getByRole('button', { name: 'Back', exact: true });
this.saveAndNextButton = page.getByRole('button', { name: 'Save & Next', exact: true });
    }
    async verifyCountryCode(data) {
        await this.page.getByLabel('Search Country Code').click();
        await this.countryCodeDropdown.click();
        await this.page.getByTitle(data.countryCode, { exact: true }).click();
    }

    async verifyMobileNumber(data) {
        await this.mobileNumberInput.fill(data.MobileNumber);
        await this.emailAddressInput.fill(data.Email);
    }

async verifyMobileNoVerifiedOTPradio (data){
// Mandatory because Mobile number  has been entered
    if (!data.MobileverifiedRadio?.trim()) {
        throw new Error(
            `MobileverifiedRadio is mandatory for ${data.MobileverifiedRadio}`
        );
    }
    switch (data.MobileverifiedRadio.trim().toUpperCase()) {

        case 'YES':
            await this.mobileOtpVerifiedYesRadio.click();
            break;

        case 'NO':
            await this.mobileOtpVerifiedNoRadio.click();
            break;

        default:
            throw new Error(
                `Invalid NationalityRadio: ${data.MobileverifiedRadio}`
            );
    

}
}
async verifyMobileNoVerified3rdradio (data){
// Mandatory because Mobile number  has been entered
    if (!data.Mobileverified3rdRadio?.trim()) {
        throw new Error(
            `MobileverifiedRadio is mandatory for ${data.Mobileverified3rdRadio}`
        );
    }
    switch (data.Mobileverified3rdRadio.trim().toUpperCase()) {

        case 'YES':
            await this.mobileThirdPartyVerifiedYesRadio.click();
            break;

        case 'NO':
            await this.mobileThirdPartyVerifiedNoRadio.click();
            break;

        default:
            throw new Error(
                `Invalid NationalityRadio: ${data.Mobileverified3rdRadio}`
            );
}
}
async emailOtpVerifiedradio (data) {
// Mandatory because Email  has been entered
    if (!data.emailverifiedRadio?.trim()) {
        throw new Error(
            `MobileverifiedRadio is mandatory for ${data.emailverifiedRadio}`
        );
    }
    switch (data.emailverifiedRadio.trim().toUpperCase()) {

        case 'YES':
            await this.emailOtpVerifiedYesRadio.click();
            break;

        case 'NO':
            await this.emailOtpVerifiedNoRadio.click();
            break;

        default:
            throw new Error(
                `Invalid NationalityRadio: ${data.Mobileverified3rdRadio}`
            );
}
   }
 async SubmitandNext() {
          await this.page.getByRole('button', { name: 'Save & Next', exact: true }).click();

    }
}

export default ContactDetails;