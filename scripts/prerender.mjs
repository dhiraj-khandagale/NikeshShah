import fs from 'node:fs';
import path from 'node:path';
import { pathToFileURL } from 'node:url';
import { build } from 'vite';

const rootDir = process.cwd();
const distDir = path.resolve(rootDir, 'dist');
const ssrOutDir = path.resolve(rootDir, 'dist-ssr');

function escapeHtml(value) {
  return value
    .replaceAll('&', '&amp;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;')
    .replaceAll('"', '&quot;');
}

function buildSitemapXml(routes, baseDomain) {
  const origin = (baseDomain ?? 'https://canikeshshah.in').replace(/\/$/, '');
  const urls = routes
    .map((route) => `  <url>\n    <loc>${escapeHtml(`${origin}${route}`)}</loc>\n  </url>`)
    .join('\n');

  return `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls}\n</urlset>\n`;
}

async function main() {
  const templatePath = path.join(distDir, 'index.html');
  if (!fs.existsSync(templatePath)) {
    throw new Error('dist/index.html not found. Run vite build before prerendering.');
  }

  const template = fs.readFileSync(templatePath, 'utf-8');

  await build({
    logLevel: 'silent',
    build: {
      ssr: path.resolve(rootDir, 'src/entry-server.tsx'),
      outDir: ssrOutDir,
      emptyOutDir: true,
    },
  });

  const serverEntryPath = path.join(ssrOutDir, 'entry-server.js');
  const { getPrerenderConfig, renderRoute } = await import(pathToFileURL(serverEntryPath).href);
  const { enabledRoutes, allowIndexing, domain } = getPrerenderConfig();

  for (const route of enabledRoutes) {
    const { html, title, description, personSchema } = await renderRoute(route);

    let pageHtml = template
      .replace(/<title>[\s\S]*?<\/title>/, `<title>${escapeHtml(title)}</title>`)
      .replace(
        /<meta\s+name="description"[\s\S]*?\/>/,
        `<meta name="description" content="${escapeHtml(description)}" />`,
      )
      .replace(
        /<meta\s+property="og:title"[\s\S]*?\/>/,
        `<meta property="og:title" content="${escapeHtml(title)}" />`,
      )
      .replace(
        /<meta\s+property="og:description"[\s\S]*?\/>/,
        `<meta property="og:description" content="${escapeHtml(description)}" />`,
      )
      .replace('<div id="root"></div>', `<div id="root">${html}</div>`);

    if (allowIndexing) {
      pageHtml = pageHtml.replace(
        /\s*<meta\s+name="robots"\s+content="noindex,\s*nofollow"\s*\/>/i,
        '',
      );
    }

    if (personSchema) {
      pageHtml = pageHtml.replace(
        '</head>',
        `  <script id="person-structured-data" type="application/ld+json">${personSchema}</script>\n  </head>`,
      );
    }

    const outPath =
      route === '/'
        ? path.join(distDir, 'index.html')
        : path.join(distDir, route.slice(1), 'index.html');

    fs.mkdirSync(path.dirname(outPath), { recursive: true });
    fs.writeFileSync(outPath, pageHtml, 'utf-8');
    console.log(`Prerendered ${route} -> ${path.relative(rootDir, outPath)}`);
  }

  const sitemapXml = buildSitemapXml(enabledRoutes, domain);
  fs.writeFileSync(path.join(distDir, 'sitemap.xml'), sitemapXml, 'utf-8');
  fs.writeFileSync(path.join(rootDir, 'public', 'sitemap.xml'), sitemapXml, 'utf-8');
  console.log(`Generated sitemap.xml with ${enabledRoutes.length} active routes.`);

  fs.rmSync(ssrOutDir, { recursive: true, force: true });
}

main().catch((err) => {
  console.error('Prerendering failed:', err);
  process.exit(1);
});
