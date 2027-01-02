# Learn to be an AI engineer

A personal learning site built with [Astro Starlight](https://starlight.astro.build/). It holds study notes, walkthroughs, and practice for becoming an AI engineer.

## Run locally

You need Node.js 22.23.4 or newer.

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

The script turns `[[Note]]` and `[[Note|label]]` into normal links, turns callouts into Starlight asides, turns `[!question]` and `[!success]` into reveal-answer blocks, and cleans the frontmatter. Unresolved wikilinks become plain text. Edit the result by hand before publishing it.

Names that must not appear in this public repo go in `scripts/private-terms.local.txt`, one per line. Git ignores that file, so keep it on your own computer and never write the names into the script. The script drops any frontmatter field or tag that holds one of them. Without the file, it keeps only the title and description. It does not check the body of the note.

## Content rules

- Neutral branding only. The site name is **Learn to be an AI engineer**. No logos, and no company branding.
- Do not commit raw course material, exercise or scoping organisations, data packs, team project content, notebook copies of course answers, official test or assessment questions, private artifact links, signed video links, or admin tooling.
- Reference files may be used to understand a topic. Write fresh pages in plain, friendly words. Do not copy passages from those files into this repo.
- Practice HTML goes in `public/practice/` only after an IP check: no leftover programme branding, and questions must be generic concept questions in original framing. If a file looks like official test content, or you cannot tell, leave it out.
- Diagrams in `public/diagrams/` carry no feedback menu or contact details of the tool that drew them. If you draw one again, delete its `<footer class="page-feedback no-print">` block. Keep the licence notices inside the file, and the comment above them that says what was changed.
- Before any public release, search the repo (case-insensitive) for programme names and fix every hit. Your private terms file does the search: `git grep -n -i -F -f scripts/private-terms.local.txt`.

## Contribute

Corrections, clearer explanations and new practice are welcome. Read [CONTRIBUTING.md](CONTRIBUTING.md) first. It covers how to run the tests, what to avoid, and the licences your work goes in under.

## Publish

The build in `dist/` is plain static files. Host it at the root of its own domain or subdomain. Links start at `/`, so a folder such as `example.com/learn/` will not work.

Before the first release:

1. Set `SITE_URL` in `src/site-settings.mjs`, so the sitemap and canonical links are right.
2. Set `REPORT_FORM_URL` in the same file (see below).
3. Run `npm run build`, then `npm test`. The tests also check that internal links and fragments resolve.
4. Upload the contents of `dist/` to the host.

There is no automatic deploy. Someone decides when each version goes live.

## Report an issue

Pages can show a **Report an issue with this page** link that opens a contact form on another site. The link stays hidden until `REPORT_FORM_URL` is set.

The link adds two query parameters, `report_page` (the page title) and `report_url` (the page address). Set the form to fill its fields from them. This site is static, so it never receives or stores a report itself.

The forms in `.github/ISSUE_TEMPLATE/` are for people who can open issues in this repository.

## Licences

This project uses two licences:

- **Code:** the [MIT License](LICENSE). You can use it for anything, as long as you keep the copyright and licence notice.
- **Lesson content:** [Creative Commons Attribution-ShareAlike 4.0 International](LICENSE-CC-BY-SA-4.0) (CC BY-SA 4.0). You can share and adapt it, even commercially, if you give credit and share your version under the same licence.

A simple test: what you read or look at in order to learn is lesson content, and what makes the site work is code.

| Where | Lesson content (CC BY-SA 4.0) | Code (MIT) |
| --- | --- | --- |
| `src/content/docs/` | The lessons | Code samples and runnable code cells inside them |
| `src/data/` | Quiz and exam questions, answers, explanations and topic maps | Helper functions and types |
| `src/components/visuals/` | The drawings and their wording | The styles and scripts |
| `public/practice/` | The flashcard text | The page that shows the cards |
| `diagrams/` and `public/diagrams/` | The words and layout of each diagram | None. The viewer code in `public/diagrams/` is Archify's |
| Everything else | None | All of it, including the other components |

To credit the lessons, you can use this line, and say if you changed anything:

> "Learn to be an AI engineer" by Sebastian Cheok and contributors, https://github.com/sebbysg/learn-ai-engineering, licensed under CC BY-SA 4.0 (https://creativecommons.org/licenses/by-sa/4.0/).

Some files include other people's work, which keeps its own licence. The main case is the 26 pages in `public/diagrams/`, which include code from Archify under the Apache License 2.0. [THIRD_PARTY_NOTICES.md](THIRD_PARTY_NOTICES.md) has the list.
