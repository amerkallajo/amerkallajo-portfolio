import { test, expect } from '@playwright/test';
import { localizeProjects } from '../../src/i18n/localize.js';

const locales = [['ar', '/'], ['en', '/portfolio/en/'], ['de', '/portfolio/de/']];
const ids = ['cheflight', 'personal-download-manager', 'rafah-school-management', 'freela-landing-page', 'unigate'];

test.beforeEach(async ({ page }) => {
  await page.emulateMedia({ reducedMotion: 'reduce' });
});

for (const [lang, home] of locales) {
  test('the software collection, archive and deep links agree in ' + lang, async ({ page }) => {
    await page.setViewportSize({ width: lang === 'ar' ? 390 : 1280, height: 900 });
    await page.goto(home + '#project-unigate');
    const demos = localizeProjects(lang).filter(p => p.interactive);
    expect(demos.map(p => p.id)).toEqual(ids);
    for (const project of demos) {
      const row = page.locator('#project-' + project.id);
      const entry = page.locator('#software [data-project="' + project.id + '"]');
      const path = home + 'projects/' + project.id + '/';
      await expect(row.locator('a').first()).toHaveAttribute('href', path);
      await expect(entry).toHaveAttribute('href', path);
      await expect(entry.locator('img')).toHaveAttribute('src', project.image);
      await expect(entry).toContainText(project.title);
    }
    await expect(page.locator('#project-freela-admin a').last()).toHaveAttribute('href', home + 'projects/freela-landing-page/');
    await expect(page.locator('#project-rafah-school a').last()).toHaveAttribute('href', home + 'projects/rafah-school-management/');
    for (const project of demos) {
      const response = await page.goto(project.url);
      expect(response.status()).toBe(200);
      const html = await response.text();
      expect(html).toContain('rel="canonical" href="https://amerkallajo.github.io' + project.url + '"');
      expect(html).toContain('property="og:image" content="https://amerkallajo.github.io' + project.image + '"');
      await expect(page.locator('main h1')).toBeVisible();
      await expect(page.locator('html')).toHaveAttribute('lang', lang);
      await expect(page.locator('html')).toHaveAttribute('dir', lang === 'ar' ? 'rtl' : 'ltr');
      await expect(page.locator('header a').first()).toHaveAttribute('href', home + '#project-' + project.id);
      for (const [code, prefix] of locales) {
        await expect(page.locator('nav a[lang="' + code + '"]')).toHaveAttribute('href', prefix + 'projects/' + project.id + '/');
      }
      expect(await page.evaluate(() => document.documentElement.scrollWidth - innerWidth)).toBeLessThanOrEqual(1);
    }
  });
}

test('open a kitchen model from the preview, adjust its variables and switch languages', async ({ page }) => {
  await page.goto('/portfolio/en/#software');
  const first = page.locator('#software [data-project=cheflight]');
  await first.focus();
  await expect(page.locator('.software__screen')).toHaveAttribute('data-art', 'cheflight');
  await first.click();
  await expect(page.locator('#breakPoint')).toContainText('75');
  await page.locator('[data-food="2"]').click();
  await expect(page.locator('#breakPoint')).toContainText('55');
  await page.locator('#orders').press('Home');
  await expect(page.locator('#profit')).toHaveAttribute('data-loss', 'true');
  await page.locator('#reset').click();
  await expect(page.locator('#profit')).toHaveText('$3,000');
  for (const [lang, home] of locales) {
    await page.locator('header a[lang="' + lang + '"]').click();
    await expect(page.locator('html')).toHaveAttribute('lang', lang);
    await expect(page.locator('main h1')).toBeVisible();
    await expect(page.locator('footer a').last()).toHaveAttribute('href', home + 'projects/personal-download-manager/');
  }
});

test('a transfer can be interrupted, recovered and verified in memory', async ({ page }) => {
  await page.goto('/portfolio/en/projects/personal-download-manager/');
  const action = page.locator('[data-transfer-action]');
  await action.click();
  await expect(page.locator('[data-transfer]')).toHaveAttribute('data-transfer', 'interrupted', { timeout: 10000 });
  await expect(page.locator('[data-transfer-percent]')).not.toHaveText('0%');
  await action.click();
  await expect(page.locator('[data-transfer]')).toHaveAttribute('data-transfer', 'verified', { timeout: 12000 });
  await expect(page.locator('[data-transfer-percent]')).toHaveText('100%');
  await page.locator('[data-transfer-reset]').click();
  await expect(page.locator('[data-transfer-percent]')).toHaveText('0%');
});

test('a staff member reviews documents before scheduling and admitting', async ({ page }) => {
  await page.goto('/portfolio/en/projects/rafah-school-management/');
  const schedule = page.locator('[data-rafah=schedule]');
  await expect(schedule).toBeDisabled();
  await page.locator('[data-rafah=documents] input').last().check();
  await schedule.click();
  await page.locator('[data-rafah=admit]').click();
  await expect(page.locator('[data-rafah=status]')).toHaveText('Admitted');
  await page.locator('[data-rafah=reset]').click();
  await expect(schedule).toBeDisabled();
});

test('a sample Freela booking moves between client and freelancer views', async ({ page }) => {
  await page.goto('/portfolio/en/projects/freela-landing-page/');
  await page.locator('#freela-search').fill('Lina');
  await expect(page.locator('[data-profile]')).toHaveCount(1);
  await page.locator('[data-profile="0"]').click();
  for (const step of ['request', 'inbox', 'accept']) await page.locator('#freela-' + step).click();
  await expect(page.locator('#freela-confirmed')).toBeVisible();
  await page.locator('#freela-reset').click();
  await expect(page.locator('dialog')).not.toBeVisible();
});

test('UniGate filters and compares fictional degree programmes', async ({ page }) => {
  await page.goto('/portfolio/en/projects/unigate/');
  await page.locator('#uni-country').selectOption('tr');
  await expect(page.locator('[data-uni-program]')).toHaveCount(2);
  await page.locator('#uni-reset').click();
  await expect(page.locator('[data-uni-program]')).toHaveCount(6);
  await page.locator('#uni-compare').click();
  await expect(page.locator('#uni-comparison')).toBeVisible();
  await page.keyboard.press('Escape');
  await expect(page.locator('#uni-comparison')).not.toBeVisible();
});
