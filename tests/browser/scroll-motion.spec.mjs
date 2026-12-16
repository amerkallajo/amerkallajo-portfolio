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
  test(`scroll moves the art and reveals the projects and photos at ${width}px`, async ({ page }) => {
    await page.setViewportSize({ width, height: 844 });
    await page.goto(path);
    const plate = page.locator('.folio-plate').first();
    await expect(plate).toHaveAttribute('data-entered', 'false');
    const orbit = page.locator('.scene-orbit');
    const before = await orbit.evaluate(el => getComputedStyle(el).transform);
    await page.evaluate(() => window.scrollTo({ top: 320, behavior: 'instant' }));
    await expect(orbit).not.toHaveCSS('transform', before);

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
    await expect(orbit).toHaveCSS('transform', before);
  });
}
