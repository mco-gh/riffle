const { test, expect } = require('@playwright/test');
const { openApp, play } = require('./helpers');

test.use({ serviceWorkers: 'allow' });

test('after one visit the puzzle opens and works without a network', async ({ page, context }) => {
  await openApp(page);
  await page.evaluate(() => navigator.serviceWorker.ready); // the offline copy is saved
  await context.setOffline(true);
  await page.reload();
  await play(page, 'contain', 'false', 'upper');
  await expect(page.getByRole('heading', { name: 'Perfect riffle' })).toBeVisible();
});
