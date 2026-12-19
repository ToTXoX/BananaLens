const fs = require('node:fs');
const path = require('node:path');
const { parse } = require('yaml');

const read = file => fs.readFileSync(file, 'utf8').replace(/\r\n/g, '\n').trim();
const compare = new Intl.Collator('zh-CN', {numeric:true}).compare;
const start = '<!-- gallery:start -->';
const end = '<!-- gallery:end -->';

// Only replace the generated section. Preserve the guide and hand-written notes.
function section(source, content) {
  const generated = [start, '', content, '', end].join('\n');
  if (!source.includes(start) && !source.includes(end)) return source + '\n\n' + generated + '\n';
  const parts = source.split(start);
  const tail = source.split(end);
  if (parts.length !== 2 || tail.length !== 2 || source.indexOf(start) > source.indexOf(end)) {
    throw Error('README.md 中的 gallery:start 和 gallery:end 必须成对出现一次');
  }
  return parts[0] + generated + tail[1] + '\n';
}

function metadata(source) {
  const header = source.match(/^---\n([\s\S]*?)\n---(?:\n|$)/);
  if (!header) throw Error('README.md 顶部缺少 YAML 信息');
  const meta = parse(header[1], {maxAliasCount:0});
  const text = value => typeof value === 'string' && value.trim() && !value.includes('\n');
  if (!text(meta?.name) || !text(meta.category)) throw Error('请填写 name 和 category');
  if (!Array.isArray(meta.tags) || !meta.tags.length || !meta.tags.every(text)) {
    throw Error('tags 应为列表，例如 [白描, 平涂]');
  }
  if (meta.color !== undefined && typeof meta.color !== 'boolean') throw Error('color 应为 true 或 false');
  for (const field of ['artist','position','cover']) {
    if (meta[field] != null && !text(meta[field])) throw Error(field + ' 应为文字');
  }
  return meta;
}

// Only top-level files in examples/ are eligible. Pair by the exact stem, never by order.
function picturesOf(dir, slug, meta) {
  const files = fs.readdirSync(dir, {withFileTypes:true})
    .filter(entry => entry.isFile() && !entry.name.startsWith('.')).map(entry => entry.name);
  const images = files.filter(name => /\.(png|jpe?g|webp)$/i.test(name)).sort(compare);
  if (!images.length) throw Error('examples/ 缺少样图');
  const cover = meta.cover || images[0];
  if (!images.includes(cover)) throw Error('找不到封面 ' + cover);
  const ordered = [cover, ...images.filter(name => name !== cover)];
  const stems = new Set();
  const pictures = ordered.map(name => {
    const stem = path.parse(name).name;
    if (stems.has(stem)) throw Error('同名样图无法区分，请重命名 ' + name);
    stems.add(stem);
    const label = meta.labels?.[name] || stem;
    if (typeof label !== 'string') throw Error('样图标题必须是文字 ' + name);
    const pic = { file:'gpt-images/' + slug + '/examples/' + name, label };
    const txt = stem + '.txt';
    if (files.includes(txt)) {
      const prompt = read(path.join(dir,txt));
      if (prompt) pic.prompt = prompt;
    }
    return pic;
  });
  for (const name of files.filter(file => file.endsWith('.txt'))) {
    if (!stems.has(path.parse(name).name)) console.warn(slug + '：跳过没有同名样图的 ' + name);
  }
  return pictures;
}

const escapeHtml = s => s.replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;').replaceAll('"','&quot;');
const segment = name => name.replace(/[^\p{L}\p{N}_.-]/gu, encodeURIComponent);
const link = (url, text) => '<a href="' + url + '">' + escapeHtml(text) + '</a>';
function preview(url, file, title) {
  return '<a href="' + url + '"><img src="' + file + '" width="210" alt="' +
    escapeHtml(title) + '"></a><br><strong>' + escapeHtml(title) + '</strong><br>';
}

function grid(cells) {
  const rows = [];
  for (let i = 0; i < cells.length; i += 3) {
    const columns = cells.slice(i, i+3).map(cell => '    <td align="center" valign="top">' + cell + '</td>');
    rows.push(['  <tr>', ...columns, '  </tr>'].join('\n'));
  }
  return ['<table>', ...rows, '</table>'].join('\n');
}

function stylePage(item) {
  const cells = item.pictures.map(pic => {
    const file = './examples/' + segment(path.basename(pic.file));
    const prompt = file.slice(0, file.lastIndexOf('.')) + '.txt';
    return preview(file,file,pic.label) + (pic.prompt ? link(prompt,'示例原文') : '仅供参考');
  });
  return ['[返回 GPT-Images 画风库](../README.md) · [复用画风](./style.txt)',
    '~~~text\n' + item.style + '\n~~~', '## 样图', grid(cells)].join('\n\n');
}

function indexPage(styles) {
  const groups = Map.groupBy(styles, item => item.category);
  return Array.from(groups, ([category, items]) => {
    const cells = items.map(item => {
      const cover = item.pictures[0];
      const base = './' + segment(item.slug) + '/';
      const file = base + 'examples/' + segment(path.basename(cover.file));
      const actions = [link(base+'style.txt','复用画风')];
      if (cover.prompt) actions.push(link(file.slice(0,file.lastIndexOf('.'))+'.txt','示例原文'));
      return preview(base+'README.md',file,item.title) + actions.join(' · ') +
        '<br>' + link(base+'README.md',item.pictures.length + ' 张样图');
    });
    return '## ' + escapeHtml(category) + '\n\n' + grid(cells);
  }).join('\n\n');
}

function loadCatalog(dir) {
  const index = path.join(dir,'README.md');
  const source = read(index);
  const guideNote = source.match(/^> (.+)$/m)?.[1];
  if (!guideNote) throw Error('gpt-images/README.md 缺少通用指南引用段');
  const pages = new Map();
  const styles = [];
  const folders = fs.readdirSync(dir,{withFileTypes:true})
    .filter(entry => entry.isDirectory() && !entry.name.startsWith('.')).map(entry => entry.name).sort(compare);
  for (const slug of folders) {
    const folder = path.join(dir,slug);
    const info = path.join(folder,'README.md');
    const style = path.join(folder,'style.txt');
    if (!fs.existsSync(info) && !fs.existsSync(style)) continue;
    try {
      const source = read(info);
      const meta = metadata(source);
      const item = {
        slug, title:meta.name, category:meta.category, tags:meta.tags.join(' · '),
        artist:meta.artist || 'BananaLens', model:'GPT-Images', color:meta.color ?? true,
        position:meta.position, style:read(style),
        pictures:picturesOf(path.join(folder,'examples'), slug, meta)
      };
      if (!item.style) throw Error('style.txt 不能为空');
      styles.push(item);
      pages.set(info, section(source,stylePage(item)));
    } catch (error) {
      throw Error('gpt-images/' + slug + '：' + error.message);
    }
  }
  pages.set(index, section(source,indexPage(styles)));
  return {guideNote, styles, pages};
}

module.exports = { loadCatalog, escapeHtml };
