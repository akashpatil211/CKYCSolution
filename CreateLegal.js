import {expect,test} from '@playwright/test';
import fs from 'fs';
import path from 'path';

export class CreateLegal {
    constructor(page) {
        this.page=page;

//Entity Details page

this.CustomerID= page.getByRole('textbox', { name: 'Enter Customer ID' });

this.entityConstitutionDropdown = page.getByText('Select Entity Constitution', { exact: true });

this.Publiclimitedvalue= page.getByText('Public Limited Company', { exact: true });

this.Partnershipfirmvalue= page.getByText('Partnership Firm', { exact: true });

this.LLPValue = page.getByText('Limited Liability Partnership', { exact: true });

this.TrustValue= page.getByText('Trust', { exact: true });

this.HUFValue = page.getByTitle('HUF', { exact: true });

this.BOIValue = page.getByText('Unincorporated Association or Body of Individual', { exact: true });

this.solevalue = page.getByTitle('Sole Proprietorship', { exact: true });

this.page.getByRole('textbox', { name: 'Enter Customer ID' });

this.entityname= page.getByRole('textbox', { name: 'Enter Entity Name' });

this.PlaceofRegistration =page.getByRole('textbox', { name: 'Enter place' });

this.dateOfCommencementInput = page.locator("label.upload-record-mini-label")
.filter({ hasText: /^Date of commencement of business/ }).locator("..").getByPlaceholder("Select date").first();

this.dateOfIncorporationInput =page.locator("label.upload-record-mini-label").filter({ hasText: /^Date of Incorporation\/Registration\/Formation/ })
  .locator("..").getByPlaceholder("Select date").first();

this.tinGstRegistrationNumberInput = page.getByPlaceholder("Enter TIN/GST Registration Number").first();

this.tinGstRegistrationDocumentInput = page.locator("#upload-record-legal-tin-gst-document").first();

this.panCardInput = page.getByPlaceholder("Enter PAN Card").first();

this.panImageInput = page.locator("#upload-record-pan-file").first();

this.panVerifiedYesRadio = page.locator("label.upload-record-radio-pill:has(input[name='panVerified'])")
  .filter({ hasText: /^Yes$/ });

this.panVerifiedNoRadio = page.locator("label.upload-record-radio-pill:has(input[name='panVerified'])")
  .filter({ hasText: /^No$/ });

this.saveAndNextButton = page.getByRole("button", { name: "Save & Next" }).first();

//Contact Page
this.mobileNumberInput = page.getByPlaceholder("Enter Mobile Number");

this.emailAddressInput = page.getByPlaceholder("Enter Email Address");

this.secondaryCountryCodeSelect = page.locator('span').filter({ hasText: 'Select Secondary Country Code' }).first();

this.secondaryMobileNumberInput = page.getByPlaceholder("Enter Secondary Mobile Number");

this.secondaryEmailAddressInput = page.getByPlaceholder("Enter Secondary Email Address");

//Address page
this.addressLine1 = page.getByPlaceholder('Enter Address Line 1').nth(0);

this.addressLine2 = page.getByPlaceholder('Enter Address Line 2').nth(0);

this.addressLine3 = page.getByPlaceholder('Enter Address Line 3').nth(0);

this.country =page.getByTitle('(IN) India', { exact: true });

this.state = page.getByTitle('Select State/UT', { exact: true }).nth(0);

this.district = page.getByTitle('Select District', { exact: true }).nth(0);

this.city = page.getByPlaceholder('Enter City/Town/Village').nth(0);

this.pinCode = page.getByPlaceholder('Enter Pin Code').nth(0);

this.digipin = page.getByPlaceholder('Enter Digipin');

this.proofOfAddress = page.locator('span').filter({ hasText: 'Select Proof of Address' }).first();

this.chooseFile = page.locator('label').filter({ hasText: 'Choose File' }).first();

this.sameAsRegisteredAddress = page.getByText('As same as Registered Address', { exact: true });

this.backButton = page.getByRole('button', { name: 'Back', exact: true });

this.saveAndNext = page.getByRole('button', { name: 'Save & Next', exact: true });

//Proof of Identity and Address page :

this.cin = page.getByPlaceholder('Enter CIN');

this.certificateOfIncorporation = page.locator("//label[@for='upload-record-legal-step4-certificateOfIncorporation'][normalize-space()='Choose File']");

this.memorandumAndArticlesOfAssociation = page.locator("//label[@for='upload-record-legal-step4-memorandumAndArticlesOfAssociation'][normalize-space()='Choose File']");

this.boardResolutionPowerOfAttorney = page.locator("//label[@for='upload-record-legal-step4-boardResolutionPowerOfAttorney'][normalize-space()='Choose File']");

this.seniorManagementPositionsList = page.locator("//label[@for='upload-record-legal-step4-seniorManagementPositionsList'][normalize-space()='Choose File']");

this.certificateOfCommencementOfBusiness = page.locator("//label[@for='upload-record-legal-step4-certificateOfCommencementOfBusiness'][normalize-space()='Choose File']");

this.additionalSupportingDocument = page.locator('label[for="upload-record-legal-step4-additionalSupportingDocument"]');

this.Registrationnumber = page.getByRole('textbox', { name: 'Enter Registration Number' });

this.Registrationcertificate = page.locator("//label[@for='upload-record-legal-step4-registrationCertificate'][normalize-space()='Choose File']");

this.Partnershipdeeddoc = page.locator("//label[@for='upload-record-legal-step4-partnershipDeed'][normalize-space()='Choose File']");

this.Nameofpartnerdoc = page.locator("//label[@for='upload-record-legal-step4-namesOfAllPartnersList'][normalize-space()='Choose File']");

this.LLpin = page.getByPlaceholder('Enter LLPIN', { exact: true })

this.llpincertificate = page.locator("//label[@for='upload-record-legal-step4-llpinCertificate'][normalize-space()='Choose File']");

this.Trustdeed= page.locator("//label[@for='upload-record-legal-step4-trustDeed'][normalize-space()='Choose File']");

this.NameofTrustee =page.locator("//label[@for='upload-record-legal-step4-namesOfAllBeneficiariesTrusteesSettlorAuthorsList'][normalize-space()='Choose File']");

this.Supportingdoc = page.locator("//label[@for='upload-record-legal-step4-supportingPoiDocument'][normalize-space()='Choose File']");

this.managingbodydoc = page.locator("//label[@for='upload-record-legal-step4-managingBodyList'][normalize-space()='Choose File']")

this.Associationdoc= page.locator("//label[@for='upload-record-legal-step4-associationExistenceProof'][normalize-space()='Choose File']")

this.proofofactivity1= page.locator("//label[@for='upload-record-legal-step4-activityProofOne'][normalize-space()='Choose File']");

this.backButton = page.getByRole('button', { name: 'Back', exact: true });

this.saveAndNext = page.getByRole('button', { name: 'Save & Next', exact: true });

//KYC details

// Certified Copies
this.certifiedCopiesYes = page.locator("label.upload-record-radio-pill:has(input[name='certifiedCopies'])").filter({ hasText: /^Yes$/ });
this.certifiedCopiesNo = page.locator("label.upload-record-radio-pill:has(input[name='certifiedCopies'])").filter({ hasText: /^No$/ });

// Equivalent Electronic Document (E-Doc)
this.equivalentEDocYes = page.locator("label.upload-record-radio-pill:has(input[name='equivalentEDoc'])").filter({ hasText: /^Yes$/ });
this.equivalentEDocNo = page.locator("label.upload-record-radio-pill:has(input[name='equivalentEDoc'])").filter({ hasText: /^No$/ });

// Verification from Digilocker
this.verifiedFromDigilockerYes = page.locator("label.upload-record-radio-pill:has(input[name='verifiedFromDigilocker'])").filter({ hasText: /^Yes$/ });
this.verifiedFromDigilockerNo = page.locator("label.upload-record-radio-pill:has(input[name='verifiedFromDigilocker'])").filter({ hasText: /^No$/ });

// KYC Verification Date
this.kycVerificationDate = page.locator("input[placeholder='Select KYC Verification Date']");

// KYC Verification Employee Name
this.kycVerificationEmployeeName = page.locator("input[placeholder='Enter KYC Verification Employee Name']");

// KYC Verification Employee Code
this.kycVerificationEmployeeCode = page.locator("input[placeholder='Enter KYC Verification Employee Code']");

// KYC Verification Employee Designation
this.kycVerificationEmployeeDesignation = page.locator("input[placeholder='Enter KYC Verification Employee Designation']");

// KYC Verification Employee Branch
this.kycVerificationEmployeeBranch = page.locator("input[placeholder='Enter KYC Verification Employee Branch']");

// KYC Verification Employee CKYC ID
this.kycVerificationEmployeeCKYCID = page.locator("input[placeholder='Enter KYC Verification Employee CKYC ID']");


this.remarks = page.locator("textarea[placeholder='Enter Remarks']");


// Back
this.backButton = page.locator("button.upload-record-secondary-action").filter({ hasText: /^Back$/ });

// Save & Next
this.saveAndNextButton = page.locator("button.upload-record-primary-action").filter({ hasText: /^Save & Next$/ });

//Client
this.ClientConsentUpload = page.locator("//label[@for='upload-record-declaration-supporting-document'][normalize-space()='Choose File']");

//Under Taking

this.Undertakingconsent = page.locator("//label[@for='upload-record-undertaking-document'][normalize-space()='Choose File']");

//KYC Place 

this.KYCplace = page.getByPlaceholder('Enter Place', { exact: true });

//Submitbutton of page 8 .

this.Submitbutton = page.getByText('Submit', { exact: true });


}

    async verifyLegalflow (data){
    const EntityConstitution  = String(data.EntityConstitutionValue).trim();
        if ( EntityConstitution === 'PublicLimitedCompany') {
            await this.entityConstitutionDropdown.click();
            await this.Publiclimitedvalue.click();
            await this.CustomerID.fill(data.Customerid);
            await this.entityname.fill(data.EntityName);
            await this.PlaceofRegistration.fill(data.PlaceofRegitration);
        //    await this.page.getByLabel('Yes', { exact: true }).nth(0).click();
            await this.dateOfCommencementInput.fill(data.DOC);
            await this.dateOfIncorporationInput.fill(data.DOI);
            if (data.GSTINNo) {
                await this.tinGstRegistrationNumberInput.fill(data.GSTINNo);
                await this.tinGstRegistrationDocumentInput.setInputFiles(data.gstDocpath);
            }
            await this.panCardInput.fill(data.Pan);
            await this.panImageInput.setInputFiles(data.PANdocpath);
            const PANVerified = String(data.PANradiobutton).trim();
                    if (PANVerified === 'Yes') {
        await this.panVerifiedYesRadio.click();
    }   else if (PANVerified === 'No') {
        await this.panVerifiedNoRadio.click();
        }
        await this.saveAndNextButton.click();
        await this.mobileNumberInput.fill(data.MobileNumber);
        await this.emailAddressInput.fill(data.email);
        if (data.SecondaryCountryCode) {
        await this.secondaryCountryCodeSelect.click();
        await this.page.locator("//button[normalize-space()='(+91) India']").click();
        await this.secondaryMobileNumberInput.fill(data.SecondaryMobileNumber);
        await this.secondaryEmailAddressInput.fill(data.SecondaryEmail);
}
        await this.saveAndNextButton.click();
        await this.addressLine1.fill(data.Regiaddressline1);
        if (data.Regiaddressline2) {
        await this.addressLine2.fill(data.Regiaddressline2);
        }
        if (data.Regiaddressline3) {
        await this.addressLine3.fill(data.Regiaddressline3);
      }
      await this.country.click();
      await this.page.getByTitle(data.Country, { exact: true }).nth(0).click();
      await this.state.click();
      await this.page.getByTitle(data.State, { exact: true }).nth(0).click();
      await this.district.click();
      await this.page.getByText(data.District, { exact: true }).nth(0).click();
      await this.city.fill(data.City);
      await this.pinCode.fill(data.Pincode);
      await this.proofOfAddress.click();
      await this.page.getByText(data.RegiPOA, { exact: true }).click();
      await this.chooseFile.setInputFiles(data.RegiPOADoc);
      await this.sameAsRegisteredAddress.click();
      await this.saveAndNextButton.click();
      await this.cin.fill(data.Cin);
      await this.certificateOfIncorporation.setInputFiles(data.CINDoc);
      await this.memorandumAndArticlesOfAssociation.setInputFiles(data.MaAoADoc);
      await this.boardResolutionPowerOfAttorney.setInputFiles(data.PowerofAttorneyDoc);
      await this.seniorManagementPositionsList.setInputFiles(data.NamesofpersonsDoc);
      await this.certificateOfCommencementOfBusiness.setInputFiles(data.CocDoc);
      await this.saveAndNextButton.click();
      await this.page.getByTitle('Select Related Person Type').click();
      await this.page.getByTitle(data.Relatedpartyrelation, { exact: true }).click();
      await this.page.getByRole('textbox', { name: 'Enter CKYC Number' }).fill(data.RelatedCKYC);
      await this.page.getByText('+ Add', { exact: true }).click();
      await this.saveAndNextButton.click();
      await this.certifiedCopiesYes.click();
      await this.equivalentEDocYes.click();
      await this.verifiedFromDigilockerYes.click();
      await this.kycVerificationDate.fill(data.KYCDate);
      await this.kycVerificationEmployeeName.fill(data.Empname);
      await this.kycVerificationEmployeeCode.fill(data.Empcode);
      await this.kycVerificationEmployeeDesignation.fill(data.EmpDesignation);
      await this.kycVerificationEmployeeBranch.fill(data.EmpBranch);
      await this.kycVerificationEmployeeCKYCID.fill(data.EmpCKYC);
      await this.saveAndNextButton.click();
      await this.page.getByLabel('I hereby confirm that I have read and understood the above and agree to the terms stated there in.*').click();
      await this.ClientConsentUpload.setInputFiles(data.ConsentDoc);
      await this.Undertakingconsent.setInputFiles(data.UndertakingDoc);
      await this.KYCplace.fill(data.KYCplace);
      await this.page.getByText('Save & Preview', { exact: true }).click();
      await this.page.waitForLoadState('networkidle', { timeout: 30000 }).catch(() => {});
      await this.page.waitForTimeout(1500);
    //Start of Partnership firm loop
    } else if (EntityConstitution === 'PartnershipFirm') {
        await this.entityConstitutionDropdown.click();
        await this.Partnershipfirmvalue.click();
            await this.CustomerID.fill(data.Customerid);
            await this.entityname.fill(data.EntityName);
            await this.PlaceofRegistration.fill(data.PlaceofRegitration);
            await this.page.getByText('Yes', { exact: true }).nth(0).click();
            await this.dateOfIncorporationInput.fill(data.DOI);
            if (data.GSTINNo) {
                await this.tinGstRegistrationNumberInput.fill(data.GSTINNo);
                await this.tinGstRegistrationDocumentInput.setInputFiles(data.gstDocpath);
            }
            await this.panCardInput.fill(data.Pan);
            await this.panImageInput.setInputFiles(data.PANdocpath);
            const PANVerified = String(data.PANradiobutton).trim();
                    if (PANVerified === 'Yes') {
        await this.panVerifiedYesRadio.click();
    }   else if (PANVerified === 'No') {
        await this.panVerifiedNoRadio.click();
        }
        await this.saveAndNextButton.click();
        await this.mobileNumberInput.fill(data.MobileNumber);
        await this.emailAddressInput.fill(data.email);
        if (data.SecondaryCountryCode) {
        await this.secondaryCountryCodeSelect.click();
        await this.page.locator("//button[normalize-space()='(+91) India']").click();
        await this.secondaryMobileNumberInput.fill(data.SecondaryMobileNumber);
        await this.secondaryEmailAddressInput.fill(data.SecondaryEmail);
}
        await this.saveAndNextButton.click();
        await this.addressLine1.fill(data.Regiaddressline1);
        if (data.Regiaddressline2) {
        await this.addressLine2.fill(data.Regiaddressline2);
        }
        if (data.Regiaddressline3) {
        await this.addressLine3.fill(data.Regiaddressline3);
      }
      await this.country.click();
      await this.page.getByTitle(data.Country, { exact: true }).nth(0).click();
      await this.state.click();
      await this.page.getByTitle(data.State, { exact: true }).nth(0).click();
      await this.district.click();
      await this.page.getByText(data.District, { exact: true }).nth(0).click();
      await this.city.fill(data.City);
      await this.pinCode.fill(data.Pincode);
      await this.proofOfAddress.click();
      await this.page.getByText(data.RegiPOA, { exact: true }).click();
      await this.chooseFile.setInputFiles(data.RegiPOADoc);
      await this.sameAsRegisteredAddress.click();
      await this.saveAndNextButton.click();
      await this.Registrationnumber.fill(data.Registrationno);
      await this.Registrationcertificate.setInputFiles(data.Rcdoc);
      await this.Partnershipdeeddoc.setInputFiles(data.Partnershipdeeddoc);
      await this.Nameofpartnerdoc.setInputFiles(data.NameofPartnerDoc);
      await this.saveAndNextButton.click();
      await this.page.getByTitle('Select Related Person Type').click();
      await this.page.getByTitle(data.Relatedpartyrelation, { exact: true }).click();
      const Relatedparty = String(data.Relatedpartyrelation).trim();
      if (data.Relatedpartyrelation === 'Beneficial Owner') {
        await this.page.getByText('Select Controlling Interest', { exact: true }).click();
        await this.page.getByRole('button', { name: 'Through other means' }).click();
        await this.page.getByRole('spinbutton', { name: 'Enter percentage between 1 and 100' }).fill('40');
      }
      await this.page.getByRole('textbox', { name: 'Enter CKYC Number' }).fill(data.RelatedCKYC);
      await this.page.getByText('+ Add', { exact: true }).click();
      await this.saveAndNextButton.click();
      await this.certifiedCopiesYes.click();
      await this.equivalentEDocYes.click();
      await this.verifiedFromDigilockerYes.click();
      await this.kycVerificationDate.fill(data.KYCDate);
      await this.kycVerificationEmployeeName.fill(data.Empname);
      await this.kycVerificationEmployeeCode.fill(data.Empcode);
      await this.kycVerificationEmployeeDesignation.fill(data.EmpDesignation);
      await this.kycVerificationEmployeeBranch.fill(data.EmpBranch);
      await this.kycVerificationEmployeeCKYCID.fill(data.EmpCKYC);
      await this.saveAndNextButton.click();
      await this.page.getByLabel('I hereby confirm that I have read and understood the above and agree to the terms stated there in.*').click();
      await this.ClientConsentUpload.setInputFiles(data.ConsentDoc);
      await this.Undertakingconsent.setInputFiles(data.UndertakingDoc);
      await this.KYCplace.fill(data.KYCplace);
      await this.page.getByText('Save & Preview', { exact: true }).click();
      await this.page.waitForLoadState('networkidle', { timeout: 30000 }).catch(() => {});
      await this.page.waitForTimeout(1500);
      //Start of llp
    } else if (EntityConstitution === 'LLP') {
        await this.entityConstitutionDropdown.click();
        await this.LLPValue.click();
            await this.CustomerID.fill(data.Customerid);
            await this.entityname.fill(data.EntityName);
            await this.PlaceofRegistration.fill(data.PlaceofRegitration);
            await this.dateOfIncorporationInput.fill(data.DOI);
            if (data.GSTINNo) {
                await this.tinGstRegistrationNumberInput.fill(data.GSTINNo);
                await this.tinGstRegistrationDocumentInput.setInputFiles(data.gstDocpath);
            }
            await this.panCardInput.fill(data.Pan);
            await this.panImageInput.setInputFiles(data.PANdocpath);
            const PANVerified = String(data.PANradiobutton).trim();
                    if (PANVerified === 'Yes') {
        await this.panVerifiedYesRadio.click();
    }   else if (PANVerified === 'No') {
        await this.panVerifiedNoRadio.click();
        }
        await this.saveAndNextButton.click();
        await this.mobileNumberInput.fill(data.MobileNumber);
        await this.emailAddressInput.fill(data.email);
        if (data.SecondaryCountryCode) {
        await this.secondaryCountryCodeSelect.click();
        await this.page.locator("//button[normalize-space()='(+91) India']").click();
        await this.secondaryMobileNumberInput.fill(data.SecondaryMobileNumber);
        await this.secondaryEmailAddressInput.fill(data.SecondaryEmail);
}
        await this.saveAndNextButton.click();
        await this.addressLine1.fill(data.Regiaddressline1);
        if (data.Regiaddressline2) {
        await this.addressLine2.fill(data.Regiaddressline2);
        }
        if (data.Regiaddressline3) {
        await this.addressLine3.fill(data.Regiaddressline3);
      }
      await this.country.click();
      await this.page.getByTitle(data.Country, { exact: true }).nth(0).click();
      await this.state.click();
      await this.page.getByTitle(data.State, { exact: true }).nth(0).click();
      await this.district.click();
      await this.page.getByText(data.District, { exact: true }).nth(0).click();
      await this.city.fill(data.City);
      await this.pinCode.fill(data.Pincode);
      await this.proofOfAddress.click();
      await this.page.getByText(data.RegiPOA, { exact: true }).click();
      await this.chooseFile.setInputFiles(data.RegiPOADoc);
      await this.sameAsRegisteredAddress.click();
      await this.saveAndNextButton.click();
      await this.LLpin.fill(data.llpin);
      await this.llpincertificate.setInputFiles(data.llpindoc);
      await this.Partnershipdeeddoc.setInputFiles(data.Partnershipdeeddoc);
      await this.Nameofpartnerdoc.setInputFiles(data.NameofPartnerDoc);
      await this.saveAndNextButton.click();
      await this.page.getByTitle('Select Related Person Type').click();
      await this.page.getByTitle(data.Relatedpartyrelation, { exact: true }).click();
      await this.page.getByRole('textbox', { name: 'Enter CKYC Number' }).fill(data.RelatedCKYC);
      const Relatedparty = String(data.Relatedpartyrelation).trim();
      if (data.Relatedpartyrelation === 'Beneficial Owner') {
        await this.page.getByText('Select Controlling Interest', { exact: true }).click();
        await this.page.getByRole('button', { name: 'Through other means' }).click();
        await this.page.getByRole('spinbutton', { name: 'Enter percentage between 1 and 100' }).fill('40');
      }
      await this.page.getByText('+ Add', { exact: true }).click();
      await this.saveAndNextButton.click();
      await this.certifiedCopiesYes.click();
      await this.equivalentEDocYes.click();
      await this.verifiedFromDigilockerYes.click();
      await this.kycVerificationDate.fill(data.KYCDate);
      await this.kycVerificationEmployeeName.fill(data.Empname);
      await this.kycVerificationEmployeeCode.fill(data.Empcode);
      await this.kycVerificationEmployeeDesignation.fill(data.EmpDesignation);
      await this.kycVerificationEmployeeBranch.fill(data.EmpBranch);
      await this.kycVerificationEmployeeCKYCID.fill(data.EmpCKYC);
      await this.saveAndNextButton.click();
      await this.page.getByLabel('I hereby confirm that I have read and understood the above and agree to the terms stated there in.*').click();
      await this.ClientConsentUpload.setInputFiles(data.ConsentDoc);
      await this.Undertakingconsent.setInputFiles(data.UndertakingDoc);
      await this.KYCplace.fill(data.KYCplace);
      await this.page.getByText('Save & Preview', { exact: true }).click();
      await this.page.waitForLoadState('networkidle', { timeout: 30000 }).catch(() => {});
      await this.page.waitForTimeout(1500);
     
    //Start of Trust
    } else if (EntityConstitution === 'Trust') {
        await this.entityConstitutionDropdown.click();
        await this.TrustValue.click();
        await this.CustomerID.fill(data.Customerid);
        await this.entityname.fill(data.EntityName);
        await this.page.locator('span').filter({ hasText: 'Yes' }).first().click();
        await this.PlaceofRegistration.fill(data.PlaceofRegitration);
        await this.dateOfIncorporationInput.fill(data.DOI);
        const TaxIdentityDoc = String (data.TaxidentityDoc).trim();
        if (TaxIdentityDoc === 'PAN Card') {
        await this.page.getByText('Select Document Type', { exact: true }).click();
        await this.page.locator("//button[normalize-space()='PAN Card']").click();
        await this.panCardInput.fill(data.Pan);
        await this.panImageInput.setInputFiles(data.PANdocpath);
        await this.panVerifiedYesRadio.click();

         } else if (TaxIdentityDoc === 'Form 97 (erstwhile Form 60)') {
        await this.page.getByText('Select Document Type', { exact: true }).click();
        await this.page.locator("button[class='upload-record-custom-select-option is-selected']").click();
         }
        await this.saveAndNextButton.click();
        await this.mobileNumberInput.fill(data.MobileNumber);
        await this.emailAddressInput.fill(data.email);
        if (data.SecondaryCountryCode) {
        await this.secondaryCountryCodeSelect.click();
        await this.page.locator("//button[normalize-space()='(+91) India']").click();
        await this.secondaryMobileNumberInput.fill(data.SecondaryMobileNumber);
        await this.secondaryEmailAddressInput.fill(data.SecondaryEmail);
        await this.saveAndNextButton.click();
        await this.addressLine1.fill(data.Regiaddressline1);
        if (data.Regiaddressline2) {
        await this.addressLine2.fill(data.Regiaddressline2);
        }
        if (data.Regiaddressline3) {
        await this.addressLine3.fill(data.Regiaddressline3);
      }
      await this.country.click();
      await this.page.getByTitle(data.Country, { exact: true }).nth(0).click();
      await this.state.click();
      await this.page.getByTitle(data.State, { exact: true }).nth(0).click();
      await this.district.click();
      await this.page.getByText(data.District, { exact: true }).nth(0).click();
      await this.city.fill(data.City);
      await this.pinCode.fill(data.Pincode);
      await this.proofOfAddress.click();
      await this.page.getByText(data.RegiPOA, { exact: true }).click();
      await this.chooseFile.setInputFiles(data.RegiPOADoc);
      await this.sameAsRegisteredAddress.click();
      await this.saveAndNextButton.click();
      await this.Registrationnumber.fill(data.Registrationno);
      await this.Registrationcertificate.setInputFiles(data.Rcdoc);
      await this.Trustdeed.setInputFiles(data.Trustdeed);
      await this.NameofTrustee.setInputFiles(data.NameofTrusteeDOC);
      await this.saveAndNextButton.click();
      await this.page.getByTitle('Select Related Person Type').click();
      await this.page.getByTitle(data.Relatedpartyrelation, { exact: true }).click();
       const Relatedparty = String(data.Relatedpartyrelation).trim();
      if (data.Relatedpartyrelation === 'Beneficial Owner') {
        await this.page.getByText('Select Controlling Interest', { exact: true }).click();
        await this.page.getByRole('button', { name: 'Through other means' }).click();
        await this.page.getByRole('spinbutton', { name: 'Enter percentage between 1 and 100' }).fill('40');
      }
      await this.page.getByRole('textbox', { name: 'Enter CKYC Number' }).fill(data.RelatedCKYC);
      await this.page.getByText('+ Add', { exact: true }).click();
      await this.saveAndNextButton.click();
      await this.certifiedCopiesYes.click();
      await this.equivalentEDocYes.click();
      await this.verifiedFromDigilockerYes.click();
      await this.kycVerificationDate.fill(data.KYCDate);
      await this.kycVerificationEmployeeName.fill(data.Empname);
      await this.kycVerificationEmployeeCode.fill(data.Empcode);
      await this.kycVerificationEmployeeDesignation.fill(data.EmpDesignation);
      await this.kycVerificationEmployeeBranch.fill(data.EmpBranch);
      await this.kycVerificationEmployeeCKYCID.fill(data.EmpCKYC);
      await this.saveAndNextButton.click();
      await this.page.getByLabel('I hereby confirm that I have read and understood the above and agree to the terms stated there in.*').click();
      await this.ClientConsentUpload.setInputFiles(data.ConsentDoc);
      await this.Undertakingconsent.setInputFiles(data.UndertakingDoc);
      await this.KYCplace.fill(data.KYCplace);
      await this.page.getByText('Save & Preview', { exact: true }).click();
      await this.page.waitForLoadState('networkidle', { timeout: 30000 }).catch(() => {});
      await this.page.waitForTimeout(1500);
    }
    }
    //Start of HUF 
    else if (EntityConstitution === 'HUF') {
        await this.entityConstitutionDropdown.click();
        await this.HUFValue.click();
        await this.CustomerID.fill(data.Customerid);
        await this.entityname.fill(data.EntityName);
        await this.PlaceofRegistration.fill(data.PlaceofRegitration);
        await this.dateOfIncorporationInput.fill(data.DOI);
         if (data.GSTINNo) {
                await this.tinGstRegistrationNumberInput.fill(data.GSTINNo);
                await this.tinGstRegistrationDocumentInput.setInputFiles(data.gstDocpath);
            }
        const TaxIdentityDoc = String (data.TaxidentityDoc).trim();
        if (TaxIdentityDoc === 'PAN Card') {
        await this.page.getByText('Select Document Type', { exact: true }).click();
        await this.page.locator("//button[normalize-space()='PAN Card']").click();
        await this.panCardInput.fill(data.Pan);
        await this.panImageInput.setInputFiles(data.PANdocpath);
        await this.panVerifiedYesRadio.click();

         } else if (TaxIdentityDoc === 'Form 97 (erstwhile Form 60)') {
        await this.page.getByText('Select Document Type', { exact: true }).click();
        await this.page.getByRole('button', { name: 'Form 97 (erstwhile Form 60)' }).click();
         }
        await this.saveAndNextButton.click();
        await this.mobileNumberInput.fill(data.MobileNumber);
        await this.emailAddressInput.fill(data.email);
        if (data.SecondaryCountryCode) {
        await this.secondaryCountryCodeSelect.click();
        await this.page.locator("//button[normalize-space()='(+91) India']").click();
        await this.secondaryMobileNumberInput.fill(data.SecondaryMobileNumber);
        await this.secondaryEmailAddressInput.fill(data.SecondaryEmail);
        }
        await this.saveAndNextButton.click();
        await this.addressLine1.fill(data.Regiaddressline1);
        if (data.Regiaddressline2) {
        await this.addressLine2.fill(data.Regiaddressline2);
        }
        if (data.Regiaddressline3) {
        await this.addressLine3.fill(data.Regiaddressline3);
      }
      await this.country.click();
      await this.page.getByTitle(data.Country, { exact: true }).nth(0).click();
      await this.state.click();
      await this.page.getByTitle(data.State, { exact: true }).nth(0).click();
      await this.district.click();
      await this.page.getByText(data.District, { exact: true }).nth(0).click();
      await this.city.fill(data.City);
      await this.pinCode.fill(data.Pincode);
      await this.proofOfAddress.click();
      await this.page.getByText(data.RegiPOA, { exact: true }).click();
      await this.chooseFile.setInputFiles(data.RegiPOADoc);
      await this.sameAsRegisteredAddress.click();
      await this.saveAndNextButton.click();
      await this.Registrationnumber.fill(data.Registrationno);
      await this.Supportingdoc.setInputFiles(data.SupportDocpath);
      await this.saveAndNextButton.click();
      await this.page.getByTitle('Select Related Person Type').click();
      await this.page.getByTitle(data.Relatedpartyrelation, { exact: true }).click();
      await this.page.getByRole('textbox', { name: 'Enter CKYC Number' }).fill(data.RelatedCKYC);
      await this.page.getByText('+ Add', { exact: true }).click();
      await this.saveAndNextButton.click();
      await this.certifiedCopiesYes.click();
      await this.equivalentEDocYes.click();
      await this.verifiedFromDigilockerYes.click();
      await this.kycVerificationDate.fill(data.KYCDate);
      await this.kycVerificationEmployeeName.fill(data.Empname);
      await this.kycVerificationEmployeeCode.fill(data.Empcode);
      await this.kycVerificationEmployeeDesignation.fill(data.EmpDesignation);
      await this.kycVerificationEmployeeBranch.fill(data.EmpBranch);
      await this.kycVerificationEmployeeCKYCID.fill(data.EmpCKYC);
      await this.saveAndNextButton.click();
      await this.page.getByLabel('I hereby confirm that I have read and understood the above and agree to the terms stated there in.*').click();
      await this.ClientConsentUpload.setInputFiles(data.ConsentDoc);
      await this.Undertakingconsent.setInputFiles(data.UndertakingDoc);
      await this.KYCplace.fill(data.KYCplace);
      await this.page.getByText('Save & Preview', { exact: true }).click();
      await this.page.waitForLoadState('networkidle', { timeout: 30000 }).catch(() => {});
      await this.page.waitForTimeout(1500);

    } //Start of  BOI
    else if (EntityConstitution === 'BOI') {
        await this.entityConstitutionDropdown.click();
        await this.BOIValue.click();
        await this.CustomerID.fill(data.Customerid);
        await this.entityname.fill(data.EntityName);
        await this.PlaceofRegistration.fill(data.PlaceofRegitration);
        await this.PlaceofRegistration.fill(data.PlaceofRegitration);
        await this.dateOfIncorporationInput.fill(data.DOI);
        const TaxIdentityDoc = String (data.TaxidentityDoc).trim();
        if (TaxIdentityDoc === 'PAN Card') {
        await this.page.getByText('Select Document Type', { exact: true }).click();
        await this.page.locator("//button[normalize-space()='PAN Card']").click();
        await this.panCardInput.fill(data.Pan);
        await this.panImageInput.setInputFiles(data.PANdocpath);
        await this.panVerifiedYesRadio.click();

         } else if (TaxIdentityDoc === 'Form 97 (erstwhile Form 60)') {
        await this.page.getByText('Select Document Type', { exact: true }).click();
        await this.page.locator("button[class='upload-record-custom-select-option is-selected']").click();
         }
        await this.saveAndNextButton.click();
        await this.mobileNumberInput.fill(data.MobileNumber);
        await this.emailAddressInput.fill(data.email);
        if (data.SecondaryCountryCode) {
        await this.secondaryCountryCodeSelect.click();
        await this.page.locator("//button[normalize-space()='(+91) India']").click();
        await this.secondaryMobileNumberInput.fill(data.SecondaryMobileNumber);
        await this.secondaryEmailAddressInput.fill(data.SecondaryEmail);
        }
        await this.saveAndNextButton.click();
        await this.addressLine1.fill(data.Regiaddressline1);
        if (data.Regiaddressline2) {
        await this.addressLine2.fill(data.Regiaddressline2);
        }
        if (data.Regiaddressline3) {
        await this.addressLine3.fill(data.Regiaddressline3);
      }
      await this.country.click();
      await this.page.getByTitle(data.Country, { exact: true }).nth(0).click();
      await this.state.click();
      await this.page.getByTitle(data.State, { exact: true }).nth(0).click();
      await this.district.click();
      await this.page.getByText(data.District, { exact: true }).nth(0).click();
      await this.city.fill(data.City);
      await this.pinCode.fill(data.Pincode);
      await this.proofOfAddress.click();
      await this.page.getByText(data.RegiPOA, { exact: true }).click();
      await this.chooseFile.setInputFiles(data.RegiPOADoc);
      await this.sameAsRegisteredAddress.click();
      await this.saveAndNextButton.click();
      await this.Registrationnumber.fill(data.Registrationno);
      await this.managingbodydoc.setInputFiles(data.ManagingBodydoc);
      await this.Associationdoc.setInputFiles(data.Associationdoc);
      await this.saveAndNextButton.click();
      await this.page.getByTitle('Select Related Person Type').click();
      await this.page.getByTitle(data.Relatedpartyrelation, { exact: true }).click();
       if (data.Relatedpartyrelation === 'Beneficial Owner') {
        await this.page.getByText('Select Controlling Interest', { exact: true }).click();
        await this.page.getByRole('button', { name: 'Through other means' }).click();
        await this.page.getByRole('spinbutton', { name: 'Enter percentage between 1 and 100' }).fill('40');
      }
      await this.page.getByRole('textbox', { name: 'Enter CKYC Number' }).fill(data.RelatedCKYC);
      await this.page.getByText('+ Add', { exact: true }).click();
      await this.saveAndNextButton.click();
      await this.certifiedCopiesYes.click();
      await this.equivalentEDocYes.click();
      await this.verifiedFromDigilockerYes.click();
      await this.kycVerificationDate.fill(data.KYCDate);
      await this.kycVerificationEmployeeName.fill(data.Empname);
      await this.kycVerificationEmployeeCode.fill(data.Empcode);
      await this.kycVerificationEmployeeDesignation.fill(data.EmpDesignation);
      await this.kycVerificationEmployeeBranch.fill(data.EmpBranch);
      await this.kycVerificationEmployeeCKYCID.fill(data.EmpCKYC);
      await this.saveAndNextButton.click();
      await this.page.getByLabel('I hereby confirm that I have read and understood the above and agree to the terms stated there in.*').click();
      await this.ClientConsentUpload.setInputFiles(data.ConsentDoc);
      await this.Undertakingconsent.setInputFiles(data.UndertakingDoc);
      await this.KYCplace.fill(data.KYCplace);
      await this.page.getByText('Save & Preview', { exact: true }).click();
      await this.page.waitForLoadState('networkidle', { timeout: 30000 }).catch(() => {});
      await this.page.waitForTimeout(1500);

      //Start of Sole Proprietorship
    } else if (EntityConstitution === 'SoleProprietorship') {
        await this.entityConstitutionDropdown.click();
        await this.solevalue.click();
        await this.CustomerID.fill(data.Customerid);
        await this.entityname.fill(data.EntityName);
        await this.PlaceofRegistration.fill(data.PlaceofRegitration);
        await this.PlaceofRegistration.fill(data.PlaceofRegitration);
        await this.dateOfIncorporationInput.fill(data.DOI);
        const TaxIdentityDoc = String (data.TaxidentityDoc).trim();
        if (TaxIdentityDoc === 'PAN Card') {
        await this.page.getByText('Select Document Type', { exact: true }).click();
        await this.page.locator("//button[normalize-space()='PAN Card']").click();
        await this.panCardInput.fill(data.Pan);
        await this.panImageInput.setInputFiles(data.PANdocpath);
        await this.panVerifiedYesRadio.click();

         } else if (TaxIdentityDoc === 'Form 97 (erstwhile Form 60)') {
        await this.page.getByText('Select Document Type', { exact: true }).click();
        await this.page.locator("button[class='upload-record-custom-select-option is-selected']").click();
         }
        await this.saveAndNextButton.click();
        await this.mobileNumberInput.fill(data.MobileNumber);
        await this.emailAddressInput.fill(data.email);
        if (data.SecondaryCountryCode) {
        await this.secondaryCountryCodeSelect.click();
        await this.page.locator("//button[normalize-space()='(+91) India']").click();
        await this.secondaryMobileNumberInput.fill(data.SecondaryMobileNumber);
        await this.secondaryEmailAddressInput.fill(data.SecondaryEmail);
        }
        await this.saveAndNextButton.click();
        await this.addressLine1.fill(data.Regiaddressline1);
        if (data.Regiaddressline2) {
        await this.addressLine2.fill(data.Regiaddressline2);
        }
        if (data.Regiaddressline3) {
        await this.addressLine3.fill(data.Regiaddressline3);
      } await this.country.click();
      await this.page.getByTitle(data.Country, { exact: true }).nth(0).click();
      await this.state.click();
      await this.page.getByTitle(data.State, { exact: true }).nth(0).click();
      await this.district.click();
      await this.page.getByText(data.District, { exact: true }).nth(0).click();
      await this.city.fill(data.City);
      await this.pinCode.fill(data.Pincode);
      await this.proofOfAddress.click();
      await this.page.getByText(data.RegiPOA, { exact: true }).click();
      await this.chooseFile.setInputFiles(data.RegiPOADoc);
      await this.sameAsRegisteredAddress.click();
      await this.saveAndNextButton.click();
      await this.Registrationnumber.fill(data.Registrationno);
      await this.Supportingdoc.setInputFiles(data.SupportDocpath);
      await this.proofofactivity1.setInputFiles(data.Proofofactivitydoc);
      await this.saveAndNextButton.click();
      await this.page.getByTitle('Select Related Person Type').click();
      await this.page.getByTitle(data.Relatedpartyrelation, { exact: true }).click();
      await this.page.getByRole('textbox', { name: 'Enter CKYC Number' }).fill(data.RelatedCKYC);
      await this.page.getByText('+ Add', { exact: true }).click();
      await this.saveAndNextButton.click();
      await this.certifiedCopiesYes.click();
      await this.equivalentEDocYes.click();
      await this.verifiedFromDigilockerYes.click();
      await this.kycVerificationDate.fill(data.KYCDate);
      await this.kycVerificationEmployeeName.fill(data.Empname);
      await this.kycVerificationEmployeeCode.fill(data.Empcode);
      await this.kycVerificationEmployeeDesignation.fill(data.EmpDesignation);
      await this.kycVerificationEmployeeBranch.fill(data.EmpBranch);
      await this.kycVerificationEmployeeCKYCID.fill(data.EmpCKYC);
      await this.saveAndNextButton.click();
      await this.page.getByLabel('I hereby confirm that I have read and understood the above and agree to the terms stated there in.*').click();
      await this.ClientConsentUpload.setInputFiles(data.ConsentDoc);
      await this.Undertakingconsent.setInputFiles(data.UndertakingDoc);
      await this.KYCplace.fill(data.KYCplace);
      await this.page.getByText('Save & Preview', { exact: true }).click();
      await this.page.waitForLoadState('networkidle', { timeout: 30000 }).catch(() => {});
      await this.page.waitForTimeout(1500);
    
} 
    }
    async captureFullScrollablePage(data, page = this.page, outputPath = path.join(process.cwd(), 'screenshots', 'attestation-preview.png')) {
        if (!page) {
            throw new Error('No page instance provided to captureFullScrollablePage.');
        }

        const screenshotsDir = path.join(process.cwd(), 'screenshots');
        fs.mkdirSync(screenshotsDir, { recursive: true });
        const scrollTarget = await page.evaluateHandle(() => {
            const candidates = Array.from(document.querySelectorAll('div, section, main, form, article, aside, body'));
            let best = null;
            let bestScore = -1;

            for (const el of candidates) {
                const style = window.getComputedStyle(el);
                const overflowY = (style.overflowY || style.overflow || '').toLowerCase();
                const hasScrollableContent = el.scrollHeight > el.clientHeight + 4;
                const isVisible = !!(el.offsetParent || el === document.body);
                const textLength = (el.innerText || '').trim().length;

                if (!isVisible || !hasScrollableContent || !['auto', 'scroll', 'overlay'].includes(overflowY)) {
                    continue;
                }

                const score = textLength + el.scrollHeight;
                if (score > bestScore) {
                    best = el;
                    bestScore = score;
                }
            }

            return best || document.body;
        });

        const scrollTargetLocator = page.locator('body');
        const targetElement = await scrollTarget.asElement();
        if (targetElement) {
            const tag = await targetElement.evaluate((el) => el.tagName.toLowerCase());
            const className = await targetElement.evaluate((el) => el.className || '');
            const selector = className ? `${tag}.${String(className).trim().split(/\s+/).join('.')}` : tag;
            scrollTargetLocator._selector = selector;
        }

        const info = await scrollTarget.evaluate((el) => ({
            scrollHeight: el.scrollHeight || 0,
            clientHeight: el.clientHeight || 0,
            offsetHeight: el.offsetHeight || 0,
            textLength: (el.innerText || '').trim().length,
        }));

        const maxScroll = Math.max(0, info.scrollHeight - info.clientHeight);
        const step = Math.max(500, Math.floor(info.clientHeight * 0.85));
        const sliceFiles = [];

        if (maxScroll <= 10) {
            const singleFile = path.join(screenshotsDir, 'attestation-preview-001-top-to-bottom.png');
            await page.screenshot({ path: singleFile, fullPage: false });
            return [singleFile];
        }

        const totalIterations = Math.ceil(maxScroll / step) + 1;
        for (let index = 0; index < totalIterations; index += 1) {
            const currentY = Math.min(index * step, maxScroll);
            await scrollTarget.evaluate((el, y) => {
                el.scrollTop = y;
            }, currentY);
            await page.waitForTimeout(400);

         //   const sliceName = `Form-preview-Legal-${String(index + 1).padStart(3, '0')}.png`;
            const rowNumber = (data && data.rowNumber) ? data.rowNumber : 'unknown';
            const sliceName = `Form-preview-${rowNumber}-Legal-${String(index + 1).padStart(3, '0')}.png`;
            const sliceFile = path.join(screenshotsDir, sliceName);
            sliceFiles.push(sliceFile);
            await targetElement.screenshot({ path: sliceFile, animations: 'disabled' }).catch(async () => {
                await page.screenshot({ path: sliceFile, fullPage: false });
            });

            if (currentY >= maxScroll) {
                break;
            }
        }

        if (fs.existsSync(outputPath)) {
            fs.unlinkSync(outputPath);
        }

        return sliceFiles;

    }

        async SubmitForm() {
                await this.Submitbutton.click();
         }

        }
