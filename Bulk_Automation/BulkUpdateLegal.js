import {expect,test} from '@playwright/test';
import fs from 'fs/promises';
import path from 'path';

export class BulkUpdateLegal {
    constructor(page) {
        this.page=page;


this.BulkUploadoption= page.getByRole('link', { name: /Bulk Upload/i });        
this.BulkUpdate=page.getByRole('radio', { name: /Update records/i });
this.Legalselection = page.getByText('Legal entity', { exact: true });
this.FileInput = page.locator('input[type="file"]');
this.Uploadsheet = page.getByRole('button', { name: 'Upload sheet' });
this.Uploadrowbutton = page.getByRole('button', { name: /Upload 2 row/i });
this.getHistory = page.getByRole('button', { name: /View in History/i });
this.outcomebutton = page.locator('button').filter({ hasText: 'Outcome' }).first();
    
  
    }
    async BulkUpdateLegalFileUpload () {
        await this.BulkUploadoption.click();
        await this.BulkUpdate.click();
        await this.Legalselection.click();
        const filePath = 'C:\\Users\\rupeshg\\Downloads\\bulk_update_legal__1.xlsx';
        const fileName = path.basename(filePath);
        await this.FileInput.setInputFiles(filePath);
        await this.page.getByText('Review update sheet', { exact: true }).waitFor({state : 'visible'});
        await this.page.screenshot({path: `screenshots/BulkUpdateLegalUpload.png`});
        await this.Uploadrowbutton.click();
        await this.getHistory.click();
        //await this.page.getByRole('heading', { name: 'Bulk Upload' }).waitFor({ state : 'visible' });
        //await this.page.screenshot({path: `screenshots/BulkUpdateResult.png`});
        const fileRow = this.page.locator('tr').filter({ hasText: fileName });
        await fileRow.waitFor({ state: 'visible' });
        // Scroll the table's scrollable container to the top
        await fileRow.evaluate((row) => {
        let element = row.parentElement;

        while (element) {
        if (element.scrollHeight > element.clientHeight) {
            element.scrollTop = 0;
        }
        element = element.parentElement;
    }
});

    // Scroll the page to the top
        await this.page.evaluate(() => {document.documentElement.scrollTop = 0;document.body.scrollTop = 0;window.scrollTo(0, 0);
});

// Capture the full page

                 // 4. Wait until status is Processed or Rejected
                await expect(async () => {
                    const rowText = await fileRow.innerText();
                    expect(/\b(PROCESSED|FAILED)\b/i.test(rowText)
                ).toBe(true);}).toPass({ timeout: 120000 });
                        // 5. Read the final status
                    const rowText = await fileRow.innerText();
                    if (/\FAILED\b/i.test(rowText)) {
                    console.log('Excel file was rejected.');
                    } else {
                    console.log('Excel file was processed.');
        }
         const downloadPromise = this.page.waitForEvent('download');

        await fileRow.getByRole('button', { name: /Outcome/i }).click();

         const download = await downloadPromise;
         const outputPath = path.join(process.cwd(),'downloads',download.suggestedFilename());
        
        await fs.mkdir(path.dirname(outputPath), { recursive: true });
        await download.saveAs(outputPath);
        
        console.log('Downloaded file:', outputPath);
    
        //await this.outcomebutton.click();
        await this.page.screenshot({path: 'screenshots/BulkUpdateLegalResult.png',
    fullPage: true
 });
    }  
}
