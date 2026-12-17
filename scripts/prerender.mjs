// Ultimo passo di `npm run build`: scrive in dist le pagine con i testi già
// nell'HTML, per i motori di ricerca e i bot che non eseguono JavaScript.
// React all'avvio le sostituisce: vedi .prerender in style.css.
import { existsSync, readFileSync, rmSync, writeFileSync } from "node:fs";

process.env.NODE_ENV = "production"; // React senza gli avvisi di sviluppo

const dist = new URL("../dist/", import.meta.url);
const server = new URL("../dist-ssr/", import.meta.url);
const { SITE, pages, render, structuredData } = await import(new URL("entry-server.js", server));

const escape = (text) => text.replace(/&/g, "&amp;").replace(/"/g, "&quot;").replace(/</g, "&lt;");

// Se index.html cambia e un pezzo non si trova più, la build si ferma
function swap(html, pattern, value) {
  if (!pattern.test(html)) throw new Error(`prerender: ${pattern} non trovato in index.html`);
  return html.replace(pattern, () => value);
}

const template = readFileSync(new URL("index.html", dist), "utf8");

for (const { path, file, title, description, noindex } of pages) {
  // La copia è nascosta: con loading="lazy" le sue immagini non rallentano l'avvio
  const body = render(path).replace(/ loading="\w+"/g, "").replace(/<img /g, '<img loading="lazy" ');
  for (const [, asset] of body.matchAll(/src="\/(assets\/[^"]+)"/g)) {
    if (!existsSync(new URL(asset, dist))) throw new Error(`prerender: manca ${asset}`);
  }

  let html = swap(template, /<div id="root"><\/div>/, `<div id="root"><div class="prerender">${body}</div></div>`);
  if (title) {
    html = swap(html, /<title>.*?<\/title>/, `<title>${escape(title)}</title>`);
    html = swap(html, /<meta name="description"[^>]*>/, `<meta name="description" content="${escape(description)}" />`);
    for (const name of ['property="og', 'name="twitter']) {
      html = swap(html, new RegExp(`<meta ${name}:title"[^>]*>`), `<meta ${name}:title" content="${escape(title)}" />`);
      html = swap(html, new RegExp(`<meta ${name}:description"[^>]*>`), `<meta ${name}:description" content="${escape(description)}" />`);
    }
  }
  if (noindex) {
    html = swap(html, /<meta name="robots"[^>]*>/, '<meta name="robots" content="noindex" />');
    html = swap(html, /\s*<link rel="canonical"[^>]*>/, "");
    html = swap(html, /\s*<meta property="og:url"[^>]*>/, "");
  } else {
    html = swap(html, /<link rel="canonical"[^>]*>/, `<link rel="canonical" href="${SITE}${path}" />`);
    html = swap(html, /<meta property="og:url"[^>]*>/, `<meta property="og:url" content="${SITE}${path}" />`);
  }
  if (path === "/") {
    const json = JSON.stringify(structuredData).replace(/</g, "\\u003c");
    html = swap(html, /<\/head>/, `  <script type="application/ld+json">${json}</script>\n  </head>`);
  }
  writeFileSync(new URL(file, dist), html);
}

// Ogni pubblicazione è una modifica del sito: la data è quella della build
writeFileSync(
  new URL("sitemap.xml", dist),
  `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
  <url>
    <loc>${SITE}/</loc>
    <lastmod>${new Date().toISOString().slice(0, 10)}</lastmod>
  </url>
</urlset>
`
);

rmSync(server, { recursive: true });
console.log(`Pagine pronte: ${pages.map(({ file }) => file).join(", ")}`);
