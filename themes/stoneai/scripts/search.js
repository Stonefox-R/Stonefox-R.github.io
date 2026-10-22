'use strict';

hexo.extend.generator.register('docs-search', function (locals) {
  const strip = hexo.extend.helper.get('strip_html');
  const url = hexo.extend.helper.get('url_for').bind(hexo);
  const pages = locals.pages.toArray()
    .filter(page => /^\/?docs\//.test(page.path))
    .map(page => ({
      title: page.title,
      description: page.description || '',
      url: url(page.path),
      content: strip(page.content).replace(/\s+/g, ' ').trim()
    }));
  return { path: 'search.json', data: JSON.stringify(pages) };
});
