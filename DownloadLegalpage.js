import {expect,test} from '@playwright/test';
import fs from 'fs';
import path from 'path';

export class DownloadLegalpage {
    constructor(page) {
    this.page = page;

    this.LiveSearch=page.getByRole('link', { name: 'Live Search' });
    this.ckycnumberbox=page.locator("//input[@id='ldv2-direct-id']");
    this.entitytypedropopen = page.getByRole('button', { name: /Entity type/i });
    this.enitytypedropselection =page.getByRole('button', { name: /Legal Entity/i });
    this.downloadbutton=page.locator('button').filter({ hasText: 'Start download' }).first();
    this.IntiateDownload=page.locator('button').filter({ hasText: 'Initiate download' }).first();
    this.consentcheckbox=page.getByLabel('I confirm the customer has given consent to retrieve this KYC record.', { exact: true });
    this.Recordconsentbutton=page.locator('button').filter({ hasText: 'Record consent' }).first();
    this.EnterOTPbox=page.getByLabel('One-time password *', { exact: true });
    this.verifyandFetchbutton=page.locator('button').filter({ hasText: 'Verify and fetch record' }).first();
    this.downloadpdfbutton=page.getByText('Download PDF', { exact: true });
    this.downloadzipbutton=page.getByText('Download ZIP', { exact: true });


    }
    async DownloadLegalCkycreference (data) {
await this.LiveSearch.click();        
        
await this.ckycnumberbox.fill(data.Ckycreferencenum);
await this.entitytypedropopen.click();
await this.enitytypedropselection.click();
await this.downloadbutton.click();
await this.IntiateDownload.click();
await this.page.waitForTimeout(10000);

// Wait for either OTP flow or Download Details flow
const otpAppeared = this.EnterOTPbox.waitFor({
    state: 'visible',
    timeout: 20000
}).then(() => 'OTP');

const detailsAppeared = this.downloadpdfbutton.waitFor({
    state: 'visible',
    timeout: 20000
}).then(() => 'DETAILS');

const flow = await Promise.race([
    otpAppeared,
    detailsAppeared
]);

if (flow === 'OTP') {
    // First-time download
    console.log('First-time download - OTP required');

    //await this.OTPbutton.click();
     //await this.consentcheckbox.click();

    //await this.Recordconsentbutton.click();

    await this.EnterOTPbox.fill('000000');

    await this.verifyandFetchbutton.click();

    // Wait until download buttons are available
    await this.downloadpdfbutton.waitFor({
        state: 'visible',
        timeout: 10000
    });
} else {
    // Subsequent download
    console.log('Subsequent download - OTP not required');
}

const downloadsDir = path.join(process.cwd(), 'Downloads');
fs.mkdirSync(downloadsDir, { recursive: true });

// PDF
const pdfDownloadPromise = this.page.waitForEvent('download');

// Common download steps
await this.downloadpdfbutton.click();

const pdfDownload = await pdfDownloadPromise;

const pdfPath = path.join(downloadsDir,pdfDownload.suggestedFilename());

await pdfDownload.saveAs(pdfPath);

console.log(`PDF saved: ${pdfPath}`);

const zipDownloadPromise = this.page.waitForEvent('download');

await this.downloadzipbutton.click();

const zipDownload = await zipDownloadPromise;

const zipPath = path.join(
    downloadsDir,
    zipDownload.suggestedFilename()
);

await zipDownload.saveAs(zipPath);

console.log(`ZIP saved: ${zipPath}`);
    }
      async DownloadLegalCkycnum (data) {
await this.LiveSearch.click();        
        
await this.ckycnumberbox.fill(data.Ckycnumber);
await this.entitytypedropopen.click();
await this.enitytypedropselection.click();
await this.downloadbutton.click();
await this.IntiateDownload.click();
await this.page.waitForTimeout(10000);

// Wait for either OTP flow or Download Details flow
const otpAppeared = this.EnterOTPbox.waitFor({
    state: 'visible',
    timeout: 20000
}).then(() => 'OTP');

const detailsAppeared = this.downloadpdfbutton.waitFor({
    state: 'visible',
    timeout: 20000
}).then(() => 'DETAILS');

const flow = await Promise.race([
    otpAppeared,
    detailsAppeared
]);

if (flow === 'OTP') {
    // First-time download
    console.log('First-time download - OTP required');

    //await this.OTPbutton.click();
     //await this.consentcheckbox.click();

    //await this.Recordconsentbutton.click();

    await this.EnterOTPbox.fill('000000');

    await this.verifyandFetchbutton.click();

    // Wait until download buttons are available
    await this.downloadpdfbutton.waitFor({
        state: 'visible',
        timeout: 10000
    });
} else {
    // Subsequent download
    console.log('Subsequent download - OTP not required');
}

const downloadsDir = path.join(process.cwd(), 'Downloads');
fs.mkdirSync(downloadsDir, { recursive: true });

// PDF
const pdfDownloadPromise = this.page.waitForEvent('download');

// Common download steps
await this.downloadpdfbutton.click();

const pdfDownload = await pdfDownloadPromise;

const pdfPath = path.join(downloadsDir,pdfDownload.suggestedFilename());

await pdfDownload.saveAs(pdfPath);

console.log(`PDF saved: ${pdfPath}`);

const zipDownloadPromise = this.page.waitForEvent('download');

await this.downloadzipbutton.click();

const zipDownload = await zipDownloadPromise;

const zipPath = path.join(
    downloadsDir,
    zipDownload.suggestedFilename()
);

await zipDownload.saveAs(zipPath);

console.log(`ZIP saved: ${zipPath}`);
    }
     async captureFullScrollablePage(page = this.page, outputPath = path.join(process.cwd(), 'screenshots', 'Download-Screen.png')) {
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
            const singleFile = path.join(screenshotsDir, 'Download-Screen-001.png');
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

            const sliceName = `Download-Deatils-Legal-${String(index + 1).padStart(3, '0')}.png`;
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
};
