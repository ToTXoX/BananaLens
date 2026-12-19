const $ = selector => document.querySelector(selector);
const detail = $('#detail');
const grid = $('#grid');
let current, index, activeMode, timer;

async function copyText(value, message) {
  try {
    await navigator.clipboard.writeText(value);
  } catch {
    // Some browsers do not grant clipboard access to file:// pages.
    const area = $('#manual textarea');
    area.value = value;
    $('#manual').showModal();
    area.select();
    try {
      if (!document.execCommand('copy')) return;
    } catch { return; }
    $('#manual').close();
  }
  const toast = $('#toast');
  (document.querySelector('dialog[open]') || document.body).append(toast);
  toast.textContent = '✓  ' + message;
  toast.classList.add('active');
  clearTimeout(timer);
  timer = setTimeout(() => toast.classList.remove('active'), 2100);
}

function modelLabel(model, element = document.createElement('span')) {
  element.dataset.model = model;
  element.textContent = model;
  return element;
}

for (const model of new Set(catalog.map(item => item.model))) {
  const button = modelLabel(model, document.createElement('button'));
  button.setAttribute('aria-pressed', 'false');
  $('#model').append(button);
}

for (const item of catalog) {
  const card = $('#card').content.firstElementChild.cloneNode(true);
  const img = card.querySelector('img');
  img.src = item.pictures[0].src;
  img.style.objectPosition = item.position || 'center';
  img.alt = item.title + ' · ' + item.pictures[0].label;
  modelLabel(item.model, card.querySelector('.badge'));
  card.querySelector('h2').textContent = item.title;
  card.querySelector('p').textContent = item.artist.split(' · ')[0] + '  /  ' + item.tags;
  card.querySelector('.primary').onclick = () => copyText(item.style, '已复制「' + item.title + '」画风');
  for (const btn of card.querySelectorAll('.details,.preview')) {
    btn.setAttribute('aria-label', '查看' + item.title + '详情，' + item.model);
    btn.onclick = () => {
      current = item;
      index = 0;
      $('#name').textContent = item.title;
      $('#by').replaceChildren([item.artist, item.category].filter(Boolean).join(' · ') + ' / ', modelLabel(item.model));
      displayPicture();
      $('#toast').classList.remove('active');
      detail.showModal();
      detail.scrollTop = 0;
    };
  }
  grid.append(card);
}

function filter() {
  const key = $('#query').value.trim().toLowerCase();
  const model = $('#model [aria-pressed=true]').dataset.model;
  const category = $('#filters [aria-pressed=true]').dataset.filter;
  let count = 0;
  catalog.forEach((s, i) => {
    const keywords = [s.title,s.artist,s.category,s.tags,s.model,...s.pictures.map(p => p.label)].join(' ');
    const visible = (!model || model === s.model) &&
      (category === 'all' || s.color === (category === 'color')) &&
      keywords.toLowerCase().includes(key);
    grid.children[i].hidden = !visible;
    if (visible) count++;
  });
  $('#count').textContent = count + ' 款画风';
  $('#empty').hidden = count !== 0;
}
$('#query').oninput = filter;
function selectButton(button) {
  for (const sibling of button.parentElement.children) sibling.setAttribute('aria-pressed', sibling === button);
}
for (const button of document.querySelectorAll('#filters button, #model button')) {
  button.onclick = () => {
    selectButton(button);
    filter();
  };
}
$('#empty button').onclick = () => {
  $('#query').value = '';
  selectButton($('#model button'));
  selectButton($('#filters button'));
  filter();
};
filter();

function displayPicture() {
  const pic = current.pictures[index];
  const total = current.pictures.length;
  $('#sample').src = pic.src;
  $('#sample').alt = pic.label;
  $('#label').textContent = pic.label + (total > 1 ? '　' + (index+1) + ' / ' + total : '');
  $('#prev').hidden = $('#next').hidden = total === 1;
  $('#original').hidden = !pic.prompt;
  mode('reuse');
}
function move(n) {
  const total = current.pictures.length;
  index = (index + n + total) % total;
  displayPicture();
}
function mode(name) {
  activeMode = name;
  const pic = current.pictures[index];
  $('#text').textContent = name === 'original' ? pic.prompt : current.style;
  $('#text').scrollTop = 0;
  for (const button of $('#modes').children) button.setAttribute('aria-pressed', button.id === name);
  $('#custom').hidden = name !== 'reuse';
  $('#note').textContent = {
    reuse:pic.prompt ? '只保留画法，可以搭配自己的题材。' : '这张图仅作参考，可复制本系列的画风。',
    original:'作者生成「' + pic.label + '」时实际使用的完整提示词。'
  }[name];
  updateAction();
}
function updateAction() {
  $('#take span').textContent = activeMode === 'reuse' ?
    ($('#subject').value.trim() ? '复制画风和我的内容' : '复制画风') :
    '复制' + $('#' + activeMode).textContent;
}
$('#subject').oninput = updateAction;
$('#take').onclick = () => {
  const added = activeMode === 'reuse' ? $('#subject').value.trim() : '';
  copyText([$('#text').textContent, added].filter(Boolean).join('\n\n'), '已' + $('#take span').textContent);
};
$('#prev').onclick = () => move(-1);
$('#next').onclick = () => move(1);
for (const button of $('#modes').children) button.onclick = () => mode(button.id);
$('#zoom').onclick = () => {
  $('#lightbox img').src = $('#sample').src;
  $('#lightbox img').alt = $('#sample').alt;
  $('#lightbox').showModal();
};
$('#lightbox img').onclick = () => $('#lightbox').close();
$('#guide').onclick = () => $('#help').showModal();
detail.onkeydown = event => {
  if (event.target.tagName === 'TEXTAREA' || current.pictures.length === 1) return;
  if (event.key === 'ArrowLeft') move(-1);
  if (event.key === 'ArrowRight') move(1);
};
for (const dialog of document.querySelectorAll('dialog')) {
  dialog.querySelector('.close').onclick = () => dialog.close();
  dialog.onclick = event => {
    const rect = dialog.getBoundingClientRect();
    if (event.target === dialog && (event.clientX < rect.left || event.clientX > rect.right ||
      event.clientY < rect.top || event.clientY > rect.bottom)) dialog.close();
  };
}
