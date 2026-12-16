import { test, expect } from '@playwright/test';

const lab = '/portfolio/animation-lab-v2/';
const variants = ['a', 'b', 'c'];
const viewports = {
  desktop: { width: 1440, height: 900 },
  mobile: { width: 390, height: 844 },
};
const labChunks = /\/assets\/(?:AnimationLabV2|LabArtworkV2|coralGrowth|liquidChrome)-/;

const artwork = page => page.locator('.lab2-artwork');
const stage = page => page.locator('.lab2-stage');
const frame = page => page.locator('.lab2-stage canvas').evaluate(canvas => canvas.toDataURL());

// The software renderer can finish a reveal while the test waits for layout.
// Sample each scene at the start and end using the same controlled clock.
async function holdClock(page) {
  const start = new Date('2026-01-01T00:00:00Z');
  await page.clock.install({ time: start });
  await page.clock.pauseAt(new Date(start.getTime() + 1000));
}

async function finishReveal(page) {
  await page.clock.fastForward(16);
  await page.clock.fastForward(5000);
  await page.clock.resume();
}

for (const [size, viewport] of Object.entries(viewports)) {
  test.describe(size, () => {
    test.use({ viewport, isMobile: size === 'mobile', hasTouch: size === 'mobile' });

    for (const variant of variants) {
      test(`variant ${variant} plays once in the production Hero and holds its last frame`, async ({ page }) => {
        await holdClock(page);
        const response = await page.goto(`${lab}?variant=${variant}`);
        expect(response.status()).toBe(200);
        expect(await response.text()).toContain('name="robots" content="noindex,nofollow"');
        await expect(page.locator('meta[name=robots]')).toHaveAttribute('content', 'noindex,nofollow');
        await expect(page.getByRole('heading', { level: 1 })).toBeVisible();
        const contact = page.locator('.folio-hero__actions a[href^="mailto:"]');
        await expect(contact).toBeVisible();
        await expect(artwork(page)).toHaveCount(1);
        await expect(artwork(page)).toHaveAttribute('data-variant', variant);

        await stage(page).scrollIntoViewIfNeeded();
        await expect(stage(page)).toHaveAttribute('data-motion', 'playing', { timeout: 10000 });
        const early = await frame(page);
        await finishReveal(page);
        await expect(stage(page)).toHaveAttribute('data-motion', 'settled', { timeout: 10000 });
        const last = await frame(page);
        expect(last).not.toBe(early);
        await page.waitForTimeout(300);
        expect(await frame(page)).toBe(last);

        const artBox = await page.locator('.lab2-field').boundingBox();
        const linkBox = await contact.boundingBox();
        const overlappingX = artBox.x < linkBox.x + linkBox.width && linkBox.x < artBox.x + artBox.width;
        const overlappingY = artBox.y < linkBox.y + linkBox.height && linkBox.y < artBox.y + artBox.height;
        expect(overlappingX && overlappingY).toBe(false);
        expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBe(viewport.width);
      });
    }

    test('reduced motion draws each final frame straight away', async ({ page }) => {
      await page.emulateMedia({ reducedMotion: 'reduce' });
      for (const variant of variants) {
        await page.goto(`${lab}?variant=${variant}`);
        await expect(stage(page)).toHaveAttribute('data-motion', 'settled', { timeout: 8000 });
        await expect(stage(page).locator('canvas')).toHaveAttribute('data-ready', '');
      }
    });
  });
}

test('Arabic, English and German keep the variant, direction and return links', async ({ page }) => {
  await page.emulateMedia({ reducedMotion: 'reduce' });
  await page.goto(`${lab}?variant=c`);
  await expect(page.locator('html')).toHaveAttribute('dir', 'rtl');
  await expect(page).toHaveTitle(/مختبر الحركة ٢/);
  for (const [lang, text] of [['en', 'English'], ['de', 'Deutsch'], ['ar', 'العربية']]) {
    const link = page.getByRole('link', { name: text, exact: true });
    const path = lang === 'ar' ? lab : `/portfolio/${lang}/animation-lab-v2/`;
    await expect(link).toHaveAttribute('href', `${path}?variant=c`);
    await link.click();
    await expect(page.locator('html')).toHaveAttribute('lang', lang);
    await expect(page.locator('html')).toHaveAttribute('dir', lang === 'ar' ? 'rtl' : 'ltr');
    await expect(artwork(page)).toHaveAttribute('data-variant', 'c');
    const home = lang === 'ar' ? '/' : `/portfolio/${lang}/`;
    await expect(page.locator('.folio-hero__actions .folio-inline')).toHaveAttribute('href', `${home}#selected-work`);
  }
});

test('the switcher keeps the frame size and restarts every selection from the beginning', async ({ page }) => {
  test.setTimeout(60_000);
  await page.setViewportSize({ width: 1024, height: 900 });
  await holdClock(page);
  await page.goto(`${lab}?variant=a`);
  await expect(stage(page)).toHaveAttribute('data-motion', 'playing', { timeout: 10000 });
  await finishReveal(page);
  await expect(stage(page)).toHaveAttribute('data-motion', 'settled', { timeout: 10000 });
  const box = await page.locator('.lab2-field').boundingBox();
  expect(box).not.toBeNull();
  for (const variant of ['b', 'c', 'a', 'a']) {
    await page.clock.pauseAt(new Date(await page.evaluate(() => Date.now()) + 1000));
    await page.locator('.lab-picker a').getByText(variant.toUpperCase(), { exact: true }).click();
    await expect(page).toHaveURL(`${lab}?variant=${variant}`);
    await expect(artwork(page)).toHaveAttribute('data-variant', variant);
    await expect(stage(page)).toHaveAttribute('data-motion', 'playing', { timeout: 10000 });
    // Selecting the same variant remounts the field without changing the URL.
    await expect.poll(() => page.locator('.lab2-field').boundingBox()).toEqual(box);
    await finishReveal(page);
    await expect(stage(page)).toHaveAttribute('data-motion', 'settled', { timeout: 10000 });
    expect(await page.locator('.lab2-field').boundingBox()).toEqual(box);
    await expect(page.locator('.lab2-stage canvas')).toHaveCount(1);
  }
});

test('a still of the final frame appears when WebGL is unavailable', async ({ page }) => {
  await page.addInitScript(() => {
    const original = HTMLCanvasElement.prototype.getContext;
    HTMLCanvasElement.prototype.getContext = function getContext(type, ...rest) {
      return /webgl/.test(type) ? null : original.call(this, type, ...rest);
    };
  });
  for (const variant of variants) {
    await page.goto(`${lab}?variant=${variant}`);
    const still = page.locator('.lab2-still');
    await expect(still).toBeVisible();
    await expect(still).toHaveAttribute('src', `/animation-lab-v2/${variant}.webp`);
    await expect.poll(() => still.evaluate(image => (image.complete ? image.naturalWidth : 0))).toBeGreaterThan(0);
  }
});

test('the homepage and the first lab load their own scenes without the rest of the new lab', async ({ page }) => {
  const requests = [];
  page.on('request', request => requests.push(request.url()));
  await page.goto('/');
  await expect(page.locator('.folio-instrument .scene-stage canvas[data-ready]')).toBeVisible();
  await expect(page.locator('meta[name=robots]')).toHaveAttribute('content', /^index,follow/);
  await page.goto('/portfolio/animation-lab/?variant=a');
  await expect(page.locator('.lab-artwork')).toBeVisible();
  expect(requests.filter(url => labChunks.test(url))).toEqual([]);
});

test('the new lab stays out of the sitemap', async ({ request }) => {
  const sitemap = await (await request.get('/sitemap.xml')).text();
  expect(sitemap).not.toContain('animation-lab');
});
