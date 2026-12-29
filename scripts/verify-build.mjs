import { readFile, access } from "node:fs/promises";
import { resolve } from "node:path";
import assert from "node:assert/strict";
import { normalizeBase, routePath } from "../client/src/routes.ts";
import { projectsData } from "../client/src/data/content.ts";
const { listRoutes } = await import("../.prerender/entry-server.js");
const base = normalizeBase(process.env.BASE_PATH || "/");
const out = resolve("dist");
const domain = "https://joaoac.com.br";
const pages = listRoutes();
for (const page of pages) {
  const url = routePath(page);
  const html = await readFile(resolve(out, url.slice(1), "index.html"), "utf8");
  assert.equal((html.match(/<h1(?:\s|>)/g) || []).length, 1, url);
  assert(html.includes("data-route="), url);
  // Keep the SEO check strict, while reporting the actual and expected URLs.
  const canonicalLinks = [...html.matchAll(/<link\b[^>]*>/gi)]
    .map(([tag]) => tag)
    .filter(tag => /\brel\s*=\s*["']canonical["']/i.test(tag));
  assert.equal(
    canonicalLinks.length,
    1,
    "Expected exactly one canonical link: " + url
  );
  const canonicalHref = canonicalLinks[0].match(
    /\bhref\s*=\s*["']([^"']+)["']/i
  )?.[1];
  assert.equal(canonicalHref, domain + url, "Incorrect canonical URL: " + url);
  assert(
    html.includes('hreflang="pt-BR"') && html.includes('hreflang="en"'),
    url
  );
  // Check the localized footer on every generated page.
  const footer = html.match(/<footer\b[\s\S]*?<\/footer>/)?.[0];
  assert(footer, "Missing footer: " + url);
  const country = page.locale === "pt" ? "Brasil" : "Brazil";
  const otherCountry = page.locale === "pt" ? "Brazil" : "Brasil";
  assert(footer.includes(country) && !footer.includes(otherCountry), url);
  assert(
    !footer.includes("Built with React") &&
      !footer.includes("Construído com React"),
    url
  );

  if (page.kind === "home") {
    const featured = [...html.matchAll(/data-project-id="([^"]+)"/g)].map(
      ([, id]) => id
    );
    assert.deepEqual(
      featured,
      ["marcelandia-digital", "decorcolors", "orcontec"],
      "Incorrect home project selection or order: " + url
    );
  }

  if (page.kind === "projects") {
    const digitalSection = html.match(
      /<section class="project-category">(?:(?!<\/section>)[\s\S])*?data-digital-carousel=""[\s\S]*?<\/section>/
    )?.[0];
    assert(digitalSection, "Missing digital experiences carousel: " + url);
    const digitalProjects = [
      ...digitalSection.matchAll(/data-project-id="([^"]+)"/g),
    ].map(([, id]) => id);
    assert.equal(
      digitalProjects[0],
      "marcelandia-digital",
      "Marcelândia Digital must be first: " + url
    );
    assert.deepEqual(
      digitalProjects,
      projectsData.filter(project => project.category === "web").map(p => p.id),
      "Missing or reordered digital projects: " + url
    );
    assert(digitalProjects.includes("doce-sabor"), url);
    assert(!digitalSection.includes('class="project-grid"'), url);
  }

  if (page.kind === "education") {
    assert(
      !html.includes(otherCountry),
      "Incorrect country in education: " + url
    );
  }

  if (page.kind === "project") {
    const project = projectsData.find(item => item.id === page.id);
    const report = project?.pageSpeed;
    assert.equal(
      html.includes('class="pagespeed-table"'),
      Boolean(report),
      url
    );
    assert.equal(
      html.includes('class="pagespeed-table pagespeed-comparison-table"'),
      Boolean(report?.previousScores?.length),
      "Historical comparison visibility: " + url
    );
    if (report) {
      assert(html.includes("Google PageSpeed Insights"), url);
      assert(
        html.includes(`dateTime="${report.testedAt}"`) ||
          html.includes(`datetime="${report.testedAt}"`),
        url
      );

      // Confirm the translated page displays the exact shared report values.
      const metrics = [
        "performance",
        "accessibility",
        "bestPractices",
        "seo",
        "agenticNavigation",
      ];
      for (const metric of metrics) {
        const row = html.match(
          new RegExp(`<tr data-metric="${metric}">[\\s\\S]*?</tr>`)
        )?.[0];
        assert(row, "Missing PageSpeed metric " + metric + ": " + url);
        for (const device of ["mobile", "desktop"]) {
          const cell = row.match(
            new RegExp(`<td data-device="${device}">[\\s\\S]*?</td>`)
          )?.[0];
          assert(cell, "Missing PageSpeed device " + device + ": " + url);
          const cellContent = cell.replaceAll("<!-- -->", "");
          const value = report[device][metric];
          const score = typeof value === "number" ? value : value.passed;
          const total = typeof value === "number" ? 100 : value.total;
          assert(
            cellContent.includes(`<strong>${score}</strong>`) &&
              cellContent.includes(`<span>/${total}</span>`),
            "Incorrect PageSpeed score: " + url
          );
        }
      }

      // Verify the historical baseline, current scores and point changes.
      for (const previous of report.previousScores ?? []) {
        const { metric, device, score } = previous;
        const row = html.match(
          new RegExp(
            `<tr data-comparison-metric="${metric}" data-comparison-device="${device}">[\\s\\S]*?</tr>`
          )
        )?.[0];
        assert(row, "Missing historical comparison: " + url);
        assert(
          row.includes(`data-comparison-value="before">${score}</td>`),
          url
        );
        const latest =
          device === "unspecified"
            ? report.mobile[metric] === report.desktop[metric]
              ? report.mobile[metric]
              : null
            : report[device][metric];
        if (latest !== null) {
          const change = latest - score;
          const expectedChange = change > 0 ? `+${change}` : String(change);
          assert(
            row.includes(
              `data-comparison-value="after"><strong>${latest}</strong>`
            ),
            url
          );
          assert(row.includes(`>${expectedChange}</strong></td>`), url);
        } else {
          assert(row.includes("—"), "Uncomparable baseline: " + url);
        }
      }
    }
  }

  for (const [, link] of html.matchAll(/(?:href|src)="(\/[^"]+)"/g)) {
    if (link.startsWith("//")) continue;
    assert(link.startsWith(base), "External base path: " + link);
    const relative = link.slice(base.length).split(/[?#]/)[0];
    await access(resolve(out, relative));
  }
}
const sitemap = await readFile(resolve(out, "sitemap.xml"), "utf8");
assert.equal((sitemap.match(/<url>/g) || []).length, pages.length);
await access(resolve(out, "404.html"));
await access(resolve(out, "CNAME"));
await access(resolve(out, ".nojekyll"));
console.log(
  "Verified " +
    pages.length +
    " localized pages, metadata, internal links, sitemap, localized footer, project selection, digital carousel, PageSpeed reports and historical comparisons."
);
