# Pending cross-chapter links

Plain-text forward-references to chapters that don't exist yet (`chapters.json`
has no entry, or `published: false`). Once the target chapter is written and
published, convert the reference into a real `<SectionLink to="..." chapter="...">`
and delete the row here.

Keep this list current whenever a chapter mentions "Chapter X.Y" in prose
without a matching real link — add a row instead of leaving it as a search
future-you has to redo.

## Chapter 0.1 — Atoms, bonds & molecular interactions

| Location | Text | Target (doesn't exist yet) |
|---|---|---|
| `Chapter0_1.jsx` ~L361, 0.1.3 Hydrogen bonds | "DNA base pairing... (returns in Chapter 1.3, Nucleic Acids)" | Chapter 1.3, Nucleic Acids |
| `Chapter0_1.jsx` ~L366, 0.1.3 Hydrogen bonds | "protein backbone... (returns in Chapter 1.2, Protein Structure)" | Chapter 1.2, Protein Structure |
| `Chapter0_1.jsx` ~L460, 0.1.5 Hydrophobic interactions | "Phospholipid bilayers (Chapter 1.6, Cell membranes)" | Chapter 1.6, Cell membranes |
| `Chapter0_1.jsx` ~L467, 0.1.5 Hydrophobic interactions | "Protein folding (Chapter 1.2, Protein structure)" | Chapter 1.2, Protein Structure (same target as above) |
| `Chapter0_1.jsx` ~L589, 0.1.7 pH, acids & bases | "protein structure in Chapter 1.2" | Chapter 1.2, Protein Structure (same target again) |

Note: Chapter 1.2 (Protein Structure) is referenced 3 times already — likely
the highest-value chapter to write next from a "close the loop" standpoint.

## Chapter 0.0 — Absolute basics

No pending forward-references currently (0.0 links to 0.1, which is now published).

## How to check this is still accurate

```
grep -rn "Chapter [0-9]\.[0-9]" src/pages/chapters/
```

Cross-reference hits against `src/data/chapters.json`'s `published` flags —
anything pointing at a chapter not in that file, or `published: false`, belongs
in this doc.
