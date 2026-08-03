# Bioinformatics101

A personal study notebook (not a commercial product) documenting bio/chem foundations for a
computer science background with zero prior biology or chemistry knowledge. Built with
Vite + React + Tailwind v4 (CSS-first config, no `tailwind.config.js`).

## Content rules

- **Chemical notation must always be visually correct and unambiguous.** Never write a formula,
  equation, or charge as plain text (e.g. `"2H2O"`, `"Na+"`, `"C2"`). Always render through:
  - `<Chem>` (`src/components/common/Chem.jsx`) for formulas/equations — parses a plain string
    like `2H2O` or `6CO2 + 6H2O -> C6H12O6 + 6O2` and renders coefficients at normal size,
    subscripts small and after the letter, and `->` as a real arrow.
  - Real `<sup>`/`<sub>` tags for one-off cases outside `<Chem>` (e.g. ion charges like
    `Na<sup>+</sup>`, isotope mass numbers like `<sup>12</sup>C`).
  - Component `title`/`question`/`answer` props that may contain a formula must be passed as JSX
    (e.g. `title={<><Chem>2C</Chem> vs <Chem>C2</Chem></>}`), not plain strings, since plain
    strings can't carry `<sub>`/`<sup>`.
  - JSON-driven strings (flashcards, quiz questions/options/explanations) can't hold JSX, so wrap
    formulas in `{{...}}` markers (e.g. `"How many atoms in {{3H2O}}?"`) and render the field
    through `<ChemText>` (`src/components/common/ChemText.jsx`), which splits on the markers and
    renders each one through `<Chem>`. Don't try to auto-detect formulas in plain text — it's
    unreliable (misses things like `NaCl`/`Na+` that have no digits, mis-splits equations with
    embedded `+`/`->`) — explicit markers are the only approach that's actually correct.
  - When contrasting coefficient vs. subscript vs. superscript-charge in the same place (e.g. a
    comparison table), label each example explicitly (e.g. a small "coefficient" / "subscript" /
    "top-left" tag) — don't rely on font size alone to carry the distinction, since two numbers of
    similar size sitting near a letter are easy to misread as the same thing.
- Every chapter ends with: flashcards → verifiable MCQ quiz → resources & references. Small
  ungraded "mini-check" questions (`MiniCheck` component) go inline after each sub-section, not
  bundled at the end.
- **Quiz questions must never reuse the same numbers/molecules as a worked example or mini-check
  already shown earlier in the same chapter.** A quiz answerable purely from memorizing a number
  seen two paragraphs up tests recall, not understanding. Test the same underlying skill with
  different inputs instead (e.g. if the chapter worked through balancing `CH4 + O2 -> CO2 + H2O`,
  the quiz should balance a different equation, like `H2 + O2 -> H2O`, not the same one).
  Flashcards are the exception — reinforcing the exact worked example is their job.
- Any technical term introduced in chapter prose should be wrapped in `<GlossaryTerm id="...">`
  on first use, with a matching entry added to `src/data/glossary.json`.
- Verify facts against primary/authoritative sources (OpenStax, IUPAC Gold Book, LibreTexts,
  peer-reviewed sources) — not Wikipedia.
- Use `<ConfusionNote>` (red/rose) for common misconceptions, `<Callout>` (amber) for asides/notes
  — these are visually distinct on purpose; don't mix their use.

## Design rules

- Notebook aesthetic, not a commercial SaaS/landing-page look: paper texture background,
  hand-drawn squiggle underlines, flat borders (no drop shadows/tilt on cards), sticky-note style
  callouts. Avoid big hero sections, marketing CTAs, or glossy cards.
- Mobile-first responsive across base/sm/md/lg/xl/2xl-6xl breakpoints.
- Fonts are self-hosted (`src/assets/fonts`, woff2, no runtime Google Fonts requests): Lexend
  (headings), Inter (body/UI), JetBrains Mono (code/formulas).
- Icons via `lucide-react` (bundled at build time), not a runtime icon CDN — consistent with
  self-hosted fonts.

## Structure

- `src/data/chapters.json` — chapter index, grouped by `unit` (e.g. "Unit 0 — Chemistry
  Foundations"), each chapter has a `number` (e.g. "0.0") distinct from its `unit`.
- `src/data/glossary.json`, `src/data/flashcards/<chapter-id>.json`,
  `src/data/quizzes/<chapter-id>.json` — content data, keyed by chapter id.
- `src/pages/chapters/` — one file per chapter page, wrapped in `ChapterLayout` (which handles the
  in-page section sidebar via `ChapterSectionNav`, top/bottom prev-next nav via
  `ChapterPrevNext`, and visited-chapter tracking in localStorage).
- Navbar's "Chapters" dropdown is 3 levels: Chapters (link to `/roadmap`) → Unit → individual
  chapter. Don't add a 4th (section-level) tier to the navbar — in-page sections belong in the
  chapter's own left sidebar, not the global nav.
- `docs/roadmap.md` — the source-of-truth learning roadmap. It's a living document and will change
  — don't treat it as fixed when planning new chapters.

## Commits

- Format: `[tag] category: message` (e.g. `[feat] nav: add chapter TOC rail`,
  `[content] chapter-0-0: add worked equation examples`, `[fix] chem: correct arrow rendering`).
- No co-authored-by trailer.
- Commit in small incremental logical groups, not one giant commit.
- Don't push without confirming with the user first, unless they've already asked for it in the
  same turn.
