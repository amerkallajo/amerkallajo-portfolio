import { test, expect } from '@playwright/test';

const lab = '/portfolio/animation-lab/';
const variants = ['a', 'b', 'c'];
const viewports = {
  desktop: { width: 1440, height: 900 },
  mobile: { width: 390, height: 844 },
};

const artwork = page => page.locator('.lab-artwork');
const field = page => page.locator('.lab-field');
const frame = page => field(page).evaluate(node => {
  const canvas = node.querySelector('canvas');
  return canvas ? canvas.toDataURL() : node.style.getPropertyValue('--window-reveal');
});

for (const [size, viewport] of Object.entries(viewports)) {
  test.describe(size, () => {
    test.use({ viewport, isMobile: size === 'mobile', hasTouch: size === 'mobile' });

    for (const variant of variants) {
      test(`variant ${variant} moves once in the production Hero`, async ({ page }) => {
        const response = await page.goto(`${lab}?variant=${variant}`);
        expect(response.status()).toBe(200);
        expect(await response.text()).toContain('name="robots" content="noindex,nofollow"');
        await expect(page.locator('meta[name=robots]')).toHaveAttribute('content', 'noindex,nofollow');
        await expect(page.getByRole('heading', { level: 1 })).toBeVisible();
        const contact = page.locator('.folio-hero__actions a[href^="mailto:"]');
        await expect(contact).toBeVisible();
        await expect(contact).toHaveAttribute('href', /^mailto:[^?]+\?subject=.+/);
        await expect(artwork(page)).toHaveCount(1);
        await expect(artwork(page)).toHaveAttribute('data-variant', variant);
        const firstFrame = await frame(page);
        await field(page).scrollIntoViewIfNeeded();
        await expect(field(page)).toHaveAttribute('data-motion', 'playing');
        await expect(field(page)).toHaveAttribute('data-motion', 'settled', { timeout: 5000 });
        const finalFrame = await frame(page);
        expect(finalFrame).not.toBe(firstFrame);
        await page.waitForTimeout(140);
        expect(await frame(page)).toBe(finalFrame);

        const artBox = await field(page).boundingBox();
        const linkBox = await contact.boundingBox();
        const overlappingX = artBox.x < linkBox.x + linkBox.width && linkBox.x < artBox.x + artBox.width;
        const overlappingY = artBox.y < linkBox.y + linkBox.height && linkBox.y < artBox.y + artBox.height;
        expect(overlappingX && overlappingY).toBe(false);
        expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBe(viewport.width);
      });
    }

    test('reduced motion presents each final frame immediately', async ({ page }) => {
      await page.emulateMedia({ reducedMotion: 'reduce' });
      for (const variant of variants) {
        await page.goto(`${lab}?variant=${variant}`);
        await expect(field(page)).toHaveAttribute('data-motion', 'settled');
        if (variant === 'c') {
          expect(await frame(page)).toBe('1');
        } else {
          await expect(field(page).locator('canvas')).toHaveAttribute('data-ready', '');
        }
      }
    });
  });
}

test('Arabic, English and German keep the variant and return links', async ({ page }) => {
  await page.emulateMedia({ reducedMotion: 'reduce' });
  await page.goto(`${lab}?variant=b`);
  await expect(page.locator('html')).toHaveAttribute('dir', 'rtl');
  for (const [lang, text] of [['en', 'English'], ['de', 'Deutsch'], ['ar', 'العربية']]) {
    const link = page.getByRole('link', { name: text, exact: true });
    const path = lang === 'ar' ? lab : `/portfolio/${lang}/animation-lab/`;
    await expect(link).toHaveAttribute('href', `${path}?variant=b`);
    await link.click();
    await expect(page.locator('html')).toHaveAttribute('lang', lang);
    await expect(page.locator('html')).toHaveAttribute('dir', lang === 'ar' ? 'rtl' : 'ltr');
    await expect(artwork(page)).toHaveAttribute('data-variant', 'b');
    const home = lang === 'ar' ? '/' : `/portfolio/${lang}/`;
    await expect(page.locator('.folio-hero__actions .folio-inline')).toHaveAttribute('href', `${home}#selected-work`);
  }
});

test('the switcher preserves frame dimensions and opens every selection from the start', async ({ page }) => {
  await page.setViewportSize({ width: 1024, height: 900 });
  await page.goto(`${lab}?variant=a`);
  await expect(field(page)).toHaveAttribute('data-motion', 'settled');
  const box = await field(page).boundingBox();
  expect(box).not.toBeNull();
  for (const variant of ['b', 'c', 'a', 'a']) {
    await page.locator('.lab-picker a').getByText(variant.toUpperCase(), { exact: true }).click();
    await expect(page).toHaveURL(`${lab}?variant=${variant}`);
    await expect(artwork(page)).toHaveAttribute('data-variant', variant);
    await expect(field(page)).toHaveAttribute('data-motion', 'playing');
    // Selecting the same variant remounts the field without changing the URL.
    await expect.poll(() => field(page).boundingBox()).toEqual(box);
    await expect(field(page)).toHaveAttribute('data-motion', 'settled', { timeout: 5000 });
    expect(await field(page).boundingBox()).toEqual(box);
  }
});

test('fallback artwork appears with Canvas 2D unavailable', async ({ page }) => {
  await page.addInitScript(() => { HTMLCanvasElement.prototype.getContext = () => null; });
  for (const variant of ['a', 'b']) {
    await page.goto(`${lab}?variant=${variant}`);
    await expect(field(page)).toHaveAttribute('data-motion', 'static');
    await expect(field(page).locator('.lab-still')).toBeVisible();
  }
});

test('the homepage loads the interactive sculpture without requesting the lab', async ({ page }) => {
  const requests = [];
  page.on('request', request => requests.push(request.url()));
  await page.goto('/');
  await expect(page.locator('.folio-instrument .scene-stage canvas[data-ready]')).toBeVisible();
  await expect(page.locator('meta[name=robots]')).toHaveAttribute('content', /^index,follow/);
  expect(requests.some(url => /\/assets\/AnimationLab-/.test(url))).toBe(false);
});
