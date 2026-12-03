import { expect, test, type Page } from '@playwright/test';

type Event = [string, string, Record<string, string>];
type InstrumentedWindow = Window & { analyticsEvents: Event[] };

async function openPage(page: Page, path: string) {
  await page.goto(path);
  await expect(page.locator('#root')).toHaveAttribute('data-interactive', 'true');
}

test.beforeEach(async ({ page }) => {
  await page.addInitScript(() => {
    const instrumented = window as InstrumentedWindow;
    instrumented.analyticsEvents = [];
    window.gtag = (...args) => instrumented.analyticsEvents.push(args);
  });
  await page.route('**/.netlify/functions/send-email', route => route.abort());
  await page.route('**/api/partner-registration', route => route.abort());
});

async function events(page: Page, name?: string) {
  return page.evaluate(eventName => (window as InstrumentedWindow).analyticsEvents
    .filter(([, event]) => !eventName || event === eventName), name);
}

test('loan enquiry validates mobile numbers, retries failures and tracks success once', async ({ page }) => {
  let attempts = 0;
  await page.route('**/.netlify/functions/send-email', async route => {
    attempts++;
    expect(route.request().method()).toBe('POST');
    expect(route.request().postDataJSON()).toMatchObject({ phone: '9876543210', amount: '100000' });
    await route.fulfill({ status: attempts === 1 ? 500 : 200, json: { success: attempts > 1 } });
  });
  await openPage(page, '/contact');
  const form = page.locator('main form');
  await form.getByLabel(/full name/i).fill('Sample Applicant');
  await form.getByLabel(/indian mobile/i).fill('5876543210');
  await form.getByLabel(/email address/i).fill('sample@example.test');
  await form.getByLabel(/loan type/i).selectOption('business');
  await form.getByLabel(/loan amount/i).fill('100000');
  await form.getByLabel('Message').fill('Synthetic enquiry');
  const submit = form.getByRole('button', { name: 'Submit Application' });
  await submit.click();
  await expect(form.getByLabel(/indian mobile/i)).toBeFocused();
  await expect(form.getByLabel(/indian mobile/i)).toHaveAttribute('aria-invalid', 'true');
  expect(attempts).toBe(0);

  await form.getByLabel(/indian mobile/i).fill('+91 (98765) 43210');
  await submit.click();
  await expect(form.getByRole('alert')).toContainText('Message failed');
  expect(await events(page, 'generate_lead')).toEqual([]);
  await submit.click();
  await expect(page.getByText('Your loan enquiry has been received.', { exact: false })).toBeVisible();
  expect(attempts).toBe(2);
  expect(await events(page, 'generate_lead')).toEqual([
    ['event', 'generate_lead', { loan_type: 'business', form_name: 'loan_enquiry' }],
  ]);
});

test('analytics unavailability leaves loan submission working', async ({ page }) => {
  await page.route('**/.netlify/functions/send-email', route => route.fulfill({ json: { success: true } }));
  await openPage(page, '/');
  await page.evaluate(() => { window.gtag = () => { throw new Error('Analytics unavailable'); }; });
  const form = page.locator('main form');
  await form.getByLabel(/full name/i).fill('Sample Applicant');
  await form.getByLabel(/indian mobile/i).fill('09876543210');
  await form.getByLabel(/email address/i).fill('sample@example.test');
  await form.getByRole('button', { name: 'Submit Application' }).click();
  await expect(page.getByText('Your loan enquiry has been received.', { exact: false })).toBeVisible();
});

test('partner registration validates and normalizes Indian mobile numbers', async ({ page }) => {
  let attempts = 0;
  await page.route('**/api/partner-registration', async route => {
    attempts++;
    expect(route.request().method()).toBe('POST');
    expect(route.request().postDataJSON()).toMatchObject({
      fullName: 'Sample Partner', email: 'partner@example.test', phone: '9876543210', city: 'Thane', message: '',
    });
    await route.fulfill(attempts === 1
      ? { status: 503, json: { success: false, code: 'unavailable' } }
      : { json: { success: true, duplicate: false } });
  });
  await openPage(page, '/partner-signup');
  const form = page.locator('main form');
  await form.getByLabel(/full name/i).fill('Sample Partner');
  await form.getByLabel(/email address/i).fill('partner@example.test');
  await form.getByLabel(/phone number/i).fill('1234567890');
  await form.getByLabel('City').fill('Thane');
  const submit = form.getByRole('button', { name: 'Submit Application' });
  await submit.click();
  await expect(form.getByLabel(/phone number/i)).toHaveAttribute('aria-invalid', 'true');
  expect(attempts).toBe(0);

  await form.getByLabel(/phone number/i).fill('91 98765-43210');
  await submit.click();
  await expect(page.getByRole('alert')).toContainText('Failed to send message');
  expect(await events(page, 'partner_signup')).toEqual([]);
  await submit.click();
  await expect(page.getByRole('status')).toContainText('Thank you for joining');
  expect(attempts).toBe(2);
  expect(await events(page, 'partner_signup')).toEqual([
    ['event', 'partner_signup', { form_name: 'partner_signup' }],
  ]);
});

test('EMI calculator calculates fees, GST and amortization and exports a PDF', async ({ page }) => {
  await openPage(page, '/emi-calculator');
  const exportButton = page.getByRole('button', { name: 'Export PDF Summary' });
  await expect(exportButton).toBeDisabled();
  await page.getByRole('textbox', { name: 'Loan amount in rupees' }).fill('120000');
  await page.getByRole('spinbutton', { name: 'Annual interest rate in percent' }).fill('12');
  await page.getByRole('spinbutton', { name: 'Loan tenure in years' }).fill('1');
  await page.getByRole('spinbutton', { name: 'Processing fee in percent' }).fill('2');
  await expect(page.getByText('₹10,662', { exact: true })).toBeVisible();
  await expect(page.getByText('₹2,400', { exact: true }).first()).toBeVisible();
  await expect(page.getByText('₹432', { exact: true }).first()).toBeVisible();
  await expect(page.getByText('₹1,30,774', { exact: true })).toBeVisible();
  const rows = page.getByRole('table').locator('tbody tr');
  await expect(rows).toHaveCount(12);
  await expect(rows.first().getByRole('cell').nth(2)).toHaveText('₹1,200');
  await expect(rows.last().getByRole('cell').last()).toHaveText('₹0');
  await expect.poll(() => events(page, 'emi_calculation')).toEqual([
    ['event', 'emi_calculation', { calculator: 'standalone' }],
  ]);
  await page.getByRole('spinbutton', { name: 'Processing fee in percent' }).fill('3');
  const [download] = await Promise.all([page.waitForEvent('download'), exportButton.click()]);
  expect(download.suggestedFilename()).toBe('EMI-Amortization-Summary.pdf');
  expect(await download.failure()).toBeNull();
  const stream = await download.createReadStream();
  const chunks: Buffer[] = [];
  for await (const chunk of stream!) chunks.push(chunk);
  expect(Buffer.concat(chunks).subarray(0, 5).toString()).toBe('%PDF-');
  expect(await events(page, 'pdf_download')).toEqual([
    ['event', 'pdf_download', { calculator: 'emi', file_name: 'EMI-Amortization-Summary.pdf' }],
  ]);
  await page.getByRole('spinbutton', { name: 'Annual interest rate in percent' }).fill('26');
  await expect(exportButton).toBeDisabled();
  await expect(page.getByRole('table')).toHaveCount(0);
  expect(await events(page, 'emi_calculation')).toHaveLength(1);
});

test('embedded EMI tracks only after a real edit and handles a zero rate', async ({ page }) => {
  await openPage(page, '/business-loan');
  expect(await events(page)).toEqual([]);
  await page.getByLabel('Loan Amount (₹)', { exact: true }).first().fill('120000');
  await page.getByLabel('Interest Rate (% per annum)').fill('0');
  await page.getByLabel('Loan Tenure (Years)').fill('1');
  await expect(page.getByText('₹10,000', { exact: true })).toBeVisible();
  await expect.poll(() => events(page, 'emi_calculation')).toEqual([
    ['event', 'emi_calculation', { calculator: 'embedded' }],
  ]);
});

test('debt payoff checks failed repayment, calculates savings and deduplicates repeated clicks', async ({ page }) => {
  await openPage(page, '/debt-payoff');
  const calculate = page.getByRole('button', { name: 'Calculate Savings' });
  await calculate.click();
  await expect(page.getByRole('alert')).toContainText('Enter a positive outstanding balance');
  await page.getByLabel(/outstanding principal/i).fill('100000');
  await page.getByLabel(/interest rate/i).fill('12');
  await page.getByLabel(/monthly emi/i).fill('500');
  await calculate.click();
  await expect(page.getByRole('alert')).toContainText('do not repay');
  expect(await events(page)).toEqual([]);

  await page.getByLabel(/interest rate/i).fill('0');
  await page.getByLabel(/monthly emi/i).fill('10000');
  await page.getByLabel(/additional monthly/i).fill('5000');
  await page.getByLabel(/lump sum payment/i).fill('10000');
  await page.getByLabel('Lump Sum Frequency').selectOption('once');
  await calculate.click();
  await expect(page.getByText('4 months saved')).toBeVisible();
  await calculate.click();
  expect(await events(page, 'debt_payoff_calculation')).toEqual([
    ['event', 'debt_payoff_calculation', { calculator: 'debt_payoff' }],
  ]);
  await page.getByRole('button', { name: /optimised monthly repayment schedule/i }).click();
  const rows = page.getByRole('table').locator('tbody tr');
  await expect(rows).toHaveCount(6);
  await expect(rows.first().getByRole('cell').nth(1)).toHaveText('₹25,000');
  await expect(rows.last().getByRole('cell').last()).toHaveText('₹0');
});

test('debt payoff applies monthly interest to the reducing balance', async ({ page }) => {
  await openPage(page, '/debt-payoff');
  await page.getByLabel(/outstanding principal/i).fill('10000');
  await page.getByLabel(/interest rate/i).fill('12');
  await page.getByLabel(/monthly emi/i).fill('6000');
  await page.getByLabel(/additional monthly/i).fill('4000');
  await page.getByRole('button', { name: 'Calculate Savings' }).click();
  await expect(page.getByText('₹40', { exact: true })).toBeVisible();
  await page.getByRole('button', { name: /optimised monthly repayment schedule/i }).click();
  const rows = page.getByRole('table').locator('tbody tr');
  await expect(rows).toHaveCount(2);
  await expect(rows.first().getByRole('cell').nth(2)).toHaveText('₹100');
  await expect(rows.last().getByRole('cell').nth(2)).toHaveText('₹1');
});

test('desktop and mobile menus navigate and close', async ({ page }) => {
  await page.setViewportSize({ width: 1280, height: 900 });
  await openPage(page, '/');
  const nav = page.getByRole('navigation', { name: 'Main navigation' });
  const desktopLoans = nav.getByRole('button', { name: 'Loans' });
  await desktopLoans.click();
  await nav.getByRole('link', { name: 'Business Loan', exact: true }).click();
  await expect(page).toHaveURL(/\/business-loan$/);
  await expect(desktopLoans).toHaveAttribute('aria-expanded', 'false');
  await expect(page.locator('link[rel=canonical]')).toHaveAttribute('href', 'https://creditmax.in/business-loan');

  await page.setViewportSize({ width: 390, height: 844 });
  const menu = nav.getByRole('button', { name: 'Open navigation' });
  await menu.click();
  await page.locator('#mobile-navigation').getByRole('link', { name: 'Blog' }).click();
  await expect(page).toHaveURL(/\/blog$/);
  await expect(menu).toHaveAttribute('aria-expanded', 'false');
  await page.getByRole('button', { name: 'Business Loans', exact: true }).click();
  await expect(page.getByRole('button', { name: 'Business Loans', exact: true })).toHaveAttribute('aria-pressed', 'true');
  const article = page.getByRole('link', { name: /^Read article:/ }).first();
  const articlePath = await article.getAttribute('href');
  await article.click();
  expect(new URL(page.url()).pathname).toBe(articlePath);
  await expect(page.locator('h1')).toBeVisible();
});

test('all contact links keep their destinations and track exactly once', async ({ page }) => {
  await openPage(page, '/contact');
  await page.evaluate(() => document.addEventListener('click', event => event.preventDefault()));
  for (const [href, name] of [
    ['tel:+919987593277', 'phone_click'],
    ['mailto:info@creditmax.in', 'email_click'],
    ['https://wa.me/919324593277', 'whatsapp_click'],
  ]) {
    const links = page.locator(`a[href="${href}"]`);
    expect(await links.count()).toBe(name === 'whatsapp_click' ? 1 : 2);
    for (const link of await links.all()) await link.click();
    const tracked = await events(page, name);
    expect(tracked).toHaveLength(await links.count());
    for (const [, , parameters] of tracked) {
      expect(parameters).toEqual(name === 'whatsapp_click'
        ? { event_category: 'engagement', event_label: 'Floating Widget' }
        : { event_category: 'engagement', event_label: parameters.contact_location === 'header' ? 'Header' : 'Contact', contact_location: parameters.contact_location });
    }
  }
});

test('partner form handles ambiguous delivery and does not track confirmed duplicates again', async ({ page }) => {
  let attempts = 0;
  await page.route('**/api/partner-registration', async route => {
    attempts++;
    await route.fulfill(attempts === 1
      ? { status: 409, json: { success: false, code: 'delivery_uncertain' } }
      : { json: { success: true, duplicate: true } });
  });
  await openPage(page, '/partner-signup');
  const form = page.locator('main form');
  await form.getByLabel(/full name/i).fill('Sample Partner');
  await form.getByLabel(/email address/i).fill('partner@example.test');
  await form.getByLabel(/phone number/i).fill('9876543210');
  await form.getByLabel('City').fill('Thane');
  const submit = form.getByRole('button', { name: 'Submit Application' });

  await submit.click();
  await expect(page.getByRole('alert')).toContainText('Delivery could not be confirmed');
  expect(await events(page, 'partner_signup')).toEqual([]);
  await submit.click();
  await expect(page.getByRole('status')).toContainText('Thank you for joining');
  expect(await events(page, 'partner_signup')).toEqual([]);
});
