import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';
import { test } from 'node:test';
import { runInNewContext } from 'node:vm';

const code = await readFile('../registry/dist/components/video/player/a5fx-player.js', 'utf8');

test('the bundle includes its license and icon and needs no extension runtime', async () => {
  assert(code.includes(await readFile('LICENSE', 'utf8')));
  assert(code.includes('data:image/png;base64,'));
  assert.doesNotMatch(code, /\bchrome\.|\bfetch\(|XMLHttpRequest|\beval\(|\bnew Function\(/);
});

test('the registry can read metadata without opening a page', () => {
  const metadata = runInNewContext(code, { componentsTags: { video: 'video' } });
  assert.equal(metadata.name, 'a5fxPlayer');
  assert.equal(metadata.displayName, 'A5FX Player · 字幕观赏');
  assert.equal(metadata.options.autoShow.defaultValue, true);
  for (const hook of ['entry', 'unload', 'reload']) {
    assert.equal(typeof metadata[hook], 'function');
  }
  const [include] = metadata.urlInclude;
  assert(include.test('https://www.bilibili.com/video/BV1example'));
  assert(!include.test('https://www.bilibili.com/bangumi/play/ep1'));
  assert(!include.test('https://live.bilibili.com/1'));
});
