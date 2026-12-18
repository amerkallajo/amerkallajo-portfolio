import { expect, test } from '@playwright/test';

// Keep the full canvas in the browser. A blank frame has a fingerprint of zero.
const frame = canvas => canvas.evaluate(surface => {
  const sample = document.createElement('canvas');
  sample.width = 240;
  sample.height = 144;
  const ctx = sample.getContext('2d');
  ctx.drawImage(surface, 0, 0, sample.width, sample.height);
  const pixels = ctx.getImageData(0, 0, sample.width, sample.height);
  return new Uint32Array(pixels.data.buffer).reduce((hash, pixel) => Math.imul(hash, 31) ^ pixel, 0);
});

async function expectRain(canvas) {
  await expect(canvas).toHaveAttribute('data-motion', 'playing');
  await expect.poll(() => frame(canvas)).not.toBe(0);
  const start = await frame(canvas);
  await expect.poll(() => frame(canvas)).not.toBe(start);
}

test('rain follows the sections and shares playback with the hero', async ({ page }) => {
  await page.goto('/portfolio/en/');
  const rain = page.locator('canvas.section-rain');
  const control = page.locator('.rain-playback');
  await expect(rain).toHaveAttribute('aria-hidden', 'true');
  await expect(rain).toHaveCSS('pointer-events', 'none');
  const themes = await page.locator('[data-rain]').evaluateAll(nodes => nodes.map(n => n.dataset.rain));
  expect(themes).toEqual(expect.arrayContaining([
    'work', 'demos', 'software', 'design', 'index', 'services', 'about', 'api', 'contact',
  ]));

  await page.locator('#selected-work').evaluate(el => el.scrollIntoView({ behavior: 'instant' }));
  await expect(control).toBeInViewport();
  await expectRain(rain);
  const scrollY = await page.evaluate(() => window.scrollY);
  await control.press('Space');
  await expect(rain).toHaveAttribute('data-motion', 'paused');
  const paused = await frame(rain);
  await page.waitForTimeout(200);
  expect(await page.evaluate(() => window.scrollY)).toBe(scrollY);
  expect(await frame(rain)).toBe(paused);

  await page.evaluate(() => window.scrollTo({ top: 0, behavior: 'instant' }));
  const hero = page.locator('.hero-playback');
  await expect(hero).toHaveAccessibleName('Play motion');
  await hero.click();
  await page.locator('#contact').evaluate(el => el.scrollIntoView({ behavior: 'instant' }));
  await expect(control).toHaveAccessibleName('Pause motion');
  await expectRain(rain);
});

test('mobile gallery and case study honor reduced motion on direct entry', async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await page.emulateMedia({ reducedMotion: 'reduce' });
  for (const [url, label] of [
    ['/product/', 'تشغيل الحركة'],
    ['/portfolio/de/case-studies/victory-garden/', 'Animation abspielen'],
  ]) {
    await page.goto(url);
    const rain = page.locator('canvas.section-rain');
    const control = page.locator('.rain-playback');
    await expect(rain).toHaveAttribute('data-motion', 'paused');
    await expect(control).toHaveAccessibleName(label);
    await control.click();
    await expectRain(rain);
    await control.click();
  }
});
