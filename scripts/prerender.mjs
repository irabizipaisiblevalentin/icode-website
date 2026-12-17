import { promises as fs } from "node:fs";
import path from "node:path";
import { pathToFileURL } from "node:url";

const root = process.cwd();
const clientDir = path.join(root, "dist");
const ssrEntry = path.join(root, "dist-ssr", "entry-prerender.js");

const { PRERENDER_ROUTES, renderRoute, resolveSeo, SITE_URL } = await import(
  pathToFileURL(ssrEntry).href
);

const PROTECTED_SHELL_ROUTES = ["/admin", "/admin/login"];

function escapeHtml(value) {
  return String(value)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}

function hasSeoMarker(tag) {
  return /\bdata-icode-seo\b/.test(tag);
}

function named(key) {
  return (tag) => tag.includes(`name="${key}"`);
}

function property(key) {
  return (tag) => tag.includes(`property="${key}"`);
}

function updateSeoTag(html, tagName, matches, attr, value) {
  const tagPattern = new RegExp(`<${tagName}\\b[^>]*>`, "gi");
  let replacements = 0;

  const result = html.replace(tagPattern, (tag) => {
    if (!hasSeoMarker(tag) || !matches(tag)) return tag;
    replacements += 1;

    const escaped = escapeHtml(value);
    const attrPattern = new RegExp(`\\s${attr}="[^"]*"`);
    if (attrPattern.test(tag)) {
      return tag.replace(attrPattern, ` ${attr}="${escaped}"`);
    }
    return tag.replace(/\s*\/?>$/, (end) => ` ${attr}="${escaped}"${end}`);
  });

  if (replacements === 0) {
    throw new Error(`Missing SEO tag <${tagName}> with ${attr}`);
  }
  return result;
}

function applySeoToHtml(template, seo, markup) {
  const canonical = `${SITE_URL}${seo.path}`;
  let html = template;

  html = html.replace(
    /<title\b[^>]*>[\s\S]*?<\/title>/i,
    `<title>${escapeHtml(seo.title)}</title>`,
  );

  html = updateSeoTag(
    html,
    "link",
    (tag) => tag.includes('rel="canonical"'),
    "href",
    canonical,
  );
  html = updateSeoTag(html, "meta", named("description"), "content", seo.description);
  html = updateSeoTag(html, "meta", named("robots"), "content", seo.robots);

  html = updateSeoTag(html, "meta", property("og:type"), "content", seo.ogType);
  html = updateSeoTag(html, "meta", property("og:site_name"), "content", "iCode AI");
  html = updateSeoTag(html, "meta", property("og:locale"), "content", "en_US");
  html = updateSeoTag(html, "meta", property("og:title"), "content", seo.title);
  html = updateSeoTag(html, "meta", property("og:description"), "content", seo.description);
  html = updateSeoTag(html, "meta", property("og:url"), "content", canonical);
  html = updateSeoTag(html, "meta", property("og:image"), "content", seo.image);
  html = updateSeoTag(html, "meta", property("og:image:alt"), "content", "iCode AI logo");

  html = updateSeoTag(html, "meta", named("twitter:card"), "content", "summary_large_image");
  html = updateSeoTag(html, "meta", named("twitter:title"), "content", seo.title);
  html = updateSeoTag(html, "meta", named("twitter:description"), "content", seo.description);
  html = updateSeoTag(html, "meta", named("twitter:url"), "content", canonical);
  html = updateSeoTag(html, "meta", named("twitter:image"), "content", seo.image);

  const rootMarker = '<div id="root"></div>';
  if (!html.includes(rootMarker)) {
    throw new Error("Missing #root element in dist/index.html");
  }
  return html.replace(rootMarker, `<div id="root">${markup}</div>`);
}

function outputPathFor(route) {
  if (route === "/") return path.join(clientDir, "index.html");
  return path.join(clientDir, route.replace(/^\//, ""), "index.html");
}

async function writeRoute(template, route, markup) {
  const seo = resolveSeo(route);
  const html = applySeoToHtml(template, seo, markup);
  const file = outputPathFor(route);

  await fs.mkdir(path.dirname(file), { recursive: true });
  await fs.writeFile(file, html, "utf8");
  return { route, canonical: `${SITE_URL}${seo.path}`, file: path.relative(root, file) };
}

const template = await fs.readFile(path.join(clientDir, "index.html"), "utf8");
const written = [];

for (const route of PRERENDER_ROUTES) {
  written.push(await writeRoute(template, route, renderRoute(route)));
}

for (const route of PROTECTED_SHELL_ROUTES) {
  written.push(await writeRoute(template, route, ""));
}

const sitemap = await fs.readFile(path.join(clientDir, "sitemap.xml"), "utf8");
const sitemapPaths = [...sitemap.matchAll(/<loc>([^<]+)<\/loc>/g)].map((match) => {
  const url = new URL(match[1]);
  return url.pathname;
});

for (const routePath of sitemapPaths) {
  const route = routePath === "/" ? "/" : routePath.replace(/\/$/, "");
  const expected = outputPathFor(route);
  await fs.access(expected);
}

console.log(`Prerendered ${PRERENDER_ROUTES.length} public routes.`);
console.log(`Created ${PROTECTED_SHELL_ROUTES.length} noindex protected shells.`);
console.log(`Validated ${sitemapPaths.length} sitemap URLs against output files.`);
for (const item of written) {
  console.log(`${item.route} -> ${item.file} (${item.canonical})`);
}
