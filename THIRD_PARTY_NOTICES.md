# Third-party notices

Some files in this repository include work by other people. That work keeps its own licence. The licences in the [README](README.md#licences) do not replace it.

## Archify, in the diagram pages

The 26 pages in `public/diagrams/` were drawn with [Archify](https://github.com/tt-a1i/archify) 3.5.0. Each page contains Archify's viewer code.

- Copyright (c) 2026 tt-a1i (Archify) and copyright (c) 2025 Cocoon AI.
- Licence: Apache License 2.0. Parts that Archify received under the MIT License before it changed licence stay under MIT.
- The full licence texts and Archify's own notices are inside every page, in the block with the id `archify-software-notices`. Keep that block when you edit or redraw a page.
- Change made for this site: Archify's feedback footer was removed from all 26 pages. A comment in each page says so.

The fonts below are embedded in the same pages. Both use the SIL Open Font License 1.1, and the full text is in each page's font styles.

- **JetBrains Mono:** Copyright 2020 The JetBrains Mono Project Authors (https://github.com/JetBrains/JetBrainsMono)
- **Excalifont:** Copyright 2024 Excalidraw (https://github.com/excalidraw/excalifont)

The words and layout of each diagram belong to this site and use the same licence as the lessons.

## Starlight, in the starter files

`public/favicon.svg`, `src/content.config.ts`, `tsconfig.json` and the two files in `.vscode/` come unchanged from the [Starlight](https://github.com/withastro/starlight) starter project. `astro.config.mjs` and `.gitignore` began as starter files too.

MIT License

Copyright (c) 2023 [Astro contributors](https://github.com/withastro/starlight/graphs/contributors)

Permission is hereby granted, free of charge, to any person obtaining a copy
of this software and associated documentation files (the "Software"), to deal
in the Software without restriction, including without limitation the rights
to use, copy, modify, merge, publish, distribute, sublicense, and/or sell
copies of the Software, and to permit persons to whom the Software is
furnished to do so, subject to the following conditions:

The above copyright notice and this permission notice shall be included in all
copies or substantial portions of the Software.

THE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND, EXPRESS OR
IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF MERCHANTABILITY,
FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT. IN NO EVENT SHALL THE
AUTHORS OR COPYRIGHT HOLDERS BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER
LIABILITY, WHETHER IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING FROM,
OUT OF OR IN CONNECTION WITH THE SOFTWARE OR THE USE OR OTHER DEALINGS IN THE
SOFTWARE.

## Packages that are not stored here

`npm install` downloads the packages listed in `package.json`, and runnable Python cells load Pyodide from a public server when a reader uses them. None of that code is in this repository. Each package keeps its own licence. A built copy of the site in `dist/` does include parts of some packages, such as fonts, KaTeX and Mermaid, so check their licences if you share a build.
