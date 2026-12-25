const { expect } = require('@playwright/test');

// Friday 20 November 2026, noon UTC: the daily puzzle is #5. Its letters are
// "fcoantupapelsiren", riffled from CONTAIN, FALSE and UPPER.
const NOON = Date.UTC(2026, 10, 20, 12);

/** Open the app on a fixed day. A first visit shows the rules; this closes them. */
async function openApp(page, { firstVisit = false } = {}) {
  await page.clock.setFixedTime(NOON);
  await page.goto('/');
  await expect(page.getByRole('heading', { name: 'How to play' })).toBeVisible();
  if (!firstVisit) await page.getByRole('button', { name: 'Play', exact: true }).click();
}

/** Come back some days after the first visit, by reopening the app. */
async function returnAfter(page, days) {
  await page.clock.setFixedTime(NOON + days * 864e5);
  await page.reload();
}

const button = (page, name) => page.getByRole('button', { name, exact: true });

const letters = (page) => page.getByRole('group', { name: 'Letter strip' }).getByRole('button');

/** Type a word on the keyboard and press Enter. */
async function play(page, ...words) {
  for (const word of words) {
    await page.keyboard.type(word);
    await expect(async () => { // again if the word list is still loading
      await page.keyboard.press('Enter');
      await expect(page.getByRole('main').getByRole('list')).toContainText(word, { timeout: 1000 });
    }).toPass();
  }
}

/** One figure in the Statistics window. */
const stat = (page, label) => page.getByRole('dialog').getByText(new RegExp(`^(\\d+%?|–)${label}$`));

module.exports = { openApp, returnAfter, button, letters, play, stat };
