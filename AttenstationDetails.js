import { expect } from '@playwright/test';
import fs from 'fs';
import path from 'path';

export class AttenstationDetails {
    constructor(page) {
    this.page = page;

this.Relatedpartydropdown=page.getByText('Select Related Person Type', { exact: true });

this.Relatedpartyrelation=page.locator('button').filter({ hasText: 'Guardian of Minor' }).first();

this.RelatedpartyCkycnumber=page.getByPlaceholder('Enter CKYC Number', { exact: true });

this.SaveAndNext=page.getByText('Save & Next', { exact: true });
 
 this.modeofKYC= page.getByText('Select Mode of KYC', { exact: true })

 this.KYCDate =  page.getByPlaceholder('Select KYC Verification Date', { exact: true })

 this.EmpName = page.getByPlaceholder('Enter KYC Verification Employee Name', { exact: true });

 this.Empcode = page.getByPlaceholder('Enter KYC Verification Employee Code', { exact: true });

 this.EmpDesignation = page.getByPlaceholder('Enter KYC Verification Employee Designation', { exact: true });

 this.EmpBranch = page.getByPlaceholder('Enter KYC Verification Employee Branch', { exact: true });

 this.EmpCKYC= page.getByRole('textbox', { name: 'Enter KYC Verification Employee CKYC ID' });
 
 this.SaveAndNext = page.getByRole('button', { name: 'Save & Next', exact: true }).click();

 //Declaration upload pdf :
 this.Declarationpdf = page.locator('label').filter({ hasText: 'Choose File' }).first();

 //Undertaking pdf :
 this.Undertakingpdf = page.locator('label').filter({ hasText: 'Choose File' }).last();
 //Place
 this.KYCplace = page.getByPlaceholder('Enter Place', { exact: true });
//Submit button of preview page
this.Submitbutton =page.getByText('Submit', { exact: true });
    }
    async Relatedpartydetails (data)
    {
    await this.Relatedpartydropdown().click();
    await this.Relatedpartyrelation(data.RelatedPerson).click();
    await this.RelatedpartyCkycnumber(data.RelatedCKYC).fill();
    await this.SaveAndNext().click();   
}
    async verifyKYCdetails (data) {
     
        await this.modeofKYC.click();
        await this.page.getByText('Video Based without Official', { exact: true }).click();
        await this.KYCDate.click();
        await this.page.locator("//button[@class='upload-record-calendar-day'][normalize-space()='1']").click();
        await this.EmpName.fill(data.Empname);
        await this.Empcode.fill(data.Empcode);
        await this.EmpDesignation.fill(data.EmpDesignation);
        await this.EmpBranch.fill(data.EmpBranch);
        await this.EmpCKYC.fill(data.EmpCKYCID);
        await this.page.locator('button').filter({ hasText: 'Save & Next' }).click();
    }
    async verifyDeclaration (data){
        await this.page.locator('input[type="checkbox"]').click();
        await this.Declarationpdf.setInputFiles(data.Declarationpdfpath);
        await this.Undertakingpdf.setInputFiles (data.Undertakingpdfpath);
        await this.KYCplace.fill(data.KYCplace);
        await this.page.getByText('Save & Preview', { exact: true }).click();

        await this.page.waitForLoadState('networkidle', { timeout: 30000 }).catch(() => {});
        await this.page.waitForTimeout(1500);
    }
    async captureFullScrollablePage(page = this.page, outputPath = path.join(process.cwd(), 'screenshots', 'attestation-preview.png')) {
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

            const sliceName = `attestation-preview-${String(index + 1).padStart(3, '0')}-top-to-bottom.png`;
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