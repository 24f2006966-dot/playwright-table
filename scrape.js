const { chromium } = require('playwright');

const seeds = [10, 11, 12, 13, 14, 15, 16, 17, 18, 19];
const baseUrl = 'https://sanand0.github.io/tdsdata/js_table/?seed=';

(async () => {
  const browser = await chromium.launch();
  const page = await browser.newPage();
  let grandTotal = 0;

  for (const seed of seeds) {
    const url = baseUrl + seed;
    console.log(`Visiting ${url}`);
    await page.goto(url, { waitUntil: 'networkidle' });

    // Wait until the table appears
    await page.waitForSelector('#table table');

    // Grab every cell that contains a number
    const numbers = await page.$$eval('#table table td', cells =>
      cells.map(cell => {
        const text = cell.textContent.trim();
        const num = Number(text);
        return isNaN(num) ? 0 : num;
      })
    );

    const pageSum = numbers.reduce((a, b) => a + b, 0);
    console.log(`Seed ${seed} sum = ${pageSum}`);
    grandTotal += pageSum;
  }

  console.log('=================================');
  console.log('GRAND TOTAL:', grandTotal);
  console.log('=================================');

  await browser.close();
})();
