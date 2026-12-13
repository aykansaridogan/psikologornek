import { mkdir, readFile, writeFile } from "node:fs/promises";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { articles } from "../src/articles.js";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const outputDirectory = path.join(root, "dist");
const siteUrl = "https://psikologbusecoskun.com";
const publishedAt = new Date().toISOString().slice(0, 10);
const builtIndex = await readFile(path.join(outputDirectory, "index.html"), "utf8");
const stylesheet = builtIndex.match(/href="([^"]+\.css)"/)?.[1];
const arrowIcon = '<svg class="inline-arrow-icon" viewBox="0 0 16 16" width="12" height="12" aria-hidden="true"><path d="M4 12 12 4M5 4h7v7" fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" /></svg>';

if (!stylesheet) throw new Error("Üretilen CSS dosyası index.html içinde bulunamadı.");

function escapeHtml(value) {
  return String(value).replace(/[&<>"']/g, character => ({
    "&": "&amp;",
    "<": "&lt;",
    ">": "&gt;",
    "\"": "&quot;",
    "'": "&#39;",
  })[character]);
}

function articleCard(article) {
  return `<article class="article-card">
    <p class="eyebrow">${escapeHtml(article.category)}</p>
    <h2><a href="/yazilar/${escapeHtml(article.slug)}/">${escapeHtml(article.title)}</a></h2>
    <p>${escapeHtml(article.excerpt)}</p>
    <a class="article-card-link" href="/yazilar/${escapeHtml(article.slug)}/">Yazıyı oku ${arrowIcon}</a>
  </article>`;
}

function siteHeader() {
  return `<header class="site-header article-site-header">
    <div class="wrap article-site-nav">
      <a class="brand" href="/" aria-label="Buse Coşkun, ana sayfa"><span class="brand-mark">b.</span><span class="brand-name">Buse Coşkun</span></a>
      <nav aria-label="Ana menü"><a href="/">Ana sayfa</a><a href="/#about">Hakkımda</a><a href="/yazilar/">Yazılar</a><a href="/#contact">İletişim</a></nav>
    </div>
  </header>`;
}

function siteFooter() {
  return `<footer class="footer"><div class="wrap article-site-footer">
    <a class="footer-brand" href="/">Buse <em>Coşkun</em></a>
    <div><a href="/#contact">İletişim</a><a href="/yazilar/">Tüm psikoloji yazıları</a></div>
    <small>© ${new Date().getFullYear()} Buse Coşkun. Tüm hakları saklıdır.</small>
  </div></footer>`;
}

function pageDocument({ title, description, canonical, body, type = "website", schema }) {
  const image = `${siteUrl}/buse-coskun.jpeg`;
  const schemaTag = schema
    ? `<script type="application/ld+json">${JSON.stringify(schema).replace(/</g, "\\u003c")}</script>`
    : "";
  return `<!doctype html>
<html lang="tr">
  <head>
    <meta charset="UTF-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1.0" />
    <meta name="theme-color" content="#FFF0F3" />
    <meta name="description" content="${escapeHtml(description)}" />
    <meta name="author" content="Uzman Klinik Psikolog Buse Coşkun" />
    <meta name="robots" content="index, follow, max-image-preview:large" />
    <link rel="canonical" href="${escapeHtml(canonical)}" />
    <meta property="og:locale" content="tr_TR" />
    <meta property="og:type" content="${type}" />
    <meta property="og:site_name" content="Uzman Klinik Psikolog Buse Coşkun" />
    <meta property="og:title" content="${escapeHtml(title)}" />
    <meta property="og:description" content="${escapeHtml(description)}" />
    <meta property="og:url" content="${escapeHtml(canonical)}" />
    <meta property="og:image" content="${image}" />
    <meta name="twitter:card" content="summary_large_image" />
    <meta name="twitter:title" content="${escapeHtml(title)}" />
    <meta name="twitter:description" content="${escapeHtml(description)}" />
    <meta name="twitter:image" content="${image}" />
    ${schemaTag}
    <link rel="preconnect" href="https://fonts.googleapis.com" />
    <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin />
    <link href="https://fonts.googleapis.com/css2?family=Cormorant+Garamond:ital,wght@0,400;0,500;1,400;1,500&family=DM+Sans:wght@400;500;600;700&display=swap" rel="stylesheet" />
    <link rel="stylesheet" href="${escapeHtml(stylesheet)}" />
    <title>${escapeHtml(title)}</title>
  </head>
  <body class="site-page article-document">
    ${siteHeader()}
    ${body}
    ${siteFooter()}
  </body>
</html>`;
}

function renderArticle(article) {
  const canonical = `${siteUrl}/yazilar/${article.slug}/`;
  const wordCount = [article.intro, ...article.sections.flatMap(section => section.paragraphs)]
    .join(" ").split(/\s+/).length;
  const readingMinutes = Math.max(2, Math.ceil(wordCount / 180));
  const sections = article.sections.map(section => `<section>
    <h2>${escapeHtml(section.heading)}</h2>
    ${section.paragraphs.map(paragraph => `<p>${escapeHtml(paragraph)}</p>`).join("\n")}
  </section>`).join("\n");
  const related = articles
    .filter(item => item.slug !== article.slug && item.category === article.category)
    .slice(0, 3);
  const relatedSection = related.length ? `<aside class="related-articles">
    <h2>İlgili yazılar</h2>
    <div class="article-card-grid">${related.map(articleCard).join("\n")}</div>
  </aside>` : "";
  const body = `<main class="article-detail wrap">
    <nav class="article-breadcrumb" aria-label="İçerik yolu"><a href="/">Ana sayfa</a><span aria-hidden="true">/</span><a href="/yazilar/">Psikoloji yazıları</a><span aria-hidden="true">/</span><span>${escapeHtml(article.title)}</span></nav>
    <article>
      <header class="article-detail-heading">
        <p class="eyebrow">${escapeHtml(article.category)}</p>
        <h1>${escapeHtml(article.title)}</h1>
        <p class="article-lead">${escapeHtml(article.excerpt)}</p>
        <p class="article-byline">Uzman Klinik Psikolog Buse Coşkun <span aria-hidden="true">·</span> ${readingMinutes} dakika okuma</p>
      </header>
      <div class="article-body">
        <p class="article-intro">${escapeHtml(article.intro)}</p>
        ${sections}
        <aside class="article-disclaimer">Bu içerik genel bilgilendirme amacı taşır; tanı, tedavi veya kişiye özel profesyonel değerlendirme yerine geçmez.</aside>
        <section class="article-contact-cta">
          <p class="eyebrow">İletişim · Kadıköy / Suadiye</p>
          <h2>Merak ettiklerinizi<br /><em>konuşabiliriz.</em></h2>
          <p>Yüz yüze görüşme veya İstanbul genelinde online danışmanlık seçenekleri hakkında bilgi alın.</p>
          <a class="pill dark" href="/#contact">İletişime geç ${arrowIcon}</a>
        </section>
      </div>
    </article>
    ${relatedSection}
    <p class="article-back-link"><a href="/yazilar/">Tüm psikoloji yazılarına dön</a></p>
  </main>`;
  const schema = {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: article.title,
    description: article.description,
    image: [`${siteUrl}/buse-coskun.jpeg`],
    datePublished: publishedAt,
    dateModified: publishedAt,
    author: { "@type": "Person", name: "Buse Coşkun" },
    publisher: { "@type": "Person", name: "Buse Coşkun" },
    mainEntityOfPage: canonical,
    inLanguage: "tr-TR",
  };
  return pageDocument({ title: article.seoTitle, description: article.description, canonical, body, type: "article", schema });
}

const archiveBody = `<main class="article-archive wrap">
  <nav class="article-breadcrumb" aria-label="İçerik yolu"><a href="/">Ana sayfa</a><span aria-hidden="true">/</span><span>Psikoloji yazıları</span></nav>
  <header class="article-archive-heading">
    <p class="eyebrow">Kadıköy · İstanbul · Online</p>
    <h1>Psikoloji üzerine <em>yazılar.</em></h1>
    <p>Duygular, ilişkiler ve danışmanlık süreci hakkında bilgilendirici içerikler.</p>
  </header>
  <div class="article-card-grid">${articles.map(articleCard).join("\n")}</div>
</main>`;
const archiveSchema = {
  "@context": "https://schema.org",
  "@type": "CollectionPage",
  name: "Psikoloji yazıları | Buse Coşkun",
  description: "Duygular, ilişkiler ve psikolojik danışmanlık süreci üzerine bilgilendirici yazılar.",
  url: `${siteUrl}/yazilar/`,
  inLanguage: "tr-TR",
};

await mkdir(path.join(outputDirectory, "yazilar"), { recursive: true });
await writeFile(
  path.join(outputDirectory, "yazilar", "index.html"),
  pageDocument({
    title: "Psikoloji Yazıları | Kadıköy ve İstanbul | Buse Coşkun",
    description: "Duygular, ilişkiler ve psikolojik danışmanlık süreci üzerine Uzman Klinik Psikolog Buse Coşkun’un bilgilendirici yazıları.",
    canonical: `${siteUrl}/yazilar/`,
    body: archiveBody,
    schema: archiveSchema,
  }),
);

for (const article of articles) {
  const directory = path.join(outputDirectory, "yazilar", article.slug);
  await mkdir(directory, { recursive: true });
  await writeFile(path.join(directory, "index.html"), renderArticle(article));
}

const sitemapEntries = [
  `<url><loc>${siteUrl}/</loc><lastmod>${publishedAt}</lastmod></url>`,
  `<url><loc>${siteUrl}/yazilar/</loc><lastmod>${publishedAt}</lastmod></url>`,
  ...articles.map(article => `<url><loc>${siteUrl}/yazilar/${article.slug}/</loc><lastmod>${publishedAt}</lastmod></url>`),
];
await writeFile(
  path.join(outputDirectory, "sitemap.xml"),
  `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n  ${sitemapEntries.join("\n  ")}\n</urlset>\n`,
);

console.log(`Generated ${articles.length} psychology article pages and sitemap.`);
