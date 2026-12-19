const fs = require('node:fs');
const path = require('node:path');
const { parseEnv } = require('node:util');

function resolveSiteUrl(root, env = process.env) {
  function fromFile(name) {
    const file = path.join(root, name);
    if (fs.existsSync(file)) return parseEnv(fs.readFileSync(file, 'utf8')).SITE_URL?.trim();
  }

  const value = env.SITE_URL?.trim() || fromFile('.env') || fromFile('.env.example');
  const url = URL.parse(value);
  if (!url || !/^https?:\/\/[^/?#@\s\\]+\/?$/i.test(value) ||
      !/^[a-z0-9._-]+$|^\[[a-f0-9:]+\]$/i.test(url.hostname)) {
    throw Error('SITE_URL 请填写带 http:// 或 https:// 的站点根地址，例如 https://example.com');
  }
  return url.origin + '/';
}

function updateSiteLinks(source, url) {
  return source.replace(/<a data-site-url href="[^"]*">/g, () => '<a data-site-url href="' + url + '">');
}

module.exports = { resolveSiteUrl, updateSiteLinks };
