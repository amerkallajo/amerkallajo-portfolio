import { expect, test } from '@playwright/test';

for (const [prefix, lang] of [['', 'ar'], ['/portfolio/en', 'en'], ['/portfolio/de', 'de']]) {
  test(`Demos and responsive previews in ${lang}`, async ({ page }) => {
    await page.setViewportSize({ width: 390, height: 844 });
    await page.goto(prefix + '/#demos');
    const tiles = page.locator('#demos .demo-shelf__entry');
    await expect(tiles).toHaveCount(6);
    await expect(tiles.first()).toHaveAttribute('href', 'https://amerkallajo.github.io/work/damablitz/' + (lang === 'ar' ? '' : lang + '/'));
    await expect(page.locator('#luma, #project-swarm, #project-luma-atelier')).toHaveCount(0);
    await expect(page.locator('a[href*="luma-atelier"], a[href*="swarm"]')).toHaveCount(0);
    if (lang === 'de') await expect(tiles.nth(1)).toHaveAttribute('href', /tatiana-garder/);
    if (lang === 'en') await expect(tiles.last()).toHaveAttribute('href', /collection=campaigns/);
    const game = page.locator('#snowbell-cafe');
    await game.scrollIntoViewIfNeeded();
    await expect(game.getByRole('heading')).toHaveText(lang === 'ar' ? 'مقهى أجراس الثلج' : 'Snowbell Café');
    await expect.poll(() => game.locator('.snowbell__scene img').evaluate(img => img.naturalWidth)).toBeGreaterThan(0);
    const links = game.getByRole('link');
    await expect(links).toHaveCount(2);
    const locales = [lang, lang === 'en' ? 'ar' : 'en'];
    for (const [index, code] of locales.entries()) {
      await expect(links.nth(index)).toHaveAttribute('hreflang', code);
      await expect(links.nth(index)).toHaveAttribute('href', code === 'de' ? '/previews/snowbell-cafe/de.html' : 'https://amerkallajo.github.io/snowbell-cafe/?lang=' + code);
    }
    for (const id of ['victory-garden', 'vantera', 'kern', 'ovela', 'cima-lera', 'afandi-group', 'taxi-fuel', 'uae-tax']) {
      await page.goto(prefix + '/case-studies/' + id + '/');
      const base = '/images/studio/' + id + (lang === 'en' ? '' : '-' + lang);
      await expect(page.locator('.preview img')).toHaveAttribute('src', base + '.webp');
      await page.locator('.preview__controls button').nth(1).click();
      await expect(page.locator('.preview img')).toHaveAttribute('src', base + '-mobile.webp');
      await expect.poll(() => page.locator('.preview img').evaluate(img => img.naturalWidth)).toBeGreaterThan(0);
      const target = id === 'victory-garden' ? '/victory-garden/' + lang + '.html?view=night'
        : ['vantera', 'kern', 'ovela', 'cima-lera'].includes(id) ? 'https://amerkallajo.github.io/work/' + id + '/?lang=' + lang
        : lang === 'de' ? '/portfolio/de/preview/' + id + '/' : '?lang=' + lang;
      const link = await page.locator('.preview a').getAttribute('href');
      expect(link.endsWith(target)).toBeTruthy();
      await expect(page.locator('.folio-case__links a').first()).toHaveAttribute('href', link);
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
  await page.goto('/portfolio/de/#project-cima-lera');
  const project = page.locator('#project-cima-lera details');
  await expect(project).toHaveAttribute('open', '');
  await expect(project.locator('a').first()).toHaveAttribute('href', /cima-lera.*lang=de/);
  await project.getByRole('button', { name: 'Projektlink kopieren' }).click();
  const address = new URL('/portfolio/de/#project-cima-lera', baseURL).href;
  await expect.poll(() => page.evaluate(() => navigator.clipboard.readText())).toBe(address);
  await page.locator('.folio-language[lang=en]').click();
  await expect(project).toHaveAttribute('open', '');
  await expect(project.locator('a').first()).toHaveAttribute('href', /cima-lera.*lang=en/);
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

test('the first project stays in sync with the portfolio language', async ({ page }) => {
  await page.goto('/#project-victory-garden');
  for (const [lang, prefix] of [['de', '/portfolio/de'], ['en', '/portfolio/en'], ['ar', '']]) {
    await page.locator('.folio-language[lang=' + lang + ']').click();
    const row = page.locator('.work-card').first();
    await expect(row).toHaveAttribute('id', 'project-victory-garden');
    await expect(row.locator('details')).toHaveAttribute('open', '');
    await expect(row.locator('a').first()).toHaveAttribute('href', 'https://amerkallajo.github.io/work/victory-garden/' + lang + '.html?view=night');
    await expect(page.locator('.garden-actions a').last()).toHaveAttribute('href', prefix + '/case-studies/victory-garden/');
    const photo = '/images/studio/victory-garden' + (lang === 'en' ? '' : '-' + lang) + '.webp';
    await expect(row.locator('img').first()).toHaveAttribute('src', photo);
    await expect(page.locator('#victory-garden .folio-plate__browser img')).toHaveAttribute('src', photo);
  }
});

test('localized demos keep an explicit link to the original and a route back', async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 });
  for (const [lang, home, id, original] of [
    ['ar', '/', 'tatiana-garder', 'de'],
    ['en', '/portfolio/en/', 'juzuri', 'ar'],
    ['de', '/portfolio/de/', 'riwaq-medical', 'en'],
  ]) {
    await page.goto(home + 'preview/' + id + '/');
    const frame = page.frameLocator('.project-preview iframe');
    await expect(frame.locator('html')).toHaveAttribute('lang', lang);
    await expect(frame.locator('body')).toContainText(/\S{3,}/);
    await expect(page.locator('.project-preview header a').last()).toHaveAttribute('hreflang', original);
    await expect(page.locator('.project-preview header a').first()).toHaveAttribute('href', home + '#project-' + id);
  }
});

test('Cima Lèra keeps the selected language across the project index, demo and case study', async ({ page }) => {
  await page.emulateMedia({ reducedMotion: 'reduce' });
  for (const [prefix, lang, width] of [['', 'ar', 390], ['/portfolio/de', 'de', 820], ['/portfolio/en', 'en', 1440]]) {
    await page.setViewportSize({ width, height: 900 });
    await page.goto(prefix + '/#project-cima-lera');
    const entry = page.locator('#project-cima-lera details');
    const url = 'https://amerkallajo.github.io/work/cima-lera/?lang=' + lang;
    await expect(entry).toHaveAttribute('open', '');
    await expect(entry.locator('a').first()).toHaveAttribute('href', url);
    await expect(page.locator('#demos .demo-stay')).toHaveAttribute('href', url);
    const feature = page.locator('a[aria-labelledby="selected-cima-lera"]');
    await expect(feature).toHaveAttribute('href', prefix + '/case-studies/cima-lera/');
    await feature.click();
    await expect(page.locator('.preview a')).toHaveAttribute('href', url);
    const tour = page.locator('.hotel-tour');
    for (const [index, route] of ['ridge', 'valley', 'loft'].entries()) {
      const button = tour.getByRole('button').nth(index);
      await button.click();
      await expect(button).toHaveAttribute('aria-pressed', 'true');
      await expect(tour.locator('.hotel-tour__caption a')).toHaveAttribute('href', url + '#' + route);
      await expect(tour.locator('.hotel-tour__image')).toHaveAttribute('href', url + '#' + route);
      await tour.locator('img').scrollIntoViewIfNeeded();
      await expect.poll(() => tour.locator('img').evaluate(img => img.naturalWidth)).toBeGreaterThan(0);
    }
    const subject = { en: 'Discuss a similar project — Cima Lèra', de: 'Ähnliches Projekt anfragen — Cima Lèra', ar: 'ناقش مشروعًا مشابهًا — تشيما ليرا' };
    await expect(page.locator('.case-inquiry')).toHaveAttribute('href', 'mailto:amerkallajo123@gmail.com?subject=' + encodeURIComponent(subject[lang]));
    expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBeLessThanOrEqual(width);
  }
});

test('Ovela keeps the visit, model and inquiry in the selected language', async ({ page }) => {
  await page.emulateMedia({ reducedMotion: 'reduce' });
  const subjects = {
    en: 'Discuss a similar project — Ovela Dental Studio',
    de: 'Ähnliches Projekt anfragen — Ovela Dental Studio',
    ar: 'ناقش مشروعًا مشابهًا — أوفيلا لطب الأسنان',
  };
  for (const [prefix, lang, width] of [['', 'ar', 390], ['/portfolio/de', 'de', 820], ['/portfolio/en', 'en', 1440]]) {
    await page.setViewportSize({ width, height: 900 });
    await page.goto(prefix + '/#project-ovela');
    const entry = page.locator('#project-ovela details');
    const url = 'https://amerkallajo.github.io/work/ovela/?lang=' + lang;
    await expect(entry).toHaveAttribute('open', '');
    await expect(entry.locator('a').first()).toHaveAttribute('href', url);
    const feature = page.locator('a[aria-labelledby="selected-ovela"]');
    await expect(feature).toHaveAttribute('href', prefix + '/case-studies/ovela/');
    await feature.click();
    await expect(page.locator('.preview a')).toHaveAttribute('href', url);
    await expect(page.locator('.ovela-model iframe')).toHaveAttribute('src', url + '#tooth');
    await expect(page.locator('.ovela-model a')).toHaveAttribute('href', url + '#care');
    await expect(page.locator('.case-inquiry')).toHaveAttribute('href', 'mailto:amerkallajo123@gmail.com?subject=' + encodeURIComponent(subjects[lang]));
    expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBeLessThanOrEqual(width);
  }
});

test('Kern connects the archive, stride sequence, live lab and localized inquiry', async ({ page }) => {
  await page.emulateMedia({ reducedMotion: 'reduce' });
  const subjects = {
    en: 'Discuss a similar project — Kern Sports Medicine',
    de: 'Ähnliches Projekt anfragen — Kern Sportmedizin',
    ar: 'ناقش مشروعًا مشابهًا — كيرن للطب الرياضي',
  };
  for (const [prefix, lang, width] of [['', 'ar', 390], ['/portfolio/de', 'de', 820], ['/portfolio/en', 'en', 1440]]) {
    await page.setViewportSize({ width, height: 900 });
    await page.goto(prefix + '/#project-kern');
    const entry = page.locator('#project-kern details');
    const url = 'https://amerkallajo.github.io/work/kern/?lang=' + lang;
    await expect(entry).toHaveAttribute('open', '');
    await expect(entry.locator('a').first()).toHaveAttribute('href', url);
    const feature = page.locator('a[aria-labelledby="selected-kern"]');
    await expect(feature).toHaveAttribute('href', prefix + '/case-studies/kern/');
    await feature.click();
    await expect(page.locator('.preview a')).toHaveAttribute('href', url);
    const steps = page.locator('.kern-stride button');
    await expect(steps).toHaveCount(4);
    const notes = new Set();
    for (const step of await steps.all()) {
      await step.click();
      await expect(step).toHaveAttribute('aria-pressed', 'true');
      await expect.poll(() => step.locator('img').evaluate(img => img.naturalWidth)).toBeGreaterThan(0);
      notes.add(await page.locator('#stride-note').textContent());
    }
    expect(notes.size).toBe(4);
    await expect(page.locator('.kern-stride a')).toHaveAttribute('href', url + '#lab');
    await expect(page.locator('.case-inquiry')).toHaveAttribute('href', 'mailto:amerkallajo123@gmail.com?subject=' + encodeURIComponent(subjects[lang]));
    expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBeLessThanOrEqual(width);
  }
});

test('Vantera takes the selected paint from the case study into the configurator', async ({ page }) => {
  await page.emulateMedia({ reducedMotion: 'reduce' });
  const subjects = {
    en: 'Discuss a similar project — Vantera Sola GT',
    de: 'Ähnliches Projekt anfragen — Vantera Sola GT',
    ar: 'ناقش مشروعًا مشابهًا — فانتيرا سولا GT',
  };
  for (const [prefix, lang, width] of [['', 'ar', 390], ['/portfolio/de', 'de', 820], ['/portfolio/en', 'en', 1440]]) {
    await page.setViewportSize({ width, height: 900 });
    await page.goto(prefix + '/#project-vantera');
    const url = 'https://amerkallajo.github.io/work/vantera/?lang=' + lang;
    await expect(page.locator('#project-vantera details')).toHaveAttribute('open', '');
    await expect(page.locator('#project-vantera details a').first()).toHaveAttribute('href', url);
    const feature = page.locator('a[aria-labelledby="selected-vantera"]');
    await expect(feature).toHaveAttribute('href', prefix + '/case-studies/vantera/');
    await feature.click();
    await expect(page.locator('.preview a')).toHaveAttribute('href', url);
    const stage = page.locator('.vantera-finish');
    await expect(stage.locator('button')).toHaveCount(5);
    for (const [i, button] of (await stage.locator('button').all()).entries()) {
      await button.click();
      await expect(button).toHaveAttribute('aria-pressed', 'true');
      await expect(stage.locator('p')).toHaveText(await button.getAttribute('aria-label'));
      const image = stage.locator('img[data-active=true]');
      await expect(image).toHaveAttribute('src', '/images/studio/vantera-tone-' + await button.getAttribute('data-finish') + '.webp');
      await expect.poll(() => image.evaluate(img => img.naturalWidth)).toBe(1280);
      await expect(stage.locator('a')).toHaveAttribute('href', url + '&spec=GT-' + (i + 1) + '11-000#build');
    }
    await expect(page.locator('.case-inquiry')).toHaveAttribute('href', 'mailto:amerkallajo123@gmail.com?subject=' + encodeURIComponent(subjects[lang]));
    expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBeLessThanOrEqual(width);
  }
});
