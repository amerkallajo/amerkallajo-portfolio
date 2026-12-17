import { expect, test } from '@playwright/test';

for (const [prefix, lang] of [['', 'ar'], ['/portfolio/en', 'en'], ['/portfolio/de', 'de']]) {
  test(`Demos and responsive previews in ${lang}`, async ({ page }) => {
    await page.setViewportSize({ width: 390, height: 844 });
    await page.goto(prefix + '/#demos');
    const tiles = page.locator('#demos .demo-shelf__entry');
    await expect(tiles).toHaveCount(6);
    await expect(tiles.first()).toHaveAttribute('href', 'https://amerkallajo.github.io/work/damablitz/' + (lang === 'ar' ? '' : lang + '/'));
    const lighting = page.locator('#luma');
    await lighting.getByRole('button', { name: 'Orbe' }).click();
    await expect(lighting.locator('a')).toHaveAttribute('href', 'https://amerkallajo.github.io/work/luma-atelier/?lang=' + lang + '&model=globe&finish=pearl&room=night');
    await expect.poll(() => lighting.locator('img[aria-hidden=false]').evaluate(el => el.naturalWidth)).toBeGreaterThan(0);
    if (lang === 'de') await expect(tiles.nth(1)).toHaveAttribute('href', /tatiana-garder/);
    if (lang === 'en') await expect(tiles.last()).toHaveAttribute('href', /collection=campaigns/);
    const game = page.locator('#snowbell-cafe');
    await game.scrollIntoViewIfNeeded();
    await expect(game.getByRole('heading')).toHaveText(lang === 'ar' ? 'مقهى أجراس الثلج' : 'Snowbell Café');
    await expect.poll(() => game.locator('.snowbell__scene img').evaluate(img => img.naturalWidth)).toBeGreaterThan(0);
    const links = game.getByRole('link');
    await expect(links).toHaveCount(2);
    const locales = lang === 'ar' ? ['ar', 'en'] : ['en', 'ar'];
    for (const [index, code] of locales.entries()) {
      await expect(links.nth(index)).toHaveAttribute('hreflang', code);
      await expect(links.nth(index)).toHaveAttribute('href', 'https://amerkallajo.github.io/snowbell-cafe/?lang=' + code);
    }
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

test('project link opens the localized entry with an explicit language setting', async ({ context, page, baseURL }) => {
  await context.grantPermissions(['clipboard-write', 'clipboard-read']);
  await page.goto('/portfolio/de/#project-luma-atelier');
  const project = page.locator('#project-luma-atelier details');
  await expect(project).toHaveAttribute('open', '');
  await expect(project.locator('a').first()).toHaveAttribute('href', /luma-atelier.*lang=de/);
  await project.getByRole('button', { name: 'Projektlink kopieren' }).click();
  const address = new URL('/portfolio/de/#project-luma-atelier', baseURL).href;
  await expect.poll(() => page.evaluate(() => navigator.clipboard.readText())).toBe(address);
  await page.locator('.folio-language[lang=en]').click();
  await expect(project).toHaveAttribute('open', '');
  await expect(project.locator('a').first()).toHaveAttribute('href', /luma-atelier.*lang=en/);
});

test('Rillo gallery and index preserve language and open the illustrated design', async ({ page }) => {
  for (const [prefix, lang, width] of [['', 'ar', 390], ['/portfolio/de', 'de', 320], ['/portfolio/en', 'en', 1440]]) {
    await page.setViewportSize({ width, height: 844 });
    const destination = 'https://amerkallajo.github.io/work/rillo/?lang=' + lang;
    await page.goto(prefix + '/#project-rillo');
    await expect(page.locator('#project-rillo details')).toHaveAttribute('open', '');
    await expect(page.locator('#project-rillo a').first()).toHaveAttribute('href', destination);
    await expect(page.locator('.rillo-link')).toHaveAttribute('href', destination);
    await page.goto(prefix + '/product/?collection=campaigns#rillo');
    const strip = page.locator('#rillo');
    await expect(strip).toBeInViewport({ ratio: 0.9 });
    await expect(strip.locator('a')).toHaveCount(3);
    await expect(strip.locator('a').nth(1)).toHaveAttribute('href', destination + '&fruit=lime&view=poster');
    await expect(strip.locator('img').nth(1)).toHaveAttribute('src', '/images/work/rillo-poster-' + lang + '.webp');
    await expect.poll(() => strip.locator('img').evaluateAll(images => images.every(img => img.naturalWidth))).toBe(true);
    expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBe(width);
  }
});
