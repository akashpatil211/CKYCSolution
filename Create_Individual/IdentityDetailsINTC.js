
import { expect } from '@playwright/test';
import path from 'path';
import fs from 'fs';

export class IdentityDetailsINTC {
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
        this.pwdDocumentYes = page.locator('div:nth-child(19) > .upload-record-ovd-grid > div > .upload-record-radio-field > .upload-record-radio-group > label > span').first();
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
       this.residentialStatusSupportedNo = this.page.getByRole('radiogroup', { name: 'Residential status supported by the document*' }).locator('span').filter({ hasText: /^No$/ });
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
        this.typeOfImpairmentDropdown1 = page.getByRole('button', { name: 'Select Type of Impairment', exact: true });
        this.typeOfImpairmentError = page.getByText('Type of Impairment is required.', { exact: true });
        // Percentage of Impairment
        this.percentageOfImpairmentInput = page.getByPlaceholder("Enter Percentage of Impairment");
        this.percentageGreaterThan100Error = page.getByText('Enter a whole number from 1 to 100, for example 40.', { exact: true });

        // UDID Number
        this.udidNumberInput = page.getByRole('textbox', { name: 'Enter UDID Card Number' });
        this.udidNumberHint = page.getByText("First 2 alphabets, remaining 16 numbers.", { exact: true });
        this.udidError = page.getByText('A UDID number is two letters followed by 16 digits, for example AB1234567890123456.', { exact: true });

        // Person with Disability
        this.pwdDocumentSupportLabel = page.getByText("Person with Disability (PwD) supported with document", { exact: true });
        this.pwdDocumentSupportNo =    page.locator('div:nth-child(19) > .upload-record-ovd-grid > div > .upload-record-radio-field > .upload-record-radio-group > label:nth-child(2) > span').first()
        this.typeOfImpairmentDropdown = page.getByText('Select Type of Impairment', { exact: true });
        this.pwdDocumentSupport =   page.locator('div:nth-child(19) > .upload-record-ovd-grid > div:nth-child(2) > .upload-record-radio-field > .upload-record-radio-group > label > span').first()
        this.nationalitySupport = page.locator('input[name="nationalitySupport"]');
        // Form Actions
        this.saveAndNextButton = page.getByRole("button", { name: "Save & Next" });

        // Create Record Menu
        this.createRecordMenu = page.getByRole('link', {name: 'Create Record',exact: true});
        this.residentialStatusSupportedLabel = page.getByText('Residential status supported by the document*', { exact: true });

        // Create Feature
        this.createFeature = page.getByText('Create Feature', { exact: true });
       this.panDocumentUpload = page.locator("//div[@class='upload-record-file-shell']//input[@type='file']");

        // Individual Entity Button
        this.individualEntityButton = page.getByRole('button', {
            name: 'Individual Entity',
            exact: true
        });
        this.createRecordMenu = page.getByRole('link', {
    name: 'Create Record',
    exact: true
});

this.individualEntityButton = page.getByRole('button', {
    name: 'Individual',
    exact: true
});

this.selectAccountTypeButton = page.getByRole('button', {
    name: 'Select Account Type',
    exact: true
});
this.panDocumentUpload = page.locator("//div[@class='upload-record-file-shell']//input[@type='file']");
this.panDocumentPreview = this.page.getByRole('button', { name: /Preview pan11\.jpeg/ });
this.normalOption = page.getByText('Normal', { exact: true });
this.minorOption = page.getByText('Minor', { exact: true });
this.smallAccountOption = page.getByText('Small Account', { exact: true });
this.aadhaarEkycOption = page.getByRole('button', {name: 'Aadhaar OTP-based eKYC',exact: true});
this.residentialStatusSupportedLabel = page.getByText("Residential status supported by the document*", { exact: true });
this.residentialStatusSupportedNo = page.locator('span').filter({ hasText: 'No' }).nth(7);
this.residentialStatusSupportedNo = page.getByRole('radiogroup', { name: 'Residential status supported by the document*' }).getByRole('radio', { name: 'No' });
}

    // ================= COMMON METHODS =================

    async verifyCreateRecordMenu() {
        await expect(this.createRecordMenu).toBeVisible();
    }

    // Navigate to Identity Details Page
async navigateToIdentityDetails() {
    await this.createRecordMenu.click();
    await this.individualEntityButton.click();
    await this.page.getByRole('button', { name: 'Proceed', exact: true }).click();
    await this.selectAccountTypeButton.click();
    await this.page.getByRole('button', { name: 'Normal', exact: true }).click();
    await expect(this.page.getByRole('button', { name: 'Normal', exact: true })).toBeVisible();
    await expect(this.page.getByRole('heading', { name: 'Identity Details', exact: true })).toBeVisible();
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

    
async takeFullPageScreenshot(fileName) {
    const fs = require('fs');
    const path = require('path');

    const tcId = process.env.CURRENT_TC_ID || 'UNKNOWN_TC';
    const screenshotDir = path.join(
        process.cwd(),
        'AllScreenshots_SanityFlows',
        tcId
    );

    fs.mkdirSync(screenshotDir, { recursive: true });

    const screenshotPath = path.join(screenshotDir, fileName);

    await this.page.waitForLoadState('domcontentloaded').catch(() => {});
    await this.page.locator('body').waitFor({ state: 'visible' });
    await this.page.evaluate(() => document.fonts.ready);

    // Expand the internal scrollable container.
    await this.page.evaluate(() => {
        const elements = Array.from(document.querySelectorAll('*'));

        const scrollableElements = elements.filter(el => {
            const style = getComputedStyle(el);

            return (
                el.scrollHeight > el.clientHeight + 10 &&
                ['auto', 'scroll', 'overlay'].includes(style.overflowY)
            );
        });

        if (!scrollableElements.length) return;

        scrollableElements.sort(
            (a, b) => b.scrollHeight - a.scrollHeight
        );

        const target = scrollableElements[0];
        const originalContentHeight = target.scrollHeight;
        const marker = 'data-pw-fullshot-original-style';

        let current = target;

        while (current && current.nodeType === 1) {
            if (!current.hasAttribute(marker)) {
                current.setAttribute(
                    marker,
                    current.hasAttribute('style')
                        ? current.getAttribute('style')
                        : '__NO_INLINE_STYLE__'
                );
            }

            current.style.setProperty('overflow', 'visible', 'important');
            current.style.setProperty('max-height', 'none', 'important');
            current.style.setProperty('min-height', '0', 'important');
            current.style.setProperty('height', 'auto', 'important');

            if (current === target) {
                current.style.setProperty(
                    'height',
                    `${originalContentHeight}px`,
                    'important'
                );
                current.style.setProperty('flex', 'none', 'important');
            } else {
                current.style.setProperty('flex-shrink', '0', 'important');
            }

            if (current === document.documentElement) break;

            current = current.parentElement;
        }

        void document.documentElement.offsetHeight;
    });

    // Move the Save & Next footer to the bottom of the expanded page.
    await this.page.evaluate(() => {
        const button = [...document.querySelectorAll('button')]
            .find(btn => btn.innerText.trim() === 'Save & Next');

        if (!button) return;

        let footer = button;

        while (footer && footer !== document.documentElement) {
            const position = getComputedStyle(footer).position;

            if (position === 'fixed' || position === 'sticky') {
                break;
            }

            footer = footer.parentElement;
        }

        if (!footer || footer === document.documentElement) return;

        const marker = 'data-pw-footer-original-style';

        if (!footer.hasAttribute(marker)) {
            footer.setAttribute(
                marker,
                footer.hasAttribute('style')
                    ? footer.getAttribute('style')
                    : '__NO_INLINE_STYLE__'
            );
        }

        const pageHeight = document.documentElement.scrollHeight;

        footer.style.setProperty('position', 'absolute', 'important');
        footer.style.setProperty(
            'top',
            `${pageHeight - footer.offsetHeight}px`,
            'important'
        );
        footer.style.setProperty('bottom', 'auto', 'important');
        footer.style.setProperty('left', '0px', 'important');
        footer.style.setProperty('right', '0px', 'important');
        footer.style.setProperty('width', '100%', 'important');
    });

    try {
        await this.page.screenshot({
            path: screenshotPath,
            fullPage: true,
            animations: 'disabled',
            caret: 'hide'
        });

        console.log(`Full-page screenshot saved: ${screenshotPath}`);

    } finally {
        // Restore the original footer style.
        await this.page.evaluate(() => {
            const footerMarker = 'data-pw-footer-original-style';

            document.querySelectorAll(`[${footerMarker}]`).forEach(el => {
                const originalStyle = el.getAttribute(footerMarker);

                if (originalStyle === '__NO_INLINE_STYLE__') {
                    el.removeAttribute('style');
                } else {
                    el.setAttribute('style', originalStyle);
                }

                el.removeAttribute(footerMarker);
            });

            // Restore all expanded scrollable elements.
            const marker = 'data-pw-fullshot-original-style';

            document.querySelectorAll(`[${marker}]`).forEach(el => {
                const originalStyle = el.getAttribute(marker);

                if (originalStyle === '__NO_INLINE_STYLE__') {
                    el.removeAttribute('style');
                } else {
                    el.setAttribute('style', originalStyle);
                }

                el.removeAttribute(marker);
            });
        });
    }
}


    // ================= TEST CASE METHODS =================

    // TC_KYC_DD_03 - Verify Create Record Menu is visible and enabled
    async verifyCreateRecordMenuEnabled() {
        await expect(this.createRecordMenu).toBeVisible();
        await expect(this.createRecordMenu).toBeEnabled();
    }

  // TC_KYC_DD_04 - Verify Create Record menu is visible, enabled and clickable
async verifyCreateFeature() {
    await expect(this.createRecordMenu).toBeVisible();
    await expect(this.createRecordMenu).toBeEnabled();
    await this.createRecordMenu.click();
    await expect(this.page).toHaveURL(/\/create-record/);
}

 // TC_KYC_DD_05 - Verify Individual button after clicking Create Record
async verifyIndividualEntity() {
    await expect(this.createRecordMenu).toBeVisible();
    await this.createRecordMenu.click();

    await expect(this.individualEntityButton).toBeVisible();
    await expect(this.individualEntityButton).toBeEnabled();

    await this.individualEntityButton.click();

    await expect(this.page.getByRole('button', {
        name: 'Proceed',
        exact: true
    })).toBeVisible();
   
}
// TC_KYC_DD_08 - Verify Individual Account Type options
async verifyIndividualAccountTypeOptions() {
    await this.createRecordMenu.click();

    await expect(this.individualEntityButton).toBeVisible();
    await this.individualEntityButton.click();

    const proceedButton = this.page.getByRole('button', {
        name: 'Proceed',
        exact: true
    });

    await expect(proceedButton).toBeVisible();
    await proceedButton.click();

    await expect(this.selectAccountTypeButton).toBeVisible();
    await this.selectAccountTypeButton.click();
    await this.page.waitForTimeout(1000);
    await expect(this.normalOption).toBeVisible();
    await expect(this.minorOption).toBeVisible();
    await expect(this.smallAccountOption).toBeVisible();
    await expect(this.aadhaarEkycOption).toBeVisible();
}

// TC_KYC_DD_10 - Verify default Account Type and Step
// TC_KYC_DD_10 - Verify default Account Type and Step
async verifyDefaultAccountTypeAndStep() {
    await this.createRecordMenu.click();
    await this.individualEntityButton.click();
    await this.page.getByRole('button', { name: 'Proceed', exact: true }).click();

    await expect(this.selectAccountTypeButton).toBeVisible();
    await this.page.waitForTimeout(2000);
    await expect(this.page.locator('.upload-record-custom-select-value')).toHaveText('Normal');
}

// TC_KYC_DD_11 - Verify standard titles

async verifyStandardTitles() {
    await this.navigateToIdentityDetails();

    const sections = ['Applicant Name', 'Maiden Name', 'Father Name', 'Mother Name', 'Spouse Name'];

    for (const section of sections) {
        const heading = this.page.getByRole('heading', { name: section, exact: true });
        await expect(heading).toBeVisible();
        await heading.scrollIntoViewIfNeeded();

        const sectionGroup = heading.locator('xpath=..');
        const dropdown = sectionGroup.locator('.upload-record-custom-select-trigger');

        await dropdown.click();

        await expect(this.page.locator('.upload-record-custom-select-option').first()).toBeVisible();

        await this.takeFullPageScreenshot(
            `TC_KYC_DD_11_${section.replace(/\s+/g, '_')}_Salutation.png`
        );

        // Close dropdown before moving to the next section
        await dropdown.click();
    }
}



// TC_KYC_DD_12 - Verify valid salutation options

async verifyValidSalutations() {
    await this.navigateToIdentityDetails();

    const sections = [
        { name: 'Applicant', heading: this.applicantNameHeading },
        { name: 'Maiden', heading: this.maidenNameHeading },
        { name: 'Father', heading: this.fatherNameHeading },
        { name: 'Mother', heading: this.motherNameHeading },
        { name: 'Spouse', heading: this.spouseNameHeading }
    ];

    for (const section of sections) {
        const group = this.page.locator('.upload-record-name-group')
            .filter({ has: section.heading });

        const dropdown = group.locator('.upload-record-custom-select-trigger');

        await expect(section.heading).toBeVisible();
        await expect(dropdown).toBeVisible();

        await dropdown.scrollIntoViewIfNeeded();
        await dropdown.click();

        const secondOption = this.page.locator('.upload-record-custom-select-option').nth(1);
        await expect(secondOption).toBeVisible();

        const selectedValue = (await secondOption.innerText()).trim();
        await secondOption.click();

        await expect(dropdown).toContainText(selectedValue);

         await this.takeFullPageScreenshot(
            `TC_KYC_DD_12_${section.name}_Second_Salutation.png`
        );

        console.log(`${section.name} - Selected Salutation: ${selectedValue}`);
    }
}

// TC_KYC_DD_13 - Verify default selection or prompt in Title dropdowns
async verifyDefaultSalutationSelection() {
    await this.navigateToIdentityDetails();

    const sections = [
        { name: 'Applicant', heading: this.applicantNameHeading },
        { name: 'Maiden', heading: this.maidenNameHeading },
        { name: 'Father', heading: this.fatherNameHeading },
        { name: 'Mother', heading: this.motherNameHeading },
        { name: 'Spouse', heading: this.spouseNameHeading }
    ];

    for (const section of sections) {
        const group = this.page.locator('.upload-record-name-group')
            .filter({ has: section.heading });

        const dropdown = group.locator('.upload-record-custom-select-trigger');

        await expect(section.heading).toBeVisible();
        await expect(dropdown).toBeVisible();

        await dropdown.scrollIntoViewIfNeeded();

        const defaultValue = (await dropdown.innerText()).trim();

        console.log(`${section.name} Default Salutation: ${defaultValue}`);

        await this.takeFullPageScreenshot(
            `TC_KYC_DD_13_${section.name}_Default_Salutation.png`
        );

    }
}
// TC_KYC_DD_14

async verifyMandatorySalutationValidation() {
    await this.navigateToIdentityDetails();

    await this.page.getByRole('button', { name: 'Documents' }).click();
    await this.page.getByRole('button', { name: 'Step 13: Preview' }).click();
    await this.page.getByRole('button', { name: 'Submit' }).click();

    await expect(
        this.page.getByText('Salutation is required.', { exact: true }).first()
    ).toBeVisible();

    await this.takeFullPageScreenshot('TC_KYC_DD_14_Mandatory_Salutation_Validation.png');
}


// TC_KYC_DD_15 - Verify that the salutation can be cleared

async verifySalutationCanBeCleared() {
    await this.navigateToIdentityDetails();

    const applicantGroup = this.page.locator('.upload-record-name-group')
        .filter({ has: this.applicantNameHeading });

    const applicantSalutationDropdown = applicantGroup.locator('.upload-record-custom-select-trigger');

    await expect(applicantSalutationDropdown).toBeVisible();

    await applicantSalutationDropdown.click();

    await this.page.getByText('Mr', { exact: true }).last().click();

    await expect(applicantSalutationDropdown).toContainText('Mr');

    const clearIcon = applicantSalutationDropdown.locator('svg').last();

    await expect(clearIcon).toBeVisible();

    await clearIcon.click();

    await expect(applicantSalutationDropdown).not.toContainText('Mr');

    await this.takeFullPageScreenshot('TC_KYC_DD_15_Salutation_Clear.png');
}


 // TC_KYC_DD_16 - Verify Salutation dropdown keyboard accessibility

async verifySalutationKeyboardAccessibility() {
    await this.navigateToIdentityDetails();

    const sections = [
        { name: 'Applicant', heading: this.applicantNameHeading },
        { name: 'Maiden', heading: this.maidenNameHeading },
        { name: 'Father', heading: this.fatherNameHeading },
        { name: 'Mother', heading: this.motherNameHeading },
        { name: 'Spouse', heading: this.spouseNameHeading }
    ];

    for (const section of sections) {
        const group = this.page.locator('.upload-record-name-group')
            .filter({ has: section.heading });

        const dropdown = group.locator('.upload-record-custom-select-trigger');

        await expect(dropdown).toBeVisible();
        await dropdown.scrollIntoViewIfNeeded();

        // Focus dropdown using keyboard
        await dropdown.focus();
        await expect(dropdown).toBeFocused();

        // Open dropdown using Enter
        await this.page.keyboard.press('Enter');

        const options = this.page.locator('.upload-record-custom-select-option');

        await expect(options.first()).toBeVisible();

        // Navigate using Arrow Down
        await this.page.keyboard.press('ArrowDown');

        // Navigate using Arrow Up
        await this.page.keyboard.press('ArrowUp');

        // Select option using Enter
        await this.page.keyboard.press('Enter');

        await this.takeFullPageScreenshot(
            `TC_KYC_DD_16_${section.name}_Keyboard_Accessibility.png`
        );

        console.log(`${section.name} - Keyboard accessibility verified`);
    }
}


// TC_KYC_DD_17 - Verify Salutation dropdown search functionality


async verifySalutationDropdownSearch() {
    await this.navigateToIdentityDetails();

    const sections = [
        { name: 'Applicant', heading: this.applicantNameHeading },
        { name: 'Maiden', heading: this.maidenNameHeading },
        { name: 'Father', heading: this.fatherNameHeading },
        { name: 'Mother', heading: this.motherNameHeading },
        { name: 'Spouse', heading: this.spouseNameHeading }
    ];

    for (const section of sections) {
        const group = this.page.locator('.upload-record-name-group')
            .filter({ has: section.heading });

        const dropdown = group.locator('.upload-record-custom-select-trigger');

        await dropdown.click();

        // Locate the actual search input inside the opened dropdown
        const searchBox = this.page.locator(
            'input[placeholder*="Search"], input[aria-label*="Search"]'
        );

        await expect(searchBox.first()).toBeVisible();
        await searchBox.first().fill('Mr');

        // Verify Mr is displayed in filtered results
        const mrOption = this.page.locator(
            '.upload-record-custom-select-option'
        ).filter({ hasText: /^Mr$/ });

        await expect(mrOption).toBeVisible();

        console.log(`${section.name} - Mr displayed in search results`);

        await this.takeFullPageScreenshot(
            `TC_KYC_DD_17_${section.name}_Search_Mr.png`
        );

        await this.page.keyboard.press('Escape');
    }
}


// TC_KYC_DD_18 - Verify Salutation dropdown performance

async verifySalutationDropdownPerformance() {
    await this.navigateToIdentityDetails();

    const sections = [
        { name: 'Applicant', heading: this.applicantNameHeading },
        { name: 'Maiden', heading: this.maidenNameHeading },
        { name: 'Father', heading: this.fatherNameHeading },
        { name: 'Mother', heading: this.motherNameHeading },
        { name: 'Spouse', heading: this.spouseNameHeading }
    ];

    const titles = ['Mr', 'Mrs', 'Ms', 'Mx'];

    for (const section of sections) {
        const group = this.page.locator('.upload-record-name-group')
            .filter({ has: section.heading });

        const dropdown = group.locator('.upload-record-custom-select-trigger');

        await expect(dropdown).toBeVisible();

        for (let i = 0; i < 3; i++) {
            // Open dropdown
            await dropdown.click();

            const options = this.page.locator(
                '.upload-record-custom-select-option'
            );

            await expect(options.first()).toBeVisible();

            // Verify available titles
            for (const title of titles) {
                const option = options.filter({
                    hasText: new RegExp(`^${title}$`)
                });

                if (await option.count() > 0) {
                    await expect(option.first()).toBeVisible();

                    // Select title
                    await option.first().click();

                    // Reopen dropdown for next selection
                    await dropdown.click();
                    await expect(options.first()).toBeVisible();
                }
            }

            // Check dropdown scrolling
            await options.last().scrollIntoViewIfNeeded();
            await expect(options.last()).toBeVisible();

            await this.page.keyboard.press('Escape');
        }

        await this.takeFullPageScreenshot(
            `TC_KYC_DD_18_${section.name}_Dropdown_Performance.png`
        );

        console.log(`${section.name} - Dropdown performance checked`);
    }
}


 // TC_KYC_DD_20 - Verify selected Salutation is retained after validation failure

async verifySalutationRetainedAfterSubmissionFailure() {
    await this.navigateToIdentityDetails();

    const sections = [
        { name: 'Applicant', heading: this.applicantNameHeading, title: 'Mrs' },
        { name: 'Maiden', heading: this.maidenNameHeading, title: 'Ms' },
        { name: 'Father', heading: this.fatherNameHeading, title: 'Mr' },
        { name: 'Mother', heading: this.motherNameHeading, title: 'Ms' },
        { name: 'Spouse', heading: this.spouseNameHeading, title: 'Mr' }
    ];

    // Select salutation in all sections
    for (const section of sections) {
        const group = this.page.locator('.upload-record-name-group')
            .filter({ has: section.heading });

        const dropdown = group.locator('.upload-record-custom-select-trigger');

        await dropdown.click();

        const option = this.page.locator(
            '.upload-record-custom-select-option'
        ).filter({ hasText: new RegExp(`^${section.title}$`) });

        await expect(option.first()).toBeVisible();
        await option.first().click();

        await expect(dropdown).toContainText(section.title);
    }

    // Keep a mandatory name field empty to trigger validation
    await this.page.getByRole('button', { name: 'Documents' }).click();
    await this.page.getByRole('button', { name: 'Step 13: Preview' }).click();
    await this.page.getByRole('button', { name: 'Submit' }).click();
    // Verify selected salutations are retained
    for (const section of sections) {
        const group = this.page.locator('.upload-record-name-group')
            .filter({ has: section.heading });

        const dropdown = group.locator('.upload-record-custom-select-trigger');

        await expect(dropdown).toContainText(section.title);

        console.log(
            `${section.name} - ${section.title} retained after validation failure`
        );
    }

    await this.takeFullPageScreenshot(
        'TC_KYC_DD_20_Salutation_Retained_After_Validation_Failure.png'
    );
}


 // TC_KYC_DD_22 - Verify default Salutation validation
async verifyDefaultSalutationValidation() {
    await this.navigateToIdentityDetails();

    const sections = [
        { name: 'Applicant', heading: this.applicantNameHeading },
        { name: 'Maiden', heading: this.maidenNameHeading },
        { name: 'Father', heading: this.fatherNameHeading },
        { name: 'Mother', heading: this.motherNameHeading },
        { name: 'Spouse', heading: this.spouseNameHeading }
    ];

    // Verify default Salutation values
    for (const section of sections) {
        const group = this.page.locator('.upload-record-name-group')
            .filter({ has: section.heading });

        const dropdown = group.locator('.upload-record-custom-select-trigger');

        await expect(dropdown).toBeVisible();
        await this.page.getByRole('button', { name: 'Documents' }).click();
        await this.page.getByRole('button', { name: 'Step 13: Preview' }).click();
        await this.page.getByRole('button', { name: 'Submit' }).click();
    }
    // Verify validation messages
    for (const section of sections) {
        const group = this.page.locator('.upload-record-name-group')
            .filter({ has: section.heading });

        await expect(
            group.getByText('Please select a valid title.', { exact: true })
        ).toBeVisible();
    }

    await this.takeFullPageScreenshot(
        'TC_KYC_DD_22_Default_Salutation_Validation.png'
    );
}

// TC_KYC_DD_26 - Verify valid alphabetic names in all sections
async verifyValidAlphabeticNames() {
    await this.navigateToIdentityDetails();

    const sections = [
        { name: 'Applicant', heading: this.applicantNameHeading },
        { name: 'Maiden', heading: this.maidenNameHeading },
        { name: 'Mother', heading: this.motherNameHeading },
        { name: 'Father', heading: this.fatherNameHeading },
        { name: 'Spouse', heading: this.spouseNameHeading }
    ];

    const nameValues = {
        'Enter First Name': 'Rahul',
        'Enter Middle Name': 'Kumar',
        'Enter Last Name': 'Jadhav'
    };

    for (const section of sections) {
        const group = this.page.locator('.upload-record-name-group')
            .filter({ has: section.heading });

        for (const [placeholder, value] of Object.entries(nameValues)) {
            const input = group.getByPlaceholder(placeholder, { exact: true });

            await expect(input).toBeVisible();
            await input.fill(value);
            await expect(input).toHaveValue(value);
        }

        await this.takeFullPageScreenshot(
            `TC_KYC_DD_26_${section.name}_Valid_Alphabetic_Names.png`
        );
    }
}

// TC_KYC_DD_27 - Verify Applicant First Name mandatory validation
async verifyFirstNameMandatoryValidation() {
    await this.navigateToIdentityDetails();

    const group = this.page.locator('.upload-record-name-group')
        .filter({ has: this.applicantNameHeading });

    const firstName = group.getByPlaceholder('Enter First Name', { exact: true });

    await firstName.click();
    await firstName.press('Tab');

    await expect(
        group.getByText('First Name is required.', { exact: true })
    ).toBeVisible();

    await this.takeFullPageScreenshot(
        'TC_KYC_DD_27_Applicant_First_Name_Required.png'
    );
}

// TC_KYC_DD_28 - Verify blank Middle Name is accepted
async verifyBlankMiddleNameAccepted() {
    await this.navigateToIdentityDetails();

    const group = this.page.locator('.upload-record-name-group')
        .filter({ has: this.applicantNameHeading });

    const firstName = group.getByPlaceholder('Enter First Name', { exact: true });
    const middleName = group.getByPlaceholder('Enter Middle Name', { exact: true });
    const lastName = group.getByPlaceholder('Enter Last Name', { exact: true });

    await firstName.fill('Rahul');
    await middleName.fill('');
    await lastName.fill('Jadhav');
    await expect(middleName).toBeEmpty();
    await this.takeFullPageScreenshot(
        'TC_KYC_DD_28_Applicant_Blank_Middle_Name_Accepted.png'
    );
}

// TC_KYC_DD_29 - Verify blank Applicant Last Name is accepted
async verifyBlankLastNameAccepted() {
    await this.navigateToIdentityDetails();

    const group = this.page.locator('.upload-record-name-group')
        .filter({ has: this.applicantNameHeading });

    const firstName = group.getByPlaceholder('Enter First Name', { exact: true });
    const middleName = group.getByPlaceholder('Enter Middle Name', { exact: true });
    const lastName = group.getByPlaceholder('Enter Last Name', { exact: true });

    await firstName.fill('Rahul');
    await middleName.fill('Kumar');
    await lastName.fill('');

    await expect(lastName).toBeEmpty();


     await expect(
        group.getByText('Last Name is required.', { exact: true })
    ).not.toBeVisible();

    await this.takeFullPageScreenshot(
        'TC_KYC_DD_29_Applicant_Blank_Last_Name_Accepted.png'
    );
}

// TC_KYC_DD_30 - Verify unsupported special characters in Applicant Name
async verifyUnsupportedSpecialCharacters() {
    await this.navigateToIdentityDetails();

    const group = this.page.locator('.upload-record-name-group')
        .filter({ has: this.applicantNameHeading });

    const nameFields = [
        { placeholder: 'Enter First Name', value: 'Rah@ul', expected: 'Rahul' },
        { placeholder: 'Enter Middle Name', value: 'Ku#mar', expected: 'Kumar' },
        { placeholder: 'Enter Last Name', value: 'Ja$d%hav', expected: 'Jadhav' }
    ];

    for (const field of nameFields) {
        const input = group.getByPlaceholder(field.placeholder, { exact: true });

        await input.fill(field.value);
        await expect(input).not.toHaveValue(/[@#$%]/);
    }

    await this.takeFullPageScreenshot(
        'TC_KYC_DD_30_Applicant_Unsupported_Special_Characters.png'
    );
}


// TC_KYC_DD_31 - Verify numeric characters are not allowed

// TC_KYC_DD_31 - Verify numeric characters are not allowed
async verifyNumericCharactersNotAllowed(data) {

    await this.navigateToIdentityDetails();

    const group = this.page.locator('.upload-record-name-group')
        .filter({ has: this.applicantNameHeading });

    const nameFields = [
        { placeholder: 'Enter First Name', value: data.first_name },
        { placeholder: 'Enter Middle Name', value: data.middle_name },
        { placeholder: 'Enter Last Name', value: data.last_name }
    ];

    for (const field of nameFields) {
        const input = group.getByPlaceholder(field.placeholder, { exact: true });

        await input.fill(String(field.value ?? ''));

        await expect(input).not.toHaveValue(/[0-9]/);
    }

    await this.takeFullPageScreenshot(
        'TC_KYC_DD_31_Applicant_Numeric_Characters_Not_Allowed.png'
    );
}



// TC_KYC_DD_32 - Verify 33 character limit for Applicant Name Details
async verifyApplicantName33CharacterLimit(data) {

    await this.navigateToIdentityDetails();

    const group = this.page.locator('.upload-record-name-group')
        .filter({ has: this.applicantNameHeading });

    const fields = [
        { placeholder: 'Enter First Name', value: data.first_name },
        { placeholder: 'Enter Middle Name', value: data.middle_name },
        { placeholder: 'Enter Last Name', value: data.last_name }
    ];

    for (const field of fields) {

        const input = group.getByPlaceholder(field.placeholder, { exact: true });

        await input.fill(String(field.value ?? ''));

        const actualValue = await input.inputValue();

        expect(actualValue.length).toBeLessThanOrEqual(33);

        console.log(
            `${field.placeholder}: ${actualValue.length} characters accepted`
        );

        await this.takeFullPageScreenshot(
            `TC_KYC_DD_32_${field.placeholder.replace(/\s+/g, '_')}_Validation.png`
        );
    }
}


// TC_KYC_DD_33 - Verify whitespace trimming for Applicant Name

 
 // TC_KYC_DD_33 - Verify prefix and suffix whitespace validation

 // TC_KYC_DD_33 - Verify prefix and suffix whitespace validation

async verifyApplicantNameWhitespaceTrimming() {

    await this.navigateToIdentityDetails();

    const group = this.page.locator('.upload-record-name-group')
        .filter({ has: this.applicantNameHeading });

    const fields = [
        {
            placeholder: 'Enter First Name',
            value: '  abcd  ',
            message: 'First Name can contain only letters, a single space between words, a single apostrophe, and dots.'
        },
        {
            placeholder: 'Enter Middle Name',
            value: '  abcd  ',
            message: 'Middle Name can contain only letters, a single space between words, a single apostrophe, and dots.'
        },
        {
            placeholder: 'Enter Last Name',
            value: '  abcd  ',
            message: 'Last Name can contain only letters, a single space between words, a single apostrophe, and dots.'
        }
    ];

    for (const field of fields) {

        const input = group.getByPlaceholder(field.placeholder, { exact: true });

        await input.fill(field.value);
        await input.press('Tab');

        await expect(
            this.page.getByText(field.message, { exact: true })
        ).toBeVisible();

        console.log(`${field.placeholder} - Validation message displayed`);
    }

    await this.takeFullPageScreenshot(
        'TC_KYC_DD_33_Applicant_Whitespace_Validation.png'
    );
}



// TC_KYC_DD_34 - Verify single apostrophe is allowed in Applicant Name
async verifySingleApostropheAllowed() {

    await this.navigateToIdentityDetails();

    const group = this.page.locator('.upload-record-name-group')
        .filter({ has: this.applicantNameHeading });

    const fields = [
        { placeholder: 'Enter First Name', value: "O'Neil" },
        { placeholder: 'Enter Middle Name', value: "D'Souza" },
        { placeholder: 'Enter Last Name', value: "Patil'S" }
    ];

    for (const field of fields) {

        const input = group.getByPlaceholder(field.placeholder, { exact: true });

        await input.fill(field.value);

        await expect(input).toHaveValue(field.value);

        console.log(`${field.placeholder} - Single apostrophe accepted`);
    }

    await this.takeFullPageScreenshot(
        'TC_KYC_DD_34_Applicant_Single_Apostrophe_Allowed.png'
    );
}


 // TC_KYC_DD_35 - Verify dot character is allowed in Applicant Name
async verifyDotCharacterAllowed() {

    await this.navigateToIdentityDetails();

    const fields = [
        { name: 'First Name', input: this.applicantFirstNameInput, value: 'A.B.C' },
        { name: 'Middle Name', input: this.applicantMiddleNameInput, value: 'D.E.F' },
        { name: 'Last Name', input: this.applicantLastNameInput, value: 'G.H.I' }
    ];

    for (const field of fields) {

        await field.input.fill(field.value);

        await expect(field.input).toHaveValue(field.value);

        console.log(`${field.name} - Dot character accepted`);
    }

    await this.takeFullPageScreenshot(
        'TC_KYC_DD_35_Applicant_Dot_Character_Allowed.png'
    );
}

// TC_KYC_DD_40 - Verify valid applicant photo upload

// TC_KYC_DD_40 - Verify successful applicant photo upload
async verifyValidApplicantPhotoUpload(data) {

    await this.navigateToIdentityDetails();
    await expect(this.identityDetailsHeading).toBeVisible();

    await this.page.getByText('Documents', { exact: true }).click();

    const photoName = data.photo_path.split(/[\\/]/).pop();

    await this.applicantPhotoInput.setInputFiles(data.photo_path);

    await expect(this.page.getByText(photoName, { exact: true })).toBeVisible();

    await this.takeFullPageScreenshot('TC_KYC_DD_40_Applicant_Photo_Upload.png');
}

// TC_KYC_DD_41 - Verify unsupported applicant photo format
async verifyUnsupportedApplicantPhotoFormat(data) {

    await this.navigateToIdentityDetails();
    await expect(this.identityDetailsHeading).toBeVisible();

    await this.page.getByText('Documents', { exact: true }).click();

    const photoName = data.photo_path.split(/[\\/]/).pop();

    await this.applicantPhotoInput.setInputFiles(data.photo_path);

    await expect(this.page.getByText(photoName, { exact: true })).not.toBeVisible();
    await expect(this.page.getByText('Only JPG/JPEG/PNG/TIF/TIFF files are allowed.')).toBeVisible();
    await this.takeFullPageScreenshot('TC_KYC_DD_41_Unsupported_BMP_Photo.png');
}

// TC_KYC_DD_44 - Verify mandatory applicant photo validation
// TC_KYC_DD_44 - Verify mandatory applicant photo validation
async verifyMandatoryApplicantPhotoValidation(data) {

    await this.navigateToIdentityDetails();
    await expect(this.identityDetailsHeading).toBeVisible();

    await this.page.getByRole('button', { name: 'Documents' }).click();

    await this.page.getByRole('button', { name: 'Step 13: Preview' }).click();

    await this.page.getByRole('button', { name: 'Submit' }).click();

    await this.page.getByRole('button', { name: /Documents/ }).click();

    await expect(this.page.getByText('Applicant Photograph is required.', { exact: true })).toBeVisible();
    await this.takeFullPageScreenshot('TC_KYC_DD_44_Mandatory_Photo_Validation.png');
}


// TC_KYC_DD_45 - Verify corrupted or unreadable photo file rejection
async verifyCorruptedApplicantPhotoRejection(data) {

    await this.navigateToIdentityDetails();
    await expect(this.identityDetailsHeading).toBeVisible();

    await this.page.getByRole('button', { name: /Documents/ }).click();

    await this.applicantPhotoInput.setInputFiles(data.photo_path);

    await expect(this.page.getByText('No file selected', { exact: true })).toBeVisible();

    await expect(this.page.getByText('Unable to process the uploaded file.Please Try Again', { exact: true })).toBeVisible();

    await this.takeFullPageScreenshot('TC_KYC_DD_45_Corrupted_Photo_Rejection.png');
}

// TC_KYC_DD_46 - Verify uploaded photo preview before submission
// TC_KYC_DD_46 - Verify uploaded photo preview before submission
async verifyApplicantPhotoPreviewBeforeSubmission(data) {

    const fs = require('fs');
    const path = require('path');

    await this.navigateToIdentityDetails();
    await expect(this.identityDetailsHeading).toBeVisible();

    await this.page.getByRole('button', { name: /Documents/ }).click();

    const photoPath = path.resolve(process.cwd(), data.photo_path);

    if (!fs.existsSync(photoPath)) {
        throw new Error(`Photo file not found: ${photoPath}`);
    }

    await this.applicantPhotoInput.setInputFiles(photoPath);

    const previewButton = this.page.getByRole('button', { name: /^Preview / });
    await expect(previewButton).toBeVisible();
    await previewButton.click();

    const previewDialog = this.page.getByRole('dialog');
    await expect(previewDialog).toBeVisible();

    await expect(
        previewDialog.getByRole('img')
    ).toBeVisible();

    await this.takeFullPageScreenshot('TC_KYC_DD_46_Applicant_Photo_Preview.png');

    await this.page.getByRole('button', { name: 'Close photograph' }).click();
}

// TC_KYC_DD_47 - Verify allowed applicant photo file types information
async verifyApplicantPhotoAllowedFormatInfo(data) {

    await this.navigateToIdentityDetails();
    await expect(this.identityDetailsHeading).toBeVisible();

    await this.page.getByRole('button', { name: /Documents/ }).click();

    await this.page.getByRole('button', { name: 'File upload info' }).click();

    await expect(
        this.page.getByRole('tooltip', {
            name: 'JPG/JPEG/PNG/TIFF (a larger image up to 10MB is compressed automatically, or can be cropped or resized to fit)'
        })
    ).toBeVisible();

    await this.takeFullPageScreenshot('TC_KYC_DD_47_Applicant_Photo_Allowed_Format_Info.png');
}


// TC_KYC_DD_48 - Verify Date of Birth accepts DOB in DD/MM/YYYY format

// TC_KYC_DD_48 - Verify DOB accepts DD/MM/YYYY format

// TC_KYC_DD_48 - Verify DOB accepts DD-MM-YYYY format


// TC_KYC_DD_48 - Verify DOB accepts DD-MM-YYYY format
async verifyDateOfBirthFormat(data) {

    await this.navigateToIdentityDetails();
    const dobInput = this.page.getByRole('textbox', { name: 'Select Date of Birth' });
    const dobMatching = this.page.getByRole('radiogroup', { name: 'DOB matching with OVD*' });

    const dob = String(data.dob).trim().replace(/\//g, '-');


    // Enter DOB using keyboard
    await dobInput.click();
    await dobInput.pressSequentially(dob);
     // Select OVD matching Yes first
    await dobMatching.getByText('Yes', { exact: true }).click();

    console.log('Entered DOB:', dob);
    console.log('Actual DOB:', await dobInput.inputValue());

    await expect(dobInput).toHaveValue(dob);

    await this.takeFullPageScreenshot('TC_KYC_DD_48_DOB_Format.png');
}



// TC_KYC_DD_49 - Verify DOB is not displayed in MM/DD/YYYY format
async verifyDateOfBirthNotInUSFormat(data) {

    await this.navigateToIdentityDetails();
    await expect(this.identityDetailsHeading).toBeVisible();

    const dobInput = this.page.getByRole('textbox', { name: 'Select Date of Birth' });
     const dobMatching = this.page.getByRole('radiogroup', { name: 'DOB matching with OVD*' });
    const dob = data.dob.replace(/\//g, '-');

    await dobInput.click();
     await dobInput.pressSequentially(dob);


    await expect(dobInput).toHaveValue(dob);
    await dobMatching.getByText('Yes', { exact: true }).click();
   await expect(this.page.getByText('Enter the date of birth as DD-MM-YYYY.', { exact: true }) ).toBeVisible();
    await this.takeFullPageScreenshot('TC_KYC_DD_49_DOB_Not_US_Format.png');
}


// TC_KYC_DD_50 - Verify DOB below 18 years is accepted
async verifyDobBelow18Accepted(data) {
     await this.navigateToIdentityDetails();

    const dobInput = this.page.getByRole('textbox', { name: 'Select Date of Birth' });
    const dobMatching = this.page.getByRole('radiogroup', { name: 'DOB matching with OVD*' });
    const dob = data.dob.replace(/\//g, '-');

    await dobInput.click();
    await dobInput.pressSequentially(dob);
    await dobMatching.getByText('Yes', { exact: true }).click();

    await expect(dobInput).toHaveValue(dob);

    await expect(
        this.page.getByText(/must be 18|minimum age|at least 18 years|age restriction/i)
    ).not.toBeVisible();

    await this.takeFullPageScreenshot('TC_KYC_DD_50_DOB_Below_18_Accepted.png');
}


// TC_KYC_DD_54 - Verify DOB matching with OVD can be set to No
// TC_KYC_DD_54 - Verify DOB matching with OVD can be set to No
async verifyDOBMatchingWithOVDCanBeSetToNo() {

    await this.navigateToIdentityDetails();
    await expect(this.identityDetailsHeading).toBeVisible();

    const dobMatching = this.page.getByRole('radiogroup', { name: 'DOB matching with OVD*' });

    const noOption = dobMatching.getByText('No', { exact: true });
    const noRadio = dobMatching.locator('input[type="radio"][name="dobMatchOvd"]').nth(1);

    await noOption.click();

    await expect(noRadio).toBeChecked();

    await this.takeFullPageScreenshot('TC_KYC_DD_54_DOB_Matching_OVD_No.png');
}


// TC_KYC_DD_55 - Verify Name matching with OVD is set to Yes
async verifyNameMatchingWithOVDCanBeSetToYes() {

    await this.navigateToIdentityDetails();
    await expect(this.identityDetailsHeading).toBeVisible();

    const nameMatching = this.page.getByRole('radiogroup', { name: 'Name matching with OVD*' });

    const yesOption = nameMatching.getByText('Yes', { exact: true });
    const yesRadio = nameMatching.locator('input[type="radio"][name="nameMatchOvd"]').first();

    await yesOption.click();

    await expect(yesRadio).toBeChecked();

    await this.takeFullPageScreenshot('TC_KYC_DD_55_Name_Matching_OVD_Yes.png');
}

// TC_KYC_DD_56 - Verify Name matching with OVD can be set to No
async verifyNameMatchingWithOVDCanBeSetToNo() {

    await this.navigateToIdentityDetails();
    await expect(this.identityDetailsHeading).toBeVisible();

    const nameMatching = this.page.getByRole('radiogroup', { name: 'Name matching with OVD*' });

    const noOption = nameMatching.getByText('No', { exact: true });
    const noRadio = nameMatching.locator('input[type="radio"]').nth(1);

    await noOption.click();

    await expect(noRadio).toBeChecked();

    await this.takeFullPageScreenshot('TC_KYC_DD_56_Name_Matching_OVD_No.png');
}

// TC_KYC_DD_57 - Verify Photo matching with OVD can be set to Yes
async verifyPhotoMatchingWithOVDCanBeSetToYes() {

    await this.navigateToIdentityDetails();
    await expect(this.identityDetailsHeading).toBeVisible();

    const photoMatching = this.page.getByRole('radiogroup', { name: 'Photo matching with OVD*' });

    const yesOption = photoMatching.getByText('Yes', { exact: true });
    const yesRadio = photoMatching.locator('input[type="radio"]').first();

    await yesOption.click();

    await expect(yesRadio).toBeChecked();

    await this.takeFullPageScreenshot('TC_KYC_DD_57_Photo_Matching_OVD_Yes.png');
}

// TC_KYC_DD_58 - Verify Photo matching with OVD can be set to No
async verifyPhotoMatchingWithOVDCanBeSetToNo() {

    await this.navigateToIdentityDetails();
    await expect(this.identityDetailsHeading).toBeVisible();

    const photoMatching = this.page.getByRole('radiogroup', { name: 'Photo matching with OVD*' });

    const noOption = photoMatching.getByText('No', { exact: true });
    const noRadio = photoMatching.locator('input[type="radio"]').nth(1);

    await noOption.click();

    await expect(noRadio).toBeChecked();

    await this.takeFullPageScreenshot('TC_KYC_DD_58_Photo_Matching_OVD_No.png');
}

// TC_KYC_DD_59 - Verify Gender field is auto-populated
async verifyGenderFieldAutoPopulated() {

    await this.navigateToIdentityDetails();
    await expect(this.identityDetailsHeading).toBeVisible();

    const genderDropdown = this.page.getByTitle('Select Gender');

    await expect(genderDropdown).toBeVisible();

    const genderValue = (await genderDropdown.textContent()).trim();

    console.log('Auto-populated Gender:', genderValue);

    expect(['Male', 'Female', 'Transgender']).toContain(genderValue);

    await this.takeFullPageScreenshot('TC_KYC_DD_59_Gender_Auto_Populated.png');
}

// TC_KYC_DD_60 - Verify Gender field can be modified
async verifyGenderFieldCanBeModified(data) {

    await this.navigateToIdentityDetails();
    await expect(this.identityDetailsHeading).toBeVisible();

    const genderValue = String(data.gender).trim();

    expect(['Male', 'Female', 'Transgender']).toContain(genderValue);

    const genderDropdown = this.page.getByRole('button', {
        name: 'Select Gender',
        exact: true
    });

    await expect(genderDropdown).toBeVisible();
    await genderDropdown.click();

    const genderOption = this.page.getByText(genderValue, { exact: true }).last();
    await expect(genderOption).toBeVisible();
    await genderOption.click();

    await expect(
        this.page.getByRole('button', { name: genderValue, exact: true })
    ).toBeVisible();

    console.log('Selected Gender:', genderValue);

    await this.takeFullPageScreenshot(`TC_KYC_DD_60_Gender_${genderValue}.png`);
}

// TC_KYC_DD_61 - Verify Gender matching with OVD can be set to Yes
async verifyGenderMatchingWithOVDCanBeSetToYes() {

    await this.navigateToIdentityDetails();
    await expect(this.identityDetailsHeading).toBeVisible();

    const genderMatching = this.page.getByRole('radiogroup', {
        name: 'Gender matching with OVD*'
    });

    const yesOption = genderMatching.getByText('Yes', { exact: true });
    const yesRadio = genderMatching.getByRole('radio', { name: 'Yes' });

    await yesOption.click();

    await expect(yesRadio).toBeChecked();

    await this.takeFullPageScreenshot('TC_KYC_DD_61_Gender_Matching_OVD_Yes.png');
}

// TC_KYC_DD_62 - Verify Gender matching with OVD can be set to No
async verifyGenderMatchingWithOVDCanBeSetToNo() {

    await this.navigateToIdentityDetails();
    await expect(this.identityDetailsHeading).toBeVisible();

    const genderMatching = this.page.getByRole('radiogroup', {
        name: 'Gender matching with OVD*'
    });

    const noOption = genderMatching.getByText('No', { exact: true });
    const noRadio = genderMatching.getByRole('radio', { name: 'No' });

    await noOption.click();

    await expect(noRadio).toBeChecked();

    await this.takeFullPageScreenshot('TC_KYC_DD_62_Gender_Matching_OVD_No.png');
}

// TC_KYC_DD_64 - Verify PAN field accepts valid 10-character PAN
async verifyPANAcceptsValidFormat(data) {

    await this.navigateToIdentityDetails();
    await expect(this.identityDetailsHeading).toBeVisible();
    const panValue = String(data.pan).trim().toUpperCase();
    // Validate PAN format: 5 letters + 4 digits + 1 letter
    expect(panValue).toMatch(/^[A-Z]{5}[0-9]{4}[A-Z]$/);
    await this.page.getByRole('button', {name: 'Select Document Type',exact: true}).click();
    await this.page.getByRole('button', {name: 'PAN Card',exact: true}).click();

    const panField = this.page.getByRole('textbox', {name: 'Enter PAN Card',exact: true});

    await expect(panField).toBeVisible();
    await panField.fill(panValue);

    await expect(panField).toHaveValue(panValue);

    await this.takeFullPageScreenshot('TC_KYC_DD_63_Valid_PAN_Format.png');
}

// TC_KYC_DD_65 - Verify PAN field rejects values shorter or longer than 10 characters
   async verifyPANRejectsInvalidLength(data) {

    await this.navigateToIdentityDetails();
    await expect(this.identityDetailsHeading).toBeVisible();

    const panValue = String(data.pan).trim();

    // Verify test data contains invalid PAN length
    expect(panValue.length).not.toBe(10);

    // Select PAN Card document type
    await this.page.getByRole('button', {
        name: 'Select Document Type',
        exact: true
    }).click();

    await this.page.getByRole('button', {
        name: 'PAN Card',
        exact: true
    }).click();

    // Enter invalid PAN
    const panField = this.page.getByRole('textbox', {
        name: 'Enter PAN Card',
        exact: true
    });

    await expect(panField).toBeVisible();
    await panField.fill(panValue);

    // Move focus away to trigger validation
    await panField.press('Tab');

    // Verify PAN validation message
    const panValidationMessage = this.page.getByText(
        'A PAN is five letters, four digits and a letter, always with P as the 4th character — for example AAAPA1111A.',
        { exact: true }
    );

    await expect(panValidationMessage).toBeVisible();

    await this.takeFullPageScreenshot('TC_KYC_DD_64_Invalid_PAN_Length.png');
}


// TC_KYC_DD_66 - Verify lowercase PAN converts to uppercase
async verifyPANConvertsLowercaseToUppercase(data) {

    await this.navigateToIdentityDetails();
    await expect(this.identityDetailsHeading).toBeVisible();

    const panValue = String(data.pan).trim();

    // Verify Excel input contains lowercase characters
    expect(panValue).toBe(panValue.toLowerCase());

    // Select PAN Card document type
    await this.page.getByRole('button', {
        name: 'Select Document Type',
        exact: true
    }).click();

    await this.page.getByRole('button', {
        name: 'PAN Card',
        exact: true
    }).click();

    // Locate PAN field
    const panField = this.page.getByRole('textbox', {
        name: 'Enter PAN Card',
        exact: true
    });

    await expect(panField).toBeVisible();

    // Enter lowercase PAN
    await panField.fill(panValue);

    // Move focus away to trigger field validation
    await panField.press('Tab');

    // Verify automatic uppercase conversion
    await expect(panField).toHaveValue(panValue.toUpperCase());

    console.log('Entered PAN:', panValue);
    console.log('Converted PAN:', await panField.inputValue());

    await this.takeFullPageScreenshot('TC_KYC_DD_66_PAN_Uppercase.png');
}

// TC_KYC_DD_67 - Verify PAN rejects special characters
async verifyPANRejectsSpecialCharacters(data) {

    await this.navigateToIdentityDetails();
    await expect(this.identityDetailsHeading).toBeVisible();

    const panValue = String(data.pan).trim();

    // Verify test data contains a special character
    expect(panValue).toMatch(/[@#$%<>]/);

    // Select PAN Card document type
    await this.page.getByRole('button', {
        name: 'Select Document Type',
        exact: true
    }).click();

    await this.page.getByRole('button', {
        name: 'PAN Card',
        exact: true
    }).click();

    // Locate PAN field
    const panField = this.page.getByRole('textbox', {
        name: 'Enter PAN Card',
        exact: true
    });

    await expect(panField).toBeVisible();

    // Enter PAN containing special character
    await panField.fill(panValue);

    // Trigger blur validation
    await panField.press('Tab');

    // Verify PAN validation message
    const panValidationMessage = this.page.getByText(
        'A PAN is five letters, four digits and a letter, always with P as the 4th character — for example AAAPA1111A.',
        { exact: true }
    );

    await expect(panValidationMessage).toBeVisible();

    await this.takeFullPageScreenshot('TC_KYC_DD_67_PAN_Special_Characters.png');
}

// TC_KYC_DD_68- Verify PAN rejects missing alphabets or digits
async verifyPANRejectsMissingAlphabetsOrDigits(data) {

    await this.navigateToIdentityDetails();
    await expect(this.identityDetailsHeading).toBeVisible();

    const panValue = String(data.pan).trim().toUpperCase();

    // Verify PAN does not follow the required format
    expect(panValue).not.toMatch(/^[A-Z]{5}[0-9]{4}[A-Z]$/);

    // Select PAN Card document type
    await this.page.getByRole('button', {
        name: 'Select Document Type',
        exact: true
    }).click();

    await this.page.getByRole('button', {
        name: 'PAN Card',
        exact: true
    }).click();

    // Locate PAN field
    const panField = this.page.getByRole('textbox', {
        name: 'Enter PAN Card',
        exact: true
    });

    await expect(panField).toBeVisible();

    // Enter invalid PAN
    await panField.fill(panValue);

    // Trigger blur validation
    await panField.press('Tab');

    // Verify PAN validation message
    const panValidationMessage = this.page.getByText(
        'A PAN is five letters, four digits and a letter, always with P as the 4th character — for example AAAPA1111A.',
        { exact: true }
    );

    await expect(panValidationMessage).toBeVisible();

    await this.takeFullPageScreenshot('TC_KYC_DD_68_Invalid_PAN_Alphabets_Digits.png');
}


// TC_KYC_DD_69- Verify exact placement of alphabets and digits in PAN
async verifyPANValidatesExactCharacterPlacement(data) {

    await this.navigateToIdentityDetails();
    await expect(this.identityDetailsHeading).toBeVisible();

    const panValue = String(data.pan).trim().toUpperCase();

    // Validate PAN structure: 5 letters + 4 digits + 1 letter
    const validPANFormat = /^[A-Z]{5}[0-9]{4}[A-Z]$/;

    // Verify test data contains an invalid PAN format
    expect(panValue).not.toMatch(validPANFormat);

    // Select PAN Card document type
    await this.page.getByRole('button', {
        name: 'Select Document Type',
        exact: true
    }).click();

    await this.page.getByRole('button', {
        name: 'PAN Card',
        exact: true
    }).click();

    // Locate PAN field
    const panField = this.page.getByRole('textbox', {
        name: 'Enter PAN Card',
        exact: true
    });

    await expect(panField).toBeVisible();

    // Enter PAN with incorrect character placement
    await panField.fill(panValue);

    // Trigger blur validation
    await panField.press('Tab');

    // Verify PAN validation message
    const panValidationMessage = this.page.getByText(
        'A PAN is five letters, four digits and a letter, always with P as the 4th character — for example AAAPA1111A.',
        { exact: true }
    );

    await expect(panValidationMessage).toBeVisible();

    await this.takeFullPageScreenshot(
        'TC_KYC_DD_69_PAN_Character_Placement.png'
    );
}

// TC_KYC_DD_70 - Verify mandatory PAN field validation when left blank
async verifyMandatoryPANFieldValidation(data) {

    await this.navigateToIdentityDetails();

    // Select PAN Card document type
    await this.page.getByRole('button', {
        name: 'Select Document Type',
        exact: true
    }).click();

    await this.page.getByRole('button', {
        name: 'PAN Card',
        exact: true
    }).click();

    // Locate PAN field
    const panField = this.page.getByRole('textbox', {
        name: 'Enter PAN Card',
        exact: true
    });

    await expect(panField).toBeVisible();

    // Keep PAN field blank
    await panField.clear();
    await panField.press('Tab');

    // Verify mandatory PAN error message
    const panRequiredMessage = this.page.getByText(
        'PAN is required.',
        { exact: true }
    );

    await expect(panRequiredMessage).toBeVisible();

    await this.takeFullPageScreenshot(
        'TC_KYC_DD_70_Mandatory_PAN_Blank.png'
    );
}

// TC_KYC_DD_71 - Verify leading and trailing spaces in PAN are trimmed
async verifyPANLeadingTrailingSpaces(data) {
    await this.navigateToIdentityDetails();
    await this.page.getByRole('button',{name:'Select Document Type',exact:true}).click();
    await this.page.getByRole('button',{name:'PAN Card',exact:true}).click();
    const panField=this.page.getByRole('textbox',{name:'Enter PAN Card',exact:true});
    await expect(panField).toBeVisible();
    await panField.fill(data.pan);
    await panField.press('Tab');
    expect(await panField.inputValue()).toBe(data.pan);
    await this.takeFullPageScreenshot('TC_KYC_DD_71_PAN_Leading_Trailing_Spaces.png');
}

// TC_KYC_DD_75 - Verify PAN field rejects missing checksum character
async verifyPANMissingChecksumCharacter(data) {
    await this.navigateToIdentityDetails();
    await this.page.getByRole('button',{name:'Select Document Type',exact:true}).click();
    await this.page.getByRole('button',{name:'PAN Card',exact:true}).click();
    const panField=this.page.getByRole('textbox',{name:'Enter PAN Card',exact:true});
    await expect(panField).toBeVisible();
    await panField.fill(data.pan);
    await panField.press('Tab');
    await expect(this.page.getByText('A PAN is five letters, four digits and a letter, always with P as the 4th character — for example AAAPA1111A.',{exact:true})).toBeVisible();
    await this.takeFullPageScreenshot('TC_KYC_DD_75_PAN_Missing_Checksum.png');
}

//TC_KYC_DD_76 - Verify PAN field rejects incorrect checksum character
async verifyPANIncorrectChecksumCharacter(data) {
    await this.navigateToIdentityDetails();
    await this.page.getByRole('button',{name:'Select Document Type',exact:true}).click();
    await this.page.getByRole('button',{name:'PAN Card',exact:true}).click();
    const panField=this.page.getByRole('textbox',{name:'Enter PAN Card',exact:true});
    await expect(panField).toBeVisible();
    await panField.fill(data.pan);
    await panField.press('Tab');
    await expect(this.page.getByText('A PAN is five letters, four digits and a letter, always with P as the 4th character — for example AAAPA1111A.',{exact:true})).toBeVisible();
    await this.takeFullPageScreenshot('TC_KYC_DD_76_PAN_Incorrect_Checksum.png');
}

//TC_KYC_DD_77 - Verify Form 60 selection
async verifyForm60Selection(data) {
    await this.navigateToIdentityDetails();
    await this.page.getByRole('button',{name:'Select Document Type',exact:true}).click();
    await this.page.getByRole('button',{name:'Form 97 (erstwhile Form 60)',exact:true}).click();
    await expect(this.page.getByRole('button',{name:'Form 97 (erstwhile Form 60)',exact:true})).toBeVisible();
    await this.takeFullPageScreenshot('TC_KYC_DD_77_Form60_Selection.png');
}

//tc_KYC_DD_78 - Verify Form 60 selection with PAN field disabled
async verifyForm60Unselection(data) {
    await this.navigateToIdentityDetails();
    await this.page.getByRole('button',{name:'Select Document Type',exact:true}).click();
    await this.page.getByRole('button',{name:'Form 97 (erstwhile Form 60)',exact:true}).click();
    await expect(this.page.getByRole('button',{name:'Form 97 (erstwhile Form 60)',exact:true})).toBeVisible();
    await this.takeFullPageScreenshot('TC_KYC_DD_78_Form97_Selected.png');
     await this.page.getByRole('button',{name:'Form 97 (erstwhile Form 60)',exact:true}).click();
    await this.page.getByRole('button',{name:'PAN Card',exact:true}).click();
    await expect(this.page.getByRole('button',{name:'PAN Card',exact:true})).toBeVisible();
    await expect(this.page.getByRole('button',{name:'Form 97 (erstwhile Form 60)',exact:true})).not.toBeVisible();
    await this.takeFullPageScreenshot('TC_KYC_DD_78_PAN_Selected.png');
}
//TC_KYC_DD_81
async verifyPANVerifiedRadioButtonYes(data) {
    await this.navigateToIdentityDetails();
    await this.page.getByRole('button',{name:'Select Document Type',exact:true}).click();
    await this.page.getByRole('button',{name:'PAN Card',exact:true}).click();
    await this.page.getByRole('radiogroup', { name: 'PAN Verified*' }).getByText('Yes').click();
    const panVerified = this.page.getByRole('radiogroup', { name: 'PAN Verified*' });
    await expect(panVerified.getByRole('radio',{name:'Yes'})).toBeVisible();
    await expect(panVerified.getByRole('radio',{name:'Yes'})).toBeChecked();
    await this.takeFullPageScreenshot('TC_KYC_DD_81_PAN_Verified_Yes.png');
}


//tc_KYC_DD_82
async verifyPANVerifiedRadioButtonNo(data) {
    await this.navigateToIdentityDetails();
    await this.page.getByRole('button',{name:'Select Document Type',exact:true}).click();
    await this.page.getByRole('button',{name:'PAN Card',exact:true}).click();
    const panVerified=this.page.getByRole('radiogroup',{name:'PAN Verified*'});
    await this.page.getByRole('radiogroup', { name: 'PAN Verified*' }).getByText('No', { exact: true }).click();
  await this.page.getByRole('radiogroup', { name: 'PAN Verified*' }).getByRole('radio', { name: 'No' }).check();
  await expect(panVerified.getByRole('radio',{name:'No'})).toBeVisible();
    await expect(panVerified.getByRole('radio',{name:'No'})).toBeChecked();
    await this.takeFullPageScreenshot('TC_KYC_DD_82_PAN_Verified_No.png');
}
//TC_KYC_DD_83 - Verify Residential Status dropdown options 
async verifyResidentialStatusDropdownOptions(data) {
    await this.navigateToIdentityDetails();
    await this.residentialStatusDropdown.click();
    for (const option of data.residential_status_options) {
        await expect(this.page.getByText(option,{exact:true})).toBeVisible();
    }
    await this.takeFullPageScreenshot('TC_KYC_DD_83_Residential_Status_Options.png');
}
//tc_KYC_DD_84 - Verify Residential Status default selection    
async verifyResidentialStatusDefaultSelection(data) {
    await this.navigateToIdentityDetails();
    await expect(this.residentialStatusDropdown).toBeVisible();
    await expect(this.residentialStatusDropdown).toHaveText('Select Residential Status');
    await this.takeFullPageScreenshot('TC_KYC_DD_84_Residential_Status_Default.png');
}
//tc_KYC_DD_85 - Verify Residential Status mandatory validation
async verifyMandatoryResidentialStatusValidation(data) {
    await this.navigateToIdentityDetails();
    await expect(this.residentialStatusDropdown).toBeVisible();
    await this.residentialStatusDropdown.click();
    await this.page.keyboard.press('Escape');
    await expect(this.residentialStatusError).toBeVisible();
    await this.takeFullPageScreenshot('TC_KYC_DD_85_Residential_Status_Required.png');
}
//tc_KYC_DD_86 - Verify Residential Status dropdown keyboard accessibility
// TC_KYC_DD_86 - Verify Residential Status dropdown keyboard accessibility
async verifyResidentialStatusKeyboardAccessibility() {
    await this.navigateToIdentityDetails();
    await expect(this.identityDetailsHeading).toBeVisible();

    const dropdown=this.page.getByRole('button',{name:'Select Residential Status',exact:true});

    await expect(dropdown).toBeVisible();
    await dropdown.scrollIntoViewIfNeeded();

    // Focus dropdown using keyboard
    await dropdown.focus();
    await expect(dropdown).toBeFocused();

    // Open dropdown using Enter
    await this.page.keyboard.press('Enter');

    const options=this.page.locator('.upload-record-custom-select-option');
    await expect(options.first()).toBeVisible();

    // Navigate using Arrow Down and Arrow Up
    await this.page.keyboard.press('ArrowDown');
    await this.page.keyboard.press('ArrowUp');
    await this.page.keyboard.press('ArrowDown');

    // Select option using Enter
    await this.page.keyboard.press('Enter');

    // Verify selected residential status
    await expect(this.page.getByRole('button',{name:'Resident Individual',exact:true})).toBeVisible();

    await this.takeFullPageScreenshot('TC_KYC_DD_86_Residential_Status_Keyboard_Accessibility.png');

    console.log('Residential Status - Keyboard accessibility verified');
}

//tc_KYC_DD_87 - Verify Residential Status dropdown search functionality
// TC_KYC_DD_87 - Verify Residential Status dropdown search functionality
async verifyResidentialStatusDropdownSearch() {
    await this.navigateToIdentityDetails();
    await expect(this.identityDetailsHeading).toBeVisible();

    const dropdown=this.page.getByRole('button',{name:'Select Residential Status',exact:true});
    await expect(dropdown).toBeVisible();
    await dropdown.click();

    const searchInput=this.page.getByPlaceholder(/search/i);
    await expect(searchInput).toBeVisible();
    await searchInput.fill('Res');

    const filteredOptions=this.page.locator('.upload-record-custom-select-option');
    await expect(filteredOptions.first()).toBeVisible();

    const count=await filteredOptions.count();
    expect(count).toBeGreaterThan(0);

    for(let i=0;i<count;i++){
        await expect(filteredOptions.nth(i)).toContainText(/Res/i);
    }

    await this.takeFullPageScreenshot('TC_KYC_DD_87_Residential_Status_Search.png');
    console.log('Residential Status - Partial search functionality verified');
}

// TC_KYC_DD_88 - Verify Residential Status dropdown performance with large number of options
// TC_KYC_DD_88 - Verify Residential Status dropdown performance with large number of options
async verifyResidentialStatusDropdownPerformance() {
    await this.navigateToIdentityDetails();
    await expect(this.identityDetailsHeading).toBeVisible();

    const dropdown=this.page.getByRole('button',{name:'Select Residential Status',exact:true});
    await expect(dropdown).toBeVisible();

    const startTime=Date.now();
    await dropdown.click();

    const options=this.page.locator('.upload-record-custom-select-option');
    await expect(options.first()).toBeVisible({timeout:5000});

    const loadTime=Date.now()-startTime;
    const optionCount=await options.count();

    expect(optionCount).toBeGreaterThan(0);
    console.log(`Residential Status options loaded: ${optionCount}`);
    console.log(`Dropdown load time: ${loadTime} ms`);

    const lastOption=options.last();
    await lastOption.scrollIntoViewIfNeeded();

    const selectedValue=(await lastOption.innerText()).trim();
    await lastOption.click();

    const selectedDropdown=this.page.locator('button').filter({hasText:selectedValue});
    await expect(selectedDropdown).toBeVisible();

    await this.takeFullPageScreenshot('TC_KYC_DD_88_Residential_Status_Dropdown_Performance.png');
    console.log('Residential Status dropdown performance verified');
}

// TC_KYC_DD_90 - Verify Residential Status retained after submission failure
async verifyResidentialStatusRetainedAfterSubmissionFailure() {
    await this.navigateToIdentityDetails();

    const dropdown=this.page.getByRole('button',{name:'Select Residential Status',exact:true});
    await expect(dropdown).toBeVisible();

    // Select Residential Status
    await dropdown.click();

    const option=this.page.locator('.upload-record-custom-select-option')
        .filter({hasText:/^Resident Individual$/});

    await expect(option).toBeVisible();
    await option.click();

    const selectedStatus=this.page.getByRole('button',{name:'Resident Individual',exact:true});
    await expect(selectedStatus).toBeVisible();

    // Keep mandatory fields empty and trigger submission validation
    await this.page.getByRole('button',{name:'Documents'}).click();
    await this.page.getByRole('button',{name:'Step 13: Preview'}).click();
    await this.page.getByRole('button',{name:'Submit'}).click();
      await this.page.getByRole('button', { name: 'Go back and fix' }).click();
    // Verify Residential Status is retained
    await expect(selectedStatus).toBeVisible();

    console.log('Residential Status - Resident Individual retained after submission failure');

    await this.takeFullPageScreenshot('TC_KYC_DD_90_Residential_Status_Retained_After_Submission_Failure.png');
}

// TC_KYC_DD_92 - Verify Residential Status default validation on Tab out
async verifyDefaultResidentialStatusValidation() {
    await this.navigateToIdentityDetails();

    const dropdown=this.page.getByRole('button',{name:'Select Residential Status',exact:true});
    await expect(dropdown).toBeVisible();

    // Keep default value unchanged and tab out
    await dropdown.focus();
    await this.page.keyboard.press('Tab');

    // Verify validation error
    await expect(this.residentialStatusError).toBeVisible();

    await this.takeFullPageScreenshot('TC_KYC_DD_92_Default_Residential_Status_Validation.png');
    console.log('Residential Status - Required validation verified after Tab out');
}

// TC_KYC_DD_96 - Verify Residential Status supported by document can be set to Yes
// TC_KYC_DD_96
async verifyResidentialStatusSupportedByDocumentYes() {
    await this.navigateToIdentityDetails();
    await expect(this.identityDetailsHeading).toBeVisible();
    await expect(this.residentialStatusSupportedLabel).toBeVisible();
    await this.residentialStatusSupportedYes.click();
    await expect(this.page.getByRole('radiogroup', { name: 'Residential status supported by the document*' }).getByRole('radio', { name: 'Yes' })).toBeChecked();
    await this.takeFullPageScreenshot('TC_KYC_DD_96_Residential_Status_Document_Supported_Yes.png');
    console.log('Residential Status supported by document - Yes selected successfully');
}

// TC_KYC_DD_97
// TC_KYC_DD_97
// TC_KYC_DD_97
async verifyResidentialStatusSupportedByDocumentNo() {
    await this.navigateToIdentityDetails();
    await expect(this.identityDetailsHeading).toBeVisible();
    await expect(this.residentialStatusSupportedLabel).toBeVisible();
    await this.residentialStatusSupportedNo.click();
    const noRadio = this.page.getByRole('radiogroup', { name: 'Residential status supported by the document*' }).getByRole('radio', { name: 'No' });
    await expect(noRadio).toBeChecked();
    await this.takeFullPageScreenshot('TC_KYC_DD_97_Residential_Status_Document_Supported_No.png');
    console.log('Residential Status supported by document - No selected successfully');
}

// TC_KYC_DD_98
async verifyIndianNotSelectedAsDefaultNationality() {
    await this.navigateToIdentityDetails();
    await expect(this.identityDetailsHeading).toBeVisible();
    await expect(this.nationalityDropdown).toBeVisible();
    await expect(this.nationalityDropdown).not.toHaveText('Indian');
    await this.takeFullPageScreenshot('TC_KYC_DD_98_Indian_Not_Selected_Default_Nationality.png');
    console.log('Nationality - Indian is not selected by default');
}

// TC_KYC_DD_99
// TC_KYC_DD_99
// TC_KYC_DD_99
async verifyChangeDefaultNationality(data) {
    await this.navigateToIdentityDetails();
    await expect(this.identityDetailsHeading).toBeVisible();

    const nationality = data.nationality?.trim();
    if (!nationality) throw new Error('Nationality is missing in Excel');

    await this.nationalityDropdown.click();

    const nationalityOption = this.page.getByRole('button', { name: new RegExp(`\\(AS\\) ${nationality}$`) });
    await expect(nationalityOption).toBeVisible();
    await nationalityOption.click();

    await expect(this.page.getByRole('button', { name: `(AS) ${nationality}`, exact: true })).toBeVisible();

    await this.takeFullPageScreenshot('TC_KYC_DD_99_Change_Default_Nationality.png');
    console.log(`Nationality changed successfully to ${nationality}`);
}


// TC_KYC_DD_100
async verifyAllNationalityOptionsDisplayed() {
    await this.navigateToIdentityDetails();
    await expect(this.identityDetailsHeading).toBeVisible();
    await this.nationalityDropdown.click();
    const searchNationality = this.page.getByPlaceholder('Search country…');
    await expect(searchNationality).toBeVisible();
    const nationalityOptions = this.page.getByRole('button').filter({ hasText: /^\([A-Z]{2}\) / });
    await expect(nationalityOptions.first()).toBeVisible();
    const optionCount = await nationalityOptions.count();
    expect(optionCount).toBeGreaterThan(0);
    await this.takeFullPageScreenshot('TC_KYC_DD_100_All_Nationality_Options.png');
    console.log(`Total nationality options displayed: ${optionCount}`);
}

// TC_KYC_DD_101
async verifyNationalityDropdownKeyboardAccessibility() {
    await this.navigateToIdentityDetails();
    await expect(this.identityDetailsHeading).toBeVisible();
    const dropdown = this.page.getByRole('button', { name: 'Select Nationality', exact: true });
    await dropdown.focus();
    await expect(dropdown).toBeFocused();
    await this.page.keyboard.press('Enter');
    const searchNationality = this.page.getByPlaceholder('Search country…');
    await expect(searchNationality).toBeVisible();
    await searchNationality.focus();
    await searchNationality.fill('American');
    const option = this.page.getByRole('button', { name: '(AS) American Samoan', exact: true });
    await expect(option).toBeVisible();
    await this.page.keyboard.press('Tab');
    await expect(option).toBeFocused();
    await this.page.keyboard.press('Enter');
    await expect(this.page.getByRole('button', { name: '(AS) American Samoan', exact: true })).toBeVisible();
    await this.takeFullPageScreenshot('TC_KYC_DD_101_Nationality_Keyboard_Accessibility.png');
    console.log('Nationality dropdown keyboard accessibility verified');
}

// TC_KYC_DD_104
async verifyNationalityRetainedAfterSubmissionFailure(data) {
    await this.navigateToIdentityDetails();

    const nationality = data.nationality?.trim();
    if (!nationality) throw new Error('Nationality value is missing in Excel');

    await this.nationalityDropdown.click();
    const option = this.page.getByRole('button', { name: new RegExp(`\\([A-Z]{2}\\) ${nationality}$`) });
    await expect(option).toBeVisible();
    await option.click();

    const selectedNationality = this.page.getByRole('button', { name: new RegExp(`\\([A-Z]{2}\\) ${nationality}$`) });
    await expect(selectedNationality).toBeVisible();

    // Keep mandatory fields empty and trigger submission validation
    await this.page.getByRole('button', { name: 'Documents' }).click();
    await this.page.getByRole('button', { name: 'Step 13: Preview' }).click();
    await this.page.getByRole('button', { name: 'Submit' }).click();
    await this.page.getByRole('button', { name: 'Go back and fix' }).click();

    // Verify Nationality is retained
    await expect(selectedNationality).toBeVisible();

    console.log(`Nationality - ${nationality} retained after submission failure`);
    await this.takeFullPageScreenshot('TC_KYC_DD_104_Nationality_Retained_After_Submission_Failure.png');
}

// TC_KYC_DD_109
async verifyNationalitySupportedByDocumentCanBeSetToYes() {
    await this.navigateToIdentityDetails();
    await expect(this.identityDetailsHeading).toBeVisible();
    await this.page.getByRole('button', { name: 'Select Nationality' }).click();
    await this.page.getByRole('button', { name: '(IN) Indian' }).click();
    await this.page.locator('div:nth-child(17) > .upload-record-ovd-grid > div:nth-child(2) > .upload-record-radio-field > .upload-record-radio-group > label > span').first().click();
    await this.page.locator('input[name="nationalitySupport"]').first().check();
    await expect(this.page.locator('input[name="nationalitySupport"]').first()).toBeChecked();
    await this.takeFullPageScreenshot('TC_KYC_DD_109_Nationality_Supported_Yes.png');
}

// TC_KYC_DD_110

async verifyNationalitySupportedByDocumentCanBeSetToNo() {
    await this.navigateToIdentityDetails();
    await expect(this.identityDetailsHeading).toBeVisible();

    // Select Nationality
    await this.page.getByRole('button', { name: 'Select Nationality' }).click();
    await this.page.getByRole('button', { name: '(IN) Indian' }).click();

    // Nationality Supported by Document - No
await page.locator('div:nth-child(17) > .upload-record-ovd-grid > div:nth-child(2) > .upload-record-radio-field > .upload-record-radio-group > label:nth-child(2) > span').click();
  await page.locator('input[name="nationalitySupport"]').nth(1).check();
    await this.takeFullPageScreenshot('TC_KYC_DD_110_Nationality_Supported_No.png');
}

// TC_KYC_DD_111
async verifyPWDDocumentCanBeSetToYes() {
    await this.navigateToIdentityDetails();
    await expect(this.identityDetailsHeading).toBeVisible();
    await this.page.locator('div:nth-child(19) > .upload-record-ovd-grid > div > .upload-record-radio-field > .upload-record-radio-group > label > span').first().click();
    await expect(this.pwdDocumentYes).toBeChecked();
    await this.takeFullPageScreenshot('TC_KYC_DD_111_PWD_DocumentSupport_Yes.png');
    console.log('PwD supported with document radio button is successfully set to Yes');
}

// TC_KYC_DD_112
async verifyPWDDocumentCanBeSetToNo() {
    await this.navigateToIdentityDetails();
    await expect(this.identityDetailsHeading).toBeVisible();
    await this.page.locator('.upload-record-radio-pill.is-checked > span').click();
    await this.page.locator('input[name="differentlyAbledStatus"]').nth(1).check();
    await expect(this.page.locator('input[name="differentlyAbledStatus"]').nth(1)).toBeChecked();
    await this.takeFullPageScreenshot('TC_KYC_DD_112_PWD_DocumentSupport_No.png');
    console.log('PwD supported with document radio button is successfully set to No');
}

// TC_KYC_DD_113
// TC_KYC_DD_113
async verifyTypeOfImpairmentDropdownDisplaysOptions() {
    await this.navigateToIdentityDetails();
    await expect(this.identityDetailsHeading).toBeVisible();
    await this.page.locator('div:nth-child(19) > .upload-record-ovd-grid > div > .upload-record-radio-field > .upload-record-radio-group > label > span').first().click();
    await this.typeOfImpairmentDropdown.click();
    const options = this.page.getByRole('button', {
        name: /^(Blindness|Low Vision|Hearing Impairment|Locomotor Disability|Leprosy Cured|Cerebral Palsy|Intellectual Disability|Mental Illness|Muscular Dystrophy|Parkinson's Disease|Acid Attack Victim|Sickle Cell Disease|Haemophilia|Thalassemia|Speech and Language Disability|Multiple Sclerosis|Specific Learning Disabilities|Chronic Neurological Conditions|Autism Spectrum Disorder|Dwarfism|Other)$/
    });
    expect(await options.count()).toBeGreaterThan(0);
    await expect(options.first()).toBeVisible();
    console.log('Total Type of Impairment options displayed:', await options.allTextContents());
    await this.takeFullPageScreenshot('TC_KYC_DD_113_TypeOfImpairment_Options.png');
}

// TC_KYC_DD_114
async verifyTypeOfImpairmentDropdownDefaultSelection() {
    await this.navigateToIdentityDetails();
    await expect(this.identityDetailsHeading).toBeVisible();
     await this.page.locator('div:nth-child(19) > .upload-record-ovd-grid > div > .upload-record-radio-field > .upload-record-radio-group > label > span').first().click();

    await expect(this.typeOfImpairmentDropdown).toBeVisible();
    await expect(this.typeOfImpairmentDropdown).toHaveText('Select Type of Impairment');

    await this.takeFullPageScreenshot('TC_KYC_DD_114_TypeOfImpairment_DefaultSelection.png');
    console.log('Type of Impairment dropdown displays the default prompt: Select Type of Impairment');
}

// TC_KYC_DD_115
async verifyTypeOfImpairmentRequiredValidation() {
    await this.navigateToIdentityDetails();
    await expect(this.identityDetailsHeading).toBeVisible();

    // Enable PwD and supported-with-document options
    await this.page.locator('div:nth-child(19) > .upload-record-ovd-grid > div > .upload-record-radio-field > .upload-record-radio-group > label > span').first().click();
    await this.page.locator('input[name="differentlyAbledStatus"]').nth(1).check();

    // Leave Type of Impairment unselected
    await expect(this.typeOfImpairmentDropdown).toBeVisible();
    await this.page.getByRole('button', { name: 'Save & Next' }).click();

    await expect(this.typeOfImpairmentError).toBeVisible();

    await this.takeFullPageScreenshot('TC_KYC_DD_115_TypeOfImpairment_Required_Error.png');
    console.log('Required validation displayed when Type of Impairment is not selected');
}

// TC_KYC_DD_116
// TC_KYC_DD_116
// TC_KYC_DD_116
async verifyTypeOfImpairmentDropdownKeyboardAccessibility() {
    await this.navigateToIdentityDetails();
    await expect(this.identityDetailsHeading).toBeVisible();

    await this.page.locator('div:nth-child(19) > .upload-record-ovd-grid > div > .upload-record-radio-field > .upload-record-radio-group > label > span').first().click();

    await expect(this.typeOfImpairmentDropdown1).toBeVisible();
    await this.typeOfImpairmentDropdown1.focus();
    await expect(this.typeOfImpairmentDropdown1).toBeFocused();

    await this.page.keyboard.press('Enter');
    await this.page.keyboard.press('ArrowDown');
    await this.page.keyboard.press('ArrowDown');
    await this.page.keyboard.press('Enter');

    await expect(this.page.getByRole('button', { name: 'Low Vision', exact: true })).toBeVisible();

    await this.takeFullPageScreenshot('TC_KYC_DD_116_TypeOfImpairment_Keyboard_Accessibility.png');
    console.log('Type of Impairment dropdown keyboard accessibility verified');
}

// TC_KYC_DD_118
async verifyTypeOfImpairmentDropdownPerformanceWithLargeOptions() {
    await this.navigateToIdentityDetails();
    await expect(this.identityDetailsHeading).toBeVisible();
    await this.page.locator('div:nth-child(19) > .upload-record-ovd-grid > div > .upload-record-radio-field > .upload-record-radio-group > label > span').first().click();

    await expect(this.typeOfImpairmentDropdown1).toBeVisible();

    const startTime = Date.now();
    await this.typeOfImpairmentDropdown1.click();

    const options = this.page.getByRole('button', {
        name: /^(Blindness|Low Vision|Hearing Impairment|Locomotor Disability|Leprosy Cured|Cerebral Palsy|Intellectual Disability|Mental Illness|Muscular Dystrophy|Parkinson's Disease|Acid Attack Victim|Sickle Cell Disease|Haemophilia|Thalassemia|Speech and Language Disability|Multiple Sclerosis|Specific Learning Disabilities|Chronic Neurological Conditions|Autism Spectrum Disorder|Dwarfism|Other)$/
    });

    await expect(options.first()).toBeVisible();
    const loadTime = Date.now() - startTime;
    const optionCount = await options.count();

    expect(optionCount).toBeGreaterThan(0);
    console.log(`Total options displayed: ${optionCount}`);
    console.log(`Dropdown load time: ${loadTime} ms`);

    await expect(this.page.getByRole('button', { name: 'Other', exact: true })).toBeVisible();

    await this.takeFullPageScreenshot('TC_KYC_DD_118_TypeOfImpairment_LargeOptions_Performance.png');
}

// TC_KYC_DD_120

// TC_KYC_DD_120
async verifyTypeOfImpairmentRetainedAfterSubmissionFailure() {
    await this.navigateToIdentityDetails();
    await expect(this.identityDetailsHeading).toBeVisible();

    // Enable PwD
    await this.page.locator('div:nth-child(19) > .upload-record-ovd-grid > div > .upload-record-radio-field > .upload-record-radio-group > label > span').first().click();

    // Verify Type of Impairment dropdown is enabled
    await expect(this.typeOfImpairmentDropdown1).toBeVisible();
    await expect(this.typeOfImpairmentDropdown1).toBeEnabled();

    // Select Type of Impairment
    await this.typeOfImpairmentDropdown1.click();

    const option = this.page.getByRole('button', { name: 'Low Vision', exact: true });
    await expect(option).toBeVisible();
    await option.click();

    const selectedImpairment = this.page.getByRole('button', { name: 'Low Vision', exact: true });
    await expect(selectedImpairment).toBeVisible();

    // Trigger submission validation
    await this.page.getByRole('button', { name: 'Documents' }).click();
    await this.page.getByRole('button', { name: 'Step 13: Preview' }).click();
    await this.page.getByRole('button', { name: 'Submit' }).click();
    await this.page.getByRole('button', { name: 'Go back and fix' }).click();

    // Verify Type of Impairment is retained
    await expect(selectedImpairment).toBeVisible();

    console.log('Type of Impairment - Low Vision retained after submission failure');

    await this.takeFullPageScreenshot('TC_KYC_DD_120_Type_Of_Impairment_Retained_After_Submission_Failure.png');
}


// TC_KYC_DD_126
async verifyTypeOfImpairmentMandatoryWhenPwDYes() {
    await this.navigateToIdentityDetails();
    await expect(this.identityDetailsHeading).toBeVisible();
    // Select PwD Status = Yes
    await this.page.locator('div:nth-child(19) > .upload-record-ovd-grid > div > .upload-record-radio-field > .upload-record-radio-group > label > span').first().click();
    // Leave Type of Impairment unselected
    await expect(this.typeOfImpairmentDropdown1).toBeVisible();
    await this.typeOfImpairmentDropdown1.press('Tab');
    // Verify mandatory validation
    await expect(this.typeOfImpairmentError).toBeVisible();
    console.log('Type of Impairment is mandatory when PwD Status is Yes');
    await this.takeFullPageScreenshot('TC_KYC_DD_126_TypeOfImpairment_Mandatory_When_PwD_Yes.png');
}

// TC_KYC_DD_127
// TC_KYC_DD_127
async verifyValidUDIDAccepted(data) {
    await this.navigateToIdentityDetails();
    await expect(this.identityDetailsHeading).toBeVisible();

    const udid = data.udid?.trim();
    if (!udid) throw new Error('UDID value is missing in Excel');

    await this.page.locator('div:nth-child(19) > .upload-record-ovd-grid > div > .upload-record-radio-field > .upload-record-radio-group > label > span').first().click();
    await expect(this.udidNumberInput).toBeEnabled();
    await this.udidNumberInput.fill(udid);
    await expect(this.udidNumberInput).toHaveValue(udid);
    await expect(this.udidError).not.toBeVisible();

    await this.takeFullPageScreenshot('TC_KYC_DD_127_Valid_UDID_Accepted.png');
    console.log(`Valid UDID accepted successfully: ${udid}`);
}

// TC_KYC_DD_128
async verifyInvalidUDIDLength(data) {
    await this.navigateToIdentityDetails();
    await expect(this.identityDetailsHeading).toBeVisible();

    const udid = data.udid?.trim();
    if (!udid) throw new Error('UDID value is missing in Excel');

    await this.page.locator('div:nth-child(19) > .upload-record-ovd-grid > div > .upload-record-radio-field > .upload-record-radio-group > label > span').first().click();
    await expect(this.udidNumberInput).toBeEnabled();

    await this.udidNumberInput.fill(udid);
    await expect(this.udidNumberInput).toHaveValue(udid);
    await this.udidNumberInput.press('Tab');
    await expect(this.udidError).toBeVisible();

    await this.takeFullPageScreenshot('TC_KYC_DD_128_Invalid_UDID_Length.png');
    console.log(`Invalid UDID length rejected successfully: ${udid}`);
}

// TC_KYC_DD_129
async verifyUDIDRejectsSpecialCharacters(data) {
    await this.navigateToIdentityDetails();
    await expect(this.identityDetailsHeading).toBeVisible();

    const udid = data.udid?.trim();
    if (!udid) throw new Error('UDID value is missing in Excel');

    await this.page.locator('div:nth-child(19) > .upload-record-ovd-grid > div > .upload-record-radio-field > .upload-record-radio-group > label > span').first().click();
    await expect(this.udidNumberInput).toBeEnabled();

    await this.udidNumberInput.fill(udid);
    await expect(this.udidNumberInput).toHaveValue(udid);
    await this.udidNumberInput.press('Tab');
    await expect(this.udidError).toBeVisible();

    await this.takeFullPageScreenshot('TC_KYC_DD_129_UDID_Special_Characters_Rejected.png');
    console.log(`UDID containing special characters rejected successfully: ${udid}`);
}

// TC_KYC_DD_130
async verifyUDIDLowercaseAutoConvertedToUppercase(data) {
    await this.navigateToIdentityDetails();
    await expect(this.identityDetailsHeading).toBeVisible();

    const udid = data.udid?.trim();
    if (!udid) throw new Error('UDID value is missing in Excel');

    await this.page.locator('div:nth-child(19) > .upload-record-ovd-grid > div > .upload-record-radio-field > .upload-record-radio-group > label > span').first().click();
    await expect(this.udidNumberInput).toBeEnabled();

    await this.udidNumberInput.fill(udid);
    const expectedUDID = udid.toUpperCase();
    await expect(this.udidNumberInput).toHaveValue(expectedUDID);

    await this.takeFullPageScreenshot('TC_KYC_DD_130_UDID_Lowercase_Converted_Uppercase.png');
    console.log(`UDID automatically converted to uppercase: ${expectedUDID}`);
}

// TC_KYC_DD_131
async verifyUDIDRejectsInvalidFirstTwoCharacters(data) {
    await this.navigateToIdentityDetails();
    await expect(this.identityDetailsHeading).toBeVisible();

    const udid = data.udid?.trim();
    if (!udid) throw new Error('UDID value is missing in Excel');

    await this.page.locator('div:nth-child(19) > .upload-record-ovd-grid > div > .upload-record-radio-field > .upload-record-radio-group > label > span').first().click();
    await expect(this.udidNumberInput).toBeEnabled();

    await this.udidNumberInput.fill(udid);
    await expect(this.udidNumberInput).toHaveValue(udid);
    await this.udidNumberInput.press('Tab');
    await expect(this.udidError).toBeVisible();

    await this.takeFullPageScreenshot('TC_KYC_DD_131_Invalid_UDID_First_Two_Characters.png');
    console.log(`UDID with invalid first two characters rejected: ${udid}`);
}

// TC_KYC_DD_132
async verifyUDIDRejectsNonNumericLast16Characters(data) {
    await this.navigateToIdentityDetails();
    await expect(this.identityDetailsHeading).toBeVisible();

    const udid = data.udid?.trim();
    if (!udid) throw new Error('UDID value is missing in Excel');

    await this.page.locator('div:nth-child(19) > .upload-record-ovd-grid > div > .upload-record-radio-field > .upload-record-radio-group > label > span').first().click();
    await expect(this.udidNumberInput).toBeEnabled();

    await this.udidNumberInput.fill(udid);
    await expect(this.udidNumberInput).toHaveValue(udid);
    await this.udidNumberInput.press('Tab');
    await expect(this.udidError).toBeVisible();

    await this.takeFullPageScreenshot('TC_KYC_DD_132_UDID_NonNumeric_Last16_Characters.png');
    console.log(`UDID with non-numeric last 16 characters rejected: ${udid}`);
}

// TC_KYC_DD_133
async verifyUDIDTrimsLeadingTrailingSpaces(data) {
    await this.navigateToIdentityDetails();
    await expect(this.identityDetailsHeading).toBeVisible();

    const udid = data.udid;
    if (!udid?.trim()) throw new Error('UDID value is missing in Excel');

    const expectedUDID = udid.trim();

    await this.page.locator('div:nth-child(19) > .upload-record-ovd-grid > div > .upload-record-radio-field > .upload-record-radio-group > label > span').first().click();
    await expect(this.udidNumberInput).toBeEnabled();

    await this.udidNumberInput.fill(udid);
    await this.udidNumberInput.press('Tab');
    await expect(this.udidNumberInput).toHaveValue(expectedUDID);
    await expect(this.udidError).not.toBeVisible();

    await this.takeFullPageScreenshot('TC_KYC_DD_133_UDID_Leading_Trailing_Spaces_Trimmed.png');
    console.log(`UDID spaces trimmed successfully: ${expectedUDID}`);
}

// TC_KYC_DD_134
async verifyUDIDRejectsAlphabetsInNumericSection(data) {
    await this.navigateToIdentityDetails();
    await expect(this.identityDetailsHeading).toBeVisible();
    const udid = data.udid?.trim();
    if (!udid) throw new Error('UDID value is missing in Excel');
    await this.page.locator('div:nth-child(19) > .upload-record-ovd-grid > div > .upload-record-radio-field > .upload-record-radio-group > label > span').first().click();
    await expect(this.udidNumberInput).toBeEnabled();
    await this.udidNumberInput.fill(udid);
    await expect(this.udidNumberInput).toHaveValue(udid);
    await this.udidNumberInput.press('Tab');
    await expect(this.udidError).toBeVisible();
    await this.takeFullPageScreenshot('TC_KYC_DD_134_UDID_Alphabets_In_Numeric_Section.png');
    console.log(`UDID with alphabets in numeric section rejected: ${udid}`);
}

// TC_KYC_DD_135
async verifyUDIDRequiredValidation(data) {
    await this.navigateToIdentityDetails();
    await expect(this.identityDetailsHeading).toBeVisible();

    await this.page.locator('div:nth-child(19) > .upload-record-ovd-grid > div > .upload-record-radio-field > .upload-record-radio-group > label > span').first().click();
    await expect(this.udidNumberInput).toBeEnabled();

    await expect(this.udidNumberInput).toHaveValue('');
    await this.udidNumberInput.press('Tab');
    await expect(this.udidError).toBeVisible();

    await this.takeFullPageScreenshot('TC_KYC_DD_135_UDID_Blank_Field_Validation.png');
    console.log('UDID blank field validation verified successfully');
}

// TC_KYC_DD_141
async verifyPercentageOfImpairmentAccepts01To100(data) {
    await this.navigateToIdentityDetails();
    await expect(this.identityDetailsHeading).toBeVisible();

    await this.page.locator('div:nth-child(19) > .upload-record-ovd-grid > div > .upload-record-radio-field > .upload-record-radio-group > label > span').first().click();

    await this.percentageOfImpairmentInput.fill(percentage);
    await this.percentageOfImpairmentInput.press('Tab');

    await expect(this.percentageOfImpairmentInput).toHaveValue(percentage);
    await expect(this.percentageOfImpairmentInput).toBeVisible();

    await this.takeFullPageScreenshot('TC_KYC_DD_141_Percentage_Of_Impairment_01_To_100.png');
    console.log(`Percentage of impairment accepted: ${percentage}`);
}

// TC_KYC_DD_142
async verifyDifferentlyAbledPercentageRestrictsAlphanumeric(data) {
    await this.navigateToIdentityDetails();
    await this.page.locator('div:nth-child(19) > .upload-record-ovd-grid > div > .upload-record-radio-field > .upload-record-radio-group > label > span').first().click();
    await this.percentageOfImpairmentInput.clear();
    await this.percentageOfImpairmentInput.pressSequentially(data.percentage);
    await this.percentageOfImpairmentInput.press('Tab');
    const actualValue = await this.percentageOfImpairmentInput.inputValue();
    const expectedValue = data.percentage.replace(/\D/g, '');
    expect(actualValue).toBe(expectedValue);
}

//tc_KYC_DD_143
async verifyDifferentlyAbledPercentageRestrictsSpecialCharacters(data) {
    await this.navigateToIdentityDetails();
    await this.page.locator('div:nth-child(19) > .upload-record-ovd-grid > div > .upload-record-radio-field > .upload-record-radio-group > label > span').first().click();
    await this.percentageOfImpairmentInput.clear();
    await this.percentageOfImpairmentInput.pressSequentially(data.percentage);
    await this.percentageOfImpairmentInput.press('Tab');
    const actualValue = await this.percentageOfImpairmentInput.inputValue();
    const expectedValue = data.percentage.replace(/[^0-9]/g, '');
    expect(actualValue).toBe(expectedValue);
}

//tc_KYC_DD_144
async verifyDifferentlyAbledPercentageRestrictsAbove100(data) {
    await this.navigateToIdentityDetails();
    await this.page.locator('div:nth-child(19) > .upload-record-ovd-grid > div > .upload-record-radio-field > .upload-record-radio-group > label > span').first().click();
    await this.percentageOfImpairmentInput.fill(data.percentage);
    await this.percentageOfImpairmentInput.press('Tab');
    await expect(this.percentageGreaterThan100Error).toBeVisible();
}

//tc_KYC_DD_145
async verifyDifferentlyAbledPercentageRestrictsNegativeValues(data) {
    await this.navigateToIdentityDetails();
    await this.page.locator('div:nth-child(19) > .upload-record-ovd-grid > div > .upload-record-radio-field > .upload-record-radio-group > label > span').first().click();
    await this.percentageOfImpairmentInput.clear();
    await this.percentageOfImpairmentInput.pressSequentially(data.percentage);
    const actualValue = await this.percentageOfImpairmentInput.inputValue();
    const expectedValue = data.percentage.replace(/-/g, '');
    expect(actualValue).toBe(expectedValue);
}

// TC_KYC_DD_146
async verifyPwDSupportedWithDocumentBasedOnPwDStatus() {
  await this.navigateToIdentityDetails();
  await expect(this.identityDetailsHeading).toBeVisible();
  await this.page.locator('div:nth-child(19) > .upload-record-ovd-grid > div > .upload-record-radio-field > .upload-record-radio-group > label > span').first().click();
  await this.page.locator('input[name="differentlyAbledStatus"]').first().check();
  await this.page.locator('div:nth-child(19) > .upload-record-ovd-grid > div:nth-child(2) > .upload-record-radio-field > .upload-record-radio-group > label > span').first().click();
  await this.page.locator('input[name="pwdDocumentSupport"]').first().check();
  const selectedYes = this.page.locator('div:nth-child(2) > .upload-record-radio-field > .upload-record-radio-group > .upload-record-radio-pill.is-checked > span');
  await selectedYes.click();
  await expect(selectedYes).toBeChecked();
  await expect(this.page.locator('input[name="pwdDocumentSupport"]').first()).toBeChecked();
  console.log('Verified: Person with Disability (PwD) supported with document = Yes.');
  await this.takeFullPageScreenshot('TC_KYC_DD_146_PwD_Supported_With_Document_Yes.png');
}

//TC_KYC_DD_148
async verifyPwDSupportedWithDocumentCanBeSetToNo() {
  await this.navigateToIdentityDetails();
  await expect(this.identityDetailsHeading).toBeVisible();

  await this.page.locator('div:nth-child(19) > .upload-record-ovd-grid > div > .upload-record-radio-field > .upload-record-radio-group > label > span').first().click();
  await this.page.locator('div:nth-child(19) > .upload-record-ovd-grid > div > .upload-record-radio-field > .upload-record-radio-group > label > span').first().check();
  await this.page.locator('div:nth-child(19) > .upload-record-ovd-grid > div:nth-child(2) > .upload-record-radio-field > .upload-record-radio-group > label > span').first().click();
  await this.page.locator('input[name="pwdDocumentSupport"]').first().check();
  await this.page.locator('div:nth-child(19) > .upload-record-ovd-grid > div:nth-child(2) > .upload-record-radio-field > .upload-record-radio-group > label:nth-child(2) > span').click();
  await expect(this.page.locator('div:nth-child(19) > .upload-record-ovd-grid > div:nth-child(2) > .upload-record-radio-field > .upload-record-radio-group > label:nth-child(2) > span')).toBeChecked();
  console.log('Verified: PwD Supported with Document can be set to No when PwD Status is Yes.');
  await this.takeFullPageScreenshot('TC_KYC_DD_147_PwD_Supported_With_Document_No.png');
}
// TC_KYC_DD_150
// TC_KYC_DD_150
async verifyValidPANDocumentFormats(data) {
    await this.navigateToIdentityDetails();
    await expect(this.identityDetailsHeading).toBeVisible();
    await this.page.getByText('Select Document Type', { exact: true }).click();
    await this.page.getByRole('button', { name: 'PAN Card', exact: true }).click();
    await this.page.getByText('Documents', { exact: true }).click();
    const filePath = data.pan_document_path?.trim();
    if (!filePath) throw new Error('PAN document path is missing in Excel');
    // Upload PAN document
    await this.panDocumentUpload.setInputFiles(filePath);
    // Verify uploaded document preview
    const fileName = filePath.split(/[\\/]/).pop();
    await expect(this.page.getByRole('button', { name: `Preview ${fileName}` })).toBeVisible();
    // Verify uploaded document size is displayed
    await expect(this.page.getByText(fileName, { exact: false })).toBeVisible();
    await this.takeFullPageScreenshot('TC_KYC_DD_150_Valid_PAN_Document.png');
    console.log(`PAN document uploaded successfully: ${fileName}`);
}

// TC_KYC_DD_151
// TC_KYC_DD_151
async verifyUnsupportedPANDocumentFormat(data) {
    await this.navigateToIdentityDetails();
    await expect(this.identityDetailsHeading).toBeVisible();
    await this.page.getByText('Select Document Type', { exact: true }).click();
    await this.page.getByRole('button', { name: 'PAN Card', exact: true }).click();
     await this.page.getByText('Documents', { exact: true }).click();
    const filePath = data.pan_document_path?.trim();
    if (!filePath) throw new Error('PAN document path is missing in Excel');
    const fileName = filePath.split(/[\\/]/).pop();
    const escapedFileName = fileName.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
    await this.panDocumentUpload.setInputFiles(filePath);
    await expect(this.page.getByText(
        new RegExp(`^${escapedFileName} is not an accepted file type\\. Only PDF/JPG/JPEG/PNG/TIF/TIFF files are allowed\\.$`)
    )).toBeVisible();
    await expect(this.page.getByRole('button', { name: `Preview ${fileName}`, exact: true })).toHaveCount(0);
    await this.takeFullPageScreenshot('TC_KYC_DD_151_Unsupported_PAN_Document.png');
    console.log(`Unsupported PAN document rejected successfully: ${fileName}`);
}

// TC_KYC_DD_152
async verifyPANDocumentLargerThan500KB(data) {
    await this.navigateToIdentityDetails();
    await expect(this.identityDetailsHeading).toBeVisible();
    await this.page.getByText('Select Document Type', { exact: true }).click();
    await this.page.getByRole('button', { name: 'PAN Card', exact: true }).click();
    const filePath = data.pan_document_path?.trim();
    await this.page.getByText('Documents', { exact: true }).click();
    if (!filePath) throw new Error('PAN document path is missing in Excel');

    const fileName = filePath.split(/[\\/]/).pop();
    const escapedFileName = fileName.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');

    await this.panDocumentUpload.setInputFiles(filePath);

    await expect(this.page.getByText(
        new RegExp(`^.*${escapedFileName}.*(500\\s?KB|size|exceed|limit|larger).*`, 'i')
    )).toBeVisible();

    await expect(this.page.getByRole('button', { name: `Preview ${fileName}`, exact: true })).toHaveCount(0);

    await this.takeFullPageScreenshot('TC_KYC_DD_152_PAN_Document_Above_500KB.png');
    console.log(`PAN document above 500 KB rejected successfully: ${fileName}`);
}

//TC_KYC_DD_157
async verifyUserCanDeleteUploadedDocument(data) {
  await this.navigateToIdentityDetails();
  await expect(this.identityDetailsHeading).toBeVisible();
  await this.page.getByText('Select Document Type', { exact: true }).click();
  await this.page.getByRole('button', { name: 'PAN Card', exact: true }).click();
  const filePath = data.pan_document_path?.trim();
  if (!filePath) throw new Error('PAN document path is missing in Excel');
  const fileName = filePath.split(/[\\/]/).pop();
  await this.page.getByText('Documents', { exact: true }).click();
  await this.panDocumentUpload.setInputFiles(filePath);
  // Verify uploaded document
  await expect(this.page.getByRole('button', { name: `Preview ${fileName}`, exact: true })).toBeVisible();
  // Screenshot before deletion
  await this.takeFullPageScreenshot('TC_KYC_DD_153_PAN_Document_Uploaded.png');
  // Delete uploaded document
  await this.page.getByRole('button', { name: 'Remove file' }).click();
  // Verify document is deleted
  await expect(this.page.getByRole('button', { name: `Preview ${fileName}`, exact: true })).toHaveCount(0);
  await expect(this.page.getByRole('button', { name: 'Remove file' })).toHaveCount(0);
  // Screenshot after deletion
  await this.takeFullPageScreenshot('TC_KYC_DD_153_PAN_Document_Deleted.png');
  console.log(`Uploaded document deleted successfully: ${fileName}`);
}


//TC_KYC_DD_160
async verifyMultiplePANDocumentsUploadRestriction(data) {
  await this.navigateToIdentityDetails();
  await expect(this.identityDetailsHeading).toBeVisible();
  await this.page.getByText('Select Document Type', { exact: true }).click();
  await this.page.getByRole('button', { name: 'PAN Card', exact: true }).click();
  const filePath = data.pan_document_path?.trim();
  if (!filePath) throw new Error('PAN document path is missing in Excel');
  const fileName = filePath.split(/[\\/]/).pop();
  await this.page.getByText('Documents', { exact: true }).click();
  // Upload one PAN document
  await this.panDocumentUpload.setInputFiles(filePath);
  // Verify uploaded document
  await expect(this.page.getByRole('button', { name: `Preview ${fileName}`, exact: true })).toBeVisible();
  // Verify second file upload option is not available
  await expect(this.panDocumentUpload).toBeHidden();
  await this.takeFullPageScreenshot('TC_KYC_DD_154_Only_One_PAN_Document_Allowed.png');
  console.log('Verified: Second PAN document upload option is not available after uploading one document.');
}


// TC_KYC_DD_163
async verifyPrefetchedIdentityDetailsSavedWithSaveAndNext() {
    await this.navigateToIdentityDetails();
    await expect(this.identityDetailsHeading).toBeVisible({ timeout: 30000 });

    // Applicant Details
    await this.page.getByRole('button', { name: 'Select Salutation' }).first().click();
    await this.page.locator('.upload-record-custom-select-option').filter({ hasText: /^Mr$/ }).click();
    await this.page.getByRole('textbox', { name: 'Enter First Name' }).first().fill('Akshay');
    await this.page.getByRole('textbox', { name: 'Enter Last Name' }).first().fill('Pawar');

    // Father Details
    await this.page.getByRole('button', { name: 'Select Salutation' }).nth(1).click();
    await this.page.locator('.upload-record-custom-select-option').filter({ hasText: /^Mr$/ }).click();
    await this.page.getByRole('textbox', { name: 'Enter First Name' }).nth(2).fill('Rohan');
    await this.page.getByRole('textbox', { name: 'Enter Last Name' }).nth(2).fill('Pawar');

    // Date of Birth
    await this.page.getByRole('textbox', { name: 'Select Date of Birth' }).fill('11-11-1998');

    // OVD Matching
    const dobMatchingGroup = this.page.getByRole('radiogroup', { name: 'DOB matching with OVD*' });
    const dobNoRadio = dobMatchingGroup.getByRole('radio', { name: 'No' });
    await dobMatchingGroup.locator('label').filter({ hasText: /^No$/ }).click();
    await expect(dobNoRadio).toBeChecked();

    const nameMatching = this.page.getByRole('radiogroup', { name: 'Name matching with OVD*' });
    const yesOption = nameMatching.getByText('Yes', { exact: true });
    const yesRadio = nameMatching.locator('input[type="radio"][name="nameMatchOvd"]').first();
    await yesOption.click();
    await expect(yesRadio).toBeChecked();

    const genderMatching = this.page.getByRole('radiogroup', { name: 'Gender matching with OVD*' })

    const yesOption1 = genderMatching.getByText('Yes', { exact: true });
    const yesRadio1 = genderMatching.getByRole('radio', { name: 'Yes' });
    await yesOption1.click();
    await expect(yesRadio1).toBeChecked();

  await this.page.getByRole('button', { name: 'Select Gender', exact: true }).click();
await this.page.getByRole('button', { name: 'Male', exact: true }).click();
await this.page.getByRole('radiogroup', { name: 'Gender provided in OVD*' }).getByText('Yes').click();
await this.page.getByRole('radiogroup', { name: 'Gender provided in OVD*' }).getByRole('radio', { name: 'Yes' }).check();
    // Photo Matching
    const photoMatching = this.page.getByRole('radiogroup', { name: 'Photo matching with OVD*' });
    const noOption = photoMatching.getByText('No', { exact: true });
    const noRadio = photoMatching.locator('input[type="radio"]').nth(1);
    await noOption.click();
    await expect(noRadio).toBeChecked();

    // Document Type
    await this.page.getByRole('button', { name: 'Select Document Type' }).click();
    await this.page.getByRole('button', { name: 'Form 97 (erstwhile Form 60)' }).click();

    // Residential Status
    await this.page.getByRole('button', { name: 'Select Residential Status' }).click();
    await this.page.getByRole('button', { name: 'Resident Individual' }).click();
    await this.residentialStatusSupportedYes.click();
    await expect(this.page.getByRole('radiogroup', { name: 'Residential status supported by the document*' }).getByRole('radio', { name: 'Yes' })).toBeChecked();

    // Nationality
    await this.page.getByRole('button', { name: 'Select Nationality' }).click();
    await this.page.getByRole('button', { name: '(IN) Indian' }).click();
    await this.page.locator('div:nth-child(17) > .upload-record-ovd-grid > div:nth-child(2) > .upload-record-radio-field > .upload-record-radio-group > label > span').first().click();
    await this.page.locator('input[name="nationalitySupport"]').first().check();
    await expect(this.page.locator('input[name="nationalitySupport"]').first()).toBeChecked();

    // PwD Details
    await this.page.locator('div:nth-child(19) > .upload-record-ovd-grid > div > .upload-record-radio-field > .upload-record-radio-group > label > span').first().click();
    await this.page.locator('input[name="differentlyAbledStatus"]').first().check();

    await this.page.locator('div:nth-child(19) > .upload-record-ovd-grid > div:nth-child(2) > .upload-record-radio-field > .upload-record-radio-group > label > span').first().click();
    await this.page.locator('input[name="pwdDocumentSupport"]').first().check();

    await this.page.getByRole('textbox', { name: 'Enter UDID Card Number' }).fill('AB5678765435678907');

    await this.page.getByRole('button', { name: 'Select Type of Impairment' }).click();
    await this.page.getByRole('button', { name: 'Blindness' }).click();

    await this.page.getByRole('textbox', { name: 'Enter Percentage of Impairment' }).fill('100');

    // Disability Validity
    await this.page.locator('div:nth-child(6) > .upload-record-radio-field > .upload-record-radio-group > label:nth-child(2) > span').click();
    await this.page.locator('input[name="impairmentValidity"]').nth(1).check();
    await this.page.getByRole('textbox', { name: 'DD/MM/YYYY' }).fill('11/11/2030');

    // Screenshot before Save & Next
    await this.takeFullPageScreenshot('TC_KYC_DD_163_Before_Save_And_Next.png');

    // Save & Next
    await this.page.getByRole('button', { name: 'Save & Next' }).click();

    // Navigate back to Identity Details
    await this.page.getByRole('button', { name: 'Step 1: Identity Details' }).click();
    await expect(this.identityDetailsHeading).toBeVisible();

    // Verify saved Applicant Details
    await expect(this.page.getByRole('textbox', { name: 'Enter First Name' }).first()).toHaveValue('Akshay');
    await expect(this.page.getByRole('textbox', { name: 'Enter Last Name' }).first()).toHaveValue('Pawar');

    // Verify saved Father Details
    await expect(this.page.getByRole('textbox', { name: 'Enter First Name' }).nth(2)).toHaveValue('Rohan');
    await expect(this.page.getByRole('textbox', { name: 'Enter Last Name' }).nth(2)).toHaveValue('Pawar');

    // Verify saved DOB
    await expect(this.page.getByRole('textbox', { name: 'Select Date of Birth' })).toHaveValue('11-11-1998');

    console.log('Verified: Identity Details are saved successfully using Save & Next and retained when navigating back.');

    await this.takeFullPageScreenshot('TC_KYC_DD_163_Identity_Details_Saved.png');
}
// TC_KYC_DD_169
async verifyAccountTypeDropdownOptionsValidation() {
    await this.createRecordMenu.click();

    await expect(this.individualEntityButton).toBeVisible();
    await this.individualEntityButton.click();

    const proceedButton = this.page.getByRole('button', {
        name: 'Proceed',
        exact: true
    });

    await expect(proceedButton).toBeVisible();
    await proceedButton.click();

    await expect(this.selectAccountTypeButton).toBeVisible();
    await this.selectAccountTypeButton.click();
    await this.page.waitForTimeout(1000);
    await expect(this.normalOption).toBeVisible();
    await expect(this.minorOption).toBeVisible();
    await expect(this.smallAccountOption).toBeVisible();
    await expect(this.aadhaarEkycOption).toBeVisible();
    await this.takeFullPageScreenshot('TC_KYC_DD_169_Account_Type_Dropdown_Options.png');
}

//TC_KYC_DD_179
async verifyNonIndividualPANValidation(data) {
    await this.navigateToIdentityDetails();
    await expect(this.identityDetailsHeading).toBeVisible();

    const panValue = String(data.pan).trim();

    // Select PAN Card document type
    await this.page.getByRole('button', { name: 'Select Document Type', exact: true }).click();
    await this.page.getByRole('button', { name: 'PAN Card', exact: true }).click();

    // Locate PAN field
    const panField = this.page.getByRole('textbox', { name: 'Enter PAN Card', exact: true });
    await expect(panField).toBeVisible();

    // Enter Non-Individual PAN on Web
    await panField.fill(panValue);
    await panField.press('Tab');

    // Verify field-level validation message on Web
    const panValidationMessage = this.page.getByText(
        'A PAN is five letters, four digits and a letter, always with P as the 4th character — for example AAAPA1111A.',
        { exact: true }
    );

    await expect(panValidationMessage).toBeVisible();
    await this.takeFullPageScreenshot('TC_KYC_DD_179_Non_Individual_PAN_Validation.png');
}

// TC_KYC_DD_180
// TC_KYC_DD_180
async verifyMandatoryFieldValidationWhenDifferentlyAbledStatusIsYes(data) {
    await this.navigateToIdentityDetails();
    await expect(this.identityDetailsHeading).toBeVisible();

    // Select Differently Abled Status = Yes
    await this.page.locator('div:nth-child(19) > .upload-record-ovd-grid > div > .upload-record-radio-field > .upload-record-radio-group > label > span').first().click();

    // Verify PwD Document Support = Yes
    await expect(this.pwdDocumentYes).toBeChecked();

    // Verify mandatory fields are visible
    await expect(this.typeOfImpairmentDropdown).toBeVisible();
    await expect(this.udidNumberInput).toBeVisible();
    await expect(this.percentageOfImpairmentInput).toBeVisible();

    // Screenshot before entering mandatory fields (all fields blank)
    await this.takeFullPageScreenshot('TC_KYC_DD_180_MandatoryFields_KeptBlank.png');

    // Click Save & Next without entering mandatory values
    await this.saveAndNextButton.click();

    // Verify Type of Impairment mandatory validation
    await expect(this.typeOfImpairmentError).toBeVisible();

    // Verify user cannot proceed to Contact Details
    await expect(this.page.getByRole('heading', { name: 'Contact Details' })).not.toBeVisible();

    // Verify Identity Details remains visible
    await expect(this.identityDetailsHeading).toBeVisible();

    // Screenshot after mandatory validation
    await this.takeFullPageScreenshot('TC_KYC_DD_180_MandatoryValidation_Displayed.png');

    console.log('TC_KYC_DD_180 - Mandatory validation verified successfully');
}

// TC_KYC_DD_181
async verifyUDIDInstructionWhenFieldIsDisabledOrFrozen(data) {
    await this.navigateToIdentityDetails();
    await expect(this.identityDetailsHeading).toBeVisible();

    // Verify UDID Number field is disabled/frozen
    await expect(this.udidNumberInput).toBeDisabled();

    // Verify UDID instruction is not visible
    await expect(this.page.getByText('First 2 alphabets, remaining 16 numbers.', { exact: true })).not.toBeVisible();

    // Take screenshot
    await this.takeFullPageScreenshot('TC_KYC_DD_181_UDID_Field_Disabled_Instruction_Not_Displayed.png');

    console.log('TC_KYC_DD_181 - UDID field is disabled and instruction is not displayed');
}

// TC_KYC_DD_182
async verifyApplicantPhotographFieldName(data) {
    await this.navigateToIdentityDetails();
    await expect(this.identityDetailsHeading).toBeVisible();
    await this.page.getByRole('button', { name: 'Documents' }).click();
    // Verify Applicant Photograph field name
    await expect(this.page.getByText('Applicant Photograph*', { exact: true })).toBeVisible();
    // Take screenshot
    await this.takeFullPageScreenshot('TC_KYC_DD_182_ApplicantPhotograph_FieldName.png');
    console.log('TC_KYC_DD_182 - Applicant Photograph field name is displayed correctly');
}



// TC_KYC_DD_184
async verifyMandatoryValidityDateWhenDisabilityIsNonPermanent(data) {
    await this.navigateToIdentityDetails();
    await expect(this.identityDetailsHeading).toBeVisible();

    // Select Differently Abled Status = Yes
    await this.page.locator('input[name="differentlyAbledStatus"]').first().check();

    // Select Disability = Non-Permanent
    await this.page.locator('input[name="impairmentValidity"]').nth(1).check();

    // Verify Validity Date field is displayed
    await expect(this.page.getByRole('textbox', { name: 'DD/MM/YYYY' })).toBeVisible();

    // Keep Validity Date blank
    await this.takeFullPageScreenshot('TC_KYC_DD_184_ValidityDate_KeptBlank.png');

    // Navigate to Documents
    await this.page.getByRole('button', { name: 'Documents' }).click();

    // Navigate to Preview
    await this.page.getByRole('button', { name: 'Step 13: Preview' }).click();

    // Click Submit
    await this.page.getByRole('button', { name: 'Submit' }).click();

    // Click Go back and fix
    await this.page.getByRole('button', { name: 'Go back and fix' }).click();

    // Verify mandatory validation message
    await expect(this.page.getByText('Validity of Certificate of Disability / UDID Card is required.', { exact: true })).toBeVisible();

    // Screenshot of validation message
    await this.takeFullPageScreenshot('TC_KYC_DD_184_ValidityDate_MandatoryValidation.png');

    console.log('TC_KYC_DD_184 - Mandatory validity date validation verified for Non-Permanent Disability');
}

// TC_KYC_DD_192
async verifyMandatoryValidationForOtherTypeOfImpairment(data) {
    await this.navigateToIdentityDetails();
    await expect(this.identityDetailsHeading).toBeVisible();
    // Select Differently Abled Status = Yes
        await this.page.locator('div:nth-child(19) > .upload-record-ovd-grid > div > .upload-record-radio-field > .upload-record-radio-group > label > span').first().click();
    // Select Type of Impairment = Other
    await this.page.getByRole('button', { name: 'Select Type of Impairment' }).click();
    await this.page.getByRole('button', { name: 'Other', exact: true }).click();
    // Verify Other Type of Impairment field is displayed
    await expect(this.page.getByRole('textbox', { name: 'Describe the impairment' })).toBeVisible();
    // Leave Other Type of Impairment field blank
    await this.takeFullPageScreenshot('TC_KYC_DD_183_OtherTypeOfImpairment_KeptBlank.png');
    // Navigate to Documents
    await this.page.getByRole('button', { name: 'Documents' }).click();
    // Navigate to Preview
    await this.page.getByRole('button', { name: 'Step 13: Preview' }).click();
    // Click Submit
    await this.page.getByRole('button', { name: 'Submit' }).click();
    // Click Go back and fix
    await this.page.getByRole('button', { name: 'Go back and fix' }).click();
    // Verify inline mandatory validation
    await expect(this.page.getByText('Other Type of Impairment is required.', { exact: true })).toBeVisible();
    // Take screenshot of validation message
    await this.takeFullPageScreenshot('TC_KYC_DD_183_OtherTypeOfImpairment_MandatoryValidation.png');
    console.log('TC_KYC_DD_192 - Mandatory validation for Other Type of Impairment verified successfully');
}

//TC_KYC_DD_194

async verifyMandatoryValidityDateWhenDisabilityIsNonPermanent(data) {
    await this.navigateToIdentityDetails();
    await expect(this.identityDetailsHeading).toBeVisible();

    // Select Differently Abled Status = Yes
    await this.page.locator('div:nth-child(19) > .upload-record-ovd-grid > div > .upload-record-radio-field > .upload-record-radio-group > label > span').first().click();
    await this.page.locator('input[name="differentlyAbledStatus"]').first().check();

    // Select Disability as Non-Permanent
    await this.page.locator('div:nth-child(6) > .upload-record-radio-field > .upload-record-radio-group > label:nth-child(2) > span').click();
    await this.page.locator('input[name="impairmentValidity"]').nth(1).check();

    // Keep Validity Date blank
    await expect(this.page.getByRole('textbox', { name: 'DD/MM/YYYY' })).toBeVisible();
    await this.takeFullPageScreenshot('TC_KYC_DD_184_ValidityDate_KeptBlank.png');

    // Navigate to Documents
    await this.page.getByRole('button', { name: 'Documents' }).click();

    // Navigate to Preview
    await this.page.getByRole('button', { name: 'Step 13: Preview' }).click();

    // Submit record
    await this.page.getByRole('button', { name: 'Submit' }).click();

    // Go back and fix validation
    await this.page.getByRole('button', { name: 'Go back and fix' }).click();

    // Verify mandatory validation message
    await expect(this.page.getByText('Validity of Certificate of Disability / UDID Card is required.')).toBeVisible();

    // Screenshot of validation
    await this.takeFullPageScreenshot('TC_KYC_DD_184_ValidityDate_MandatoryValidation.png');

    console.log('TC_KYC_DD_194 - Mandatory validity date validation verified successfully');
}

// TC_KYC_DD_195
async verifyValidValidityDateAcceptedForNonPermanentDisability(data) {
    await this.navigateToIdentityDetails();
    await expect(this.identityDetailsHeading).toBeVisible();

    // Select Differently Abled Status = Yes
    await this.page.locator('div:nth-child(19) > .upload-record-ovd-grid > div > .upload-record-radio-field > .upload-record-radio-group > label > span').first().click();
    await this.page.locator('input[name="differentlyAbledStatus"]').first().check();

    // Select Disability as Non-Permanent
    await this.page.locator('div:nth-child(6) > .upload-record-radio-field > .upload-record-radio-group > label:nth-child(2) > span').click();
    await this.page.locator('input[name="impairmentValidity"]').nth(1).check();

    // Enter valid Validity Date in DD/MM/YYYY format
    const validityDate = this.page.getByRole('textbox', { name: 'DD/MM/YYYY' });
    await expect(validityDate).toBeVisible();
    await validityDate.fill(data.validity_date);

    await this.page.locator('div:nth-child(6) > .upload-record-radio-field > .upload-record-radio-group > label:nth-child(2) > span').click();
    await this.page.locator('input[name="impairmentValidity"]').nth(1).check();


    // Verify entered date
    await expect(validityDate).toHaveValue(data.validity_date);

    // Take screenshot after entering valid date
    await this.takeFullPageScreenshot('TC_KYC_DD_195_Valid_ValidityDate_Entered.png');

    // Navigate to Documents
    await this.page.getByRole('button', { name: 'Documents' }).click();

    // Navigate to Preview
    await this.page.getByRole('button', { name: 'Step 13: Preview' }).click();

    // Submit record
    await this.page.getByRole('button', { name: 'Submit' }).click();

    // Go back and fix, if submission displays the review dialog
    await this.page.getByRole('button', { name: 'Go back and fix' }).click();

    // Verify date-required validation is not displayed
    await expect(this.page.getByText('Validity of Certificate of Disability / UDID Card is required.', { exact: true })).not.toBeVisible();

    // Take screenshot after validation check
    await this.takeFullPageScreenshot('TC_KYC_DD_195_Valid_ValidityDate_NoRequiredError.png');

    console.log('TC_KYC_DD_195 - Valid validity date accepted for Non-Permanent Disability');
}
// ================= EXECUTE TEST CASES =================

    async executeTestCase(testCaseId, data) {
        switch (testCaseId) {

            case 'TC_KYC_DD_02':
                 await this.verifyCreateRecordMenu();
                break;

            case 'TC_KYC_DD_03':
                await this.verifyCreateRecordMenuEnabled();
                break;

            case 'TC_KYC_DD_04':
                await this.verifyCreateFeature();
                break;

            case 'TC_KYC_DD_05':
                await this.verifyIndividualEntity();
                break;

            case 'TC_KYC_DD_08':
                await this.verifyIndividualAccountTypeOptions();
                break;   
            default:
                throw new Error(`Invalid Test Case ID: ${testCaseId}`);

        case 'TC_KYC_DD_10':
    await this.verifyDefaultAccountTypeAndStep();
    break;

case 'TC_KYC_DD_11':
    await this.verifyStandardTitles();
    break;

case 'TC_KYC_DD_12':
    await this.verifyValidSalutations();
    break;

    case 'TC_KYC_DD_13':
    await this.verifyDefaultSalutationSelection();
    break;

    case 'TC_KYC_DD_14':
    await this.verifyMandatorySalutationValidation();
    break;

    case 'TC_KYC_DD_15':
    await this.verifySalutationCanBeCleared();
    break;

case 'TC_KYC_DD_16':
    await this.verifySalutationKeyboardAccessibility();
    break;

case 'TC_KYC_DD_17':
    await this.verifySalutationDropdownSearch();
    break;

case 'TC_KYC_DD_18':
    await this.verifySalutationDropdownPerformance();
    break;

case 'TC_KYC_DD_20':
    await this.verifySalutationRetainedAfterSubmissionFailure();
    break;

case 'TC_KYC_DD_22':
    await this.verifyDefaultSalutationValidation();
    break;

case 'TC_KYC_DD_26':
    await this.verifyValidAlphabeticNames();
    break;

case 'TC_KYC_DD_27':
    await this.verifyFirstNameMandatoryValidation();
    break;

case 'TC_KYC_DD_28':
    await this.verifyBlankMiddleNameAccepted();
    break;

case 'TC_KYC_DD_29':
    await this.verifyBlankLastNameAccepted();
    break;

case 'TC_KYC_DD_30':
    await this.verifyUnsupportedSpecialCharacters();
    break;

case 'TC_KYC_DD_31':
    await this.verifyNumericCharactersNotAllowed(data);
    break;


case 'TC_KYC_DD_32':
    await this.verifyApplicantName33CharacterLimit(data);
    break;

case 'TC_KYC_DD_33':
    await this.verifyApplicantNameWhitespaceTrimming();
    break;

case 'TC_KYC_DD_34':
    await this.verifySingleApostropheAllowed();
    break;

case 'TC_KYC_DD_35':
    await this.verifyDotCharacterAllowed();
    break;

case 'TC_KYC_DD_40':
    await this.verifyValidApplicantPhotoUpload(data);
    break;

case 'TC_KYC_DD_41':
    await this.verifyUnsupportedApplicantPhotoFormat(data);
    break;

case 'TC_KYC_DD_44':
    await this.verifyMandatoryApplicantPhotoValidation(data);
    break;

case 'TC_KYC_DD_45':
    await this.verifyCorruptedApplicantPhotoRejection(data);
    break;

case 'TC_KYC_DD_46':
    await this.verifyApplicantPhotoPreviewBeforeSubmission(data);
    break;

case 'TC_KYC_DD_47':
    await this.verifyApplicantPhotoAllowedFormatInfo(data);
    break;
case 'TC_KYC_DD_48':
    await this.verifyDateOfBirthFormat(data);
    break;

case 'TC_KYC_DD_49':
    await this.verifyDateOfBirthNotInUSFormat(data);
    break;

case 'TC_KYC_DD_50':
    await this.verifyDobBelow18Accepted(data);
    break;

case 'TC_KYC_DD_54':
    await this.verifyDOBMatchingWithOVDCanBeSetToNo();
    break;

case 'TC_KYC_DD_55':
    await this.verifyNameMatchingWithOVDCanBeSetToYes();
    break;

case 'TC_KYC_DD_56':
    await this.verifyNameMatchingWithOVDCanBeSetToNo();
    break;

case 'TC_KYC_DD_57':
    await this.verifyPhotoMatchingWithOVDCanBeSetToYes();
    break;

case 'TC_KYC_DD_58':
    await this.verifyPhotoMatchingWithOVDCanBeSetToNo();
    break;

case 'TC_KYC_DD_59':
    await this.verifyGenderFieldAutoPopulated();
    break;

case 'TC_KYC_DD_60':
    await this.verifyGenderFieldCanBeModified(data);
    break;
case 'TC_KYC_DD_61':
    await this.verifyGenderMatchingWithOVDCanBeSetToYes();
    break;

case 'TC_KYC_DD_62':
    await this.verifyGenderMatchingWithOVDCanBeSetToNo();
    break;

case 'TC_KYC_DD_64':
    await this.verifyPANAcceptsValidFormat(data);
    break;
case 'TC_KYC_DD_65':
    await this.verifyPANRejectsInvalidLength(data);
    break;
case 'TC_KYC_DD_66':
    await this.verifyPANConvertsLowercaseToUppercase(data);
    break;

case 'TC_KYC_DD_67':
    await this.verifyPANRejectsSpecialCharacters(data);
    break;
case 'TC_KYC_DD_68':
    await this.verifyPANRejectsMissingAlphabetsOrDigits(data);
    break;
case 'TC_KYC_DD_69':
    await this.verifyPANValidatesExactCharacterPlacement(data);
    break;

case 'TC_KYC_DD_70':
    await this.verifyMandatoryPANFieldValidation(data);
    break;
case 'TC_KYC_DD_71':
    await this.verifyPANLeadingTrailingSpaces(data);
    break;   
case 'TC_KYC_DD_75':
    await this.verifyPANMissingChecksumCharacter(data);
    break;   
case 'TC_KYC_DD_76':
    await this.verifyPANIncorrectChecksumCharacter(data);
    break;

case 'TC_KYC_DD_77':
    await this.verifyForm60Selection(data);
    break;
case 'TC_KYC_DD_78':
    await this.verifyForm60Unselection(data);
    break;

case 'TC_KYC_DD_81':
    await this.verifyPANVerifiedRadioButtonYes(data);
    break;

case 'TC_KYC_DD_82':
    await this.verifyPANVerifiedRadioButtonNo(data);
    break;
case 'TC_KYC_DD_83':
    await this.verifyResidentialStatusDropdownOptions(data);
    break;
case 'TC_KYC_DD_84':
    await this.verifyResidentialStatusDefaultSelection(data);
    break;  
case 'TC_KYC_DD_85':
    await this.verifyMandatoryResidentialStatusValidation(data);
    break;

case 'TC_KYC_DD_86':
    await this.verifyResidentialStatusKeyboardAccessibility(data);
    break;
case 'TC_KYC_DD_87':
    await this.verifyResidentialStatusDropdownSearch(data);
    break;
case 'TC_KYC_DD_88':
    await this.verifyResidentialStatusDropdownPerformance(data);
    break;
case 'TC_KYC_DD_90':
    await this.verifyResidentialStatusRetainedAfterSubmissionFailure(data);
    break;
case 'TC_KYC_DD_92':
    await this.verifyDefaultResidentialStatusValidation(data);
    break;

case 'TC_KYC_DD_96':
    await this.verifyResidentialStatusSupportedByDocumentYes(data);
    break;
case 'TC_KYC_DD_97':
    await this.verifyResidentialStatusSupportedByDocumentNo();
    break;
case 'TC_KYC_DD_98':
    await this.verifyIndianNotSelectedAsDefaultNationality();
    break;

case 'TC_KYC_DD_99':
    await this.verifyChangeDefaultNationality(data);
    break;
case 'TC_KYC_DD_100':
    await this.verifyAllNationalityOptionsDisplayed();
    break;
case 'TC_KYC_DD_101':
    await this.verifyNationalityDropdownKeyboardAccessibility();
    break;

case 'TC_KYC_DD_102':
    await this.verifyNationalityDropdownSearch(data);
    break;
case 'TC_KYC_DD_104':
    await this.verifyNationalityRetainedAfterSubmissionFailure(data);
    break;
case 'TC_KYC_DD_109':
    await this.verifyNationalitySupportedByDocumentCanBeSetToYes();
    break;
case 'TC_KYC_DD_110':
    await this.verifyNationalitySupportedByDocumentCanBeSetToNo();
    break;

case 'TC_KYC_DD_111':
    await this.verifyPWDDocumentSupportCanBeSetToYes();
    break;
case 'TC_KYC_DD_112':
    await this.verifyPWDDocumentSupportCanBeSetToNo();
    break;
case 'TC_KYC_DD_113':
    await this.verifyTypeOfImpairmentDropdownDisplaysOptions();
    break;
case 'TC_KYC_DD_114':
    await this.verifyTypeOfImpairmentDropdownDefaultSelection();
    break;
case 'TC_KYC_DD_115':
    await this.verifyTypeOfImpairmentRequiredValidation();
    break;
case 'TC_KYC_DD_116':
    await this.verifyTypeOfImpairmentDropdownKeyboardAccessibility();
    break;
case 'TC_KYC_DD_118':
    await this.verifyTypeOfImpairmentDropdownPerformanceWithLargeOptions();
    break;
case 'TC_KYC_DD_120':
    await this.verifyTypeOfImpairmentRetainedAfterSubmissionFailure();
    break;

case 'TC_KYC_DD_126':
    await this.verifyTypeOfImpairmentMandatoryWhenPwDYes();
    break;
case 'TC_KYC_DD_127':
    await this.verifyValidUDIDAccepted(data);
    break;
case 'TC_KYC_DD_128':
    await this.verifyInvalidUDIDLength(data);
    break;
case 'TC_KYC_DD_129':
    await this.verifyUDIDRejectsSpecialCharacters(data);
    break;

case 'TC_KYC_DD_130':
    await this.verifyUDIDLowercaseAutoConvertedToUppercase(data);
    break;
case 'TC_KYC_DD_131':
    await this.verifyUDIDRejectsInvalidFirstTwoCharacters(data);
    break;
case 'TC_KYC_DD_132':
    await this.verifyUDIDRejectsNonNumericLast16Characters(data);
    break;
case 'TC_KYC_DD_133':
    await this.verifyUDIDTrimsLeadingTrailingSpaces(data);
    break;
case 'TC_KYC_DD_134':
    await this.verifyUDIDRejectsAlphabetsInNumericSection(data);
    break;
case 'TC_KYC_DD_135':
    await this.verifyUDIDRequiredValidation(data);
    break;
case 'TC_KYC_DD_141':
    await this.verifyPercentageOfImpairmentAccepts01To100(data);
    break;
case 'TC_KYC_DD_142':
    await this.verifyDifferentlyAbledPercentageRestrictsAlphanumeric(data);
    break;
case 'TC_KYC_DD_143':
    await this.verifyDifferentlyAbledPercentageRestrictsSpecialCharacters(data);
    break;
case 'TC_KYC_DD_144':
    await this.verifyDifferentlyAbledPercentageRestrictsAbove100(data);
    break;
case 'TC_KYC_DD_145':
    await this.verifyDifferentlyAbledPercentageRestrictsNegativeValues(data);
    break;
case 'TC_KYC_DD_146':
  await this.verifyPwDSupportedWithDocumentBasedOnPwDStatus();
  break;

case 'TC_KYC_DD_148':
  await this.verifyPwDSupportedWithDocumentCanBeSetToNo();
  break;

case 'TC_KYC_DD_150':
    await this.verifyValidPANDocumentFormats(data);
    break;
case 'TC_KYC_DD_151':
    await this.verifyUnsupportedPANDocumentFormat(data);
    break;
case 'TC_KYC_DD_152':
    await this.verifyPANDocumentLargerThan500KB(data);
    break;

case 'TC_KYC_DD_157':
  await this.verifyUserCanDeleteUploadedDocument(data);
  break;

case 'TC_KYC_DD_160':
  await this.verifyMultiplePANDocumentsUploadRestriction(data);
  break;

case 'TC_KYC_DD_163':
  await this.verifyPrefetchedIdentityDetailsSavedWithSaveAndNext();
  break;

case 'TC_KYC_DD_169':
    await this.verifyAccountTypeDropdownOptionsValidation();
    break;
case 'TC_KYC_DD_179':
    await this.verifyNonIndividualPANValidation(data);
    break;
case 'TC_KYC_DD_180':
    await this.verifyMandatoryFieldValidationWhenDifferentlyAbledStatusIsYes();
    break;
case 'TC_KYC_DD_181':
    await this.verifyUDIDInstructionWhenFieldIsDisabledOrFrozen(data);
    break;
case 'TC_KYC_DD_182':
    await this.verifyApplicantPhotographFieldName(data);
    break;
case 'TC_KYC_DD_192':
    await this.verifyMandatoryValidationForOtherTypeOfImpairment(data);
    break;
case 'TC_KYC_DD_194':
    await this.verifyMandatoryValidityDateWhenDisabilityIsNonPermanent(data);
    break;
case 'TC_KYC_DD_195':
    await this.verifyValidValidityDateAcceptedForNonPermanentDisability(data);
    break;
        }
    }
}

export default IdentityDetailsINTC;
