import {expect,test} from '@playwright/test';

export class AddressDetails {
    constructor(page) {
    this.page = page;


this.addressLine1 = page.getByPlaceholder('Enter Address Line 1', { exact: true }).nth(0);
this.addressLine2 = page.locator('input[placeholder="Enter Address Line 2"]').first();
this.addressLine3 = page.locator('input[placeholder="Enter Address Line 3"]').first();

this.countryDropdown = page.getByTitle('Select Country', { exact: true }).nth(0);
this.stateDropdown = page.locator('span').filter({ hasText: 'Select State/UT' }).first();
this.districtDropdown = page.locator('span').filter({ hasText: 'Select District' }).nth(0);

this.cityTownVillage = page.getByPlaceholder('Enter City/Town/Village').nth(0);
this.pinCode = page.getByPlaceholder('Enter Pin Code', { exact: true }).nth(0);
this.digipin = page.locator('input[placeholder="Enter Digipin"]').first();

this.pinCodeNotInMasterCheckbox = page
  .locator('label')
  .filter({ hasText: 'Pin code is not in the CKYCRR master' })
  .first();

this.permanentAddressSupportedYes =  page.locator('span').filter({ hasText: 'Yes' }).nth(1);

this.permanentAddressSupportedNo = page.locator('span').filter({ hasText: 'No' }).nth(1);

this.permanentAddressMatchYes =  page.locator('span').filter({ hasText: 'Yes' }).nth(2);

this.permanentAddressMatchNo = page.locator('span').filter({ hasText: 'No' }).nth(2);

this.permanentAddressMatchKind = page.getByTitle('Select Address match with OVD — match kind', { exact: true });

this.currentAddressSameAsPermanent = page
  .locator('label')
  .filter({ hasText: 'Current Address is same as Permanent Address' })
  .first();

this.currentAddressLine1 = page.locator('input[placeholder="Enter Address Line 1"]').nth(1);
this.currentAddressLine2 = page.locator('input[placeholder="Enter Address Line 2"]').nth(1);
this.currentAddressLine3 = page.locator('input[placeholder="Enter Address Line 3"]').nth(1);

this.currentCountryDropdown = page.locator('button[title="Select Country"]').nth(1);
this.currentStateDropdown = page.locator('button[title="Select State/UT"]').nth(1);
this.currentDistrictDropdown = page.locator('button[title="Select District"]').nth(1);

this.currentCityTownVillage = page.locator('input[placeholder="Enter City/Town/Village"]').nth(1);
this.currentPinCode = page.locator('input[placeholder="Enter Pin Code"]').nth(1);
this.currentDigipin = page.locator('input[placeholder="Enter Digipin"]').nth(1);

this.currentPinCodeNotInMasterCheckbox = page
  .locator('label')
  .filter({ hasText: 'Pin code is not in the CKYCRR master' })
  .nth(1);

this.proofOfAddressDropdown = page
  .locator('button[title="Select Proof of Address"]')
  .first();

this.currentAddressMatchKind = page
  .locator('button[title="Select Current address match with OVD — match kind"]')
  .first();

this.remoteGeoTaggingYes = page
  .locator('label.upload-record-radio-pill')
  .filter({ hasText: 'Yes' })
  .nth(4);

this.remoteGeoTaggingNo = page
  .locator('label.upload-record-radio-pill')
  .filter({ hasText: 'No' })
  .nth(4);

this.positiveVerificationYes = page
  .locator('label.upload-record-radio-pill')
  .filter({ hasText: 'Yes' })
  .nth(5);

this.positiveVerificationNo = page
  .locator('label.upload-record-radio-pill')
  .filter({ hasText: 'No' })
  .nth(5);

this.physicalVerificationReYes = page
  .locator('label.upload-record-radio-pill')
  .filter({ hasText: 'Yes' })
  .nth(6);

this.physicalVerificationReNo = page
  .locator('label.upload-record-radio-pill')
  .filter({ hasText: 'No' })
  .nth(6);

this.physicalVerificationThirdPartyYes = page
  .locator('label.upload-record-radio-pill')
  .filter({ hasText: 'Yes' })
  .nth(7);

this.physicalVerificationThirdPartyNo = page
  .locator('label.upload-record-radio-pill')
  .filter({ hasText: 'No' })
  .nth(7);

this.foreignNationalProofFile = page.locator(
  '#upload-record-proof-foreign-national'
);

this.chooseFileButton = page
  .locator('label[for="upload-record-proof-foreign-national"]')
  .first();

this.backButton = page
  .locator('button.upload-record-secondary-action')
  .filter({ hasText: 'Back' })
  .first();

this.saveAndNextButton = page
  .locator('button.upload-record-primary-action')
  .filter({ hasText: 'Save & Next' })
  .first();

}
async VerifyAddressDetails(data){

   await this.addressLine1.fill(data.Addressline1);
   await this.countryDropdown.click();
   await this.page.getByText(data.Country, { exact: true }).click();
   await this.stateDropdown.click();
   await this.page.getByTitle(data.State, { exact: true }).click();
   await this.districtDropdown.click();
   await this.page.getByTitle(data.District, { exact: true }).click();
   await this.cityTownVillage.fill(data.City);
   await this.pinCode.fill(data.pincode);
   await this.permanentAddressSupportedYes.click();
   await this.permanentAddressMatchNo.click();
   await this.permanentAddressMatchKind.click();
   await this.page.getByTitle('Exact match', { exact: true }).click();
   await this.page.locator("label[class='upload-record-declaration-checkbox-label'] input[type='checkbox']").click();
   await this.page.locator('span').filter({ hasText: 'Yes' }).nth(2).click();
   await this.page.locator('span').filter({ hasText: 'Yes' }).nth(3).click();
   await this.page.locator('span').filter({ hasText: 'Yes' }).nth(4).click();
   await this.page.locator('span').filter({ hasText: 'Yes' }).nth(5).click();
   await this.page.getByRole('button', { name: 'Save & Next'}).click();


}
}
export default AddressDetails;
