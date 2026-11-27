import { expect, test } from '@playwright/test';
import AxeBuilder from '@axe-core/playwright';
import { mkdir } from 'node:fs/promises';

const catalogue = [
  {
    slug: 'mirth-connect',
    name: 'Mirth Connect',
    url: 'https://connect.bulmar.tech/',
  },
  {
    slug: 'plan-your-wedding',
    name: 'Plan Your Wedding',
    url: 'https://planyourwedding.bulmar.tech/',
  },
  {
    slug: 'scan-driver-license',
    name: 'Scan Driver License',
    url: 'https://scandriverlicense.bulmar.tech/',
  },
  { slug: 'autoid', name: 'AutoID', url: 'https://autoid.bulmar.tech/' },
  {
    slug: 'dana-keluarga',
    name: 'Dana Keluarga',
    url: 'https://danakeluarga.bulmar.tech/',
  },
  { slug: 'sainora', name: 'Sainora', url: 'https://sainora.bulmar.tech/' },
] as const;

test('the root redirects deterministically to English', async ({ page }) => {
  await page.goto('/');
  await expect(page).toHaveURL(/\/en\/?$/);
  await expect(page.locator('html')).toHaveAttribute('lang', 'en');
});

for (const locale of ['en', 'id'] as const) {
  for (const product of catalogue) {
    test(`${locale}: ${product.name} has a complete detail page and its correct application URL`, async ({
      page,
    }) => {
      const response = await page.goto(`/${locale}/products/${product.slug}`);
      expect(response?.status()).toBe(200);
      await expect(page.locator('html')).toHaveAttribute('lang', locale);
      await expect(page.getByRole('heading', { level: 1 })).toContainText(
        product.name,
      );
      const appLink = page.locator(`main a[href="${product.url}"]`).first();
      await expect(appLink).toBeVisible();
      await expect(appLink).toHaveAttribute('target', '_blank');
      await expect(appLink).toHaveAttribute('rel', /noopener/);
      await expect(page.locator('main')).not.toBeEmpty();
      expect(await page.locator('main').innerText()).not.toMatch(
        /lorem ipsum|coming soon placeholder/i,
      );
      const questions = page.locator('.faq-list').getByRole('button');
      await questions.first().focus();
      await page.keyboard.press('Space');
      await expect(questions.first()).toHaveAttribute('aria-expanded', 'true');
      await page.keyboard.press('ArrowDown');
      await expect(questions.nth(1)).toBeFocused();
      await page.keyboard.press('Enter');
      await expect(questions.nth(1)).toHaveAttribute('aria-expanded', 'true');
      await expect(questions.first()).toHaveAttribute('aria-expanded', 'false');
    });
  }
}

test('the product catalogue links to all six local detail pages', async ({
  page,
}) => {
  await page.goto('/en/products');
  for (const product of catalogue) {
    await expect(
      page.locator(`main a[href="/en/products/${product.slug}"]`).first(),
    ).toBeVisible();
  }
});

test('catalogue filters show the relevant products and update the announced count', async ({
  page,
}) => {
  await page.goto('/en/products');
  for (const group of [
    { name: 'Systems & projects', products: ['Mirth Connect', 'Sainora'] },
    {
      name: 'Life & planning',
      products: ['Plan Your Wedding', 'Dana Keluarga'],
    },
    {
      name: 'Document processing',
      products: ['Scan Driver License', 'AutoID'],
    },
  ]) {
    const filter = page.getByRole('button', { name: group.name, exact: true });
    await filter.click();
    await expect(filter).toHaveAttribute('aria-pressed', 'true');
    await expect(page.locator('.catalog-count')).toHaveText('02 products');
    await expect(page.locator('.catalog-product')).toHaveCount(2);
    await expect(
      page.locator('.catalog-grid').getByRole('heading', { level: 2 }),
    ).toHaveText(group.products);
  }
  await page.getByRole('button', { name: 'All products', exact: true }).click();
  await expect(page.locator('.catalog-count')).toHaveText('06 products');
  await expect(page.locator('.catalog-product')).toHaveCount(6);
});

test('switching language preserves the selected product page', async ({
  page,
}) => {
  await page.goto('/en/products/autoid');
  await page
    .locator('header')
    .getByRole('link', { name: /Bahasa Indonesia/ })
    .click();
  await expect(page).toHaveURL(/\/id\/products\/autoid\/?$/);
  await expect(page.locator('html')).toHaveAttribute('lang', 'id');
  await expect(page.getByRole('heading', { level: 1 })).toContainText('AutoID');
  await page
    .locator('header')
    .getByRole('link', { name: /English/ })
    .click();
  await expect(page).toHaveURL(/\/en\/products\/autoid\/?$/);
});

test('the product index supports clicking and keyboard selection', async ({
  page,
}) => {
  await page.setViewportSize({ width: 1440, height: 1000 });
  await page.goto('/en');
  const index = page.getByRole('tablist', { name: 'Product index' });
  await expect(index).toBeVisible();
  const autoid = index.getByRole('tab', { name: /AutoID/ });
  await autoid.click();
  await expect(autoid).toHaveAttribute('aria-selected', 'true');
  const panel = page.getByRole('tabpanel');
  await expect(panel).toContainText('AutoID');
  await expect(panel.locator('a[href="/en/products/autoid"]')).toBeVisible();
  await autoid.focus();
  await page.keyboard.press('Home');
  await page.keyboard.press('Enter');
  await expect(index.getByRole('tab').first()).toHaveAttribute(
    'aria-selected',
    'true',
  );
  await page.keyboard.press('End');
  await page.keyboard.press('Enter');
  await expect(index.getByRole('tab').last()).toHaveAttribute(
    'aria-selected',
    'true',
  );
  await expect(panel).toContainText('Sainora');
});

test('mobile navigation opens, traps focus, and reaches the catalogue', async ({
  page,
}) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto('/en');
  const trigger = page.getByRole('button', { name: 'Open menu', exact: true });
  await trigger.click();
  const dialog = page.getByRole('dialog');
  await expect(dialog).toBeVisible();
  for (let step = 0; step < 10; step += 1) {
    await page.keyboard.press('Tab');
    expect(
      await dialog.evaluate((element) =>
        element.contains(document.activeElement),
      ),
    ).toBe(true);
  }
  await page.keyboard.press('Escape');
  await expect(dialog).not.toBeVisible();
  await expect(trigger).toBeFocused();
  await trigger.click();
  await dialog.getByRole('link', { name: 'Products', exact: true }).click();
  await expect(page).toHaveURL(/\/en\/products\/?$/);
  await expect(page.getByRole('dialog')).not.toBeVisible();
});

test('invalid locales and unknown product slugs return 404', async ({
  page,
}) => {
  for (const path of [
    '/fr/products',
    '/en/products/not-a-product',
    '/id/products/not-a-product',
  ]) {
    const response = await page.goto(path);
    expect(response?.status(), path).toBe(404);
  }
});

for (const slug of ['mirth-connect', 'scan-driver-license', 'sainora']) {
  test(`${slug} screenshots enlarge, close by keyboard, and load real image assets`, async ({
    page,
  }) => {
    await page.goto(`/en/products/${slug}`);
    const trigger = page
      .getByRole('button', { name: /Enlarge screenshot/ })
      .first();
    await trigger.click();
    const dialog = page.getByRole('dialog');
    await expect(dialog).toBeVisible();
    const image = dialog.getByRole('img');
    await expect(image).toBeVisible();
    await image.evaluate(async (element) => {
      const image = element as HTMLImageElement;
      await image.decode();
      if (!image.naturalWidth)
        throw new Error('The gallery image did not load');
    });
    const results = await new AxeBuilder({ page })
      .withTags(['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa'])
      .analyze();
    expect(results.violations).toEqual([]);
    await page.keyboard.press('Escape');
    await expect(dialog).not.toBeVisible();
    await expect(trigger).toBeFocused();
  });
}

test('Dana Keluarga download links open the official distribution page without offering an unverified APK', async ({
  page,
}) => {
  for (const locale of ['en', 'id']) {
    for (const path of [
      `/${locale}/downloads`,
      `/${locale}/downloads/dana-keluarga`,
      `/${locale}/products/dana-keluarga`,
    ]) {
      const response = await page.goto(path);
      expect(response?.status()).toBe(200);
      await expect(page.locator('a[href$=".apk"]')).toHaveCount(0);
      await expect(page.locator('a[download]')).toHaveCount(0);
      const downloadLink = page
        .locator('main a[href="https://getdanakeluarga.bulmar.tech/"]')
        .first();
      await expect(downloadLink).toBeVisible();
      await expect(downloadLink).toHaveAttribute('target', '_blank');
      await expect(downloadLink).toHaveAttribute('rel', /noopener/);
      await expect(downloadLink).toHaveAttribute('rel', /noreferrer/);
      await expect(
        page
          .locator('main a[href="https://danakeluarga.bulmar.tech/"]')
          .first(),
      ).toBeVisible();
    }
  }
});

test('contact offers the official WhatsApp number while the email form remains disabled', async ({
  page,
  request,
}) => {
  for (const locale of ['en', 'id']) {
    await page.goto(`/${locale}/contact`);
    await expect(page.locator('main form')).toHaveCount(0);
    await expect(page.locator('main input[type="email"]')).toHaveCount(0);
    const whatsapp = page
      .locator('main a[href="https://wa.me/6283191087290"]')
      .first();
    await expect(whatsapp).toBeVisible();
    await expect(whatsapp).toContainText('083191087290');
    await expect(whatsapp).toHaveAccessibleName(/WhatsApp/);
    await expect(whatsapp).toHaveAttribute('target', '_blank');
    await expect(whatsapp).toHaveAttribute('rel', /noopener/);
    await expect(whatsapp).toHaveAttribute('rel', /noreferrer/);
  }
  const result = await request.post('/api/contact', {
    headers: { Origin: 'https://bulmar.tech' },
    data: {
      name: 'QA Visitor',
      email: 'qa@example.com',
      product: 'general',
      message: 'A sample message to verify the unavailable state.',
      website: '',
    },
  });
  expect(result.status()).toBe(503);
  expect(await result.json()).toMatchObject({ status: 'unavailable' });
});

test('all published company pages are available in both languages', async ({
  page,
}) => {
  for (const locale of ['en', 'id']) {
    for (const route of ['about', 'contact', 'privacy', 'terms']) {
      const response = await page.goto(`/${locale}/${route}`);
      expect(response?.status(), `${locale}/${route}`).toBe(200);
      await expect(page.getByRole('heading', { level: 1 })).toBeVisible();
      await expect(page.locator('html')).toHaveAttribute('lang', locale);
    }
  }
});

for (const width of [360, 390, 768, 1024, 1440]) {
  test(`layout has no horizontal overflow at ${width}px`, async ({ page }) => {
    await page.setViewportSize({ width, height: width < 768 ? 844 : 1000 });
    for (const locale of ['en', 'id']) {
      for (const [name, path] of [
        ['home', `/${locale}`],
        ['products', `/${locale}/products`],
        ['product', `/${locale}/products/mirth-connect`],
      ]) {
        await page.goto(path);
        await page.evaluate(() => document.fonts.ready);
        const dimensions = await page.evaluate(() => ({
          viewport: document.documentElement.clientWidth,
          document: document.documentElement.scrollWidth,
        }));
        expect(
          dimensions.document,
          `${path} at ${width}px`,
        ).toBeLessThanOrEqual(dimensions.viewport + 1);
        await expect(page.getByRole('heading', { level: 1 })).toBeVisible();
        if (width === 390 || width === 1440) {
          await mkdir('test-results/visual', { recursive: true });
          await page.locator('img').evaluateAll(async (images) => {
            await Promise.all(
              images.map(async (image) => {
                if (!(image instanceof HTMLImageElement)) return;
                image.loading = 'eager';
                await image.decode().catch(() => {});
              }),
            );
          });
          await page.evaluate(async () => {
            for (
              let top = 0;
              top < document.documentElement.scrollHeight;
              top += window.innerHeight
            ) {
              window.scrollTo(0, top);
              await new Promise<void>((resolve) =>
                requestAnimationFrame(() => resolve()),
              );
            }
            window.scrollTo(0, 0);
            await new Promise<void>((resolve) =>
              requestAnimationFrame(() => resolve()),
            );
          });
          await page.screenshot({
            path: `test-results/visual/${locale === 'en' ? '' : 'id-'}${name}-${width}.png`,
            fullPage: true,
            animations: 'disabled',
          });
        }
      }
    }
  });
}

for (const width of [390, 1440]) {
  test(`representative pages pass automated accessibility checks at ${width}px`, async ({
    page,
  }) => {
    await page.setViewportSize({ width, height: 1000 });
    for (const path of [
      '/en',
      '/en/products',
      '/id/products/scan-driver-license',
      '/en/contact',
    ]) {
      await page.goto(path);
      const results = await new AxeBuilder({ page })
        .withTags(['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa'])
        .analyze();
      expect(
        results.violations,
        `${path}: ${JSON.stringify(results.violations.map(({ id, impact, nodes }) => ({ id, impact, targets: nodes.map((n) => n.target) })))}`,
      ).toEqual([]);
    }
  });
}
