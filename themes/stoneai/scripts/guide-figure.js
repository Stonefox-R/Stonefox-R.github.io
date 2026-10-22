'use strict';

const { escapeHTML, url_for } = require('hexo-util');

// {% guide_figure /img/example.webp 1200 800 "Alternative text" "Caption" %}
hexo.extend.tag.register('guide_figure', function (args) {
  const [src, width, height, alt, caption] = args;
  const url = escapeHTML(url_for.call(hexo, src));
  return `<figure class="guide-figure">
    <a href="${url}" target="_blank" rel="noopener" aria-label="${escapeHTML(alt)}，在新标签页查看大图">
      <img src="${url}" width="${Number(width)}" height="${Number(height)}" alt="${escapeHTML(alt)}" loading="lazy" decoding="async">
    </a>
    <figcaption>${escapeHTML(caption)}<span>点击图片查看大图 ↗</span></figcaption>
  </figure>`;
});
