const { test, expect } = require('@playwright/test');
const { openApp, button, letters, play } = require('./helpers');

test.use({ permissions: ['clipboard-read', 'clipboard-write'] });

test('a new player reads the rules, solves the puzzle and shares it', async ({ page }) => {
  await openApp(page, { firstVisit: true });
  await expect(page.getByText('Letters returned')).toBeHidden();
  await button(page, 'Play').click();
  await expect(page.getByText('Daily #5')).toBeVisible();
  await expect(letters(page)).toHaveText([...'fcoantupapelsiren']);

  // Tap the first word, then type the others.
  for (const i of [1, 2, 4, 5, 8, 13, 16]) await letters(page).nth(i).click(); // C O N T A I N
  await button(page, 'Enter').click();
  await expect(page.getByText('Nice! 10 letters left')).toBeVisible();
  await play(page, 'false');
  await expect(page.getByText('Good. 5 letters left')).toBeVisible();
  await play(page, 'upper');

  await expect(page.getByRole('heading', { name: 'Perfect riffle' })).toBeVisible();
  await expect(page.getByText('Solved in 3 words, right on par.')).toBeVisible();
  await expect(page.getByText('✓ contain✓ false✓ upper')).toBeVisible();

  await button(page, 'Share').click();
  await expect(page.getByText('Copied to clipboard')).toBeVisible();
  // One square per letter, in the color of the word that used it. No spoilers.
  await expect.poll(() => page.evaluate(() => navigator.clipboard.readText())).toBe(
    'Riffle #5 · 3 words (par 3)\n🟥🟦🟦🟥🟦🟦🟨🟨🟦🟨🟨🟥🟥🟦🟨🟥🟦\nmco.dev/riffle',
  );
});

test('a hint points at a hidden word and is counted', async ({ page }) => {
  await openApp(page);
  await button(page, 'Hint').click();
  await expect(page.getByText('A hidden 5-letter word starts with the marked F')).toBeVisible();
  await expect(button(page, 'Hint (1/3)')).toBeVisible();
  await play(page, 'contain', 'false', 'upper');
  await expect(page.getByText('Solved in 3 words, right on par. 1 hint.')).toBeVisible();
  await expect(page.getByText('3 words (par 3) · 💡1')).toBeVisible();
});
