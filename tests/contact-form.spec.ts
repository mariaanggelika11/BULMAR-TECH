import { expect, test, type Page } from '@playwright/test';
import AxeBuilder from '@axe-core/playwright';

test.use({
  baseURL: process.env.PLAYWRIGHT_CONTACT_URL ?? 'http://localhost:3001',
});

const sample = {
  name: 'QA Visitor',
  email: 'qa@example.test',
  message:
    'A synthetic enquiry to check the contact form states. No real personal information.',
};

async function fillForm(page: Page) {
  await page.getByLabel('Your name').fill(sample.name);
  await page.getByLabel('Email address').fill(sample.email);
  await page.getByLabel('Product or topic').selectOption('autoid');
  await page.getByLabel('Your message', { exact: false }).fill(sample.message);
}

async function assertRetained(page: Page) {
  await expect(page.getByLabel('Your name')).toHaveValue(sample.name);
  await expect(page.getByLabel('Email address')).toHaveValue(sample.email);
  await expect(page.getByLabel('Product or topic')).toHaveValue('autoid');
  await expect(page.getByLabel('Your message', { exact: false })).toHaveValue(
    sample.message,
  );
  await expect(page.locator('main form').getByRole('status')).toHaveCount(0);
  await expect(
    page.getByRole('button', { name: 'Send message', exact: true }),
  ).toBeEnabled();
}

test.beforeEach(async ({ page }) => {
  // Every browser submission is intercepted. No SMTP server is started and no
  // test contacts an external email provider, even if a test misses its mock.
  await page.route('**/api/contact', (route) =>
    route.fulfill({
      status: 500,
      contentType: 'application/json',
      body: JSON.stringify({ status: 'failed' }),
    }),
  );
  await page.goto('/en/contact');
  await expect(page.locator('main form')).toBeVisible();
});

test('client validation blocks incomplete fields before any request', async ({
  page,
}) => {
  let requests = 0;
  await page.route('**/api/contact', (route) => {
    requests += 1;
    return route.abort();
  });
  await page.getByRole('button', { name: 'Send message', exact: true }).click();
  await expect(
    page.getByText('Enter a name between 2 and 100 characters.'),
  ).toBeVisible();
  await expect(
    page.getByText('Enter a valid email address (up to 254 characters).'),
  ).toBeVisible();
  await expect(
    page.getByText('Write between 20 and 5,000 characters.'),
  ).toBeVisible();
  await expect(page.getByLabel('Your name')).toHaveAttribute(
    'aria-invalid',
    'true',
  );
  expect(requests).toBe(0);
  const results = await new AxeBuilder({ page })
    .withTags(['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa'])
    .analyze();
  expect(results.violations).toEqual([]);
});

test('loading disables repeated submissions and only accepted SMTP state clears inputs', async ({
  page,
}) => {
  let requests = 0;
  let releaseResponse: () => void = () => {};
  const responseGate = new Promise<void>((resolve) => {
    releaseResponse = resolve;
  });
  await page.route('**/api/contact', async (route) => {
    requests += 1;
    expect(route.request().postDataJSON()).toMatchObject({
      ...sample,
      product: 'autoid',
      website: '',
    });
    await responseGate;
    await route.fulfill({
      status: 202,
      contentType: 'application/json',
      body: JSON.stringify({ status: 'accepted' }),
    });
  });
  await fillForm(page);
  await page.getByRole('button', { name: 'Send message', exact: true }).click();
  await expect(
    page.getByRole('button', { name: 'Sending…', exact: true }),
  ).toBeDisabled();
  await expect(
    page.getByLabel('Your message', { exact: false }),
  ).toBeDisabled();
  await page.keyboard.press('Enter');
  await page.keyboard.press('Enter');
  expect(requests).toBe(1);
  await expect(page.locator('main form').getByRole('status')).toHaveCount(0);
  releaseResponse();
  await expect(page.locator('main form').getByRole('status')).toContainText(
    'accepted by our email service',
  );
  await expect(page.locator('main form').getByRole('status')).toContainText(
    'Inbox delivery is not guaranteed',
  );
  await expect(page.getByLabel('Your name')).toHaveValue('');
  await expect(page.getByLabel('Your message', { exact: false })).toHaveValue(
    '',
  );
});

for (const scenario of [
  { status: 500, body: 'failed', text: 'We couldn’t confirm delivery.' },
  { status: 429, body: 'limited', text: 'Too many requests.' },
  {
    status: 503,
    body: 'unavailable',
    text: 'Messaging is currently unavailable.',
  },
  {
    status: 400,
    body: 'invalid',
    text: 'Please check the highlighted fields.',
  },
  { status: 202, body: 'failed', text: 'We couldn’t confirm delivery.' },
]) {
  test(`HTTP ${scenario.status} / ${scenario.body} shows an honest result and retains the message`, async ({
    page,
  }) => {
    await page.route('**/api/contact', (route) =>
      route.fulfill({
        status: scenario.status,
        contentType: 'application/json',
        body: JSON.stringify({ status: scenario.body }),
      }),
    );
    await fillForm(page);
    await page
      .getByRole('button', { name: 'Send message', exact: true })
      .click();
    await expect(page.locator('main form').getByRole('alert')).toContainText(
      scenario.text,
    );
    await assertRetained(page);
  });
}

test('a network timeout retains inputs without a false success or automatic retry', async ({
  page,
}) => {
  let requests = 0;
  await page.route('**/api/contact', (route) => {
    requests += 1;
    return route.abort('timedout');
  });
  await fillForm(page);
  await page.getByRole('button', { name: 'Send message', exact: true }).click();
  await expect(page.locator('main form').getByRole('alert')).toContainText(
    'We couldn’t confirm delivery.',
  );
  await assertRetained(page);
  expect(requests).toBe(1);
});

test('the 40-second client timeout aborts a pending submission without retrying', async ({
  page,
}) => {
  let requests = 0;
  let releaseRequest: () => void = () => {};
  const requestGate = new Promise<void>((resolve) => {
    releaseRequest = resolve;
  });
  await page.clock.install();
  await page.route('**/api/contact', async (route) => {
    requests += 1;
    await requestGate;
    await route.abort('timedout').catch(() => {});
  });
  await fillForm(page);
  await page.getByRole('button', { name: 'Send message', exact: true }).click();
  await expect(
    page.getByRole('button', { name: 'Sending…', exact: true }),
  ).toBeDisabled();
  await page.clock.fastForward(40_001);
  await expect(page.locator('main form').getByRole('alert')).toContainText(
    'your message may already have been accepted',
  );
  await assertRetained(page);
  releaseRequest();
  expect(requests).toBe(1);
});

test('contact product links preselect the intended topic', async ({ page }) => {
  await page.goto('/en/contact?product=sainora');
  await expect(page.getByLabel('Product or topic')).toHaveValue('sainora');
  await page.goto('/en/contact?product=unknown-product');
  await expect(page.getByLabel('Product or topic')).toHaveValue('general');
});
