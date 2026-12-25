import { cp, rm } from "node:fs/promises";
import { createElement } from "react";
import { renderToStaticMarkup } from "react-dom/server";
import { App, origin, pages, publisher } from "./src/App";

if (new Set(pages.map(p => p.path)).size !== pages.length) throw Error("Duplicate page URL");
await rm("dist", { recursive: true, force: true });
await cp("public", "dist", { recursive: true });
for (const asset of ["logo.svg","index.css"]) await cp("src/" + asset, "dist/" + asset);
const bundle = await Bun.build({
  entrypoints: ["src/frontend.tsx"], outdir: "dist", target: "browser", minify: true,
});
if (!bundle.success) throw new AggregateError(bundle.logs);

for (const page of pages) {
  const html = "<!doctype html>" + renderToStaticMarkup(createElement(App, { page }));
  await Bun.write("dist" + page.path + (page.path.endsWith("/") ? "index.html" : ""), html);
}
const urls = pages.filter(p => !p.private).map(p => `  <url><loc>${origin}${p.path}</loc></url>`);
await Bun.write("dist/sitemap.xml", `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${urls.join("\n")}
</urlset>
`);
await Bun.write("dist/robots.txt", `User-agent: *\nAllow: /\nSitemap: ${origin}/sitemap.xml\n`);
await Bun.write("dist/ads.txt", `google.com, ${publisher}, DIRECT, f08c47fec0942fa0\n`);
console.log(`Built ${pages.length} pages and ${urls.length} sitemap entries`);

// Keep links from the original publication and its consent notices working.
for (const [oldPath, target] of Object.entries({
  "privacy-policy": "privacy",
  "data-control": "privacy",
  "about-us": "about",
  "contact": "about",
  "corrections-policy": "about",
})) {
  await cp("dist/" + target, "dist/" + oldPath, {recursive:true});
}
