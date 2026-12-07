import { expect, test } from '@playwright/test';

const locales = [
  ['/', 'ناقش مشروعك معي', 'استفسار عن مشروع ويب أو برمجيات', '/case-studies/afandi-group/', '/case-studies/taxi-fuel/'],
  ['/portfolio/en/', 'Discuss a project', 'Website or software project', '/portfolio/en/case-studies/afandi-group/', '/portfolio/en/case-studies/taxi-fuel/'],
  ['/portfolio/de/', 'Projekt anfragen', 'Anfrage für ein Web- oder Softwareprojekt', '/portfolio/de/case-studies/afandi-group/', '/portfolio/de/case-studies/taxi-fuel/'],
];

for (const [path, label, subject, afandi, road] of locales) {
  test(`localized inquiry and project proof at ${path}`, async ({ page }) => {
    await page.setViewportSize({ width: 390, height: 844 });
    await page.goto(path);
    const inquiry = page.getByRole('link', { name: label, exact: true });
    await expect(inquiry).toBeInViewport();
    await expect(inquiry).toHaveAttribute('href', `mailto:amerkallajo123@gmail.com?subject=${encodeURIComponent(subject)}`);
    const proof = page.locator('.folio-proof');
    await expect(proof.locator('a').first()).toHaveAttribute('href', afandi);
    await expect(proof.locator('a').last()).toHaveAttribute('href', road);
    await proof.locator('a').first().click();
    await expect(page).toHaveURL(new RegExp(`${afandi}$`));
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
