import {expect,test} from '@playwright/test';
import fs from 'fs';
import path from 'path';

export class BulkCreate {
    constructor(page) {
        this.page=page;



this.BulkCreateoption = page.getByText('Bulk Upload', { exact: true });
this.Excelsheetupload = page.locator("//input[@type='file']");   
this.Uploadsheetbutton = page.getByRole('button', { name: 'Upload sheet' });     
this.Downdloadoutcome = page.locator('button').filter({ hasText: 'Download outcome' }).nth(0);

    }

        async BulkCreateFileUpload () {
         await this.BulkCreateoption.click();
         const filePath = 'C:\\Users\\rupeshg\\Downloads\\BulkCreate_2_File.xlsx';
         const fileName = path.basename(filePath);
         await this.Excelsheetupload.setInputFiles(filePath);
         await this.Uploadsheetbutton.click();
         const fileRow = this.page.locator('tr').filter({ hasText: fileName });
         // 4. Wait until status is Processed or Rejected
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

await fileRow
  .getByRole('button', { name: 'Download outcome' })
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
}
}