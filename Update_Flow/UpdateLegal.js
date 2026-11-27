import { expect, test } from '@playwright/test';
import fs from 'fs';
import path from 'path';
import 'dotenv/config';


export class UpdateLegal {
  constructor(page) {
    this.page = page;

    this.Openmenu = page.getByRole('button', { name: 'Close menu' });
    this.InternalRegistrylink = page.getByText('Internal Registry', { exact: true });

    this.editbutton = page.getByRole('button', { name: 'Edit' });
    this.Submitbutton = page.getByText('Submit', { exact: true });
    this.VoterInputfile = page.getByText('Choose File');
  }

  async InternalRegistry() {
    await this.InternalRegistrylink.click();
  }

  async Openrecorddetails (data){
     await this.page.getByRole('button', { name: /Filters/i }).click();
     await this.page.getByLabel('KYC ID', { exact: true }).fill(data.kycId);
     await this.page.locator("//button[normalize-space()='Search']").click();
     await this.page.locator(`//tr[td[normalize-space()='1']]//code`).click();
  }
     async UpdateLegalDetails(data){
      if (data.emailid) {
      await this.page.getByRole('button', { name: 'Save & Next' }).click();
      await this.page.getByRole('heading', { name: 'Contact Details' }).waitFor({ state: 'visible' });
      await this.page.screenshot({path: 'screenshots/Legal_Record_before-email-Update.png'});
      await this.page.getByRole('textbox', { name: 'Enter Email Address' }).fill(data.emailid);
      await this.page.screenshot({path: 'screenshots/Legal_Record_after-email-Update.png'});
      await this.page.getByRole('button', { name: 'Save & Next' }).click();
      await this.page.getByRole('heading', { name: 'Address Details' }).waitFor({ state: 'visible' });     
      await this.page.getByRole('button', { name: 'Save & Next' }).click();
      await this.page.getByRole('heading', { name: 'Proof of Identity and Address' }).waitFor({ state: 'visible' });  
      await this.page.getByRole('button', { name: 'Save & Next' }).click();
      await this.page.getByRole('heading', { name: 'Related Party Details' }).waitFor({ state: 'visible' });  
      await this.page.getByRole('button', { name: 'Save & Next' }).click();
      await this.page.getByRole('heading', { name: 'KYC Details and Remarks' }).waitFor({ state: 'visible' });  
      await this.page.getByRole('button', { name: 'Save & Next' }).click();
      await this.page.getByRole('heading', { name: 'Declaration' }).waitFor({ state: 'visible' }); 
      await this.page.getByRole('button', { name: 'Save & Preview' }).click();
      await this.page.getByRole('heading', { name: 'Preview' }).waitFor({ state: 'visible' });     
    }
    //  else if (data.Adddressline) {
    //   await this.page.getByRole('button', { name: 'Save & Next' }).click();
    //   await this.page.getByRole('heading', { name: 'Contact Details' }).waitFor({ state: 'visible' });
    //   await this.page.getByRole('button', { name: 'Save & Next' }).click();
    //   await this.page.getByRole('heading', { name: 'Address Details' }).waitFor({ state: 'visible' });
    //   await this.page.getByPlaceholder('Enter Address Line 1', { exact: true }).nth(0).fill(data.Addressline);     
    //   await this.page.getByRole('button', { name: 'Save & Next' }).click();
    //   await this.page.getByRole('heading', { name: 'Proof of Identity and Address' }).waitFor({ state: 'visible' });  
    //   await this.page.getByRole('button', { name: 'Save & Next' }).click();
    //   await this.page.getByRole('heading', { name: 'Related Party Details' }).waitFor({ state: 'visible' });  
    //   await this.page.getByRole('button', { name: 'Save & Next' }).click();
    //   await this.page.getByRole('heading', { name: 'KYC Details and Remarks' }).waitFor({ state: 'visible' });  
    //   await this.page.getByRole('button', { name: 'Save & Next' }).click();
    //   await this.page.getByRole('heading', { name: 'Declaration' }).waitFor({ state: 'visible' }); 
    //   await this.page.getByRole('button', { name: 'Save & Preview' }).click();
    //   await this.page.getByRole('heading', { name: 'Preview' }).waitFor({ state: 'visible' });  
    // }
    //   else if (data.Relatedparty) {
    //   await this.page.getByRole('button', { name: 'Save & Next' }).click();
    //   await this.page.getByRole('heading', { name: 'Contact Details' }).waitFor({ state: 'visible' });
    //   await this.page.getByRole('button', { name: 'Save & Next' }).click();
    //   await this.page.getByRole('heading', { name: 'Address Details' }).waitFor({ state: 'visible' });   
    //   await this.page.getByRole('button', { name: 'Save & Next' }).click();
    //   await this.page.getByRole('heading', { name: 'Proof of Identity and Address' }).waitFor({ state: 'visible' });  
    //   await this.page.getByRole('button', { name: 'Save & Next' }).click();
    //   await this.page.getByRole('heading', { name: 'Related Party Details' }).waitFor({ state: 'visible' });  
    //   await this.page.getByText('Select Related Person Type', { exact: true }).click();
    //   await this.page.getByRole('button', { name: 'Assignee' }).click();
    //   await this.page.getByRole('textbox', { name: 'Enter CKYC Number' }).fill(data.Relatedpartyckycnumber);
    //   await this.page.getByRole('button', { name: '+ Add' }).click();
    //   await this.page.getByRole('button', { name: 'Save & Next' }).click();
    //   await this.page.getByRole('heading', { name: 'KYC Details and Remarks' }).waitFor({ state: 'visible' });  
    //   await this.page.getByRole('button', { name: 'Save & Next' }).click();
    //   await this.page.getByRole('heading', { name: 'Declaration' }).waitFor({ state: 'visible' }); 
    //   await this.page.getByRole('button', { name: 'Save & Preview' }).click();
    //   await this.page.getByRole('heading', { name: 'Preview' }).waitFor({ state: 'visible' });  
    // }
    //   else if (data.AddOVD) {
    //   await this.page.getByRole('button', { name: 'Save & Next' }).click();
    //   await this.page.getByRole('heading', { name: 'Contact Details' }).waitFor({ state: 'visible' });
    //   await this.page.getByRole('button', { name: 'Save & Next' }).click();
    //   await this.page.getByRole('heading', { name: 'Address Details' }).waitFor({ state: 'visible' });   
    //   await this.page.getByRole('button', { name: 'Save & Next' }).click();
    //   await this.page.getByRole('heading', { name: 'Proof of Identity and Address' }).waitFor({ state: 'visible' });  
    //   await this.page.getByRole('button', { name: '+ Add' }).click();
    //   await this.page.getByText('Select OVD Type', { exact: true }).click();
    //   await this.page.getByRole('button', { name: 'Voter ID' }).click();
    //   await this.Voternumber.fill(data.VoterNum);
    //   await this.page.locator("//div[@aria-labelledby='_r_kr_']//span[contains(text(),'Yes')]").click();
    //   await this.VoterInputfile.setInputFiles(data.OVDPath);
    //   await this.page.getByRole('button', { name: 'Save & Next' }).click();
    //   await this.page.getByRole('heading', { name: 'Related Party Details' }).waitFor({ state: 'visible' });  
    //   await this.page.getByRole('button', { name: 'Save & Next' }).click();
    //   await this.page.getByRole('heading', { name: 'KYC Details and Remarks' }).waitFor({ state: 'visible' });  
    //   await this.page.getByRole('button', { name: 'Save & Next' }).click();
    //   await this.page.getByRole('heading', { name: 'Declaration' }).waitFor({ state: 'visible' }); 
    //   await this.page.getByRole('button', { name: 'Save & Preview' }).click();
    //   await this.page.getByRole('heading', { name: 'Preview' }).waitFor({ state: 'visible' });  
    // }
  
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
              async StatusCompleted (data = {}) {
              const kycId = String(data?.kycId ?? '').trim();
              if (!kycId) {
                throw new Error('StatusCompleted was called without a valid kycId in the test data.');
              }
              const fileRow = this.page.getByText(kycId, { exact: true });
              await expect(fileRow).toBeVisible();
              await expect(async () => {
              await this.page.getByRole('button', { name: 'Refresh results' }).click();
              await expect(kycId).toContainText(/\bUPDATE_SUCCESS|RE_ONBOARDED\b/i);});
              await this.page.screenshot({path: `screenshots/UpdateLegal_InternalRegistry-${data.rowNumber}.png`});
          }
        }