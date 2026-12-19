// Run with Node and sharp installed. Only the selected images and text below go into the file.
const fs = require('node:fs');
const path = require('node:path');
const sharp = require('sharp');
const { loadCatalog, escapeHtml } = require('./catalog.cjs');
const { resolveSiteUrl, updateSiteLinks } = require('./site-url.cjs');
const root = path.resolve(__dirname, '../../..');
const gallery = path.join(root, 'docs/gallery');
const siteUrl = resolveSiteUrl(root);
const read = name => fs.readFileSync(path.join(root, name), 'utf8').replace(/\r\n/g, '\n').trim();
const modelIcons = {
  'GPT-Images': 'openai.svg',
  'Nano Banana': 'nanobanana-color.svg'
};

function iconStyles() {
  return Object.entries(modelIcons).map(([name, file]) => {
    const svg = read('docs/gallery/images/models/' + file);
    const url = 'data:image/svg+xml;base64,' + Buffer.from(svg).toString('base64');
    return `[data-model="${name}"]::before{background-image:url("${url}")}`;
  }).join('\n');
}
const preset = slug => [...read('.agents/skills/banana-lens/presets/' + slug + '.md')
  .matchAll(/^\x60{3}text\n([\s\S]*?)^\x60{3}/gm)].map(match => match[1].trim());
const example = name => read('examples/' + name + '/prompt.txt');
const art = name => 'docs/gallery/images/' + name + '.webp';
const {styles:gpt, guideNote, pages} = loadCatalog(path.join(root, 'gpt-images'));
const home = path.join(root, 'README.md');
const gptHome = path.join(root, 'gpt-images/README.md');
pages.set(home, updateSiteLinks(fs.readFileSync(home, 'utf8'), siteUrl));
pages.set(gptHome, updateSiteLinks(pages.get(gptHome), siteUrl));
const [inoue] = preset('inoue-1995-bw-manga');
const [daily, dailySample] = preset('yuri-daily');
const [oda, , odaStory] = preset('oda-one-piece-2021-bw-manga');
const [tanjiu, office] = preset('tanjiu-sq-v7');
const [kishimoto] = preset('kishimoto-2009-bw-manga');
const [araki] = preset('araki-1998-color-manga');
const [fujimoto] = preset('fujimoto-look-back-bw-manga');
const [akutami] = preset('akutami-raw-sketch-manga');
const first = (text, count) => text.split('\n\n').slice(0, count).join('\n\n');
const picture = (file, label, prompt) => ({file, label, prompt});
const nano = [
  {
    title:'灌篮高手', artist:'井上雄彦', color:false, tags:'运动漫画 · 短排线',
    style:first(inoue, 3),
    pictures:[picture('examples/inoue-basketball/result.png','篮球少年',example('inoue-basketball')),
      picture('examples/inoue-cardigan/result.png','开衫少女',example('inoue-cardigan')),
      picture('examples/inoue-volleyball/result.png','女排扣球',example('inoue-volleyball'))]
  },
  {
    title:'百合轻日常', artist:'BananaLens', color:true, tags:'极细手绘线 · 纯色平涂',
    style:daily, pictures:[picture(art('yuri-daily'),'牵手拌嘴',dailySample)]
  },
  {
    title:'黄金之风', artist:'荒木飞吕彦 · JOJO', color:true, tags:'波普彩稿 · 大块重墨', position:'45% 9%',
    style:first(araki, 3).replace(/\{PALETTE[^}]*\}/,'vivid contrasting accents'),
    pictures:[picture('examples/history/araki-later.jpg','蓝衣青年')]
  },
  {
    title:'海贼王', artist:'尾田荣一郎 · 航海王 ONE PIECE', color:false, tags:'周刊黑白 · 夸张表情', position:'50% 8%',
    style:oda, pictures:[picture(art('oda'),'艾斯带路飞游上海',oda + '\n\n' + odaStory)]
  },
  {
    title:'SQ 淡彩日常', artist:'坛九 · 从你的名字开始', color:true, tags:'有色细线 · 背景白描',
    style:first(tanjiu, 3) + '\n\n背景只用几笔淡灰细线勾出必要物件，背景不上色，留一大片纸白。无字，无气泡。',
    pictures:[picture(art('tanjiu'),'办公室 · 第一格',office)]
  },
  {
    title:'火影黑白内页', artist:'岸本齐史 · 火影忍者', color:false, tags:'少年漫画 · 细线与实黑',position:'50% 52%',
    style:kishimoto.replace(' {FOCUS}', '').replace('{SCENE}', '').trim(),
    pictures:[picture('examples/naruto-shanghai/result.jpg','外滩合影',example('naruto-shanghai'))]
  },
  {
    title:'蓦然回首', artist:'藤本树', color:false, tags:'生活分镜 · 松动断线',position:'50% 79%',
    style:first(fujimoto, 2), pictures:[picture('examples/history/fujimoto-later.png','重庆小面')]
  },
  {
    title:'咒术回战', artist:'芥见下下', color:false, tags:'黑白草稿 · 枯笔飞白', position:'50% 0%',
    style:akutami.replace(/\{SUBJECT_OR_PAGE_STORYBOARD[^}]*\}\n\n/, ''),
    pictures:[picture('examples/history/akutami-later.jpg','告别')]
  }
];

// Interleave the two collections while keeping each collection's display order.
const styles = [];
for (let i = 0; i < Math.max(gpt.length, nano.length); i++) {
  if (gpt[i]) styles.push(gpt[i]);
  if (nano[i]) styles.push(nano[i]);
}

function markdown() {
  const sections = styles.map(item => [
    '<details>',
    `<summary><strong>${escapeHtml(item.title)}</strong>　${escapeHtml(item.tags)}　·　<img src="./images/models/${modelIcons[item.model]}" width="18" height="18" alt=""> ${item.model}</summary>`,
    '', '```text', item.style, '```', '', '</details>'
  ].join('\n'));
  return [
    '# 漫画画风库',
    '[返回首页](../../README.md) · [GPT-Images 画风库与通用指南](../../gpt-images/README.md)',
    `[进入漫画画风库](${siteUrl})，选一张喜欢的样图，点击「复制画风」。有对应原文的样图也可以在「详情」中复制「示例原文」。`,
    '**直接复制文字**　展开下方的画风，复制代码块里的文字，粘贴到生图工具后补上人物、动作和场景。',
    ...sections,
    '[维护画风库](./src/README.md)'
  ].join('\n\n') + '\n';
}

async function build() {
  const seen = new Set();
  for (const item of styles) {
    item.model ??= 'Nano Banana';
    const key = item.model + '/' + item.title;
    if (seen.has(key)) throw Error('画风名称重复 ' + key);
    seen.add(key);
    if (!modelIcons[item.model]) throw Error('缺少模型图标 ' + item.model);
    if (!item.style || (item.model === 'Nano Banana' && /[{}]/.test(item.style))) {
      throw Error('请检查画风段 ' + item.title);
    }
    for (const image of item.pictures) {
      const source = path.join(root, image.file);
      const data = source.endsWith('.webp') ? fs.readFileSync(source) :
        await sharp(source).resize({ width:1440, height:1600, fit:'inside', withoutEnlargement:true })
          .webp({quality:88}).toBuffer();
      image.src = 'data:image/webp;base64,' + data.toString('base64');
      delete image.file;
    }
  }
  const html = read('docs/gallery/src/page.html')
    .replaceAll('{{SITE_URL}}', siteUrl)
    .replace('/* CSS */', () => read('docs/gallery/src/page.css') + '\n' + iconStyles())
    .replace('<!-- ICON_LICENSE -->', () => '<!-- Model icons: https://github.com/lobehub/lobe-icons\n' +
      read('docs/gallery/images/models/LICENSE') + '\n-->')
    .replace('/* GUIDE_NOTE */', () => JSON.stringify(guideNote).replaceAll('<', '\\u003c'))
    .replace('/* DATA */', () => JSON.stringify(styles).replaceAll('<', '\\u003c'))
    .replace('/* APP */', () => read('docs/gallery/src/page.js'));
  for (const [file, content] of pages) {
    if (fs.readFileSync(file, 'utf8') !== content) fs.writeFileSync(file,content);
  }
  fs.writeFileSync(path.join(gallery,'README.md'), markdown());
  fs.writeFileSync(path.join(root,'docs/index.html'), html);
  fs.mkdirSync(path.join(root,'out'), {recursive:true});
  fs.writeFileSync(path.join(root,'out/BananaLens.html'), html);
  fs.mkdirSync(path.join(root,'dist'), {recursive:true});
  fs.writeFileSync(path.join(root,'dist/index.html'), html);
  console.log(styles.length + ' styles, ' + styles.flatMap(s => s.pictures).length + ' samples, ' +
    (Buffer.byteLength(html)/1048576).toFixed(2) + ' MiB');
}
build();
