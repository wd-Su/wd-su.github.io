/* 在装有 Node.js 的电脑上运行 node 生成单页.cjs，可重新生成分类目录和离线样本。 */
'use strict';

const fs = require('node:fs');
const path = require('node:path');
const vm = require('node:vm');
const { randomUUID } = require('node:crypto');

const root = path.dirname(__dirname);
const marker = '<!-- shape-color-atlas: generated offline exhibit -->';
const sandbox = vm.createContext({ window: {} });
for (const name of ['styles.js', 'modern.js', 'palettes.js', 'composition.js', 'recipes.js', 'atlas.js']) {
  vm.runInContext(fs.readFileSync(path.join(__dirname, name), 'utf8'), sandbox, { filename: name });
}
const A = sandbox.window.Atlas;
const esc = A.escape;
const commonStyles = fs.readFileSync(path.join(__dirname, 'atlas.css'), 'utf8');
const localStyles = `
.single-top{border-bottom:1px solid var(--rule)}.single-top .wrap{min-height:68px;display:flex;align-items:center;justify-content:space-between;gap:12px}
.single-nav{display:flex;gap:18px;flex-wrap:wrap;font-size:14px}.single-nav a{text-decoration:none}.single-nav a:hover{text-decoration:underline}
.single-top .brand small{font-size:9px}.single-detail{max-width:1360px}.single-detail main{margin-top:0}.single-detail .detail-head{padding-bottom:21px}
.single-detail .detail-grid{grid-template-columns:minmax(0,1.2fr) minmax(255px,.8fr)}.single-detail .prompt-box{font-family:inherit}
.single-detail .side-label{margin-top:18px}.single-detail .subtle{font-size:13px;color:var(--muted);line-height:1.6}
.copy-cluster{display:flex;gap:10px;align-items:center;flex-wrap:wrap;margin-top:11px}.copy-output{font-size:13px;color:var(--muted);min-height:1.3em}
.single-index .index-fields{display:flex;align-items:flex-end;gap:16px;flex-wrap:wrap;margin:0 0 12px}.single-index .field-label{display:grid;gap:5px;font-size:14px}.single-index input,.single-index select{border:1px solid var(--rule);padding:9px 11px;background:#fffefa;font:inherit;max-width:100%}
.single-index .index-card{display:block;text-decoration:none;height:100%}.single-index .index-card:focus-visible{outline-offset:-3px}.single-index h2.tile-title{margin:5px 0}.single-index .grid{align-items:stretch}
.single-page-bottom{display:flex;flex-wrap:wrap;gap:20px;margin-top:24px}.single-page-bottom a{text-underline-offset:.2em;font-size:14px}
.single-section-title{font-size:18px;margin:0 0 9px}.single-context{margin:14px 0 0}.single-context p{margin:0}.single-examples{margin-top:12px}
.single-colors{margin-top:20px}.single-colors .role-grid{margin-bottom:8px}.single-detail figure{margin:0}
@media(max-width:750px){.single-detail .detail-grid{grid-template-columns:1fr}.single-index .index-fields{align-items:stretch}.single-top .wrap{min-height:56px}.single-nav{gap:10px}}
@media(max-width:425px){.single-nav{font-size:12px}.single-top .brand{font-size:15px}.single-top .brand-flower{width:23px;height:23px}.single-index .index-fields>*{width:100%}}
@media print{.single-top,.single-nav,.single-page-bottom,.bread,.copy-cluster,.index-fields,.single-footer,.single-context .btn{display:none}.single-detail .detail-grid{display:block}.detail-info{margin-top:1em}.single-detail .frame{max-width:14cm}.role-chip{break-inside:avoid}section{break-inside:auto}}
`;

function encodedPath(file) {
  return file.split('/').map(encodeURIComponent).join('/');
}

function itemLink(item) {
  return '../' + encodedPath(A.offlineFile(item));
}

function catLink(kind) {
  return '../' + encodedPath(A.catalog[kind].folder) + '/index.html';
}

function mixLink(item) {
  const parts = item.kind === 'recipe' ? item.parts : { [item.kind]: item.id };
  const query = new URLSearchParams(parts);
  if (item.kind === 'recipe') query.set('brief', item.brief);
  return '../index.html#mix?' + esc(query.toString());
}

function shell(title, content, script) {
  return '<!doctype html>\n' + marker + '\n<html lang="zh-CN"><head><meta charset="utf-8">' +
    '<meta name="viewport" content="width=device-width,initial-scale=1"><link rel="icon" href="data:,">' +
    '<title>' + esc(title) + ' · 形色档案</title><style>' + commonStyles + localStyles +
    '</style></head><body><a href="#content" class="skip">跳至内容</a>' +
    '<header class="single-top"><div class="wrap"><a href="../index.html#browse" class="brand">' +
    '<span class="brand-flower" aria-hidden="true"></span><span>形色档案<small>FORM &amp; COLOR</small></span></a>' +
    '<nav class="single-nav" aria-label="全库导航"><a href="../index.html#browse">总索引</a>' +
    '<a href="../index.html#mix">组合工作台</a></nav></div></header>' + content +
    '<footer class="foot wrap single-footer"><a class="foot-name" href="../index.html#browse">形色档案 <span>FORM &amp; COLOR</span></a>' +
    '<a href="#content">回到页首</a></footer><script>(' + script.toString() + ')();</script></body></html>\n';
}

function sampleControls() {
  const status = document.getElementById('copy-result');
  function selectAndCopy(text) {
    const input = document.createElement('textarea');
    input.value = text;
    input.setAttribute('aria-label', '待复制文本');
    input.style.cssText = 'position:fixed;left:0;top:0;opacity:0';
    document.body.append(input);
    const previousFocus = document.activeElement;
    input.focus();
    input.select();
    let copied = false;
    try { copied = document.execCommand('copy'); } catch { /* 支持手动选择。 */ }
    input.remove();
    previousFocus?.focus({preventScroll: true});
    return copied;
  }
  document.addEventListener('click', async event => {
    const control = event.target.closest('[data-copy-prompt],[data-hex]');
    if (!control) return;
    const target = control.hasAttribute('data-hex') ? control.querySelector('code') : document.getElementById('prompt-text');
    const text = target.textContent.trim();
    let copied = false;
    try {
      if (navigator.clipboard?.writeText) {
        await navigator.clipboard.writeText(text);
        copied = true;
      }
    } catch { /* 本地文件可能不支持 Clipboard API。 */ }
    if (!copied) copied = selectAndCopy(text);
    if (copied) {
      status.textContent = control.hasAttribute('data-hex') ? '已复制 ' + text : '已复制提示词';
    } else {
      const selected = getSelection();
      const range = document.createRange();
      range.selectNodeContents(target);
      selected.removeAllRanges();
      selected.addRange(range);
      status.textContent = '已选好文字，请按 Ctrl+C 或使用系统复制菜单。';
    }
  });
}

function filterIndex() {
  const search = document.getElementById('search');
  const group = document.getElementById('group');
  const count = document.getElementById('filtered-count');
  const cards = Array.from(document.querySelectorAll('[data-search]'));
  function applyFilters() {
    const words = search.value.toLocaleLowerCase().trim().split(/\s+/).filter(Boolean);
    let shown = 0;
    for (const card of cards) {
      card.hidden = (group.value !== '' && group.value !== card.dataset.group) ||
        !words.every(word => card.dataset.search.includes(word));
      if (!card.hidden) shown++;
    }
    count.textContent = shown + ' / ' + cards.length + ' 项';
    document.getElementById('no-results').hidden = shown !== 0;
  }
  search.addEventListener('input', applyFilters);
  group.addEventListener('change', applyFilters);
  document.getElementById('clear-filters').addEventListener('click', () => {
    search.value = '';
    group.value = '';
    applyFilters();
    search.focus();
  });
}

function breadcrumbs(kind, here) {
  return '<nav class="bread" aria-label="当前位置"><a href="../index.html#browse">样本索引</a><span aria-hidden="true">/</span>' +
    (here ? '<a href="' + catLink(kind) + '">' + esc(A.catalog[kind].label) + '</a><span aria-hidden="true">/</span><span aria-current="page">' + esc(here) + '</span>'
      : '<span aria-current="page">' + esc(A.catalog[kind].label) + '</span>') + '</nav>';
}

function describeParts(item) {
  return '<section class="extra-block"><h2>配方组成</h2><div class="preset-parts">' +
    A.dims.map(kind => {
      const part = A.get(item.parts[kind]);
      return '<a href="' + itemLink(part) + '"><small>' + esc(A.catalog[kind].label) + '</small>' + esc(part.name) + '</a>';
    }).join('') + '</div></section>';
}

function colorApplication(colors) {
  return '<section class="swatch-block"><h2>界面用色</h2>' + A.swatches(colors) +
    '<p class="subtle">' + esc(A.contrastNote(colors)) + '</p><div class="single-examples">' +
    A.paletteExample(colors) + '</div></section>';
}

function samplePage(item) {
  const catalog = A.catalog[item.kind];
  let sample = '<figure class="detail-plate" aria-label="' + esc(item.name) + '展示">' + A.plate(item) + '</figure>';
  if (item.kind === 'recipe') {
    const palette = A.get(item.parts.palette);
    const previews = ['style', 'type'].map(kind => {
      const part = A.get(item.parts[kind]);
      return '<figure>' + A.recoloredPlate(part, palette.colors) + '<figcaption>' + esc(A.catalog[kind].abbr) +
        '换色 · <a href="' + itemLink(part) + '">' + esc(part.name) + '</a></figcaption></figure>';
    });
    sample = '<div>' + sample + '<div class="mix-pair">' + previews.join('') + '</div></div>';
  }
  const copy = '<div class="copy-cluster"><button class="btn primary" type="button" data-copy-prompt>' +
    A.icon('copy') + '复制提示词</button><span id="copy-result" class="copy-output" role="status" aria-live="polite"></span></div>';
  let details = '<section class="detail-info"><h2>适用场景</h2><p>' + esc(item.use) + '</p><div class="tags">' +
    item.tags.map(tag => '<span class="tag">' + esc(tag) + '</span>').join('') + '</div>';
  if (item.kind === 'palette') details += colorApplication(item.colors);
  if (item.kind === 'recipe') details += describeParts(item);
  details += '<div class="single-context"><a class="btn" href="' + mixLink(item) + '">' + A.icon('mix') +
    '带入组合工作台</a></div></section>';
  const content = '<main id="content" class="wrap single-detail" tabindex="-1">' + breadcrumbs(item.kind, item.name) +
    '<header class="detail-head"><div class="eyeline">' + esc(catalog.label) + ' / ' + esc(item.group) + '</div>' +
    '<h1>' + esc(item.name) + '</h1><span class="view-en" lang="en">' + esc(item.en) + '</span><p>' + esc(item.description) + '</p></header>' +
    '<div class="detail-grid">' + sample + details + '</div>' +
    '<section class="extra-block"><h2>中文提示词</h2><p class="prompt-box" id="prompt-text">' + esc(item.prompt) + '</p>' + copy + '</section>' +
    '<section class="refs"><h2>参考来源</h2>' + A.refList(item.sources) + '</section><nav class="single-page-bottom" aria-label="样本导航">' +
    '<a href="' + catLink(item.kind) + '">返回' + esc(catalog.label) + '索引</a><a href="../index.html#browse">查看全部类别</a></nav></main>';
  return shell(item.name, content, sampleControls);
}

function categoryPage(kind) {
  const entry = A.catalog[kind];
  const sets = Array.from(new Set(entry.items.map(item => item.group)));
  const chips = Object.entries(A.catalog).map(([key, value]) =>
    '<a class="chip" href="' + catLink(key) + '"' + (key === kind ? ' aria-current="page"' : '') + '>' +
    esc(value.label) + '<small>' + value.items.length + '</small></a>').join('');
  const items = entry.items.map(item => {
    const searchable = A.searchText(item);
    return '<article class="tile" style="--cat:' + esc(entry.tint) + '" data-search="' + esc(searchable) + '" data-group="' + esc(item.group) + '">' +
      '<a class="index-card" href="' + itemLink(item) + '"><div class="plate-link">' + A.plate(item) + '</div><div class="tile-meta">' +
      '<span class="tile-kind">' + esc(item.group) + '</span><h2 class="tile-title">' + esc(item.name) + '</h2><p class="tile-en" lang="en">' +
      esc(item.en) + '</p></div></a></article>';
  }).join('');
  const content = '<main class="wrap single-index" id="content" tabindex="-1">' + breadcrumbs(kind) +
    '<header class="view-head"><h1>' + esc(entry.label) + '</h1></header><nav class="filters" aria-label="切换类别">' + chips +
    '</nav><div class="index-fields"><label class="field-label">搜索本类样本<input id="search" type="search" placeholder="名称、用途或关键词"></label>' +
    '<label class="field-label">分组<select id="group"><option value="">所有分组</option>' + sets.map(group => '<option>' + esc(group) + '</option>').join('') +
    '</select></label></div><p class="result-label" id="filtered-count" role="status">' + entry.items.length + ' / ' + entry.items.length +
    ' 项</p><div class="grid">' + items + '</div><div id="no-results" class="empty" hidden><p>没有匹配的样本。</p>' +
    '<button id="clear-filters" type="button" class="btn">清除筛选</button></div></main>';
  return shell(entry.label, content, filterIndex);
}

const planned = new Map();
const outputNames = new Set();
function addFile(relative, html) {
  const parts = relative.split('/');
  if (parts.length !== 2 || parts.some(part => part === '.' || part === '..' || !part || /[<>:"\\|?*]/.test(part)) || !relative.endsWith('.html')) {
    throw new Error('文件名异常 ' + relative);
  }
  const destination = path.join(root, ...parts);
  const key = destination.toLocaleLowerCase();
  if (outputNames.has(key)) throw new Error('离线文件名重复 ' + relative);
  outputNames.add(key);
  if (fs.existsSync(destination) && !fs.readFileSync(destination, 'utf8').startsWith('<!doctype html>\n' + marker + '\n')) {
    throw new Error('此处已有非本工具生成的文件，请核对 ' + destination);
  }
  planned.set(destination, html);
}
for (const [kind, category] of Object.entries(A.catalog)) {
  addFile(category.folder + '/index.html', categoryPage(kind));
  for (const item of category.items) addFile(A.offlineFile(item), samplePage(item));
}
for (const [destination, html] of planned) {
  fs.mkdirSync(path.dirname(destination), {recursive: true});
  const temporary = destination + '.' + randomUUID() + '.tmp';
  try {
    fs.writeFileSync(temporary, html, {flag: 'wx'});
    fs.renameSync(temporary, destination);
  } finally {
    if (fs.existsSync(temporary)) fs.unlinkSync(temporary);
  }
}
console.log('已生成 ' + A.all.length + ' 份独立样本及 ' + Object.keys(A.catalog).length + ' 份分类索引。');
