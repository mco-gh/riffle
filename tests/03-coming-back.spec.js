const { test, expect } = require('@playwright/test');
const { openApp, returnAfter, button, letters, play, stat } = require('./helpers');

test('progress is kept through the day, and a new puzzle comes the next', async ({ page }) => {
  await openApp(page);
  await play(page, 'contain');
  await page.reload();
  await expect(page.getByRole('dialog')).toBeHidden(); // the rules only show once
  await expect(button(page, 'Put back contain')).toBeVisible();
  await play(page, 'false', 'upper');
  await page.reload();
  await expect(page.getByRole('heading', { name: 'Perfect riffle' })).toBeVisible();

  await returnAfter(page, 1);
  await expect(page.getByText('Daily #6')).toBeVisible();
  await expect(letters(page)).toHaveText([...'omaabtpjpteereactr']);
  await play(page, 'object', 'matter', 'appear');
  await button(page, 'Statistics').click();
  await expect(stat(page, 'Solved')).toHaveText('2Solved');
  await expect(stat(page, 'At or under par')).toHaveText('100%At or under par');
  await expect(stat(page, 'Streak')).toHaveText('2Streak');

  // Miss a day: the streak is over, the best one stays.
  await returnAfter(page, 3);
  await button(page, 'Statistics').click();
  await expect(stat(page, 'Streak')).toHaveText('0Streak');
  await expect(stat(page, 'Best streak')).toHaveText('2Best streak');
});

test('practice puzzles leave the daily one and its statistics alone', async ({ page }) => {
  await openApp(page);
  await play(page, 'contain');
  await button(page, 'Practice').click();
  await expect(page.getByText('0 words')).toBeVisible();
  const strip = (await letters(page).allInnerTexts()).join('');
  await page.reload();
  await button(page, 'Practice').click(); // the unfinished one is still there
  await expect.poll(async () => (await letters(page).allInnerTexts()).join('')).toBe(strip);
  await button(page, 'Back to daily').click();
  await expect(button(page, 'Put back contain')).toBeVisible();
});
