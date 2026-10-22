'use strict';

const { url_for } = require('hexo-util');
let renderLink;

// Marked's prependRoot option handles images, but leaves Markdown links alone.
// Use its renderer hook so project-site deployments keep the same article links.
hexo.extend.filter.register('marked:renderer', function (renderer) {
  if (!renderLink) renderLink = renderer.link;
  renderer.link = function (token) {
    const href = /^\/(?!\/)/.test(token.href)
      ? url_for.call(this.options.hexo, token.href)
      : token.href;
    return renderLink.call(this, { ...token, href });
  };
});
