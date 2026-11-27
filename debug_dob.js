const { chromium } = require('playwright');
(async () => {
  const browser = await chromium.launch({ headless: true });
  const page = await browser.newPage({ viewport: { width: 1440, height: 1200 } });

  await page.goto('https://uat.ckyc.proteantech.me/login');
  await page.getByRole('textbox', { name: 'Email, mobile or username *' }).fill('rupesh.g@proteantech.in');
  await page.getByRole('textbox', { name: 'Password*' }).fill('Pass@1234');
  await page.getByRole('button', { name: 'Sign In' }).click();
  await page.waitForTimeout(15000);
  await page.getByRole('link', { name: 'Create Record' }).click();
  await page.getByRole('button', { name: 'Proceed' }).click();
  await page.waitForTimeout(6000);
  const dob = page.getByRole('textbox', { name: 'Select Date of Birth' });
  await dob.click();
  await page.waitForTimeout(2000);

  const summary = await page.evaluate(() => {
    const all = Array.from(document.querySelectorAll('*'));
    const arr = all.map(el => ({
      tag: el.tagName,
      className: (el.className || '').toString(),
      text: (el.textContent || '').replace(/\s+/g, ' ').trim().slice(0, 180),
      aria: el.getAttribute('aria-label') || '',
      title: el.getAttribute('title') || '',
      role: el.getAttribute('role') || '',
      placeholder: el.getAttribute('placeholder') || '',
      id: el.getAttribute('id') || '',
      name: el.getAttribute('name') || '',
      disabled: el.getAttribute('disabled') !== null
    })).filter(x => {
      const hay = `${x.className} ${x.text} ${x.aria} ${x.title} ${x.placeholder} ${x.id} ${x.name}`.toLowerCase();
      return hay.includes('calendar') || hay.includes('month') || hay.includes('year') || hay.includes('date of birth') || hay.includes('next') || hay.includes('prev') || /\b(jan|feb|mar|apr|may|jun|jul|aug|sep|oct|nov|dec)\b/i.test(x.text);
    }).slice(0, 200);
    return arr;
  });

  console.log(JSON.stringify(summary, null, 2));
  await browser.close();
})();
