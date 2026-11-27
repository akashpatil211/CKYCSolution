
import { expect } from '@playwright/test';

export class IdentityDetailsTC {
    constructor(page) {
        this.page = page;
        this.selectedDOB = '';

        // Record Configuration
        this.recordTypeChip = page.locator(".upload-record-toolbar-chip-value");
        this.recordTypeIndividual = page.getByText("Individual", { exact: true });
        this.accountTypeDropdown = page.locator(".upload-record-toolbar-select .upload-record-custom-select-trigger");
        this.accountTypeDropdownValue = page.locator(".upload-record-toolbar-select .upload-record-custom-select-value");

        // Current Step
        this.stepCount = page.getByText("Step 1 of 8", { exact: true });
        this.identityDetailsHeading = page.getByRole("heading", { name: "Identity Details" });

        // Customer Identifiers
        this.customerIdentifiersHeading = page.getByRole("heading", { name: "Customer Identifiers" });
        this.uniqueIdInput = page.getByPlaceholder("Enter Unique ID");
        this.customerIdInput = page.getByPlaceholder("Enter Customer ID");
        this.tagInput = page.getByPlaceholder("Enter Tag");

        // Applicant Photograph
        this.applicantPhotographLabel = page.getByText("Applicant Photograph", { exact: true });
        this.applicantPhotoInput = page.locator("#upload-record-applicant-photo");
        this.choosePhotoButton = page.getByRole("label", { name: "Choose Photo" });
        this.photoFileStatus = page.getByText("No file selected", { exact: true });
        this.applicantPhotoError = page.getByText("Applicant Photograph is required.", { exact: true });
        this.photoUploadInfoButton = page.getByRole("button", { name: "File upload info" });

        // Applicant Name
        this.applicantNameHeading = page.getByRole("heading", { name: "Applicant Name" });
        this.applicantSalutationDropdown = page.locator('span').filter({ hasText: 'Select Salutation' }).first();
        this.applicantFirstNameInput = page.getByPlaceholder("Enter First Name").first();
        this.applicantMiddleNameInput = page.getByPlaceholder("Enter Middle Name").first();
        this.applicantLastNameInput = page.getByPlaceholder("Enter Last Name").first();
        this.applicantSalutationError = page.getByText("Salutation is required.", { exact: true });
        this.applicantFirstNameError = page.getByText("First name is required.", { exact: true });

        // Maiden Name
        this.maidenNameHeading = page.getByRole("heading", { name: "Maiden Name" });
        this.maidenSalutationDropdown = page.locator(".upload-record-name-group .upload-record-salutation-field").nth(1).locator(".upload-record-custom-select-trigger");
        this.maidenFirstNameInput = page.getByPlaceholder("Enter First Name").nth(1);
        this.maidenMiddleNameInput = page.getByPlaceholder("Enter Middle Name").nth(1);
        this.maidenLastNameInput = page.getByPlaceholder("Enter Last Name").nth(1);

        // Parent / Spouse Name Requirement
        this.parentSpouseInstruction = page.getByText("Enter the Salutation and First name of at least one: Father, Mother or Spouse.", { exact: false });
        this.parentSpouseError = page.getByText("Enter a first name for at least one of Father, Mother or Spouse.", { exact: true });

        // Father Name
        this.fatherNameHeading = page.getByRole("heading", { name: "Father Name" });
        this.fatherSalutationDropdown = page.getByTitle('Select Salutation', { exact: true }).nth(1);
        this.fatherFirstNameInput = page.getByPlaceholder('Enter First Name', { exact: true }).nth(2);
        this.fatherMiddleNameInput = page.getByPlaceholder('Enter Middle Name', { exact: true }).nth(2);
        this.fatherLastNameInput = page.getByPlaceholder('Enter Last Name', { exact: true }).nth(2);

        // Mother Name
        this.motherNameHeading = page.getByRole("heading", { name: "Mother Name" });
        this.motherSalutationDropdown = page.getByTitle('Select Salutation', { exact: true }).nth(1);
        this.motherFirstNameInput = page.getByPlaceholder('Enter First Name', { exact: true }).nth(3);
        this.motherMiddleNameInput = page.getByPlaceholder('Enter Middle Name', { exact: true }).nth(3);
        this.motherLastNameInput = page.getByPlaceholder('Enter Last Name', { exact: true }).nth(3);

        // Spouse Name
        this.spouseNameHeading = page.getByRole("heading", { name: "Spouse Name" });
        this.spouseSalutationDropdown = page.locator(".upload-record-name-group").filter({ hasText: "Spouse Name" }).locator(".upload-record-custom-select-trigger");
        this.spouseFirstNameInput = page.locator(".upload-record-name-group").filter({ hasText: "Spouse Name" }).getByPlaceholder("Enter First Name");
        this.spouseMiddleNameInput = page.locator(".upload-record-name-group").filter({ hasText: "Spouse Name" }).getByPlaceholder("Enter Middle Name");
        this.spouseLastNameInput = page.locator(".upload-record-name-group").filter({ hasText: "Spouse Name" }).getByPlaceholder("Enter Last Name");

        // Date of Birth
        this.dateOfBirthLabel = page.getByText("Date of Birth", { exact: true });
        this.dateOfBirthInput = page.getByRole('textbox', { name: 'Select Date of Birth' });
        this.dateOfBirthCalendarIcon = page.locator("//button[@class='upload-record-calendar-day'][normalize-space()='1']");
        this.dateOfBirthError = page.getByText("Date of Birth is required.", { exact: true });

        // DOB Matching with OVD
        this.dobMatchingOvdLabel = page.getByText("DOB matching with OVD", { exact: true });
        this.dobMatchingOvdYes = page.locator('span').filter({ hasText: 'Yes' }).first();
        this.dobMatchingOvdNo = page.locator('span').filter({ hasText: 'No' }).first();

        // Name Matching with OVD
        this.nameMatchingOvdLabel = page.getByText("Name matching with OVD", { exact: true });
        this.nameMatchingOvdYes = page.locator('span').filter({ hasText: 'Yes' }).nth(1);
        this.nameMatchingOvdNo = page.locator('span').filter({ hasText: 'No' }).nth(2);

        // Photo Matching with OVD
        this.photoMatchingOvdLabel = page.getByText("Photo matching with OVD", { exact: true });
        this.photoMatchingOvdYes = page.locator('span').filter({ hasText: 'Yes' }).nth(2);
        this.photoMatchingOvdNo = page.locator('span').filter({ hasText: 'No' }).nth(3);

        // Gender
        this.genderDropdown = page.getByText('Select Gender', { exact: true });
        this.genderMaleOption = page.getByRole("option", { name: "Male" });
        this.genderFemaleOption = page.getByRole("option", { name: "Female" });
        this.genderOtherOption = page.getByRole("option", { name: "Other" });

        // Gender Provided in OVD
        this.genderProvidedOvdLabel = page.getByText("Gender provided in OVD", { exact: true });
        this.genderProvidedOvdYes = page.locator('span').filter({ hasText: 'Yes' }).nth(3);
        this.genderProvidedOvdNo = page.locator('span').filter({ hasText: 'No' }).nth(4);

        // Gender Matching with OVD
        this.genderMatchingOvdLabel = page.getByText("Gender matching with OVD", { exact: true });
        this.genderMatchingOvdYes = page.locator('span').filter({ hasText: 'Yes' }).nth(4);
        this.genderMatchingOvdNo = page.locator('span').filter({ hasText: 'No' }).nth(6);

        // Tax Identity Document
        this.taxIdentityDocumentDeclaration = page.getByTitle('Select Document Type', { exact: true });
        this.taxIdentityDocumentNote = page.getByText("Any one of PAN, Form 60 or Form 61 is mandatory.", { exact: true });
        this.EnterPANfield = page.getByPlaceholder('Enter PAN Card', { exact: true });
        this.PANCardSeletced = page.getByTitle('PAN Card', { exact: true });
        this.PANdoc = page.getByLabel('Choose File', { exact: true });
        this.PANverifiedyes = page.locator('span').filter({ hasText: 'Yes' }).nth(6);
        this.Form97 = page.getByText('Form 97 (erstwhile Form 60)', { exact: true });
        this.selectDocumentTypeError = page.getByText("Select Document Type is required.", { exact: true });

        // Residential Status
        this.residentialStatusDropdown = page.getByText('Select Residential Status', { exact: true });
        this.residentialStatusError = page.getByText("Residential Status is required.", { exact: true });

        // Residential Status Supported by Document
        this.residentialStatusSupportedLabel = page.getByText("Residential status supported by the document", { exact: true });
        this.residentialStatusSupportedYes = page.locator('span').filter({ hasText: 'Yes' }).nth(5);
        this.residentialStatusSupportedNo = page.locator('span').filter({ hasText: 'No' }).nth(7);

        // Nationality
        this.nationalityDropdown = page.getByText('Select Nationality', { exact: true });
        this.nationalityyes = page.locator("label.upload-record-radio-pill:has(input[name='nationalitySupport'])").filter({ hasText: /^Yes$/ });
        this.nationalityno = page.locator("label.upload-record-radio-pill:has(input[name='nationalitySupport'])").filter({ hasText: /^No$/ });

        // Differently Abled Status
        this.differentlyAbledStatusLabel = page.getByText("Differently Abled Status", { exact: true });
        this.differentlyAbledStatusYes = page.locator("input[type='radio'][name='differentlyAbledStatus'][value='Yes']");
        this.differentlyAbledStatusNo = page.locator("input[type='radio'][name='differentlyAbledStatus'][value='No']");
        this.differentlyAbledStatusError = page.getByText("Differently Abled Status is required.", { exact: true });

        // Type of Impairment
        this.typeOfImpairmentDropdown = page.getByRole("button", { name: "Select Type of Impairment" });

        // Percentage of Impairment
        this.percentageOfImpairmentInput = page.getByPlaceholder("Enter Percentage of Impairment");

        // UDID Number
        this.udidNumberInput = page.getByPlaceholder("Enter UDID Number");
        this.udidNumberHint = page.getByText("First 2 alphabets, remaining 16 numbers.", { exact: true });

        // Person with Disability
        this.pwdDocumentSupportLabel = page.getByText("Person with Disability (PwD) supported with document", { exact: true });
        this.pwdDocumentSupportYes = page.locator("input[type='radio'][name='pwdDocumentSupport'][value='Yes']");
        this.pwdDocumentSupportNo = page.locator("//div[@class='upload-record-ovd-grid upload-record-ovd-grid-compact']//div[1]//div[1]//div[2]//label[2]//span[1]");

        // Form Actions
        this.saveAndNextButton = page.getByRole("button", { name: "Save & Next" });

        // Create Record Menu
        this.createRecordMenu = page.getByText('Create Record', { exact: true });
    }

    async verifyCreateRecordMenu() {
        await expect(this.createRecordMenu).toBeVisible();
    }

// TC_KYC_DD_03
async TC_KYC_DD_03() {
    await expect(this.createRecordMenu).toBeVisible();
    await expect(this.createRecordMenu).toBeEnabled();
}


}



export default IdentityDetailsTC;
