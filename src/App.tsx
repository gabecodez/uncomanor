import { ArrowRight, Bookmark, ChevronRight, Menu, Search, X } from "lucide-react";
import { articles, subjects, type Article } from "./library";

export const origin = "https://uncomanor.com";
export const publisher = "pub-7669980320440394";
const names = Object.keys(subjects);
const topicPath = (name: string) => "/categories/" + name.toLowerCase() + "/";
const description = "Explore science, history, technology, politics, and culture with illustrated guides from The Uncomanor.";
const home = { path: "/", title: "The Uncomanor", description };
export type Page = typeof home & { topic?: string; article?: Article; private?: boolean };
export const pages: Page[] = [
  home,
  ...Object.entries(subjects).map(([topic, description]) => ({ path: topicPath(topic), topic, title: topic, description })),
  ...articles.map(article => ({ article, path: article.path, title: article.title, description: article.summary })),
  { path: "/library/", title: "All articles", description: "Browse the full collection of illustrated explainers, with sources and related reading for each topic." },
  { path: "/search/", title: "Search", description, private: true },
  { path: "/saved/", title: "Saved articles", description: "Your reading list on this device.", private: true },
  { path: "/about/", title: "About The Uncomanor", description: "The publication, its history, and how to suggest a correction." },
  { path: "/privacy/", title: "Privacy", description: "How The Uncomanor uses browser storage, analytics, and hosting services." },
  { path: "/404.html", title: "Page not found", description: "This page may have moved.", private: true },
];

function Logo() {
  return <a href="/" className="logo"><img src="/logo.svg" width="162" height="50" alt="The Uncomanor home" /></a>;
}

function SearchForm({ large = false }) {
  return <form action="/search/" role="search" className={large ? "query" : "compact"}>
    <input name="q" aria-label="Search articles" placeholder="Search articles" type="search" maxLength={120}/>
    <button aria-label="Submit search"><Search size={20}/></button>
  </form>;
}

function Header({ topic }: { topic?: string }) {
  return <header>
    <div className="wrap mast">
      <Logo/>
      <nav id="sections" aria-label="Subjects">
        {names.map(name => <a key={name} href={topicPath(name)} aria-current={name === topic ? "page" : undefined}>{name}</a>)}
        <a className="mobile" href="/library/">All articles</a>
        <a className="mobile" href="/about/">About</a>
      </nav>
      <div className="tools">
        <SearchForm/>
        <a href="/search/" aria-label="Search" className="mobile"><Search/></a>
        <a href="/saved/" aria-label="Saved articles"><Bookmark size={22}/><span>Saved</span></a>
        <button className="mobile menu" aria-label="Subject menu" aria-expanded="false" aria-controls="sections"><Menu/><X/></button>
      </div>
    </div>
  </header>;
}

function Photo({ article: a, large = false, full = false }: { article: Article; large?: boolean; full?: boolean }) {
  return <img className={"photo " + a.id} alt={a.alt} width={a.size.width} height={a.size.height}
    loading={large ? "eager" : "lazy"} fetchPriority={large ? "high" : "auto"}
    src={"/images/" + a.id + (large ? "" : "-small") + ".webp"}
    srcSet={a.small.width >= a.size.width ? undefined : `/images/${a.id}-small.webp ${a.small.width}w, /images/${a.id}.webp ${a.size.width}w`}
    sizes={full ? "(max-width: 890px) 92vw, 820px" : large ? "(max-width: 800px) 100vw, 700px" : "(max-width: 580px) 95vw, 300px"}/>;
}

function Save({ a }: { a: Article }) {
  return <button className="save" data-save={a.id} aria-label={"Save " + a.title} aria-pressed="false">
    <Bookmark size={20}/><span>Save</span>
  </button>;
}

function Tag({ a }: { a: Article }) {
  return <a className="tag" href={topicPath(a.topic)}>{a.topic}</a>;
}

function Card({ a, row = false, indexed = false }: { a: Article; row?: boolean; indexed?: boolean }) {
  return <article className={row ? "row" : "card"} data-id={a.id}
    data-text={indexed ? a.text.toLowerCase() : undefined}>
    <a className="media" href={a.path} tabIndex={-1} aria-hidden="true"><Photo article={a}/></a>
    <div>
      <div className="line"><Tag a={a}/>{!row && <Save a={a}/>}</div>
      <h3><a href={a.path}>{a.title}</a></h3>
    </div>
  </article>;
}

function Heading({ children }: { children: string }) {
  return <h2 className="heading">{children}</h2>;
}

function Grid({ list, indexed = false }: { list: Article[]; indexed?: boolean }) {
  return <div className="grid">{list.map(a => <Card a={a} key={a.id} indexed={indexed}/>)}</div>;
}

function Home() {
  const a = articles[0]!;
  return <>
    <div className="front">
      <article className="lead">
        <a href={a.path} className="media" tabIndex={-1} aria-hidden="true"><Photo article={a} large/></a>
        <div className="line"><Tag a={a}/><span className="time">{a.minutes} min read</span><Save a={a}/></div>
        <h1><a href={a.path}>{a.title}</a></h1>
        <p>{a.summary}</p>
      </article>
      <section className="featured">
        <Heading>Featured Reads</Heading>
        {articles.slice(1,5).map(item => <Card a={item} key={item.id} row/>)}
      </section>
    </div>
    <section className="more">
      <div className="line"><Heading>More to Explore</Heading><a className="all" href="/library/">All articles <ArrowRight size={18}/></a></div>
      <Grid list={articles.slice(5,13)}/>
    </section>
    <section className="more">
      <Heading>From the Library</Heading>
      <Grid list={articles.slice(13,17)}/>
    </section>
  </>;
}

function Reading({ a }: { a: Article }) {
  const group = articles.filter(other => other.topic === a.topic);
  const next = group.indexOf(a) + 1;
  const related = [...group.slice(next), ...group.slice(0, next - 1)].slice(0,4);
  return <>
    <article className="reading">
      <div className="trail"><a href="/">Home</a><ChevronRight size={15}/><Tag a={a}/></div>
      <h1>{a.title}</h1>
      <p className="standfirst">{a.summary}</p>
      <div className="line meta"><a href="/about/">The Uncomanor</a><span className="time">{a.minutes} min read</span><Save a={a}/></div>
      <figure>
        <a className="media" href={a.imageSource}><Photo article={a} large full/></a>
        <figcaption><a href={a.imageSource}>{a.credit}</a> · {a.license ?
          <a href={"https://creativecommons.org/licenses/by-sa/" + a.license + "/"}>CC BY-SA {a.license}</a> : "Public domain"} · Wikimedia Commons · Resized for web</figcaption>
      </figure>
      <div className="prose">
        {a.blocks.map((block,i) => block.startsWith("## ") ? <h2 key={i}>{block.slice(3)}</h2> : <p key={i}>{block}</p>)}
        <p className="published">Published <time dateTime={a.published}>{new Date(a.published).toLocaleDateString("en-US", {dateStyle:"long", timeZone:"UTC"})}</time></p>
        <section className="sources">
          <h2>Sources and further reading</h2>
          <ul>{Object.entries(a.sources).map(([name,url]) => <li key={url}><a href={url}>{name}</a></li>)}</ul>
        </section>
      </div>
    </article>
    <section className="more"><Heading>{"More in " + a.topic}</Heading><Grid list={related}/></section>
  </>;
}

function Info({ path }: { path: string }) {
  if (path === "/about/") return <>
    <p>The Uncomanor began in Lancaster, Pennsylvania, where Gabe Sullivan published independent reporting and commentary about technology and politics from April 2020 to October 2022.</p>
    <p>Today the site is a collection of short, illustrated guides. Each starts with a question or an object you can examine, from a line of poetry to a photograph taken in lunar orbit.</p>
    <h2>How these guides are made</h2>
    <p>The guides were written with AI assistance using the references linked in each guide. Those links lead to primary documents, museum collections, scientific agencies, and other background reading. Follow the credit below an image for its source and licensing details.</p>
    <h2>Corrections and contact</h2>
    <p>To suggest a correction, <a href="https://github.com/gabecodez/uncomanor/issues/new">open a public issue on GitHub</a> with the article link, the passage in question, and a supporting source. Please leave personal information out of public reports.</p>
    <p><a href="https://web.archive.org/web/20221005224119/https://www.uncomanor.com/">Visit the October 2022 front page at the Internet Archive</a>.</p>
  </>;
  if (path === "/privacy/") return <>
    <p>Reading articles requires no account. When you save an article, this site stores its identifier in this browser on this device. Unsave it or clear site data to remove it.</p>
    <h2>Search and hosting</h2>
    <p>Search results are filtered in your browser. A submitted search appears in the page address and can be included in browser history and hosting logs. Avoid putting private details into search queries.</p>
    <p><a href="https://docs.github.com/en/site-policy/privacy-policies/github-general-privacy-statement">GitHub Pages</a> hosts this site and may process request information such as IP addresses. We use <a href="https://developers.cloudflare.com/web-analytics/about/">Cloudflare Web Analytics</a> to measure page visits and performance. Images and typefaces are hosted with the site.</p>
    <h2>Advertising and outside links</h2>
    <p>Article pages load Google AdSense. Google and other advertising partners may use cookies, device identifiers, IP addresses, and information about visits to this and other sites to serve and measure ads. Where permitted, these visits can influence the personalized ads you see here and elsewhere.</p>
    <p>Read <a href="https://policies.google.com/technologies/partner-sites">how Google uses data on partner sites</a>. You can adjust personalized advertising in <a href="https://myadcenter.google.com/">My Ad Center</a>, visit <a href="https://optout.aboutads.info/">AdChoices</a> for participating vendors, or manage cookies in your browser. Where a consent message is shown, use its controls to make or change your choices.</p>
    <p>When you follow links to other sites, their privacy practices apply.</p>
    <p>For questions, see <a href="/about/">contact information</a>.</p>
  </>;
  return <><p>This page may have moved. Try the <a href="/library/">article library</a> or visit the <a href="/">front page</a>.</p></>;
}

function Content({ page }: { page: Page }) {
  if (page.path === "/") return <Home/>;
  if (page.article) return <Reading a={page.article}/>;
  const search = page.path === "/search/";
  const saved = page.path === "/saved/";
  if (page.topic || search || saved || page.path === "/library/") return <section className="collection">
    <h1>{page.title}</h1>
    {search ? <SearchForm large/> : <p className="standfirst">{page.description}</p>}
    {search && <p id="count" aria-live="polite"/>}
    {(search || saved) && <noscript>Enable JavaScript for {search ? "search" : "your reading list"}, or browse <a href="/library/">all articles</a>.</noscript>}
    <div id={saved ? "saved" : search ? "results" : undefined}>
      <Grid list={articles.filter(a => !page.topic || a.topic === page.topic)} indexed={search}/>
      <p className="empty" hidden>{saved ? "No saved articles yet. Select the bookmark on an article to keep it here." : "No matches. Try a broader term like “Moon” or “history”."} <a href="/library/">Browse all articles</a></p>
    </div>
  </section>;
  return <div className="prose info"><h1>{page.title}</h1><Info path={page.path}/></div>;
}

export function App({ page }: { page: Page }) {
  const title = page.path === "/" ? "The Uncomanor | Science, History, Technology, Politics & Culture"
    : page.path === "/about/" ? page.title
    : (page.topic ? page.topic + " Guides and Explainers" : page.title) + " | The Uncomanor";
  const url = origin + page.path;
  const a = page.article;
  const cover = a ?? articles.find(item => item.topic === page.topic) ?? articles[0]!;
  const image = origin + "/images/" + cover.id + ".webp";
  const publisherInfo = {"@type":"Organization", name:"The Uncomanor", url:origin + "/about/", logo:origin + "/logo.svg"};
  const schema = a ? [
    {
      "@context":"https://schema.org", "@type":"Article", headline:a.title, description:a.summary,
      datePublished:a.published, articleSection:a.topic, mainEntityOfPage:url, image,
      author:publisherInfo, publisher:publisherInfo, citation:Object.values(a.sources),
    },
    {
      "@context":"https://schema.org", "@type":"BreadcrumbList",
      itemListElement:[
        {"@type":"ListItem", position:1, name:"Home", item:origin + "/"},
        {"@type":"ListItem", position:2, name:a.topic, item:origin + topicPath(a.topic)},
        {"@type":"ListItem", position:3, name:a.title, item:url},
      ],
    },
  ] : page.path === "/" ? {
    "@context":"https://schema.org", "@type":"WebSite", name:"The Uncomanor", url, publisher:publisherInfo,
  } : null;
  return <html lang="en">
    <head>
      <meta charSet="utf-8"/>
      <meta name="viewport" content="width=device-width, initial-scale=1"/>
      <title>{title}</title>
      <meta name="description" content={page.description}/>
      {page.private ? <meta name="robots" content="noindex"/> : <><link rel="canonical" href={url}/><meta name="robots" content="max-image-preview:large"/></>}
      <meta name="google-adsense-account" content={"ca-" + publisher}/>
      {a && <script async crossOrigin="anonymous" src={"https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=ca-" + publisher}/>}
      <meta property="og:type" content={a ? "article" : "website"}/>
      <meta property="og:url" content={url}/><meta property="og:title" content={title}/>
      <meta property="og:description" content={page.description}/><meta property="og:image" content={image}/>
      <meta property="og:site_name" content="The Uncomanor"/>
      <meta property="og:image:alt" content={cover.alt}/>
      <meta name="twitter:card" content="summary_large_image"/>
      <link rel="icon" href="/logo.svg"/>
      <link rel="preload" as="font" type="font/woff2" href="/inter.woff2" crossOrigin="anonymous"/>
      <link rel="stylesheet" href="/index.css"/>
      <script defer src="/frontend.js"/>
      {schema && <script type="application/ld+json" dangerouslySetInnerHTML={{__html:JSON.stringify(schema).replaceAll("<","\\u003c")}}/>}
    </head>
    <body>
      <a href="#main" className="skip">Skip to content</a>
      <Header topic={page.topic ?? a?.topic}/>
      <main className="wrap" id="main"><Content page={page}/></main>
      <footer><div className="wrap"><Logo/><nav aria-label="Footer">
        <a href="/library/">All articles</a><a href="/saved/">Saved</a><a href="/about/">About &amp; contact</a><a href="/privacy/">Privacy</a>
      </nav></div></footer>
      <div role="status" id="notice"/>
      <script defer src="https://static.cloudflareinsights.com/beacon.min.js" data-cf-beacon='{"token":"6c02536a768548bfb84f162a294cee5f"}'/>
    </body>
  </html>;
}
