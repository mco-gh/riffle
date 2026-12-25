const { test, expect } = require('@playwright/test');
const { openApp, button, letters, play } = require('./helpers');

test('each language has its own puzzle, and its own progress', async ({ page }) => {
  await openApp(page);
  await play(page, 'contain');
  await button(page, 'Settings').click();
  await page.getByRole('combobox', { name: 'Language' }).selectOption('Français');
  await page.keyboard.press('Escape');
  await expect(letters(page)).toHaveCount(0); // "Letter strip" has a French name now
  await expect(page.getByRole('heading', { name: 'Réglages' })).toBeHidden();

  await page.reload();
  await expect(page.getByText('Défi n° 5')).toBeVisible();
  await play(page, 'besoin', 'effort', 'oncle');
  await expect(page.getByText(/^Riffle FR .*5 /)).toBeVisible();

  await button(page, 'Réglages').click();
  await page.getByRole('combobox').selectOption('English');
  await page.keyboard.press('Escape');
  await expect(button(page, 'Put back contain')).toBeVisible();
});
