'use strict';

/**
 * 站点级 SEO 与首屏性能补丁（不依赖任何 Hexo 插件，构建时自动生效）
 *
 * 1. sitemap.xml   —— 文章 + 独立页面 + 首页
 * 2. robots.txt    —— 放行全站并声明 sitemap 地址
 * 3. canonical     —— 给每个 HTML 页面注入 <link rel="canonical">，消除
 *                     /post/ 与 /post/index.html 两个地址的重复内容
 * 4. preconnect    —— 提前与主题用到的 CDN 建立连接
 * 5. 首屏图预加载   —— 首页 banner 是 CSS 背景图，占首页体积的绝大部分，
 *                     用 preload 让它和 CSS 并行下载，缩短 LCP
 *
 * 所有逻辑只读取配置与已渲染结果，不修改任何文章内容。
 */

const config = hexo.config;
const baseUrl = (config.url || '').replace(/\/+$/, '');

// 把路由路径转成绝对地址：去掉 index.html，保留目录结尾的斜杠
function toAbsoluteUrl(routePath) {
  let p = String(routePath || '').replace(/^\/+/, '');
  if (p.endsWith('index.html')) {
    p = p.slice(0, -'index.html'.length);
  }
  return baseUrl + '/' + encodeURI(p);
}

function escapeXml(str) {
  return String(str)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&apos;');
}

/* ------------------------------------------------------------------ */
/* 1. sitemap.xml                                                      */
/* ------------------------------------------------------------------ */
hexo.extend.generator.register('sitemap', function (locals) {
  const urls = [];
  const posts = locals.posts.sort('-date').toArray();

  // 首页
  if (posts.length > 0) {
    urls.push({ loc: baseUrl + '/', lastmod: posts[0].date.format('YYYY-MM-DD') });
  }

  // 文章
  posts.forEach(function (post) {
    urls.push({ loc: toAbsoluteUrl(post.path), lastmod: post.date.format('YYYY-MM-DD') });
  });

  // 独立页面（关于等），跳过 404
  locals.pages.forEach(function (page) {
    const routePath = page.path || '';
    if (/^404\.html$/.test(routePath) || /(^|\/)404\.html$/.test(routePath)) return;
    urls.push({ loc: toAbsoluteUrl(routePath), lastmod: page.date ? page.date.format('YYYY-MM-DD') : undefined });
  });

  const body = urls
    .map(function (item) {
      const lastmod = item.lastmod ? '\n    <lastmod>' + item.lastmod + '</lastmod>' : '';
      return '  <url>\n    <loc>' + escapeXml(item.loc) + '</loc>' + lastmod + '\n  </url>';
    })
    .join('\n');

  const xml =
    '<?xml version="1.0" encoding="UTF-8"?>\n' +
    '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n' +
    body +
    '\n</urlset>\n';

  return { path: 'sitemap.xml', data: xml };
});

/* ------------------------------------------------------------------ */
/* 2. robots.txt                                                       */
/* ------------------------------------------------------------------ */
hexo.extend.generator.register('robots', function () {
  const data = ['User-agent: *', 'Allow: /', '', 'Sitemap: ' + baseUrl + '/sitemap.xml', ''].join('\n');
  return { path: 'robots.txt', data: data };
});

/* ------------------------------------------------------------------ */
/* 3~5. 注入 <head>                                                    */
/* ------------------------------------------------------------------ */
const PRECONNECT = [
  '<link rel="preconnect" href="https://lib.baomitu.com" crossorigin>',
  '<link rel="dns-prefetch" href="https://lib.baomitu.com">',
  '<link rel="preconnect" href="https://at.alicdn.com" crossorigin>',
  '<link rel="dns-prefetch" href="https://at.alicdn.com">'
].join('\n');

hexo.extend.filter.register(
  'after_render:html',
  function (html, data) {
    const routePath = String((data && data.path) || '');
    if (!routePath.endsWith('.html')) return html;
    if (/(^|\/)404\.html$/.test(routePath)) return html;

    const isHome = routePath === 'index.html';
    const headExtras = [PRECONNECT];

    // canonical：统一指向去掉 index.html 的目录地址
    const canonical = toAbsoluteUrl(routePath);
    headExtras.push('<link rel="canonical" href="' + escapeXml(canonical) + '">');

    // 首屏 banner 预加载：直接从渲染结果里取出主题实际使用的背景图地址，
    // 保证与 CSS 请求的 URL 完全一致（已编码，无需再处理）
    const bannerMatch = html.match(
      /<div[^>]*id="banner"[^>]*style="[^"]*?url\('([^']+)'\)/i
    );
    if (bannerMatch) {
      headExtras.push(
        '<link rel="preload" as="image" href="' + escapeXml(bannerMatch[1]) + '" fetchpriority="high">'
      );
    }

    // og:url 与 canonical 保持一致（主题默认输出的是带 index.html 的地址）
    html = html.replace(
      /(<meta\s+property="og:url"\s+content=")[^"]*(")/i,
      function (match, open, close) {
        return open + escapeXml(canonical) + close;
      }
    );

    const injection = '\n<!-- seo/perf injected -->\n' + headExtras.join('\n') + '\n';
    if (!html.includes('</head>')) return html;
    return html.replace('</head>', injection + '</head>');
  },
  10
);
