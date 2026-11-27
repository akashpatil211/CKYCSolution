import {expect,test} from '@playwright/test';
import fs from 'fs';
import path from 'path';

export class BulkSearch {
    constructor(page) {
        this.page=page;

this.Bulksearchoption = page.getByText('Bulk Search', { exact: true });
this.RunBulkSearchbutton = page.getByRole('button', { name: 'Run Bulk Search' });
this.BulkSearchResult= page.getByText('Export Results to Excel', { exact: true });

    }
    async verifyBulkSearchUpload () {
    await this.Bulksearchoption.click();

    const filePath = 'C:\\Users\\rupeshg\\Downloads\\individual_search_template_ckyc_2.0.xlsx';

    await this.page.locator('input[type="file"][accept=".xlsx"]') .setInputFiles(filePath);

    await this.RunBulkSearchbutton.click();
    await this.page.waitForLoadState('networkidle', { timeout: 30000 }).catch(() => {});
    await this.page.waitForTimeout(1500);

    const downloadsDir = path.join(process.cwd(), 'Downloads');
    fs.mkdirSync(downloadsDir, { recursive: true });

    const ResultDownloadPromise = this.page.waitForEvent('download');
//Download step
    await this.BulkSearchResult.click();

    const xlsxDownload = await ResultDownloadPromise;
    
    const xlsxPath = path.join(downloadsDir, xlsxDownload.suggestedFilename());
    
    await xlsxDownload.saveAs(xlsxPath);
    
    console.log(`Result excel saved: ${xlsxPath}`);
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

           // const sliceName = `Form-preview-Legal-${String(index + 1).padStart(3, '0')}.png`;
          //   const rowNumber = (data && data.rowNumber) ? data.rowNumber : 'unknown';
            const sliceName = `Bulk-Search-Result-${String(index + 1).padStart(3, '0')}.png`;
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

}