const assert = require('node:assert/strict');
const fs = require('node:fs');
const os = require('node:os');
const path = require('node:path');
const test = require('node:test');
const { resolveSiteUrl, updateSiteLinks } = require('./site-url.cjs');

test('SITE_URL 优先使用构建环境，其次使用 .env 和公开默认值', t => {
  const root = fs.mkdtempSync(path.join(os.tmpdir(), 'bananalens-url-'));
  t.after(() => fs.rmSync(root, { recursive: true, force: true }));
  fs.writeFileSync(path.join(root, '.env.example'), 'SITE_URL=https://default.example');
  assert.equal(resolveSiteUrl(root, {}), 'https://default.example/');
  fs.writeFileSync(path.join(root, '.env'), 'SITE_URL="http://localhost:8080/" # preview');
  assert.equal(resolveSiteUrl(root, {}), 'http://localhost:8080/');
  assert.equal(resolveSiteUrl(root, { SITE_URL: ' https://preview.example ' }), 'https://preview.example/');
});

test('拒绝不安全或带路径、参数的站点地址', () => {
  for (const SITE_URL of ['example.com', 'file:///tmp', 'https://user:pass@example.com',
    'https://example.com/demo', 'https://example.com/?a=b', 'https://example.com/#title']) {
    assert.throws(() => resolveSiteUrl('.', { SITE_URL }), /SITE_URL/);
  }
});

test('仅更新标记的入口，重复构建保留其他链接和手写内容', () => {
  const source = '<a data-site-url href="https://old.example/">入口</a>\n' +
    '<a href="https://old.example/">参考</a>\n<a data-site-url href="https://old.example/">封面</a>';
  const updated = updateSiteLinks(source, 'https://new.example/');
  assert.equal(updated, '<a data-site-url href="https://new.example/">入口</a>\n' +
    '<a href="https://old.example/">参考</a>\n<a data-site-url href="https://new.example/">封面</a>');
  assert.equal(updateSiteLinks(updated, 'https://new.example/'), updated);
});
