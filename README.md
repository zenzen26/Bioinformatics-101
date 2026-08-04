# Bioinformatics101

A personal study notebook, kept in public — documenting the biology and chemistry foundations a
computer science background needs before touching bioinformatics tooling. Written by one person
learning this material from zero, in case it's useful to anyone else starting from the same
place. Programming comes in very late, deliberately: the point is to build biological and
chemical intuition first.

**Live site:** https://zenzen26.github.io/Bioinformatics-101/

## What's here

Each chapter is a self-contained lesson: prose with hover-defined terminology, inline diagrams,
small ungraded "quick check" questions after each idea, and — at the end — a flashcard deck, a
verifiable multiple-choice quiz, and a list of the sources used to write it. The full learning
path is tracked in [`docs/roadmap.md`](docs/roadmap.md), which changes as gaps show up.

## Tech stack

- [Vite](https://vite.dev/) + [React](https://react.dev/) — no server, static site
- [Tailwind CSS v4](https://tailwindcss.com/) — CSS-first config (`@theme` in `src/index.css`, no
  `tailwind.config.js`)
- [React Router](https://reactrouter.com/) — client-side routing
- [lucide-react](https://lucide.dev/) — icons, bundled at build time (no runtime icon CDN)
- Self-hosted variable fonts (Lexend, Inter, JetBrains Mono) — no runtime Google Fonts requests
- Deployed to GitHub Pages via GitHub Actions on every push to `main`

## Running locally

```bash
npm install
npm run dev       # start the dev server
npm run build     # production build to dist/
npm run preview   # preview the production build locally
npm run lint       # oxlint
```

## Project structure

```
src/
  components/
    common/       shared UI: GlossaryTerm tooltip, Callout, ConfusionNote, Chem formula
                   renderer, diagram components, ResourceList, SectionLink
    flashcards/    Flashcard, FlashcardDeck
    quiz/          QuizQuestion, QuizSection, MiniCheck (inline ungraded check)
    layout/        Navbar, Footer, ChapterLayout, ChapterSectionNav, ChapterPrevNext
    glossary/      GlossaryTerm hover-tooltip component
  data/
    chapters.json           chapter index, grouped by unit
    glossary.json           every hoverable term + definition
    flashcards/<id>.json    flashcard deck per chapter
    quizzes/<id>.json       quiz questions per chapter
  pages/
    chapters/     one file per chapter, e.g. Chapter0_0.jsx
    Home.jsx, Roadmap.jsx, Glossary.jsx
  hooks/          useGlossary, useChapterProgress, useScrollToHash
  assets/         self-hosted fonts, icons, images
  resources/      pdfs, slides referenced by chapters
docs/
  roadmap.md      the source-of-truth learning roadmap (living document)
```

## Content conventions

Full conventions live in [`CLAUDE.md`](CLAUDE.md) (used to brief AI assistance on this repo, but
equally useful as a human contributor guide). The short version:

- **Chemical notation must always render correctly** — formulas/equations go through the `Chem`
  component (or `ChemText` for JSON-driven strings, using `{{formula}}` markers), never as plain
  text. Coefficients render at normal size, subscripts small and after the letter, charges as
  real superscripts.
- **Every chapter ends the same way**: flashcards → verifiable quiz → resources & references.
  Small inline "quick check" questions go after each sub-section, not bundled at the end.
- **Quiz questions must use different numbers/molecules than any worked example already shown
  in the same chapter** — a question answerable from memory two paragraphs up tests recall, not
  understanding. Flashcards are the exception; reinforcing the exact worked example is their job.
- **Any technical term gets wrapped in `<GlossaryTerm id="...">`** on first use, with a matching
  entry in `src/data/glossary.json`.
- Facts are checked against primary/authoritative sources (OpenStax, IUPAC Gold Book,
  LibreTexts) — not Wikipedia.

## Found a problem with the content?

This is written by one person learning the material — errors and unclear explanations are
expected. Please [open an issue](https://github.com/zenzen26/Bioinformatics-101/issues/new/choose):

- **Content error** — a formula, definition, date, or fact that's just wrong
- **Confusing or hard to follow** — correct, but poorly explained
- **Site bug** — something's broken (layout, links, quiz/flashcard behavior)
- **New content request** — a topic that isn't covered yet
- **Other** — anything else

## License

Content and code are shared for personal/educational use. No warranty on accuracy — see the
disclaimer in the site footer.
