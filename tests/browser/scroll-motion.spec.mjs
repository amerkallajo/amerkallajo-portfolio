import { expect, test } from '@playwright/test';

// The page choreography must work independently of the WebGL renderer.
test.beforeEach(async ({ page }) => {
  await page.addInitScript(() => {
    const getContext = HTMLCanvasElement.prototype.getContext;
    HTMLCanvasElement.prototype.getContext = function(type, ...rest) {
      return type === 'webgl2' ? null : getContext.call(this, type, ...rest);
    };
  });
});

for (const [path, width] of [['/portfolio/en/', 1440], ['/', 390]]) {
  test(`scroll keeps the hero moving and reveals the projects and photos at ${width}px`, async ({ page }) => {
    await page.setViewportSize({ width, height: 844 });
    await page.goto(path);
    const plate = page.locator('.folio-plate').first();
    await expect(plate).toHaveAttribute('data-entered', 'false');
    const sky = page.locator('.hero-sky');
    await expect(sky).toHaveAttribute('data-motion', 'playing');
    await page.evaluate(() => window.scrollTo({ top: 320, behavior: 'instant' }));
    await expect.poll(() => page.locator('.folio-header').evaluate(el =>
      Number(el.style.getPropertyValue('--reading')))).toBeGreaterThan(0);
    await expect(sky).toBeInViewport();
    await expect(sky).toHaveAttribute('data-motion', 'playing');
    const frame = () => sky.locator('canvas').evaluate(canvas => canvas.toDataURL());
    const first = await frame();
    await expect.poll(async () => await frame() !== first).toBe(true);
    await expect(page.locator('.folio-hero[data-scroll], .folio-ribbon[data-scroll]')).toHaveCount(0);

    await plate.evaluate(el => el.scrollIntoView({ block: 'center', behavior: 'instant' }));
    await expect(plate).toHaveAttribute('data-entered', 'true');
    await expect(plate.locator('.folio-plate__browser')).toHaveCSS('animation-name', 'screen-in');
    const phone = plate.locator('.folio-plate__phone');
    const start = await phone.evaluate(el => getComputedStyle(el).translate);
    await page.evaluate(() => window.scrollBy({ top: 145, behavior: 'instant' }));
    await expect(phone).not.toHaveCSS('translate', start);

    const deck = page.locator('.folio-photography__plates');
    const spread = () => deck.evaluate(el =>
      Math.abs(el.firstElementChild.getBoundingClientRect().left - el.lastElementChild.getBoundingClientRect().left) / el.clientWidth);
    await deck.evaluate(el => window.scrollBy({ top: el.getBoundingClientRect().top - innerHeight + 60, behavior: 'instant' }));
    await expect.poll(spread).toBeLessThan(.25);
    await deck.evaluate(el => el.scrollIntoView({ block: 'center', behavior: 'instant' }));
    await expect.poll(spread).toBeGreaterThan(.6);

    await page.emulateMedia({ reducedMotion: 'reduce' });
    await expect(plate).not.toHaveAttribute('data-entered');
    await expect(phone).toHaveCSS('translate', 'none');
    await expect.poll(spread).toBeGreaterThan(.6);
    await page.evaluate(() => window.scrollTo({ top: 0, behavior: 'instant' }));
    await expect(sky).toHaveAttribute('data-motion', 'paused');
  });
}

for (const [path, width] of [['/portfolio/en/', 390], ['/portfolio/de/', 1440], ['/', 390]]) {
  test(`services loop independently of scroll on ${path} at ${width}px`, async ({ page }) => {
    await page.setViewportSize({ width, height: 844 });
    await page.goto(path);
    const track = page.locator('.folio-ribbon__track');
    await track.evaluate(el => el.scrollIntoView({ block: 'center', behavior: 'instant' }));
    await page.evaluate(() => document.fonts.ready);
    const offset = () => track.evaluate(el => new DOMMatrix(getComputedStyle(el).transform).m41);
    const start = await offset();
    await expect.poll(async () => Math.abs(await offset() - start)).toBeGreaterThan(5);

    // At half a cycle the track must have moved half of one copy, in either direction.
    const distance = await track.evaluate(el => {
      const [animation] = el.getAnimations();
      animation.pause();
      animation.currentTime = animation.effect.getTiming().duration / 2;
      return el.lastElementChild.getBoundingClientRect().left - el.firstElementChild.getBoundingClientRect().left;
    });
    expect(Math.abs(distance)).toBeGreaterThanOrEqual(width);
    await expect.poll(offset).toBeCloseTo(-distance / 2, 1);
    await page.evaluate(() => window.scrollBy({ top: 180, behavior: 'instant' }));
    await expect.poll(offset).toBeCloseTo(-distance / 2, 1);

    await page.emulateMedia({ reducedMotion: 'reduce' });
    await expect(track).toHaveCSS('animation-name', 'none');
    await expect(track.locator('.folio-ribbon__group:visible')).toHaveCount(1);
    expect(await track.evaluate(el => el.scrollWidth)).toBeLessThanOrEqual(width);
  });
}
