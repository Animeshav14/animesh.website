import { chromium } from 'playwright';
import { createRequire } from 'node:module';
import { mkdir, readFile, writeFile } from 'node:fs/promises';
import assert from 'node:assert/strict';
import { legacy, did } from '../src/content.js';
import { routes, origin, info } from '../src/routes.js';

const baseURL = process.env.PREVIEW_URL || 'http://127.0.0.1:4173';
const out = 'review/' + (process.argv[2] || 'after');
await mkdir(out, { recursive: true });
const browser = await chromium.launch({
  ...(process.env.CHROME_PATH
    ? { executablePath: process.env.CHROME_PATH }
    : { channel: process.env.CHROME_CHANNEL || 'chrome' }),
});
const errors = new Set(),
  links = new Set();
const page = await browser.newPage({ baseURL, reducedMotion: 'reduce' });
page.setDefaultTimeout(4500);
page.on('pageerror', (e) => errors.add(e.message));
page.on('console', (m) => {
  if (['error', 'warning'].includes(m.type())) errors.add(m.text());
});
const axePath = createRequire(import.meta.url).resolve('axe-core/axe.min.js');
async function checkAxe(label) {
  await page.addScriptTag({ path: axePath });
  const result = await page.evaluate(async () =>
    (
      await window.axe.run({
        runOnly: { type: 'tag', values: ['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa', 'wcag22aa'] },
      })
    ).violations.map((v) => [v.id, v.nodes.map((n) => n.target.join(' '))]),
  );
  if (result.length) errors.add(label + ' ' + JSON.stringify(result));
}
const widths = [375, 390, 430, 768, 1024, 1280, 1440, 1920, 320];
try {
  for (const path of Object.keys(routes)) {
    const response = await page.goto(path);
    assert.equal(response.status(), 200, path);
    assert.equal(await page.title(), info(path).title);
    assert.equal(await page.locator('link[rel=canonical]').getAttribute('href'), origin + path);
    assert.equal(await page.locator('h1').count(), 1);
    const html = await response.text();
    assert(html.includes('<h1') && !html.toLowerCase().includes('transcript'));
    for (const url of await page.locator('a').evaluateAll((a) => a.map((x) => x.href))) links.add(url);
    await page.evaluate(() => document.fonts.ready);
    for (const theme of ['light', 'dark']) {
      if ((await page.locator('html').getAttribute('data-theme')) !== theme)
        await page.locator('.theme').click();
      for (const width of widths) {
        await page.setViewportSize({ width, height: 900 });
        const size = await page.evaluate(() => document.documentElement.scrollWidth);
        if (size > width) errors.add(path + ' ' + width + ' overflow ' + size);
        if ([390, 1440].includes(width) || path === '/') {
          const height = await page.evaluate(() => document.documentElement.scrollHeight);
          await page.setViewportSize({ width, height });
          await page.screenshot({
            path:
              out + '/' + (path.slice(1).replace('/', '-') || 'home') + '-' + theme + '-' + width + '.jpg',
            quality: 88,
          });
        }
        if (width === 390 || width === 1440) {
          await page.setViewportSize({ width, height: 900 });
          await checkAxe(path + ' ' + theme + ' ' + width);
        }
      }
    }
    if (await page.locator('details').count()) {
      await page.locator('summary').first().click();
      assert(
        await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth),
        path + ' details overflow',
      );
      await checkAxe(path + ' expanded');
      await page.setViewportSize({ width: 390, height: 860 });
      await page.evaluate(() => document.fonts.ready);
      await page
        .locator('details')
        .screenshot({ path: out + '/' + path.slice(1).replace('/', '-') + '-expanded.png' });
      if (path === '/research/trade')
        await page.locator('.event-time').screenshot({ path: out + '/cafta.png' });
    }
    console.log('Reviewed', path, errors.size);
  }
  await writeFile(
    out + '/external.txt',
    [...links]
      .filter((s) => s.startsWith('https:'))
      .sort()
      .join('\n'),
  );
  for (const link of links) {
    if (!link.startsWith(baseURL)) continue;
    const { pathname, hash } = new URL(link);
    const r = await page.request.get(pathname);
    assert.equal(r.status(), 200, link);
    if (hash) assert((await r.text()).includes('id="' + hash.slice(1) + '"'), link);
    if (pathname.endsWith('.pdf')) assert.equal((await r.body()).toString('ascii', 0, 4), '%PDF');
  }
  assert.deepEqual(
    await (await page.request.get('/cv')).body(),
    await readFile('public/assets/Animesh_CV.pdf'),
  );
  assert.equal((await page.request.get('/not-a-route')).status(), 404);
  await page.goto('/blogs');
  assert.equal(page.url(), baseURL + '/writing');
  for (const [key, url] of Object.entries(legacy)) {
    await page.goto('/#' + key, { waitUntil: 'commit' });
    await page.waitForURL(baseURL + url);
  }
  for (const width of [390, 1440]) {
    await page.setViewportSize({ width, height: 860 });
    await page.goto('/');
    await page.locator('nav a[href="/research"]').click();
    await page.locator('.entry h2 a').first().click();
    await page.reload();
    assert.equal(page.url(), baseURL + '/research/trade');
    await page.locator('#year').press('End');
    assert.equal(await page.locator('.event-time tbody tr:last-child td:last-child').innerText(), '+2');
    await page.locator('summary').click();
    assert(await page.locator('math').isVisible());
    await page.goBack();
    assert.equal(page.url(), baseURL + '/research');
    await page.goForward();
    assert.equal(page.url(), baseURL + '/research/trade');
    await page.locator('nav a[href="/lab"]').click();
    await page.locator('h2 a').first().click();
    await page.waitForURL(baseURL + did);
    await page.getByText('Break parallel trends').click();
    assert.equal(await page.locator('.results strong').first().innerText(), '+11.00');
    if (width === 1440) await page.locator('.experiment').screenshot({ path: out + '/nonparallel.png' });
    const prior = await page.locator('html').getAttribute('data-theme');
    await page.locator('.theme').click();
    assert.notEqual(await page.locator('html').getAttribute('data-theme'), prior);
    assert.equal(await page.locator('.results strong').first().innerText(), '+11.00');
    await page.locator('#noise').press('End');
    await page.getByText('New sample', { exact: true }).click();
    await page.getByText('Seed 43').waitFor();
    await page.getByText('Reset', { exact: true }).click();
    assert.equal(await page.locator('.results strong').first().innerText(), '+6.00');
    await page.keyboard.press('Control+k');
    await page.locator('.palette-input').waitFor();
    await checkAxe('Command menu');
    await page.locator('.palette-input').fill('explorer');
    await page.keyboard.press('Enter');
    await page.waitForURL(baseURL + '/lab/yield-curve');
    await page.locator('.plot').press('Home');
    assert.match(await page.locator('.plot').getAttribute('aria-valuetext'), /Jan 1962, \+1.36/);
    await page.locator('.plot').press('Shift+ArrowRight');
    assert.match(await page.locator('.plot').getAttribute('aria-valuetext'), /Jan 1963/);
    await page.getByText('2020 onward').click();
    await page.locator('.plot').press('Home');
    await page.locator('.plot').press('ArrowRight');
    await page.locator('.plot').press('ArrowRight');
    assert.match(await page.locator('.plot').getAttribute('aria-valuetext'), /Mar 2020.*recession/);
    assert.notEqual(await page.locator('html').getAttribute('data-theme'), prior);
  }
  const mobile = await browser.newPage({
    hasTouch: true,
    isMobile: true,
    viewport: { width: 375, height: 812 },
    baseURL,
    colorScheme: 'dark',
  });
  await mobile.goto('/');
  await mobile.waitForSelector('button[aria-label="Switch to light theme"]');
  await mobile.locator('.plot').tap({ position: { x: 1, y: 30 } });
  assert.match(await mobile.locator('.plot').getAttribute('aria-valuetext'), /1962/);
  await mobile.locator('.theme').tap();
  await mobile.reload();
  assert.equal(await mobile.locator('html').getAttribute('data-theme'), 'light');
  await mobile.goto(did);
  await mobile.getByText('Break parallel trends').tap();
  assert.equal(await mobile.locator('.results strong').first().innerText(), '+11.00');
  const plain = await browser.newPage({ javaScriptEnabled: false, baseURL });
  for (const path of Object.keys(routes)) {
    await plain.goto(path);
    assert(await plain.locator('h1').isVisible());
    assert(await plain.locator('.cv').isVisible());
  }
  console.log('Navigation, hashes, history, PDF, touch, keyboard, theme and static HTML checked');
} finally {
  await browser.close();
  console.log([...errors]);
  if (errors.size) process.exitCode = 1;
}
