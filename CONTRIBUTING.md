# Contributing

Thank you for helping to improve **Learn to be an AI engineer**. Corrections, clearer explanations, new practice and code fixes are all welcome.

## Ways to help

- **Report something:** open an issue and pick the form that fits: a content error, an unclear explanation, a broken widget or link, or a suggestion.
- **Fix something small:** open a pull request straight away.
- **Add a lesson, widget or diagram:** open a suggestion first, so we can agree on it before you spend time on it.

## Run the site

You need Node.js 22.23.4 or newer.

```bash
npm install
npm run dev
```

Open the address that the terminal prints, usually `http://localhost:4321`.

Before you open a pull request, build the site and run the tests. The first command downloads the test browser, and you need it only once.

```bash
npx playwright install chromium
npm run build
npm test
```

## Where things are

- **Lessons:** `src/content/docs/`
- **Quizzes, mock exams and topic maps:** `src/data/`
- **Widgets and drawings:** `src/components/`
- **Diagrams:** the source is in `diagrams/` and the finished page is in `public/diagrams/`

## Content rules in brief

The [full rules](README.md#content-rules) are in the README.

- Write in your own words, in plain and friendly language. Do not copy passages from books, courses or other sites. Link to them instead.
- Do not add course material, real test or assessment questions, or anything private to an employer, client or team.
- Write practice questions yourself, about general concepts.
- Keep the branding neutral. Leave out logos and the names of training programmes.
- Keep every licence notice that is already in a file.

The site has a read-aloud button and should work with screen readers. Give images and diagrams a text description, and do not let colour or position carry meaning on its own.

## Licences for your contribution

This project uses two licences. Code is under MIT, and lesson content is under CC BY-SA 4.0. The [Licences section](README.md#licences) of the README shows which files are which.

When you open a pull request, you agree that:

- you wrote the work yourself, or you have the right to share it under these licences;
- each part goes in under the licence that the README gives for that kind of file;
- "Sebastian Cheok and contributors" is enough credit for your part when someone reuses it.

You keep the copyright in your work.

If you want to include someone else's work, say so in the pull request and name its source and licence. If its licence allows it here, add it to [THIRD_PARTY_NOTICES.md](THIRD_PARTY_NOTICES.md).

## What happens next

Sebastian reviews every change before it goes in, and may ask for edits or decide not to take it. The checks on the pull request need to pass first. A merged change reaches the public site only when Sebastian publishes the next version.
