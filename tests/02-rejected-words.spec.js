const { test, expect } = require('@playwright/test');
const { openApp, button, letters, play } = require('./helpers');

test('words that do not count are explained, and can be corrected', async ({ page }) => {
  await openApp(page);
  const words = page.getByRole('list', { name: 'Your words' });
  await page.keyboard.type('co');
  await button(page, 'Enter').click();
  await expect(page.getByText('Words need 3+ letters')).toBeVisible();
  await page.keyboard.type('z');
  await expect(page.getByText('No free Z after that')).toBeVisible();
  await page.keyboard.type('n');
  await expect(letters(page).nth(4)).toHaveAccessibleName('N, selected');
  await page.keyboard.type('s'); // C O N S
  await page.keyboard.press('Backspace');
  await page.keyboard.type('r'); // C O N R
  await button(page, 'Enter').click();
  await expect(page.getByText('Not in the word list')).toBeVisible();
  await expect(words.getByRole('button')).toHaveCount(0);
  await button(page, 'Clear').click();

  await play(page, 'coat');
  await expect(page.getByText('13 letters left')).toBeVisible();
  await expect(letters(page).nth(1)).toBeDisabled(); // each letter can be used once
  await button(page, 'Put back coat').click();
  await expect(page.getByText('Letters returned')).toBeVisible();
  await expect(letters(page).nth(1)).toBeEnabled();

  await play(page, 'false', 'upper');
  await button(page, 'Start over').click();
  await expect(words.getByRole('button')).toHaveCount(0);
  await play(page, 'contain', 'false', 'upper');
  await expect(page.getByRole('heading', { name: 'Perfect riffle' })).toBeVisible();
});
