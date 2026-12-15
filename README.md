# The Uncomanor

A retrospective website for The Uncomanor, an independent technology and politics publication active from 2020 to 2022.

[Visit the retrospective](https://uncomanor.com/)

## Run locally

Use Bun 1.4.5 as pinned in the deployment workflow. Run `bun install --frozen-lockfile`, `bun dev`, and `bun run build`. Open `http://localhost:3000` for local preview.

## Development

`src/App.tsx` contains the retrospective, `src/index.css` styles it, and `build.ts` produces `dist/` for GitHub Pages. Preview content changes at phone and desktop widths.
