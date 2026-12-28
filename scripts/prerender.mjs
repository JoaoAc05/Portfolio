import { readFile, writeFile, mkdir } from "node:fs/promises";
import { resolve, dirname } from "node:path";
import { pathToFileURL } from "node:url";
const { render, listRoutes, metadata } = await import(
  pathToFileURL(resolve(".prerender/entry-server.js")).href
);
const { routePath, normalizeBase } = await import(
  pathToFileURL(resolve("client/src/routes.ts")).href
);
const domain = "https://joaoac.com.br";
const base = normalizeBase(process.env.BASE_PATH || "/");
const out = resolve("dist");
const template = await readFile(resolve(out, "index.html"), "utf8");
const headClosingTag = /<\/head\s*>/i;
if (!headClosingTag.test(template)) {
  throw new Error("The HTML template must contain a closing </head> tag.");
}
const esc = s =>
  String(s)
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&#39;");
function make(page, { root = false, notfound = false } = {}) {
  const m = metadata(page),
    canonical = domain + routePath(page);
  const alts = notfound
    ? ""
    : ["en", "pt"]
        .map(
          l =>
            '<link rel="alternate" hreflang="' +
            (l === "pt" ? "pt-BR" : "en") +
            '" href="' +
            domain +
            routePath({ ...page, locale: l }) +
            '">'
        )
        .join("\n") +
      '\n<link rel="alternate" hreflang="x-default" href="' +
      domain +
      routePath({ ...page, locale: "en" }) +
      '">';
  const meta = [
    "<title>" + esc(m.title) + "</title>",
    '<meta name="description" content="' + esc(m.description) + '">',
    '<meta name="robots" content="' +
      (notfound || root ? "noindex, follow" : "index, follow") +
      '">',
    notfound ? "" : '<link rel="canonical" href="' + canonical + '">',
    alts,
    '<meta property="og:type" content="' +
      (page.kind === "article" ? "article" : "website") +
      '">',
    '<meta property="og:title" content="' + esc(m.title) + '">',
    '<meta property="og:description" content="' + esc(m.description) + '">',
    '<meta property="og:image" content="' + domain + "/" + esc(m.image) + '">',
    '<meta property="og:url" content="' + canonical + '">',
    '<meta property="og:locale" content="' +
      (page.locale === "pt" ? "pt_BR" : "en_US") +
      '">',
    '<meta name="twitter:card" content="summary_large_image">',
  ].join("\n");
  const detect = root
    ? '<script>(function(){try{var p=localStorage.getItem("portfolio-language");var l=p==="en"||p==="pt"?p:(navigator.languages||[navigator.language]).some(function(x){return /^pt(?:-|$)/i.test(x||"")})?"pt":"en";location.replace(' +
      JSON.stringify(base) +
      '+l+"/"+location.search+location.hash)}catch(e){}})()</script>'
    : "";
  return (
    template
      .replace(
        '<html lang="en">',
        '<html lang="' + (page.locale === "pt" ? "pt-BR" : "en") + '">'
      )
      // The optional marker may be removed during an HTML edit.
      // Always inject the generated metadata inside the head instead.
      .replace(/<!--\s*app-meta\s*-->/gi, "")
      .replace(headClosingTag, closingTag => meta + detect + "\n" + closingTag)
      .replace(
        '<div id="root"></div>',
        () =>
          '<div id="root" data-route="' +
          esc(JSON.stringify(page)) +
          '">' +
          render(page) +
          "</div>"
      )
  );
}
async function emit(relative, content) {
  const path = resolve(out, relative);
  await mkdir(dirname(path), { recursive: true });
  await writeFile(path, content);
}
const pages = listRoutes();
for (const page of pages) {
  await emit(routePath(page).slice(1) + "index.html", make(page));
}
await emit("index.html", make({ locale: "en", kind: "home" }, { root: true }));
await emit(
  "404.html",
  make({ locale: "en", kind: "notfound" }, { notfound: true })
);
for (const page of pages.filter(p => p.locale === "pt" && p.kind !== "home")) {
  const path = routePath(page),
    old = path.replace(/^\/pt\//, ""),
    destination = base + path.slice(1);
  await emit(
    old + "index.html",
    '<!doctype html><html lang="pt-BR"><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1"><meta name="robots" content="noindex, follow"><link rel="canonical" href="' +
      domain +
      path +
      '"><title>Conteúdo movido | João Cordeiro</title><script>location.replace(' +
      JSON.stringify(destination) +
      '+location.search+location.hash)</script><p>Página movida. <a href="' +
      esc(destination) +
      '">Continuar para a página atualizada</a>.</p></html>'
  );
}
const sitemap =
  '<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">\n' +
  pages
    .map(
      p =>
        "<url><loc>" +
        domain +
        routePath(p) +
        "</loc>" +
        ["en", "pt"]
          .map(
            l =>
              '<xhtml:link rel="alternate" hreflang="' +
              (l === "pt" ? "pt-BR" : "en") +
              '" href="' +
              domain +
              routePath({ ...p, locale: l }) +
              '"/>'
          )
          .join("") +
        '<xhtml:link rel="alternate" hreflang="x-default" href="' +
        domain +
        routePath({ ...p, locale: "en" }) +
        '"/></url>'
    )
    .join("\n") +
  "\n</urlset>";
await emit("sitemap.xml", sitemap);
await emit(
  "robots.txt",
  "User-agent: *\nAllow: /\nSitemap: " + domain + "/sitemap.xml\n"
);
await emit("CNAME", "joaoac.com.br\n");
await emit(".nojekyll", "");
console.log(
  "Generated " +
    pages.length +
    " localized pages, legacy redirects, root, 404 and sitemap."
);
