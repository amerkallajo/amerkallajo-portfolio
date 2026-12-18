import { PROJECTS } from '../../src/data/projects.js';
import AxeBuilder from '@axe-core/playwright';
import { expect, test } from '@playwright/test';

const viewports = [
  { width: 320, height: 740 },
  { width: 390, height: 844 },
  { width: 768, height: 1024 },
  { width: 1024, height: 900 },
  { width: 1440, height: 1000 },
  { width: 1920, height: 1080 },
];

for (const viewport of viewports) {
  for (const [path, lang, dir, name] of [['/', 'ar', 'rtl', /عامر قلاجو/], ['/en/', 'en', 'ltr', /Amer Kallajo/], ['/portfolio/de/', 'de', 'ltr', /Amer Kallajo/], ['/portfolio/en/', 'en', 'ltr', /Amer Kallajo/]]) {
    test(`${lang} ${path} home is usable at ${viewport.width}px`, async ({ page }) => {
      const errors = [];
      page.on('console', (message) => { if (message.type() === 'error') errors.push(message.text()); });
      page.on('pageerror', (error) => errors.push(error.message));
      await page.setViewportSize(viewport);
      await page.goto(path);
      await expect(page.locator('html')).toHaveAttribute('lang', lang);
      await expect(page.locator('html')).toHaveAttribute('dir', dir);
      await expect(page.getByRole('heading', { level: 1, name })).toBeVisible();
      await expect(page.locator('main')).toHaveCount(1);

      const overflow = await page.evaluate(() => document.documentElement.scrollWidth - document.documentElement.clientWidth);
      expect(overflow).toBeLessThanOrEqual(1);
      expect(errors).toEqual([]);
    });
  }
}

test('fit evaluator produces an evidence-led prompt', async ({ page }) => {
  await page.goto('/en/#evaluate');
  await page.getByLabel('Your actual problem').fill('Launch a physical product in Germany with a six-week deadline.');
  await page.getByRole('button', { name: 'Build decision packet' }).click();
  await expect(page.locator('pre')).toContainText('specific public evidence ID');
  await expect(page.locator('pre')).toContainText('choose someone else');
});

test('home has no serious or critical automated accessibility violations', async ({ page }) => {
  await page.goto('/');
  await page.waitForTimeout(800);
  const results = await new AxeBuilder({ page }).analyze();
  const material = results.violations.filter(({ impact }) => impact === 'serious' || impact === 'critical');
  expect(material).toEqual([]);
});

test('static localized profiles expose language and direction', async ({ page }) => {
  await page.goto('/ar/');
  await expect(page.locator('html')).toHaveAttribute('lang', 'ar');
  await expect(page.locator('html')).toHaveAttribute('dir', 'rtl');
  await expect(page.getByRole('heading', { name: /عامر قلاجو/ })).toBeVisible();

  await page.goto('/de/');
  await expect(page.locator('html')).toHaveAttribute('lang', 'de');
  await expect(page.getByRole('heading', { name: /Amer Kallajo/ })).toBeVisible();
});

test('public discovery resources resolve with expected content', async ({ request }) => {
  const resources = [
    '/human-api.json',
    '/human-api.schema.json',
    '/evidence.json',
    '/ai-profile.json',
    '/resume.json',
    '/.well-known/human-api.json',
    '/openapi.json',
    '/llms.txt',
    '/profile.html',
    '/ar/',
    '/de/',
    '/og-image.png',
    '/favicon.svg',
  ];

  for (const resource of resources) {
    const response = await request.get(resource);
    expect(response.ok(), `${resource} returned ${response.status()}`).toBeTruthy();
  }
});

test('evidence images and portfolio routes are functional', async ({ page }) => {
  await page.goto('/#proof');
  const cards = page.locator('.evidence-card img');
  for (let index = 0; index < await cards.count(); index += 1) {
    const image = cards.nth(index);
    await image.scrollIntoViewIfNeeded();
    await expect(image).toHaveJSProperty('complete', true);
    expect(await image.evaluate((element) => element.naturalWidth)).toBeGreaterThan(0);
  }

  await page.getByRole('link', { name: 'اقرأ كيف أحدّد نطاق العمل' }).click();
  await expect(page.locator('.folio-api__tools')).toHaveAttribute('open', '');
  await expect(page.locator('#technical-capabilities')).toHaveAttribute('open', '');

  for (const [route, heading] of [['/product/', /تصوير المنتجات/], ['/en/product/', /Product Photography/], ['/web/', /فهرس المشاريع/], ['/en/work/', /Project index/]]) {
    await page.goto(route);
    await expect(page.getByRole('heading', { name: heading })).toBeVisible();
    const overflow = await page.evaluate(() => document.documentElement.scrollWidth - document.documentElement.clientWidth);
    expect(overflow).toBeLessThanOrEqual(1);
  }
});

test('Arabic works end to end and the language switch works', async ({ page }) => {
  await page.goto('/');
  await page.getByRole('button', { name: /اعرض المشاريع كلها/ }).click();
  await expect(page.locator('.work-card')).toHaveCount(PROJECTS.length);
  await page.getByRole('link', { name: 'أنشئ ملف قرار' }).click();
  await page.getByLabel('مشكلتك الفعلية').fill('أريد إطلاق منتج.');
  await page.getByRole('button', { name: 'أنشئ ملف القرار' }).click();
  await expect(page.locator('pre')).toContainText('درجة ملاءمة');
  await page.locator('.folio-languages').getByRole('link', { name: 'English', exact: true }).click();
  await expect(page.locator('html')).toHaveAttribute('lang', 'en');
  await expect(page.getByRole('heading', { name: 'Project index' })).toBeVisible();
});

test('English home has no serious accessibility violations', async ({ page }) => {
  await page.goto('/en/');
  await page.waitForTimeout(800);
  const results = await new AxeBuilder({ page }).analyze();
  expect(results.violations.filter(({ impact }) => impact === 'serious' || impact === 'critical')).toEqual([]);
});


test('archive supports combined filtering, search, reset and direct project links', async ({ page }) => {
  await page.goto('/en/#work');
  await expect(page.locator('.work-card')).toHaveCount(7);
  await expect(page.locator('.work-card .folio-archive__category', { hasText: 'Games' })).toHaveCount(1);
  const search = page.getByRole('searchbox', { name: 'Search projects' });
  await search.fill('road cost');
  await expect(page.locator('.work-card')).toHaveCount(1);
  await page.locator('.work-card summary').click();
  await expect(page.getByRole('link', { name: 'Open project' })).toHaveAttribute('href', /taxi-fuel-calculator/);
  await search.fill('no matching projects 99192');
  await expect(page.getByText('No projects match your search.')).toBeVisible();
  await page.getByRole('button', { name: 'Clear search and filters' }).click();
  await expect(search).toBeFocused();
  await page.goto('/en/#project-saltline');
  await expect(page.locator('#project-saltline details')).toHaveAttribute('open', '');
});

test('mobile menu, bilingual case navigation and reduced motion work', async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await page.emulateMedia({ reducedMotion: 'reduce' });
  await page.goto('/en/');
  const menu = page.getByRole('button', { name: 'Menu' });
  await menu.press('Enter');
  await expect(page.getByRole('navigation', { name: 'Primary navigation' })).toBeVisible();
  await page.keyboard.press('Escape');
  await expect(menu).toBeFocused();
  await expect(menu).toHaveAttribute('aria-expanded', 'false');
  await expect(page.locator('.folio-hero__copy')).toHaveCSS('animation-name', 'none');
  await expect(page.locator('.hero-sky')).toHaveAttribute('data-motion', 'paused');
  await page.getByRole('link', { name: 'Afandi Group', exact: true }).click();
  await expect(page).toHaveURL(/\/portfolio\/en\/case-studies\/afandi-group\/$/);
  await expect(page.getByRole('heading', { level: 1, name: 'Afandi Group' })).toBeVisible();
  await page.getByRole('link', { name: 'العربية', exact: true }).click();
  await expect(page).toHaveURL(/\/case-studies\/afandi-group\/$/);
  await expect(page.getByRole('heading', { level: 1, name: 'مجموعة الأفندي' })).toBeVisible();
  await expect(page.locator('html')).toHaveAttribute('dir', 'rtl');
});

test('keyboard playback freezes the rain and the floating tools, then resumes them', async ({ page }) => {
  await page.goto('/en/');
  const sky = page.locator('.hero-sky');
  const control = page.locator('.hero-playback');
  const frame = () => sky.locator('canvas').evaluate(canvas => canvas.toDataURL());
  const tool = sky.locator('img').first();
  await expect(sky).toHaveAttribute('data-motion', 'playing');
  await expect(control).toHaveAccessibleName('Pause motion');
  const early = await frame();
  await expect.poll(async () => await frame() !== early).toBe(true);

  await control.press('Space');
  await expect(control).toHaveAccessibleName('Play motion');
  await expect(sky).toHaveAttribute('data-motion', 'paused');
  const paused = await frame();
  const position = await tool.boundingBox();
  await page.waitForTimeout(200);
  expect(await frame() === paused).toBe(true);
  expect(await tool.boundingBox()).toEqual(position);

  await control.press('Enter');
  await expect(sky).toHaveAttribute('data-motion', 'playing');
  await expect.poll(async () => await frame() !== paused).toBe(true);
  await expect.poll(() => tool.boundingBox()).not.toEqual(position);
});

test.describe('mobile hero', () => {
  test.use({ viewport: { width: 390, height: 844 }, isMobile: true, hasTouch: true });

  test('Arabic reduced motion starts paused and visitors can opt in by touch', async ({ page }) => {
    await page.emulateMedia({ reducedMotion: 'reduce' });
    await page.goto('/');
    const sky = page.locator('.hero-sky');
    await expect(sky).toHaveAttribute('data-motion', 'paused');
    await page.getByRole('button', { name: 'تشغيل الحركة' }).tap();
    await expect(sky).toHaveAttribute('data-motion', 'playing');
    await page.getByRole('button', { name: 'إيقاف الحركة' }).tap();
    await expect(sky).toHaveAttribute('data-motion', 'paused');
  });
});

test('the German hero loads all six tools and animates without WebGL', async ({ page }) => {
  await page.addInitScript(() => {
    const original = HTMLCanvasElement.prototype.getContext;
    HTMLCanvasElement.prototype.getContext = function getContext(type, ...rest) {
      return /webgl/.test(type) ? null : original.call(this, type, ...rest);
    };
  });
  await page.goto('/portfolio/de/');
  const sky = page.locator('.hero-sky');
  await expect(sky).toHaveAttribute('aria-hidden', 'true');
  await expect(page.getByRole('button', { name: 'Animation pausieren' })).toBeVisible();
  const tools = sky.locator('img');
  await expect(tools).toHaveCount(6);
  await expect.poll(() => tools.evaluateAll(images =>
    images.every(image => image.complete && image.naturalWidth > 0))).toBe(true);
  const frame = () => sky.locator('canvas').evaluate(canvas => canvas.toDataURL());
  const first = await frame();
  await expect.poll(async () => await frame() !== first).toBe(true);
});

test('production serves direct localized case routes and canonical metadata', async ({ request }) => {
  for (const prefix of ['', '/en', '/portfolio/en', '/portfolio/de']) {
    for (const id of ['victory-garden', 'vantera', 'kern', 'ovela', 'cima-lera', 'afandi-group', 'uae-tax', 'taxi-fuel']) {
      const route = `${prefix}/case-studies/${id}/`;
      const response = await request.get(route);
      expect(response.ok()).toBe(true);
      expect(await response.text()).toContain(`rel="canonical" href="https://amerkallajo.github.io${route}"`);
    }
  }
});

test('the gallery opens just the filtered set of photos', async ({ page }) => {
  await page.goto('/portfolio/en/product/');
  await page.getByRole('button', { name: 'Campaigns' }).click();
  await expect(page.locator('main li button')).toHaveCount(10);
  await page.locator('main li button').last().click();
  await expect(page.locator('dialog figcaption')).toContainText('10 / 10');
  await page.keyboard.press('ArrowRight');
  await expect(page.locator('dialog figcaption')).toContainText('1 / 10');
});

test('photo viewer is keyboard navigable and restores focus', async ({ page }) => {
  await page.goto('/en/product/');
  const opener = page.locator('main li button').first();
  await opener.click();
  const dialog = page.getByRole('dialog');
  await expect(dialog).toBeVisible();
  await expect(dialog.locator('figcaption')).toContainText('1 / 40');
  await page.keyboard.press('ArrowRight');
  await expect(dialog.locator('figcaption')).toContainText('2 / 40');
  await page.keyboard.press('Escape');
  await expect(dialog).toHaveCount(0);
  await expect(opener).toBeFocused();
});

for (const width of [390, 1440]) {
  test(`three-language direct links, project and contact at ${width}px`, async ({ page }) => {
    await page.setViewportSize({ width, height: 900 });
    for (const [prefix, lang, heading] of [['', 'ar', 'مجموعة الأفندي'], ['/portfolio/en', 'en', 'Afandi Group'], ['/portfolio/de', 'de', 'Afandi Group']]) {
      const route = prefix + '/case-studies/afandi-group/';
      await page.goto(route + '#contact');
      await page.reload();
      await expect(page.locator('html')).toHaveAttribute('lang', lang);
      await expect(page.locator('html')).toHaveAttribute('dir', lang === 'ar' ? 'rtl' : 'ltr');
      await expect(page.getByRole('heading', { level: 1, name: heading })).toBeVisible();
      await expect(page.locator('#contact a[href^="mailto:"]').first()).toBeVisible();
      await expect(page.locator('.folio-languages a')).toHaveCount(3);
      for (const name of ['العربية', 'English', 'Deutsch']) await expect(page.locator('.folio-languages').getByRole('link', { name, exact: true })).toBeVisible();
      expect(await page.evaluate(() => document.documentElement.scrollWidth - document.documentElement.clientWidth)).toBeLessThanOrEqual(1);
    }
    await page.locator('.folio-languages').getByRole('link', { name: 'English' }).click();
    await expect(page).toHaveURL(/\/portfolio\/en\/case-studies\/afandi-group\/#contact$/);
    await page.locator('.folio-languages').getByRole('link', { name: 'العربية' }).click();
    await expect(page).toHaveURL(/\/case-studies\/afandi-group\/#contact$/);
    await page.locator('.folio-languages').getByRole('link', { name: 'Deutsch' }).click();
    await expect(page).toHaveURL(/\/portfolio\/de\/case-studies\/afandi-group\/#contact$/);
    await page.goto('/portfolio/de/#work');
    await page.getByRole('button', { name: `Alle ${PROJECTS.length} Projekte anzeigen` }).click();
    await expect(page.locator('.work-card')).toHaveCount(PROJECTS.length);
  });
}
