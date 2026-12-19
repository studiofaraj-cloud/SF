// Dry run by default. Firebase deploys independently of Actions, so a push
// alone is never sufficient evidence that the new URLs are live.
import { readFile } from 'node:fs/promises';
import { setTimeout as delay } from 'node:timers/promises';
import assert from 'node:assert/strict';

const origin = 'https://studiofaraj.it';
const manifest = '/indexnow-release.json';
const release = JSON.parse(await readFile(new URL('../public' + manifest, import.meta.url), 'utf8'));
const urls = [...new Set(release.paths)].map(path => {
  assert.match(path, /^\/(it|en)\/[a-z0-9-]+(?:\/[a-z0-9-]+)*$/);
  return origin + path;
});
assert.ok(release.release && urls.length && urls.length <= 10000);

async function get(path) {
  const res = await fetch(path, { redirect: 'error', signal: AbortSignal.timeout(10000) });
  if (!res.ok) throw new Error(path + ' returned ' + res.status);
  return res.text();
}

async function submit() {
  const deadline = Date.now() + 25 * 60_000;
  for (;;) {
    try {
      const current = JSON.parse(await get(origin + manifest + '?release=' + encodeURIComponent(release.release)));
      assert.deepEqual(current, release);
      break;
    } catch (error) {
      if (Date.now() >= deadline) throw error;
      console.log('Waiting for production release', release.release);
      await delay(30000);
    }
  }

  for (const url of urls) {
    const html = await get(url);
    const links = html.match(/<link\b[^>]*>/gi) ?? [];
    assert.ok(links.some(tag => tag.includes('rel="canonical"') && tag.includes('href="' + url + '"')), url);
    assert.doesNotMatch(html, /<meta\b[^>]*name="robots"[^>]*noindex/i);
  }
  const keyLocation = origin + '/indexnow-key.txt';
  const key = (await get(keyLocation)).trim();
  assert.match(key, /^[a-zA-Z0-9-]{8,128}$/);
  const response = await fetch('https://api.indexnow.org/IndexNow', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json; charset=utf-8' },
    body: JSON.stringify({ host: new URL(origin).host, key, keyLocation, urlList: urls }),
    signal: AbortSignal.timeout(10000),
  });
  assert.ok([200, 202].includes(response.status), 'IndexNow returned ' + response.status);
  console.log('IndexNow accepted', urls.length, 'URLs, status', response.status);
}

if (process.argv.includes('--submit') && !process.env.INDEXNOW_DISABLED) await submit();
else console.log('Dry run', release.release, urls);
