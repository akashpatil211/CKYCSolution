import {expect,test} from '@playwright/test';
import fs from 'fs/promises';
import path from 'path';

export class BulkCreateLegal {
    constructor(page) {
        this.page=page;



this.BulkCreateoption = page.getByText('Bulk Upload', { exact: true });
this.legalentityOption = page.getByText('Legal entity', { exact: true });
this.Excelsheetupload = page.locator("//input[@type='file']");   
this.Uploadsheetbutton = page.getByRole('button', { name: 'Upload sheet' });     
this.Downdloadoutcome = page.locator('button').filter({ hasText: 'Download outcome' }).nth(0);
this.ViewHistory= page.getByRole('button', { name: 'View in History' });
    }

        async BulkCreateLegalFileUpload () {
         await this.BulkCreateoption.click();
         await this.legalentityOption.click();
         const filePath = 'C:\\Users\\rupeshg\\Downloads\\BulkCreatelegal_5.xlsx';
         const fileName = path.basename(filePath);
         await this.Excelsheetupload.setInputFiles(filePath);
         await this.Uploadsheetbutton.click();
         await this.page.screenshot({path: 'screenshots/Bulk_Create_Legal_FileUpload.png',fullPage: true});
         await this.ViewHistory.click();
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
});         // 4. Wait until status is Processed or Rejected
        await expect(async () => {
            const rowText = await fileRow.innerText();
            expect(/\b(PROCESSED|FAILED)\b/i.test(rowText)).toBe(true);}).toPass({ timeout: 120000 });
                // 5. Read the final status
            const rowText = await fileRow.innerText();
            if (/\FAILED\b/i.test(rowText)) {
            console.log('Excel file was rejected.');
            } else {
            console.log('Excel file was processed.');
}
 const downloadPromise = this.page.waitForEvent('download');

await fileRow.locator('button').filter({ hasText: 'Outcome' }).first()
  .click();

const download = await downloadPromise;

const outputPath = path.join(
  process.cwd(),
  'downloads',
  download.suggestedFilename()
);

await fs.mkdir(path.dirname(outputPath), { recursive: true });
await download.saveAs(outputPath);

console.log('Downloaded file:', outputPath);

await this.page.screenshot({path: 'screenshots/Bulk_Create_Legal_Result.png',
    fullPage: true
 });
}
}