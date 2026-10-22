const { test } = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const { JSDOM } = require('jsdom');

const output = path.resolve(process.env.SITE_OUTPUT || 'public');
const rootPath = process.env.SITE_ROOT || '/';
const script = fs.readFileSync('themes/stoneai/source/js/site.js', 'utf8');
const searchIndex = JSON.parse(fs.readFileSync(path.join(output, 'search.json'), 'utf8'));
const docFiles = fs.readdirSync(path.join(output, 'docs')).filter(file => file.endsWith('.html'));

function readPage(file) {
  return fs.readFileSync(path.join(output, file), 'utf8');
}

function createPage(file, options = {}) {
  const dom = new JSDOM(readPage(file), {
    url: `https://doc.stone.fun${rootPath}${file}`,
    runScripts: 'outside-only',
    pretendToBeVisual: true
  });
  const window = dom.window;
  const queries = new Map();
  window.matchMedia = query => {
    if (!queries.has(query)) {
      const events = new window.EventTarget();
      queries.set(query, {
        matches: query.includes('max-width') ? !!options.mobile : false,
        addEventListener: events.addEventListener.bind(events),
        setMatches(matches) {
          this.matches = matches;
          const event = new window.Event('change');
          event.matches = matches;
          events.dispatchEvent(event);
        }
      });
    }
    return queries.get(query);
  };
  // jsdom has no modal rendering: shim only the browser's open/close boundary.
  window.HTMLDialogElement.prototype.showModal = function () { this.open = true; };
  window.HTMLDialogElement.prototype.close = function () {
    this.open = false;
    this.dispatchEvent(new window.Event('close'));
  };
  window.fetch = options.fetch || (async () => ({ ok: true, json: async () => searchIndex }));
  Object.defineProperty(window.navigator, 'clipboard', {
    value: options.clipboard || { writeText: async () => {} }
  });
  window.eval(script);
  return { dom, window, document: window.document, queries };
}

const settle = () => new Promise(resolve => setImmediate(resolve));

test('home keeps CC Switch as the first hero action and recommended tool', () => {
  const dom = new JSDOM(readPage('index.html'));
  const document = dom.window.document;
  assert.equal(document.querySelector('.hero-actions a').getAttribute('href'), `${rootPath}docs/cc-switch.html`);
  assert.equal(document.querySelector('.tool-card').getAttribute('href'), `${rootPath}docs/cc-switch.html`);
  assert.match(document.querySelector('.tool-card').textContent, /新手首选/);
  assert.equal(document.querySelectorAll('h1').length, 1);
  assert.equal(document.querySelector('[aria-current="page"]').getAttribute('href'), rootPath);
  dom.window.close();
});

test('every guide has one title, a description, active navigation and a usable outline', () => {
  assert.equal(docFiles.length, 9);
  for (const file of docFiles) {
    const dom = new JSDOM(readPage(`docs/${file}`));
    const document = dom.window.document;
    assert.equal(document.querySelectorAll('h1').length, 1, file);
    assert.ok(document.querySelector('.doc-description')?.textContent.trim(), file);
    assert.equal(document.querySelector('[aria-current="page"]').getAttribute('href'), `${rootPath}docs/${file}`, file);
    const outline = [...document.querySelectorAll('.page-toc .toc-link')];
    assert.ok(outline.length > 0, file);
    for (const link of outline) assert.ok(document.getElementById(decodeURIComponent(link.hash.slice(1))), `${file}: ${link.hash}`);
    assert.ok(document.querySelector('.page-navigation a'), file);
    dom.window.close();
  }
});

test('generated links, images, scripts and fonts resolve within the configured site root', () => {
  for (const file of ['index.html', ...docFiles.map(file => `docs/${file}`)]) {
    const dom = new JSDOM(readPage(file));
    for (const node of dom.window.document.querySelectorAll('[href], [src]')) {
      const target = node.getAttribute('href') || node.getAttribute('src');
      if (!target || /^(https?:|mailto:|tel:|#)/.test(target)) continue;
      const url = new URL(target, `https://doc.stone.fun${rootPath}${file}`);
      assert.ok(url.pathname.startsWith(rootPath), `${file}: outside root ${target}`);
      let relative = decodeURIComponent(url.pathname.slice(rootPath.length));
      if (!relative || relative.endsWith('/')) relative += 'index.html';
      assert.ok(fs.existsSync(path.join(output, relative)), `${file}: missing ${target}`);
      if (url.hash && relative.endsWith('.html')) {
        const linked = new JSDOM(readPage(relative));
        assert.ok(linked.window.document.getElementById(decodeURIComponent(url.hash.slice(1))), `${file}: missing anchor ${target}`);
        linked.window.close();
      }
    }
    dom.window.close();
  }
  const css = fs.readFileSync(path.join(output, 'css/style.css'), 'utf8');
  for (const match of css.matchAll(/url\(['"]?([^)'"\s]+)['"]?\)/g)) {
    assert.ok(fs.existsSync(path.resolve(output, 'css', match[1])), `Missing CSS asset: ${match[1]}`);
  }
});

test('search index contains every rendered guide with its final URL and prose', () => {
  assert.equal(searchIndex.length, docFiles.length);
  assert.equal(new Set(searchIndex.map(page => page.url)).size, docFiles.length);
  for (const page of searchIndex) {
    assert.ok(page.url.startsWith(`${rootPath}docs/`));
    assert.ok(page.description.length > 0);
    assert.ok(page.content.length > 200);
    assert.ok(!page.content.includes('<h2'));
  }
});

test('Ctrl+K opens search, focuses its field and restores focus on closing', () => {
  const page = createPage('index.html');
  const trigger = page.document.querySelector('[data-search-open]');
  trigger.focus();
  page.document.dispatchEvent(new page.window.KeyboardEvent('keydown', { key: 'k', ctrlKey: true, bubbles: true, cancelable: true }));
  const dialog = page.document.querySelector('dialog');
  assert.ok(dialog.open);
  assert.equal(page.document.activeElement.id, 'docs-search');
  dialog.close();
  assert.equal(page.document.activeElement, trigger);
  page.dom.window.close();
});

test('search finds a client by title and an error by article content', async () => {
  const page = createPage('index.html');
  const input = page.document.querySelector('#docs-search');
  input.value = 'CC Switch';
  input.dispatchEvent(new page.window.Event('input'));
  await settle();
  assert.match(page.document.querySelector('.search-result strong').textContent, /CC Switch/);
  input.value = '401';
  input.dispatchEvent(new page.window.Event('input'));
  await settle();
  assert.ok([...page.document.querySelectorAll('.search-result')].some(link => link.href.endsWith('/docs/faq.html')));
  input.value = '不存在的文档关键词xyz123';
  input.dispatchEvent(new page.window.Event('input'));
  await settle();
  assert.equal(page.document.querySelectorAll('.search-result').length, 0);
  assert.match(page.document.querySelector('.search-status').textContent, /没有找到/);
  page.dom.window.close();
});

test('failed search reports a fallback and retries on the next query', async () => {
  let calls = 0;
  const page = createPage('index.html', { fetch: async () => {
    if (++calls === 1) throw new Error('offline');
    return { ok: true, json: async () => searchIndex };
  } });
  const input = page.document.querySelector('#docs-search');
  input.value = 'Codex';
  input.dispatchEvent(new page.window.Event('input'));
  await settle();
  assert.match(page.document.querySelector('.search-status').textContent, /搜索暂时不可用/);
  input.dispatchEvent(new page.window.Event('input'));
  await settle();
  assert.ok(page.document.querySelector('.search-result'));
  page.dom.window.close();
});

test('clearing a query during index loading does not display stale results', async () => {
  let resolveIndex;
  const pending = new Promise(resolve => { resolveIndex = resolve; });
  const page = createPage('index.html', { fetch: () => pending });
  const input = page.document.querySelector('#docs-search');
  input.value = 'Codex';
  input.dispatchEvent(new page.window.Event('input'));
  input.value = '';
  input.dispatchEvent(new page.window.Event('input'));
  resolveIndex({ ok: true, json: async () => searchIndex });
  await settle();
  assert.equal(page.document.querySelectorAll('.search-result').length, 0);
  assert.match(page.document.querySelector('.search-status').textContent, /输入关键词/);
  page.dom.window.close();
});

test('theme selection persists and is not overridden by a system theme change', () => {
  const page = createPage('index.html');
  const button = page.document.querySelector('.theme-toggle');
  button.click();
  assert.equal(page.document.documentElement.dataset.theme, 'dark');
  assert.equal(page.window.localStorage.getItem('stoneai-docs-theme'), 'dark');
  assert.equal(button.getAttribute('aria-label'), '切换为浅色模式');
  page.queries.get('(prefers-color-scheme: dark)').setMatches(false);
  assert.equal(page.document.documentElement.dataset.theme, 'dark');
  button.click();
  assert.equal(page.document.documentElement.dataset.theme, 'light');
  page.dom.window.close();
});

test('mobile navigation collapses initially and opens on returning to desktop', () => {
  const page = createPage('docs/cc-switch.html', { mobile: true });
  const menu = page.document.querySelector('.sidebar-disclosure');
  assert.equal(menu.open, false);
  menu.querySelector('summary').click();
  assert.equal(menu.open, true);
  menu.open = false;
  page.queries.get('(max-width: 760px)').setMatches(false);
  assert.equal(menu.open, true);
  page.dom.window.close();
});

test('code copying copies only the example, without line numbers or toolbar labels', async () => {
  let copied;
  const page = createPage('docs/codex.html', { clipboard: { writeText: async text => { copied = text; } } });
  const block = page.document.querySelector('.code-block');
  block.querySelector('.copy-code').click();
  await settle();
  assert.equal(copied, 'node --version\nnpm --version');
  assert.equal(block.querySelector('.copy-code').textContent, '已复制');
  assert.ok(page.document.querySelector('.table-scroll[tabindex="0"]'));
  page.dom.window.close();
});

test('denied clipboard permission leaves the code selected for manual copying', async () => {
  const page = createPage('docs/codex.html', { clipboard: { writeText: async () => { throw new Error('denied'); } } });
  const block = page.document.querySelector('.code-block');
  block.querySelector('.copy-code').click();
  await settle();
  assert.equal(block.querySelector('.copy-code').textContent, '请手动复制');
  assert.equal(page.window.getSelection().toString(), block.querySelector('.code pre').textContent);
  page.dom.window.close();
});
