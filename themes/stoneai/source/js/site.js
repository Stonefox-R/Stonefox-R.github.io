(() => {
  'use strict';

  const root = document.documentElement;
  const themeButton = document.querySelector('.theme-toggle');
  const preferredTheme = matchMedia('(prefers-color-scheme: dark)');
  const setTheme = (theme) => {
    root.dataset.theme = theme;
    themeButton.setAttribute('aria-label', theme === 'dark' ? '切换为浅色模式' : '切换为深色模式');
  };
  setTheme(root.dataset.theme || (preferredTheme.matches ? 'dark' : 'light'));
  themeButton.hidden = false;
  themeButton.addEventListener('click', () => {
    const theme = root.dataset.theme === 'dark' ? 'light' : 'dark';
    setTheme(theme);
    try { localStorage.setItem('stoneai-docs-theme', theme); } catch { /* Optional preference. */ }
  });
  preferredTheme.addEventListener('change', (event) => {
    try { if (localStorage.getItem('stoneai-docs-theme')) return; } catch { /* Use the system theme. */ }
    setTheme(event.matches ? 'dark' : 'light');
  });

  const sidebar = document.querySelector('.sidebar-disclosure');
  const mobile = matchMedia('(max-width: 760px)');
  const syncNavigation = () => { sidebar.open = !mobile.matches; };
  syncNavigation();
  mobile.addEventListener('change', syncNavigation);

  // A local search index is built with the pages; no third-party search service.
  const dialog = document.querySelector('.search-dialog');
  const searchButton = document.querySelector('[data-search-open]');
  const searchInput = document.querySelector('#docs-search');
  const status = document.querySelector('.search-status');
  const results = document.querySelector('.search-results');
  let index;
  let pendingIndex;
  let searchSequence = 0;
  let returnFocus;

  const loadIndex = () => {
    if (index) return Promise.resolve(index);
    if (!pendingIndex) {
      pendingIndex = fetch(dialog.dataset.indexUrl)
        .then(response => {
          if (!response.ok) throw new Error('Search index unavailable');
          return response.json();
        })
        .then(data => { index = data; return data; })
        .catch(error => { pendingIndex = undefined; throw error; });
    }
    return pendingIndex;
  };

  const renderSearch = async () => {
    const sequence = ++searchSequence;
    const query = searchInput.value.trim().toLocaleLowerCase();
    results.replaceChildren();
    if (!query) {
      status.textContent = '输入关键词，查找接入教程和常见问题。';
      return;
    }
    status.textContent = '正在查找…';
    try {
      const pages = await loadIndex();
      if (sequence !== searchSequence) return;
      const terms = query.split(/\s+/);
      const matches = pages.filter(page => {
        const haystack = `${page.title} ${page.description} ${page.content}`.toLocaleLowerCase();
        return terms.every(term => haystack.includes(term));
      }).sort((a, b) => Number(b.title.toLocaleLowerCase().includes(query)) - Number(a.title.toLocaleLowerCase().includes(query)));
      status.textContent = matches.length ? `找到 ${matches.length} 篇相关文档` : '没有找到相关文档。试试工具名称，或“密钥”“401”等关键词。';
      matches.forEach(page => {
        const link = document.createElement('a');
        link.className = 'search-result';
        link.href = page.url;
        const title = document.createElement('strong');
        title.textContent = page.title;
        const description = document.createElement('p');
        const offset = Math.max(0, page.content.toLocaleLowerCase().indexOf(terms[0]) - 24);
        const excerpt = page.content.slice(offset, offset + 110);
        description.textContent = `${offset ? '…' : ''}${excerpt}${offset + 110 < page.content.length ? '…' : ''}`;
        link.append(title, description);
        results.append(link);
      });
    } catch {
      if (sequence !== searchSequence) return;
      status.textContent = '搜索暂时不可用，请使用文档导航查找教程，或稍后重试。';
    }
  };

  const openSearch = () => {
    if (dialog.open) return;
    returnFocus = document.activeElement;
    dialog.showModal();
    searchInput.focus();
    renderSearch();
  };
  if (typeof dialog.showModal === 'function') {
    searchButton.hidden = false;
    searchButton.querySelector('kbd').textContent = /Mac|iPhone|iPad/.test(navigator.platform) ? '⌘ K' : 'Ctrl K';
    searchButton.addEventListener('click', openSearch);
    searchInput.addEventListener('input', renderSearch);
    document.addEventListener('keydown', event => {
      if ((event.ctrlKey || event.metaKey) && event.key.toLowerCase() === 'k') {
        event.preventDefault();
        openSearch();
      }
    });
    dialog.addEventListener('close', () => { returnFocus?.focus(); });
    dialog.addEventListener('click', event => {
      if (event.target !== dialog) return;
      const bounds = dialog.getBoundingClientRect();
      if (event.clientX < bounds.left || event.clientX > bounds.right || event.clientY < bounds.top || event.clientY > bounds.bottom) dialog.close();
    });
  }

  // Keep wide tables and code inside the article, including on narrow screens.
  document.querySelectorAll('.doc-body table').forEach(table => {
    if (table.closest('.highlight')) return;
    const wrapper = document.createElement('div');
    wrapper.className = 'table-scroll';
    wrapper.tabIndex = 0;
    wrapper.setAttribute('role', 'region');
    wrapper.setAttribute('aria-label', '表格，可横向滚动');
    table.before(wrapper);
    wrapper.append(table);
  });

  const codeBlocks = [...document.querySelectorAll('.doc-body .highlight, .doc-body pre')]
    .filter(element => element.matches('.highlight') || !element.closest('.highlight'));
  codeBlocks.forEach(block => {
    const code = block.querySelector('.code pre') || block.querySelector('code') || block;
    const wrapper = document.createElement('div');
    wrapper.className = 'code-block';
    const toolbar = document.createElement('div');
    toolbar.className = 'code-toolbar';
    const language = document.createElement('span');
    language.textContent = [...block.classList].find(name => name !== 'highlight') || code.className.replace(/^language-/, '') || 'text';
    const copy = document.createElement('button');
    copy.type = 'button';
    copy.className = 'copy-code';
    copy.textContent = '复制';
    copy.setAttribute('aria-label', '复制代码');
    copy.setAttribute('aria-live', 'polite');
    let reset;
    copy.addEventListener('click', async () => {
      clearTimeout(reset);
      try {
        const lines = [...code.querySelectorAll('.line')];
        const text = lines.length ? lines.map(line => line.textContent).join('\n') : code.textContent;
        await navigator.clipboard.writeText(text);
        copy.textContent = '已复制';
      } catch {
        const selection = window.getSelection();
        const range = document.createRange();
        range.selectNodeContents(code);
        selection.removeAllRanges();
        selection.addRange(range);
        copy.textContent = '请手动复制';
      }
      reset = setTimeout(() => { copy.textContent = '复制'; }, 2500);
    });
    toolbar.append(language, copy);
    block.before(wrapper);
    wrapper.append(toolbar, block);
  });

  const headings = [...document.querySelectorAll('.doc-body h2[id]')];
  const outlineLinks = [...document.querySelectorAll('.page-toc .toc-link')];
  if (headings.length && outlineLinks.length && 'IntersectionObserver' in window) {
    const observer = new IntersectionObserver(entries => {
      const visible = entries.filter(entry => entry.isIntersecting);
      if (!visible.length) return;
      const id = visible[0].target.id;
      outlineLinks.forEach(link => {
        if (decodeURIComponent(link.hash.slice(1)) === id) link.setAttribute('aria-current', 'location');
        else link.removeAttribute('aria-current');
      });
    }, { rootMargin: '-100px 0px -60% 0px' });
    headings.forEach(heading => observer.observe(heading));
  }
})();
