# The Uncomanor

[The Uncomanor](https://uncomanor.com/) publishes illustrated explainers about science, history, technology, politics, and culture. The design draws on the [October 2022 front page](https://web.archive.org/web/20221005224119/https://www.uncomanor.com/).

## Local development

Use Bun 1.4.5, matching the GitHub Pages workflow. Run `bun install --frozen-lockfile` and `bun dev`, then open http://127.0.0.1:3000. Run `bun run typecheck`, `bun run build`, and `bun test` before publishing. GitHub Actions deploys the generated `dist/` directory on pushes to main.

## Publishing a guide

Add an entry to `src/library.ts` and an image source to `src/credits.json`. Set the publication date in YYYY-MM-DD format. Each article ID is also its permanent URL slug. Separate paragraphs with blank lines and prefix subheadings with `## `. Include the sources used for the piece, alternative text, and the image creator and license. Provide full and small images in `public/images/` named after the ID with the suffixes `.webp` and `-small.webp`. The first entry leads the front page and the next four are featured.

Bun renders the React templates in `src/App.tsx` into HTML at build time. Search and bookmarks run in the browser. The publisher constant supplies both the site-wide AdSense verification tag and ads.txt. Only article pages load the AdSense script. Manage ad formats, consent messages, and site review in the Google AdSense dashboard.
