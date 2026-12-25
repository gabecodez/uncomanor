import { expect, test } from "bun:test";
import { pages, origin, publisher } from "./src/App";
import { articles } from "./src/library";

test("every internal link and asset resolves in the build", async () => {
  const paths = new Set<string>();
  for (const page of pages) {
    const html = await Bun.file("dist" + page.path + (page.path.endsWith("/") ? "index.html" : "")).text();
    for (const match of html.matchAll(/(?:src|href)="(\/[^"]*)"/g)) paths.add(match[1]!);
    expect(html.match(/<h1\b/g)?.length).toBe(1);
    expect(html).toContain('name="google-adsense-account" content="ca-' + publisher + '"');
    expect(html.includes("adsbygoogle.js?client=ca-" + publisher)).toBe(!!page.article);
    if (page.article) {
      expect(html).toContain('type="application/ld+json"');
      expect(html).toContain(page.article.imageSource);
      expect(Object.keys(page.article.sources).length).toBeGreaterThan(0);
    }
  }
  for (const item of articles) expect(paths.has(item.path)).toBe(true);
  for (const path of paths) {
    const file = "dist" + path + (path.endsWith("/") ? "index.html" : "");
    expect(await Bun.file(file).exists(), file).toBe(true);
  }
});

test("sitemap, publisher and robots files agree with the site", async () => {
  const sitemap = await Bun.file("dist/sitemap.xml").text();
  for (const page of pages) expect(sitemap.includes("<loc>" + origin + page.path + "</loc>")).toBe(!page.private);
  expect(await Bun.file("dist/ads.txt").text()).toBe("google.com, " + publisher + ", DIRECT, f08c47fec0942fa0\n");
  expect(await Bun.file("dist/robots.txt").text()).toContain(origin + "/sitemap.xml");
});

test("legacy publication links serve the canonical notices", async () => {
  for (const old of ["privacy-policy", "data-control", "about-us", "contact", "corrections-policy"]) {
    const canonical = ["privacy-policy", "data-control"].includes(old) ? "privacy" : "about";
    expect(await Bun.file("dist/" + old + "/index.html").text()).toBe(await Bun.file("dist/" + canonical + "/index.html").text());
  }
});

test("canonical pages have distinct metadata, and article data agrees with each guide", async () => {
  const titles = new Set<string>();
  const descriptions = new Set<string>();
  for (const page of pages.filter(page => !page.private)) {
    const html = await Bun.file("dist" + page.path + "index.html").text();
    const title = html.match(/<title>(.+?)<\/title>/)?.[1];
    expect(title).toBeTruthy();
    expect(titles.has(title!)).toBe(false);
    titles.add(title!);
    expect(descriptions.has(page.description)).toBe(false);
    descriptions.add(page.description);
    expect(html).toContain('rel="canonical" href="' + origin + page.path + '"');
    expect(html).not.toContain('content="noindex"');
    if (!page.article) continue;
    const json = html.match(/<script type="application\/ld\+json">(.+?)<\/script>/)?.[1];
    const [article, trail] = JSON.parse(json!);
    expect(article.headline).toBe(page.title);
    expect(article.mainEntityOfPage).toBe(origin + page.path);
    expect(article.datePublished).toBe(page.article.published);
    expect(trail.itemListElement.at(-1).item).toBe(article.mainEntityOfPage);
    expect(page.article.size.width).toBeGreaterThan(0);
  }
});
