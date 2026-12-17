import { expect, test } from '@playwright/test';

const locales = [
  ['/', 'ناقش مشروعك معي', 'استفسار عن مشروع ويب أو برمجيات', '/case-studies/victory-garden/', '/case-studies/taxi-fuel/'],
  ['/portfolio/en/', 'Discuss a project', 'Website or software project', '/portfolio/en/case-studies/victory-garden/', '/portfolio/en/case-studies/taxi-fuel/'],
  ['/portfolio/de/', 'Projekt anfragen', 'Anfrage für ein Web- oder Softwareprojekt', '/portfolio/de/case-studies/victory-garden/', '/portfolio/de/case-studies/taxi-fuel/'],
];

for (const [path, label, subject, garden, road] of locales) {
  test(`localized inquiry and project proof at ${path}`, async ({ page }) => {
    await page.setViewportSize({ width: 390, height: 844 });
    await page.goto(path);
    const inquiry = page.getByRole('link', { name: label, exact: true });
    await expect(inquiry).toBeInViewport();
    await expect(inquiry).toHaveAttribute('href', `mailto:amerkallajo123@gmail.com?subject=${encodeURIComponent(subject)}`);
    const proof = page.locator('.folio-proof');
    const locale = path.split('/')[2] || 'ar';
    const tour = 'https://amerkallajo.github.io/work/victory-garden/' + locale + '.html?view=night';
    await expect(proof.locator('article').first()).toHaveAttribute('id', 'victory-garden');
    await expect(proof.locator('a').first()).toHaveAttribute('href', tour);
    await expect(page.locator('.work-card').first()).toHaveAttribute('id', 'project-victory-garden');
    await expect(page.locator('#project-victory-garden a').first()).toHaveAttribute('href', tour);
    await expect(proof.locator('.garden-actions a').last()).toHaveAttribute('href', garden);
    await expect(proof.locator('a').last()).toHaveAttribute('href', road);
    await proof.locator('.garden-actions a').last().click();
    await expect(page).toHaveURL(new RegExp(garden + '$'));
    await expect(page.locator('.preview a')).toHaveAttribute('href', tour);
  });

  test(`project inquiry works without scripting at ${path}`, async ({ browser, baseURL }) => {
    const context = await browser.newContext({ javaScriptEnabled: false, baseURL });
    try {
      const page = await context.newPage();
      await page.goto(path);
      await expect(page.getByRole('link', { name: label, exact: true })).toHaveAttribute('href', `mailto:amerkallajo123@gmail.com?subject=${encodeURIComponent(subject)}`);
    } finally {
      await context.close();
    }
  });
}
