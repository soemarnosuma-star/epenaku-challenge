const { chromium } = require('playwright');
const assert = require('node:assert/strict');
const path = require('node:path');
(async () => {
  const browser = await chromium.launch({ headless: true });
  try {
    const ids = ['1675', '1790', '1791'];
    for (const id of ids) {
      const page = await browser.newPage({ viewport: { width: 390, height: 844 } });
      const errors = [];
      page.on('pageerror', err => errors.push(err.message));
      await page.goto('file://' + path.resolve('index.html') + '?id=' + id);
      assert.equal(await page.locator('#topic').inputValue(), id);
      await page.getByRole('button', {name:/Mulai — tanpa batas waktu/}).click();
      for (let level = 1; level <= 3; level++) {
        await page.getByText('LEVEL ' + level + ' / 3', { exact: false }).waitFor();
        assert.equal(await page.locator('button.choice').count(), 4);
        const next = page.locator('button.primary');
        assert.equal(await next.isDisabled(), true);
        await page.locator('button.choice').nth(0).click();
        assert.equal(await next.isEnabled(), true);
        await next.click();
      }
      await page.getByText('CHALLENGE COMPLETE').waitFor();
      const score = await page.locator('.score').innerText();
      assert.ok(['0','33','67','100'].includes(score), 'Unexpected score '+score);
      assert.equal(await page.locator('.result-item').count(), 3);
      assert.ok((await page.locator('a.return').getAttribute('href')).startsWith('https://sumarnork.wordpress.com/'));
      await page.getByRole('button', {name:/Main lagi/}).click();
      await page.locator('#topic').waitFor();
      assert.deepEqual(errors, [], 'Uncaught browser exceptions: '+errors.join('; '));
      console.log('PASS: topic '+id+'; score '+score+'; 3 results; replay and return link');
      await page.close();
    }
    const timed = await browser.newPage();
    await timed.goto('file://' + path.resolve('index.html') + '?id=1675');
    await timed.getByRole('button', {name:/30 detik setiap soal/}).click();
    assert.match(await timed.locator('.clock').innerText(), /30 detik/);
    await timed.locator('button.choice').nth(1).click();
    await timed.locator('button.primary').click();
    assert.match(await timed.locator('.clock').innerText(), /30 detik/);
    console.log('PASS: timed mode starts and resets clock');
    await timed.close();
  } finally {
    await browser.close();
  }
})().catch(err => { console.error(err); process.exit(1); });
