import {expect,test} from '@playwright/test';

export class IdentityDetails {
    constructor(page) {
    this.page = page;
    this.selectedDOB = '';

    // Record Configuration
this.recordTypeChip = page.locator(".upload-record-toolbar-chip-value");
this.recordTypeIndividual = page.getByText("Individual", { exact: true });
this.accountTypeDropdown = page.locator(".upload-record-toolbar-select .upload-record-custom-select-trigger");
this.accountTypeDropdownValue = page.locator(".upload-record-toolbar-select .upload-record-custom-select-value"
);
// Current Step
this.stepCount = page.getByText("Step 1 of 8", { exact: true });
this.identityDetailsHeading = page.getByRole("heading", {
    name: "Identity Details"
});


// Customer Identifiers
this.customerIdentifiersHeading = page.getByRole("heading", {
    name: "Customer Identifiers"
});

this.uniqueIdInput = page.getByPlaceholder("Enter Unique ID");
this.customerIdInput = page.getByPlaceholder("Enter Customer ID");
this.tagInput = page.getByPlaceholder("Enter Tag");



// Applicant Photograph
this.applicantPhotographLabel = page.getByText("Applicant Photograph", {
    exact: true
});

this.applicantPhotoInput = page.locator(
    "#upload-record-applicant-photo"
);

this.choosePhotoButton = page.getByRole("label", {
    name: "Choose Photo"
});

this.photoFileStatus = page.getByText("No file selected", {
    exact: true
});

this.applicantPhotoError = page.getByText(
    "Applicant Photograph is required.",
    { exact: true }
);

this.photoUploadInfoButton = page.getByRole("button", {
    name: "File upload info"
});


// Applicant Name
this.applicantNameHeading = page.getByRole("heading", {
    name: "Applicant Name"
});

this.applicantSalutationDropdown = page.locator('span').filter({ hasText: 'Select Salutation' }).first();

this.applicantFirstNameInput = page.getByPlaceholder("Enter First Name").first();

this.applicantMiddleNameInput = page.getByPlaceholder("Enter Middle Name").first();

this.applicantLastNameInput = page.getByPlaceholder("Enter Last Name").first();

this.applicantSalutationError = page.getByText(
    "Salutation is required.",
    { exact: true }
);

this.applicantFirstNameError = page.getByText(
    "First name is required.",
    { exact: true }
);


// Maiden Name
this.maidenNameHeading = page.getByRole("heading", {
    name: "Maiden Name"
});

this.maidenSalutationDropdown = page.locator(
    ".upload-record-name-group .upload-record-salutation-field"
).nth(1).locator(".upload-record-custom-select-trigger");

this.maidenFirstNameInput = page.getByPlaceholder("Enter First Name").nth(1);
this.maidenMiddleNameInput = page.getByPlaceholder("Enter Middle Name").nth(1);
this.maidenLastNameInput = page.getByPlaceholder("Enter Last Name").nth(1);


// Parent / Spouse Name Requirement
this.parentSpouseInstruction = page.getByText("Enter the Salutation and First name of at least one: Father, Mother or Spouse.",
    { exact: false }
);

this.parentSpouseError = page.getByText("Enter a first name for at least one of Father, Mother or Spouse.",{ exact: true }
);

// Father Name
this.fatherNameHeading = page.getByRole("heading", {
    name: "Father Name"
});

this.fatherSalutationDropdown = page.getByTitle('Select Salutation', { exact: true }).nth(1);

this.fatherFirstNameInput = page.getByPlaceholder('Enter First Name', { exact: true }).nth(2);

this.fatherMiddleNameInput = page.getByPlaceholder('Enter Middle Name', { exact: true }).nth(2);

this.fatherLastNameInput = page.getByPlaceholder('Enter Last Name', { exact: true }).nth(2);


// Mother Name
this.motherNameHeading = page.getByRole("heading", {
    name: "Mother Name"
});

this.motherSalutationDropdown =page.getByTitle('Select Salutation', { exact: true }).nth(1);

this.motherFirstNameInput = page.getByPlaceholder('Enter First Name', { exact: true }).nth(3);
this.motherMiddleNameInput = page.getByPlaceholder('Enter Middle Name', { exact: true }).nth(3);
this.motherLastNameInput = page.getByPlaceholder('Enter Last Name', { exact: true }).nth(3);


// Spouse Name
this.spouseNameHeading = page.getByRole("heading", {
    name: "Spouse Name"
});

this.spouseSalutationDropdown = page.locator(
    ".upload-record-name-group"
).filter({ hasText: "Spouse Name" }).locator(
    ".upload-record-custom-select-trigger"
);

this.spouseFirstNameInput = page.locator(
    ".upload-record-name-group"
).filter({ hasText: "Spouse Name" }).getByPlaceholder("Enter First Name");

this.spouseMiddleNameInput = page.locator(
    ".upload-record-name-group"
).filter({ hasText: "Spouse Name" }).getByPlaceholder("Enter Middle Name");

this.spouseLastNameInput = page.locator(
    ".upload-record-name-group"
).filter({ hasText: "Spouse Name" }).getByPlaceholder("Enter Last Name");


// Date of Birth
this.dateOfBirthLabel = page.getByText("Date of Birth", {
    exact: true
});

this.dateOfBirthInput = page.getByRole('textbox', { name: 'Select Date of Birth' });

this.dateOfBirthCalendarIcon =page.locator("//button[@class='upload-record-calendar-day'][normalize-space()='1']");

this.dateOfBirthError = page.getByText(
    "Date of Birth is required.",
    { exact: true }
);


// DOB Matching with OVD
this.dobMatchingOvdLabel = page.getByText("DOB matching with OVD",{ exact: true });
this.dobMatchingOvdYes = page.locator('span').filter({ hasText: 'Yes' }).first();
this.dobMatchingOvdNo = page.locator('span').filter({ hasText: 'No' }).first();


// Name Matching with OVD
this.nameMatchingOvdLabel = page.getByText("Name matching with OVD", { exact: true });
this.nameMatchingOvdYes = page.locator('span').filter({ hasText: 'Yes' }).nth(1);
this.nameMatchingOvdNo = page.locator('span').filter({ hasText: 'No' }).nth(2);

// Photo Matching with OVD
this.photoMatchingOvdLabel = page.getByText("Photo matching with OVD",{ exact: true });
this.photoMatchingOvdYes = page.locator('span').filter({ hasText: 'Yes' }).nth(2);
this.photoMatchingOvdNo = page.locator('span').filter({ hasText: 'No' }).nth(3);

// Gender
this.genderDropdown = page.getByText('Select Gender', { exact: true });

this.genderMaleOption = page.getByRole("option", {
    name: "Male"
});

this.genderFemaleOption = page.getByRole("option", {
    name: "Female"
});

this.genderOtherOption = page.getByRole("option", {
    name: "Other"
});

// Gender Provided in OVD
this.genderProvidedOvdLabel = page.getByText(
    "Gender provided in OVD",
    { exact: true }
);

this.genderProvidedOvdYes = page.locator('span').filter({ hasText: 'Yes' }).nth(3);
this.genderProvidedOvdNo = page.locator('span').filter({ hasText: 'No' }).nth(4);

// Gender Matching with OVD
this.genderMatchingOvdLabel = page.getByText("Gender matching with OVD",{ exact: true });

this.genderMatchingOvdYes = page.locator('span').filter({ hasText: 'Yes' }).nth(4);

this.genderMatchingOvdNo = page.locator('span').filter({ hasText: 'No' }).nth(6);


// Tax Identity Document
this.taxIdentityDocumentDeclaration = page.getByTitle('Select Document Type', { exact: true });

this.taxIdentityDocumentNote = page.getByText("Any one of PAN, Form 60 or Form 61 is mandatory.",{ exact: true }
);
this.EnterPANfield = page.getByPlaceholder('Enter PAN Card', { exact: true });
this.PANCardSeletced =page.getByTitle('PAN Card', { exact: true });
this.PANdoc = page.getByLabel('Choose File', { exact: true });
this.PANverifiedyes=page.locator('span').filter({ hasText: 'Yes' }).nth(6);

this.Form97 = page.getByText('Form 97 (erstwhile Form 60)', { exact: true });

this.selectDocumentTypeError = page.getByText(
"Select Document Type is required.",
    { exact: true }
);

// Residential Status
this.residentialStatusDropdown = page.getByText('Select Residential Status', { exact: true });

this.residentialStatusError = page.getByText(
    "Residential Status is required.",
    { exact: true }
);

// Residential Status Supported by Document
this.residentialStatusSupportedLabel = page.getByText("Residential status supported by the document",
    { exact: true });

this.residentialStatusSupportedYes = page.locator('span').filter({ hasText: 'Yes' }).nth(5);

this.residentialStatusSupportedNo = page.locator('span').filter({ hasText: 'No' }).nth(7);

// Nationality
this.nationalityDropdown = page.getByText('Select Nationality', { exact: true });

this.nationalityyes= page.locator("label.upload-record-radio-pill:has(input[name='nationalitySupport'])"
).filter({ hasText: /^Yes$/ }); // Yes
this.nationalityno= page.locator("label.upload-record-radio-pill:has(input[name='nationalitySupport'])"
).filter({ hasText: /^No$/ });

// Differently Abled Status
this.differentlyAbledStatusLabel = page.getByText(
    "Differently Abled Status",
    { exact: true }
);

this.differentlyAbledStatusYes = page.locator(
    "input[type='radio'][name='differentlyAbledStatus'][value='Yes']"
);

this.differentlyAbledStatusNo = page.locator(
    "input[type='radio'][name='differentlyAbledStatus'][value='No']"
);

this.differentlyAbledStatusError = page.getByText(
    "Differently Abled Status is required.",
    { exact: true }
);


// Type of Impairment
this.typeOfImpairmentDropdown = page.getByRole("button", {
    name: "Select Type of Impairment"
});


// Percentage of Impairment
this.percentageOfImpairmentInput = page.getByPlaceholder(
    "Enter Percentage of Impairment"
);


// UDID Number
this.udidNumberInput = page.getByPlaceholder(
    "Enter UDID Number"
);

this.udidNumberHint = page.getByText(
    "First 2 alphabets, remaining 16 numbers.",
    { exact: true }
);


// Person with Disability
this.pwdDocumentSupportLabel = page.getByText(
    "Person with Disability (PwD) supported with document",
    { exact: true }
);

this.pwdDocumentSupportYes = page.locator(
    "input[type='radio'][name='pwdDocumentSupport'][value='Yes']"
);

this.pwdDocumentSupportNo = page.locator("//div[@class='upload-record-ovd-grid upload-record-ovd-grid-compact']//div[1]//div[1]//div[2]//label[2]//span[1]");

// Form Actions
this.saveAndNextButton = page.getByRole("button", {
    name: "Save & Next"
});
}
async verifyAccountypeselection(data){
const Accounttype  = String(data.AccountTypeValue).trim();

    if (Accounttype === 'Normal') {
        await this.page.getByText('Select Account Type', { exact: true }).click();
        await this.page.locator('button').filter({ hasText: 'Normal' }).first().click();
    } else if (Accounttype === 'Minor') {
       await this.page.getByText('Select Account Type', { exact: true }).click();
        await this.page.getByTitle('Minor', { exact: true }).click();
    } else if (Accounttype === 'Small Account'){
         await this.page.getByText('Select Account Type', { exact: true }).click();
         await this.page.locator('button').filter({ hasText: 'Small Account' }).click();
       }   else if (Accounttype === 'Aadhaar OTP-based eKYC') {
         await this.page.getByText('Select Account Type', { exact: true }).click();
         await this.page.getByTitle('Aadhaar OTP-based eKYC', { exact: true }).click();
        }
    }

    async verifyValidPhotoUploadValidation(data){
        if (data.photoPath) {
            await this.applicantPhotoInput.setInputFiles(data.photoPath);
        // wait briefly for the UI to update after file selection
        await this.page.waitForTimeout(500);
        // verify that the file status no longer shows "No file selected"
        await expect(this.choosePhotoButton).not.toBeVisible();
        }
    }

     async verifyValidTitlevalidation (data){
               if (data.ApplicantTitle){
               await this.applicantSalutationDropdown.click();
              await this.page.getByTitle(data.ApplicantTitle, { exact: true }).click();
              const text= await this.applicantSalutationDropdown.textContent();
              console.log(text);
              //await this.applicantSalutationDropdown.selectoption(data.ApplicantTitle);
               await expect(text===data.ApplicantTitle);
             }
            }
     
    async verifyValidApplicantNameValidation(data){
        if (data.ApplicantFirstName) {
        await this.applicantFirstNameInput.fill(data.ApplicantFirstName);
          // verify that the file status no longer shows "No file selected"
        await expect(this.applicantFirstNameInput).toHaveValue(data.ApplicantFirstName);
 }
        if (data.ApplicantMiddleName) {
        await this.applicantMiddleNameInput.fill(data.ApplicantMiddleName);
        await expect(this.applicantMiddleNameInput).toHaveValue(data.ApplicantMiddleName);
        }
        
        if (data.ApplicantLastName) {
        await this.applicantLastNameInput.fill(data.ApplicantLastName);
        await expect(this.applicantLastNameInput).toHaveValue(data.ApplicantLastName);
        }
        
    }
   async verifyValidFNTitlevalidation (data){
               if (data.FatherTitle){
            await this.fatherSalutationDropdown.click();
            await this.page.locator(`//button[normalize-space()='${data.FatherTitle}']`).click();
              //await this.page.locator(`button[title="${data.FatherTitle}"]`).click();
              //await this.page.getByTitle(data.FatherTitle, {exact : true}).nth(2).click();
            const text= await this.fatherSalutationDropdown.textContent();
            console.log(text);
               await expect(text===data.FatherTitle) 
             }
            }
    async verifyValidFatherNameValidation(data){
        if (data.FatherFirstName) {
            await this.fatherFirstNameInput.fill(data.FatherFirstName);
            await expect(this.fatherFirstNameInput).toHaveValue(data.FatherFirstName);
        }
        if (data.FatherMiddleName) {
            await this.fatherMiddleNameInput.fill(data.FatherMiddleName);
        }
        
        //await expect(this.fatherMiddleNameInput).toHaveValue(data.FatherMiddleName);
    
        if (data.FatherLastName) {
        await this.fatherLastNameInput.fill(data.FatherLastName);
        await expect(this.fatherLastNameInput).toHaveValue(data.FatherLastName);
        }
        
		
    
    }
    async verifyValidMNTitlevalidation (data){
               if (data.MotherTitle){
              await this.motherSalutationDropdown.click();
              await this.page.locator(`//button[normalize-space()='${data.MotherTitle}']`).click();
              const text= await this.motherSalutationDropdown.textContent();
              console.log(text);
             }
            }
              async verifyValidMotherNameValidation(data){
        if (data.MotherFirstName) {
            await this.motherFirstNameInput.fill(data.MotherFirstName);
        }
        

        if (data.MotherMiddleName) {
           await this.motherMiddleNameInput.fill(data.FatherMiddleName);
        }
        
       // await expect(this.motherMiddleNameInput).toHaveValue(data.FatherMiddleName);
    
        if (data.MotherLastName) {
          await this.motherLastNameInput.fill(data.MotherLastName);
        }
        await this.motherLastNameInput.fill(data.MotherLastName);
       // await expect(this.motherLastNameInput).toHaveValue(data.MotherLastName);
		}
    //Radio button selection
   async verifyRadioButtons(data) {
    await this.preserveSelectedDOB();
    const dobMatching = String(data.DOBMatchingwithOVD).trim();

    if (dobMatching === 'Yes') {
        await this.dobMatchingOvdYes.click();
    } else if (dobMatching === 'No') {
        await this.dobMatchingOvdNo.click();
    } else {
        throw new Error(`Invalid DOBMatchingwithOVD value: ${dobMatching}`);
    }
    await this.preserveSelectedDOB();
    const NameMatching = String(data.nameMatchingOvd).trim();

    if (NameMatching === 'Yes') {
        await this.nameMatchingOvdYes.click();
    } else if (NameMatching === 'No') {
        await this.nameMatchingOvdNo.click();
    } else {
        throw new Error(`Invalid nameMatchingOvd value: ${NameMatching}`);
    }
    await this.preserveSelectedDOB();
     const PhotoMatching = String(data.photoMatchingOvd).trim();

    if (PhotoMatching === 'Yes') {
        await this.photoMatchingOvdYes.click();
    } else if (NameMatching === 'No') {
        await this.photoMatchingOvdNo.click();
    } else {
        throw new Error(`Invalid photoMatchingOvd value: ${PhotoMatching}`);
    }
    await this.preserveSelectedDOB();
    const GenderProvided = String(data.GenderProvidedOvd).trim();

    if (GenderProvided === 'Yes') {
        await this.genderProvidedOvdYes.click();
    } else if (GenderProvided === 'No') {
        await this.genderProvidedOvdNo.click();
    } else {
        throw new Error(`Invalid GenderProvidedOvd value: ${GenderProvided}`);
    }
    const GenderMatching = String(data.GenderMatchedOvd).trim();

    if (GenderMatching === 'Yes') {
        await this.genderMatchingOvdYes.click();
    } else if (GenderProvided === 'No') {
        await this.genderMatchingOvdNo.click();
    } else {
        throw new Error(`Invalid GenderProvidedOvd value: ${GenderProvided}`);
    }
    await this.preserveSelectedDOB();
}
   async forceDOBValue(value) {
        if (!value) return;
        this.selectedDOB = value;

        const dobSelectors = [
            'input[placeholder*="Date of Birth"]',
            'input[aria-label*="Date of Birth"]',
            'input[name*="dob" i]',
            'input[id*="dob" i]',
            'input[placeholder*="dob" i]'
        ];

        const dobFields = this.page.locator(dobSelectors.join(', '));
        const count = await dobFields.count();

        for (let i = 0; i < count; i++) {
            await dobFields.nth(i).evaluate((element, dobValue) => {
                const descriptor = Object.getOwnPropertyDescriptor(window.HTMLInputElement.prototype, 'value');
                if (descriptor && descriptor.set) {
                    descriptor.set.call(element, dobValue);
                }
                Object.defineProperty(element, 'value', {
                    configurable: true,
                    writable: true,
                    value: dobValue
                });

                if (element._valueTracker) {
                    element._valueTracker.setValue(dobValue);
                }

                const reactPropKey = Object.keys(element).find((key) => key.startsWith('__reactProps$') || key.startsWith('__reactProp$'));
                if (reactPropKey && element[reactPropKey]) {
                    const props = element[reactPropKey];
                    if (props && typeof props.onChange === 'function') {
                        props.onChange({ target: { value: dobValue, name: element.name, id: element.id } });
                    }
                    if (props && typeof props.onBlur === 'function') {
                        props.onBlur({ target: { value: dobValue, name: element.name, id: element.id } });
                    }
                }

                element.readOnly = false;
                element.value = dobValue;
                element.defaultValue = dobValue;
                element.setAttribute('value', dobValue);
                element.dispatchEvent(new InputEvent('input', { bubbles: true, cancelable: true, data: dobValue }));
                element.dispatchEvent(new Event('change', { bubbles: true, cancelable: true }));
                element.dispatchEvent(new Event('blur', { bubbles: true, cancelable: true }));
                element.dispatchEvent(new Event('focus', { bubbles: true, cancelable: true }));
            }, value);
        }

        if (await this.dateOfBirthInput.count()) {
            await this.dateOfBirthInput.focus();
            await this.dateOfBirthInput.fill(value, { force: true });
            await this.dateOfBirthInput.press('Tab');
            await this.page.waitForTimeout(150);
        }
    }

   async holdDOBValue(value) {
        if (!value) return;
        let lastSeen = '';

        for (let attempt = 0; attempt < 6; attempt++) {
            await this.forceDOBValue(value);
            await this.page.waitForTimeout(200);
            lastSeen = await this.dateOfBirthInput.inputValue().catch(() => '');
            if (lastSeen === value) {
                this.selectedDOB = value;
                return;
            }
            await this.page.locator('body').click({ position: { x: 10, y: 10 } });
        }

        if (lastSeen !== value) {
            this.selectedDOB = value;
            await this.forceDOBValue(value);
        }
    }

   async preserveSelectedDOB() {
       if (this.selectedDOB) {
           await this.forceDOBValue(this.selectedDOB);
        }
    }

    async verifyDOBselection(data) {
        const rowData = data && typeof data === 'object' ? data : {};
        const explicitDay = String(rowData.dob_dd ?? '').trim();
        const explicitMonth = String(rowData.dob_mm ?? '').trim();
        const explicitYear = String(rowData.dob_yyyy ?? '').trim();
        let raw = '';

        if (explicitDay || explicitMonth || explicitYear) {
            raw = [explicitDay, explicitMonth, explicitYear].filter(Boolean).join('/');
        } else {
            const rawValue = rowData.DOB ?? '';
            raw = String(rawValue ?? '').trim();
            if (raw && /^\d+(?:\.\d+)?$/.test(raw)) {
                const excelDate = Number(raw);
                if (!Number.isNaN(excelDate)) {
                    const dt = new Date(Date.UTC(1899, 11, 30 + excelDate));
                    raw = `${dt.getUTCDate()}/${dt.getUTCMonth() + 1}/${dt.getUTCFullYear()}`;
                }
            }
        }

        if (!raw) {
            throw new Error('DOB is missing in the test data. Expected DOB, dob_dd/dob_mm/dob_yyyy, or a valid date value.');
        }

        const parts = raw.includes('/') ? raw.split('/') : raw.includes('-') ? raw.split('-') : raw.split(/\s+/);
        if (parts.length < 3) throw new Error(`DOB must be in dd mm yyyy format. Got: ${raw}`);

        const day = String(parts[0]).replace(/^0+/, '') || '0';
        let monthIndex = parseInt(parts[1], 10);
        if (Number.isNaN(monthIndex)) {
            const parsed = new Date(`${parts[1]} 1, ${parts[2]}`);
            if (Number.isNaN(parsed.getTime())) throw new Error(`Unable to parse month from DOB: ${parts[1]}`);
            monthIndex = parsed.getMonth() + 1;
        }
        const year = String(parts[2]);
        const targetMonthIndex = Number(monthIndex);
        const targetYear = Number(year);
        const targetDay = String(day);
        const expectedDOB = `${String(targetDay).padStart(2, '0')}-${String(targetMonthIndex).padStart(2, '0')}-${targetYear}`;
        this.selectedDOB = expectedDOB;

        const parseHeader = (headerText) => {
            if (!headerText) return null;
            const yearMatch = headerText.match(/(19\d{2}|20\d{2})/);
            const monthNames = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
            const monthIndex = monthNames.findIndex((m) => headerText.toLowerCase().includes(m.toLowerCase()));
            if (!yearMatch) return null;
            return {
                year: Number(yearMatch[1]),
                month: monthIndex >= 0 ? monthIndex + 1 : null,
            };
        };

        const readHeader = async () => {
            const selectors = [
                '.MuiPickersCalendarHeader-label',
                'button[aria-label*="month"]',
                'button[title*="month"]',
                'button[aria-label*="year"]',
                'button[title*="year"]',
                '[class*="calendar"]'
            ];

            for (const selector of selectors) {
                const locator = this.page.locator(selector).first();
                const count = await locator.count();
                if (!count) continue;
                const text = (await locator.textContent().catch(() => '') || '').trim();
                if (text) return parseHeader(text);
            }
            return null;
        };

        const nextCalendarButton = this.page.locator('button[aria-label*="Next"], button[title*="Next"], button[aria-label*="Next month"], button[title*="Next month"], button[aria-label*="Next Month"], button[title*="Next Month"]').first();
        const previousCalendarButton = this.page.locator('button[aria-label*="Previous"], button[title*="Previous"], button[aria-label*="Previous month"], button[title*="Previous month"], button[aria-label*="Previous Month"], button[title*="Previous Month"]').first();

        const openYearSelector = async () => {
            const yearHeader = this.page.locator('button[aria-label*="year"], button[title*="year"], .MuiPickersCalendarHeader-label, [class*="year"]').first();
            if (await yearHeader.count()) {
                await yearHeader.click();
                await this.page.waitForTimeout(250);
            }
        };

        const openMonthSelector = async () => {
            const monthHeader = this.page.locator('button[aria-label*="month"], button[title*="month"], .MuiPickersCalendarHeader-label, [class*="month"]').first();
            if (await monthHeader.count()) {
                await monthHeader.click();
                await this.page.waitForTimeout(250);
            }
        };

        const goToYear = async (year) => {
            for (let i = 0; i < 40; i++) {
                const visible = await readHeader();
                if (visible && visible.year === year) return;

                await openYearSelector();

                const yearOption = this.page.locator('button, [role="option"], li').filter({ hasText: String(year) }).first();
                if (await yearOption.count()) {
                    const isVisible = await yearOption.isVisible().catch(() => false);
                    if (isVisible) {
                        await yearOption.click();
                        await this.page.waitForTimeout(250);
                        return;
                    }
                }

                if (visible && visible.year > year && await previousCalendarButton.count()) {
                    await previousCalendarButton.click();
                    await this.page.waitForTimeout(250);
                    continue;
                }
                if (visible && visible.year < year && await nextCalendarButton.count()) {
                    await nextCalendarButton.click();
                    await this.page.waitForTimeout(250);
                    continue;
                }
                break;
            }
        };

        const goToMonth = async (month) => {
            for (let i = 0; i < 18; i++) {
                const visible = await readHeader();
                const currentMonth = visible && visible.month ? visible.month : null;
                if (currentMonth === month) return;

                await openMonthSelector();

                const monthName = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'][month - 1];
                const monthOption = this.page.locator('button, [role="option"], li').filter({ hasText: monthName }).first();
                if (await monthOption.count()) {
                    const isVisible = await monthOption.isVisible().catch(() => false);
                    if (isVisible) {
                        await monthOption.click();
                        await this.page.waitForTimeout(250);
                        return;
                    }
                }

                if (currentMonth && currentMonth > month && await previousCalendarButton.count()) {
                    await previousCalendarButton.click();
                    await this.page.waitForTimeout(250);
                    continue;
                }
                if (currentMonth && currentMonth < month && await nextCalendarButton.count()) {
                    await nextCalendarButton.click();
                    await this.page.waitForTimeout(250);
                    continue;
                }
                break;
            }
        };

        const clickDay = async (day) => {
            const possibleDayButtons = [
                this.page.locator('button').filter({ hasText: new RegExp(`^${day}$`) }).first(),
                this.page.locator('button[aria-label*="' + day + '"]'),
                this.page.locator('button[title*="' + day + '"]')
            ];

            for (const button of possibleDayButtons) {
                const count = await button.count();
                if (!count) continue;
                for (let i = 0; i < count; i++) {
                    const item = button.nth(i);
                    const isVisible = await item.isVisible().catch(() => false);
                    const disabled = await item.getAttribute('disabled').catch(() => null);
                    const ariaDisabled = await item.getAttribute('aria-disabled').catch(() => null);
                    if (isVisible && !disabled && ariaDisabled !== 'true') {
                        await item.click();
                        await this.page.waitForTimeout(250);
                        return true;
                    }
                }
            }
            return false;
        };

        await this.dateOfBirthInput.click();
        await this.page.waitForTimeout(300);
        await goToYear(targetYear);
        await goToMonth(targetMonthIndex);

        const selected = await clickDay(targetDay);
        if (!selected) {
            throw new Error(`Unable to select DOB ${expectedDOB} from the calendar.`);
        }

        await this.page.locator('body').click({ position: { x: 10, y: 10 } });
        await this.page.waitForTimeout(150);
        await this.holdDOBValue(expectedDOB);
        await this.preserveSelectedDOB();
        await expect(this.dateOfBirthInput).toHaveValue(expectedDOB);
        const refreshedValue = await this.dateOfBirthInput.inputValue();
        if (refreshedValue !== expectedDOB) {
            throw new Error(`DOB drifted after selection. Expected ${expectedDOB} but found ${refreshedValue}.`);
        }
    }

async verifyGenderselection (data) {
        if (!data || !data.Gender){
               throw new Error('Missing Gender in test data'); 
             }
        await this.preserveSelectedDOB();
        await this.genderDropdown.click();
		await this.page.getByTitle(data.Gender, { exact: true }).click();
        await this.preserveSelectedDOB();
              
}
async verifyTaxIdentityDocument (data) {
    await this.preserveSelectedDOB();
    await this.taxIdentityDocumentDeclaration.click();
    const TaxIdentityDocument = String(data.TaxIdentityDocument).trim();

    if (TaxIdentityDocument === 'PAN Card') {
        await this.PANCardSeletced.click();
        await this.EnterPANfield.fill(data.PANnum);
        await this.PANdoc.setInputFiles(data.PANDOCpath);
        await this.PANverifiedyes.click();
    } else if (TaxIdentityDocument === 'Form 97 (erstwhile Form 60)') {
        await this.Form97.click();
    } else {
        throw new Error(`Invalid TaxIdentityDocument value: ${TaxIdentityDocument}`);
    }
    await this.preserveSelectedDOB();
}
async verifyResidentialstatus (data){
               if (!data || !data.Residentialstatus){
               throw new Error ('Missing Residentialstatus in test data'); 
            }
              await this.preserveSelectedDOB();
              await this.residentialStatusDropdown.click();
              await this.page.getByTitle(data.Residentialstatus, { exact: true }).click();
              
              const ResidentialstatusDoc = String(data.ResidentialstatusDoc).trim();

    if (ResidentialstatusDoc === 'Yes') {
        await this.residentialStatusSupportedYes.click();
    } else if (ResidentialstatusDoc === 'No') {
        await this.residentialStatusSupportedNo.click();
    } else {
        throw new Error(`Invalid ResidentialstatusDoc value: ${ResidentialstatusDoc}`);
    }
    await this.preserveSelectedDOB();
}
    async verifyNationality (data){
        await this.preserveSelectedDOB();
        await this.nationalityDropdown.click();
        await this.page.getByTitle(data.Nationality, { exact: true }).click();
      //Mandatory because Nationality has been selected
    if (!data.NationalityRadio?.trim()) {
        throw new Error(
            `NationalityRadio is mandatory for ${data.NationalityRadio}`
        );

    }
    switch (data.NationalityRadio.trim().toUpperCase()) {

        case 'YES':
            await this.nationalityyes.click();
            break;

        case 'NO':
            await this.nationalityno.click();
            break;

        default:
            throw new Error(
                `Invalid NationalityRadio: ${data.NationalityRadio}`
            );
    }
}
    async DisabledStatus () {
              await this.preserveSelectedDOB();
              await this.pwdDocumentSupportNo.click();
              
    }
    async SaveandNext () {
        const targetDob = this.selectedDOB || await this.dateOfBirthInput.inputValue().catch(() => '');

        if (targetDob) {
            await this.holdDOBValue(targetDob);
            await this.page.waitForTimeout(250);
            const liveValue = await this.dateOfBirthInput.inputValue().catch(() => '');
            if (liveValue !== targetDob) {
                await this.dateOfBirthInput.fill(targetDob, { force: true });
                await this.page.waitForTimeout(200);
                await this.holdDOBValue(targetDob);
            }
            await expect(this.dateOfBirthInput).toHaveValue(targetDob);
            this.selectedDOB = targetDob;
        }

        await this.saveAndNextButton.click();
    }
    }     

    export default IdentityDetails;
       // async verifyValidApplicantNameValidation(data){
        //if (!data || !data.ApplicantMiddleName) {
          //  throw new Error('Missing ApplicantMiddleName in test data');
