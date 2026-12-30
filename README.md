# Learn to be an AI engineer

A personal learning site built with [Astro Starlight](https://starlight.astro.build/). It holds study notes, walkthroughs, and practice for becoming an AI engineer.

## Run locally

You need Node.js 22 or newer.

```bash
npm install
npm run dev
```

Then open the URL printed in the terminal (usually `http://localhost:4321`).

To make a production build:

```bash
npm run build
```

Preview that build with `npm run preview`.

## Convert Obsidian notes

```bash
node scripts/convert-obsidian.mjs path/to/note.md --map scripts/note-url-map.json --out path/to/out.md
```

The script turns `[[Note]]` and `[[Note|label]]` into normal links, turns callouts into Starlight asides, turns `[!question]` and `[!success]` into reveal-answer blocks, and drops frontmatter fields that name a training programme. Unresolved wikilinks become plain text. Edit the result by hand before publishing it.

## Content rules

- Neutral branding only. The site name is **Learn to be an AI engineer**. No logos, and no company branding.
- Do not commit raw course material, exercise or scoping organisations, data packs, team project content, notebook copies of course answers, official test or assessment questions, private artifact links, signed video links, or admin tooling.
- Reference files may be used to understand a topic. Write fresh pages in plain, friendly words. Do not copy passages from those files into this repo.
- Practice HTML goes in `public/practice/` only after an IP check: no leftover programme branding, and questions must be generic concept questions in original framing. If a file looks like official test content, or you cannot tell, leave it out.
- Before any public release, search the repo (case-insensitive) for programme names and fix every hit.

## Deploy

`.github/workflows/deploy-pages.yml` can publish to GitHub Pages, but it runs only when started by hand (`workflow_dispatch`). Do not enable GitHub Pages, and do not add a push trigger, until the content review is approved.

This repository stays private until that review is done.

## Report an issue

Every page has a **Report an issue with this page** link. It opens a new GitHub issue with the page title and URL filled in. The link only works once this repository is public, because a private repository does not accept issues from visitors.

Issue forms live in `.github/ISSUE_TEMPLATE/`: content error, unclear explanation, broken widget or link, and suggestion.
