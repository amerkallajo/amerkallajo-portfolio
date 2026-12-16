import { expect, test } from '@playwright/test';

for (const [prefix, lang] of [['', 'ar'], ['/portfolio/en', 'en'], ['/portfolio/de', 'de']]) {
  test(`Demos and responsive previews in ${lang}`, async ({ page }) => {
    await page.setViewportSize({ width: 390, height: 844 });
    await page.goto(prefix + '/#demos');
    await expect(page.locator('#demos a')).toHaveCount(6);
    for (const id of ['afandi-group', 'taxi-fuel']) {
      await page.goto(prefix + '/case-studies/' + id + '/');
      const controls = page.locator('.preview__controls');
      await controls.locator('button').nth(1).click();
      await controls.locator('button[lang="ar"]').click();
      await expect(page.locator('.preview img')).toHaveAttribute('src', '/images/studio/' + id + '-ar-mobile.webp');
      await expect.poll(() => page.locator('.preview img').evaluate(img => img.naturalWidth)).toBeGreaterThan(0);
      await expect(page.locator('.folio-case__links a').first()).toHaveAttribute('href', /\?lang=ar$/);
      await controls.locator('button[lang="en"]').click();
      await expect(page.locator('.preview a')).toHaveAttribute('href', /\?lang=en$/);
      await expect(page.locator('.case-inquiry')).toHaveAttribute('href', /^mailto:amerkallajo123@gmail\.com\?subject=/);
    }
  });
}

test('A direct campaign link survives reload, keyboard navigation and a change of language', async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto('/portfolio/en/product/?collection=campaigns&image=103');
  await expect(page.locator('dialog figcaption')).toContainText('Premium Care');
  await page.keyboard.press('ArrowRight');
  const current = page.url();
  await expect(page.locator('dialog a')).toHaveAttribute('href', new RegExp(encodeURIComponent(current)));
  await page.reload();
  await expect(page.locator('dialog img')).toBeVisible();
  await page.keyboard.press('Escape');
  await expect(page.locator('dialog')).toHaveCount(0);
  await page.getByRole('button', { name: 'Contact sheet' }).click();
  await expect(page.locator('[data-compact=true] li')).toHaveCount(10);
  await page.locator('.folio-language[lang=de]').click();
  await expect(page.locator('main li button')).toHaveCount(10);
});
