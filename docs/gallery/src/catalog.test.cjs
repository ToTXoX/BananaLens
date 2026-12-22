const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const os = require('node:os');
const path = require('node:path');
const {loadCatalog} = require('./catalog.cjs');

function fixture(t, options = '') {
  const root = fs.mkdtempSync(path.join(os.tmpdir(),'bananalens-test-'));
  t.after(() => {
    if (path.dirname(root) === path.resolve(os.tmpdir()) && path.basename(root).startsWith('bananalens-test-')) {
      fs.rmSync(root, {recursive:true});
    }
  });
  const write = (name, value = '') => {
    const file = path.join(root,name);
    fs.mkdirSync(path.dirname(file),{recursive:true});
    fs.writeFileSync(file,value);
  };
  write('README.md', '# GPT-Images\n\n> 保留这句指南。\n');
  write('新画风/README.md', '---\r\nname: 新画风\r\ncategory: 漫画\r\ntags: [轻彩, 白描]\r\n' +
    options + '\r\n---\r\n\r\n手写说明。');
  write('新画风/style.txt','随手勾线。');
  return {root,write,load:()=>loadCatalog(root)};
}

test('目录自动发现、封面优先、同名配对、跳过子目录和无原文的图片提示词', t => {
  const {load,write,root} = fixture(t,'cover: 2 图.png\ncolor: false\nlabels:\n  2 图.png: 封面');
  write('新画风/examples/1.jpg');
  write('新画风/examples/2 图.png');
  write('新画风/examples/2 图.txt','测试原文。\n\n保留空行。');
  write('新画风/examples/3.webp');
  write('新画风/examples/3.txt',' ');
  write('新画风/examples/草稿/其他.png');
  const {styles,pages,guideNote} = load();
  assert.equal(guideNote,'保留这句指南。');
  assert.equal(styles.length,1);
  assert.equal(styles[0].category,'漫画');
  assert.equal(styles[0].color,false);
  assert.equal(styles[0].style,'随手勾线。');
  assert.deepEqual(styles[0].pictures.map(p=>[p.label,p.prompt]), [
    ['封面','测试原文。\n\n保留空行。'],['1',undefined],['3',undefined]
  ]);
  const detail = pages.get(path.join(root,'新画风/README.md'));
  assert.match(detail,/2%20图\.txt/);
  assert.equal(detail.match(/示例原文/g).length,1);
  assert.match(detail,/手写说明。/);
  assert.match(pages.get(path.join(root,'README.md')),/## 漫画/);
  assert.match(pages.get(path.join(root,'README.md')),/2%20图\.txt/);
  for (const [file,text] of pages) fs.writeFileSync(file,text);
  assert.deepEqual(load().pages,pages);
  write('新画风/examples/1.txt','后来补的原文。');
  assert.equal(load().styles[0].pictures[1].prompt,'后来补的原文。');
});

test('无 cover 自动取首张，新增图和移除图同步更新索引', t => {
  const {root,write,load} = fixture(t);
  write('新画风/examples/10.JPEG');
  write('新画风/examples/2.png');
  assert.equal(load().styles[0].pictures[0].label,'2');
  fs.unlinkSync(path.join(root,'新画风/examples/2.png'));
  const {styles,pages} = load();
  assert.equal(styles[0].pictures[0].label,'10');
  assert.doesNotMatch(pages.get(path.join(root,'README.md')),/2\.png/);
});

test('缺图、封面不存在或重名时指出对应画风，避免错误配对', t => {
  const {write,load} = fixture(t,'cover: 1.png');
  write('新画风/examples/note.md');
  assert.throws(load,/新画风.*缺少样图/);
  write('新画风/examples/1.jpg');
  assert.throws(load,/新画风.*找不到封面/);
  write('新画风/examples/1.png');
  assert.throws(load,/新画风.*同名样图/);
});

test('切图保留标签，优先本图原文，缺失时注明同画风来源', () => {
  const vm = require('node:vm');
  const nodes = {};
  const get = id => nodes[id] ??= {value:'', dataset:{}, setAttribute(k,v){ this[k]=v; }};
  get('#modes').children = ['reuse','original'].map(id => Object.assign(get('#'+id), {id}));
  const context = vm.createContext({
    catalog: [], document: {querySelector:get, querySelectorAll:()=>[]},
    item: {style:'画法', pictures:[{label:'甲'}, {label:'乙',prompt:'B'}, {label:'丙',prompt:'C'}]}
  });
  vm.runInContext(fs.readFileSync(path.join(__dirname,'page.js'),'utf8'), context);
  vm.runInContext("current=item; index=0; selectedMode='reuse'; displayPicture()", context);
  assert.equal(get('#original').hidden,false);
  get('#original').onclick();
  assert.equal(get('#text').textContent,'B');
  assert.match(get('#note').textContent,/来自.*乙/);
  get('#prev').onclick();
  assert.equal(get('#text').textContent,'C');
  assert.equal(get('#original')['aria-pressed'],true);
  get('#next').onclick();
  assert.equal(get('#text').textContent,'B');
  get('#reuse').onclick();
  get('#next').onclick();
  assert.equal(get('#text').textContent,'画法');
  vm.runInContext("current.pictures.length=1; move(1)", context);
  assert.equal(get('#original').hidden,true);
});
