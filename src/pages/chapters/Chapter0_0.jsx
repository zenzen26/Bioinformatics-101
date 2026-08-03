import ChapterLayout from "../../components/layout/ChapterLayout";
import GlossaryTerm from "../../components/glossary/GlossaryTerm";
import MiniCheck from "../../components/quiz/MiniCheck";
import Callout from "../../components/common/Callout";
import ChemFormula from "../../components/common/ChemFormula";
import FlashcardDeck from "../../components/flashcards/FlashcardDeck";
import QuizSection from "../../components/quiz/QuizSection";
import ResourceList from "../../components/common/ResourceList";
import { AtomDiagram, MoleculeDiagram, CompoundDiagram } from "../../components/common/AtomDiagram";
import flashcardData from "../../data/flashcards/0-0-absolute-basics.json";
import quizData from "../../data/quizzes/0-0-absolute-basics.json";

const glucose = [
  { type: "text", text: "C" },
  { type: "sub", text: "6" },
  { type: "text", text: "H" },
  { type: "sub", text: "12" },
  { type: "text", text: "O" },
  { type: "sub", text: "6" },
];

const resources = [
  {
    title: "OpenStax Biology 2e — 2.1 Atoms, Isotopes, Ions, and Molecules",
    url: "https://openstax.org/books/biology-2e/pages/2-1-atoms-isotopes-ions-and-molecules-the-building-blocks",
    type: "Textbook",
  },
  {
    title: "OpenStax Chemistry 2e — 2.3 Atomic Structure and Symbolism",
    url: "https://openstax.org/books/chemistry-2e/pages/2-3-atomic-structure-and-symbolism",
    type: "Textbook",
  },
  {
    title: "Chemistry LibreTexts — Drawing Chemical Structures (skeletal formulas)",
    url: "https://chem.libretexts.org/Bookshelves/Organic_Chemistry/Organic_Chemistry_(OpenStax)/01%3A_Structure_and_Bonding/1.12%3A_Drawing_Chemical_Structures",
    type: "Reference",
  },
  {
    title: "OpenStax Biology 2e — 8.1 Overview of Photosynthesis",
    url: "https://openstax.org/books/biology-2e/pages/8-1-overview-of-photosynthesis",
    type: "Textbook",
  },
  {
    title: "IUPAC Gold Book — atomic number, isotope, ion, covalent bond, molecule",
    url: "https://goldbook.iupac.org/",
    type: "Reference",
  },
  {
    title: "Khan Academy — Chemistry library (atoms, compounds, ions)",
    url: "https://www.khanacademy.org/science/chemistry",
    type: "Course",
  },
];

export default function Chapter0_0() {
  return (
    <ChapterLayout chapterId="0-0-absolute-basics">
      <p className="font-body text-xs font-semibold uppercase tracking-wide text-teal-700">
        Unit 0 — Chemistry Foundations · 0.0
      </p>
      <h1 className="underline-squiggle mt-1 inline-block font-heading text-2xl font-bold text-ink-900 sm:text-3xl">
        Absolute basics: periodic table, formulas &amp; chemical sentences
      </h1>
      <p className="mt-4 font-body text-sm leading-relaxed text-ink-700 sm:text-base">
        Start here if terms like "periodic table," reading{" "}
        <ChemFormula parts={[{ type: "text", text: "H" }, { type: "sub", text: "2" }, { type: "text", text: "O" }]} />
        , or balancing an equation feel unfamiliar. That's normal for a computer science
        background — the rest of the roadmap builds directly on this chapter.
      </p>

      {/* 0.0.0 */}
      <h2 className="mt-10 font-heading text-xl font-bold text-ink-900 sm:text-2xl">
        0.0.0 — Atom vs. molecule vs. compound
      </h2>
      <p className="mt-3 font-body text-sm leading-relaxed text-ink-700 sm:text-base">
        Three words the rest of this chapter uses without re-explaining:
      </p>
      <ul className="mt-3 flex flex-col gap-2 font-body text-sm leading-relaxed text-ink-700 sm:text-base">
        <li>
          <GlossaryTerm id="atom">Atom</GlossaryTerm> — the smallest unit of a single{" "}
          <GlossaryTerm id="element">element</GlossaryTerm>: a nucleus of protons and neutrons,
          surrounded by electrons. One carbon atom, one oxygen atom.
        </li>
        <li>
          <GlossaryTerm id="molecule">Molecule</GlossaryTerm> — two or more atoms bonded together,
          acting as one unit. Can be the same element (O2, two oxygen atoms bonded) or different
          elements.
        </li>
        <li>
          <GlossaryTerm id="compound">Compound</GlossaryTerm> — a molecule (or, for ionic
          substances, a repeating structure — see 0.0.2) made of two or more{" "}
          <em>different</em> elements in a fixed ratio. Every compound is a molecule, but not
          every molecule is a compound: O2 is a molecule but not a compound (only one element);
          H2O is both (two different elements bonded).
        </li>
      </ul>
      <p className="mt-3 font-body text-sm leading-relaxed text-ink-700 sm:text-base">
        A small type hierarchy: atom is the base unit, molecule is any bonded group of atoms,
        compound is the subset of molecules mixing more than one element. Same distinction
        applies later to DNA and proteins.
      </p>

      <div className="mt-2 grid grid-cols-1 gap-4 sm:grid-cols-3">
        <AtomDiagram />
        <MoleculeDiagram />
        <CompoundDiagram />
      </div>

      <MiniCheck
        question="Is O2 (two oxygen atoms bonded together) a compound? Why or why not?"
        answer="No. O2 is a molecule, but not a compound, because a compound requires two or more different elements. O2 is only one element (oxygen), just two atoms of it bonded together."
      />

      {/* 0.0.1 */}
      <h2 className="mt-10 font-heading text-xl font-bold text-ink-900 sm:text-2xl">
        0.0.1 — The periodic table, but only the biology-relevant corner
      </h2>
      <p className="mt-3 font-body text-sm leading-relaxed text-ink-700 sm:text-base">
        You don't need all 118 elements. Two things define an atom's identity:
      </p>
      <ul className="mt-3 flex flex-col gap-2 font-body text-sm leading-relaxed text-ink-700 sm:text-base">
        <li>
          <GlossaryTerm id="atomic-number">Atomic number</GlossaryTerm> — the count of protons in
          the nucleus. Same atomic number = same element, always. Change only the neutron count
          and you get a different <GlossaryTerm id="isotope">isotope</GlossaryTerm> of the same
          element.
        </li>
        <li>
          <GlossaryTerm id="element-symbol">Element symbol</GlossaryTerm> — a one- or two-letter
          code used identically in every language, like a currency code. Some come from Latin,
          not English: sodium is <strong>Na</strong> (<em>natrium</em>), potassium is{" "}
          <strong>K</strong> (<em>kalium</em>) — the most common source of confusion here.
        </li>
      </ul>

      <div className="paper-shadow my-6 overflow-x-auto rounded-sm border border-paper-line bg-paper-50">
        <table className="w-full min-w-[420px] border-collapse text-left font-body text-sm">
          <caption className="p-3 text-left text-xs font-semibold uppercase tracking-wide text-teal-700">
            CHNOPS — roughly 97–98% of living biomass
          </caption>
          <thead>
            <tr className="border-b border-paper-line text-xs uppercase tracking-wide text-sub-500">
              <th className="p-3 font-semibold">Element</th>
              <th className="p-3 font-semibold">Symbol</th>
              <th className="p-3 font-semibold">Atomic #</th>
              <th className="p-3 font-semibold">Role in biology</th>
            </tr>
          </thead>
          <tbody>
            {[
              ["Hydrogen", "H", 1, "Water, all organic molecules; forms 1 bond"],
              ["Carbon", "C", 6, "Backbone of every organic molecule; forms 4 bonds"],
              ["Nitrogen", "N", 7, "Proteins, DNA/RNA bases; forms 3 bonds"],
              ["Oxygen", "O", 8, "Water, carbohydrates, respiration; forms 2 bonds"],
              ["Phosphorus", "P", 15, "DNA/RNA backbone, ATP; forms 5 bonds"],
              ["Sulfur", "S", 16, "Amino acids cysteine & methionine; forms 2 bonds"],
            ].map(([name, sym, z, role]) => (
              <tr key={sym} className="border-b border-paper-line last:border-0">
                <td className="p-3">{name}</td>
                <td className="p-3 font-mono font-semibold text-teal-700">{sym}</td>
                <td className="p-3 font-mono tabular-nums">{z}</td>
                <td className="p-3 text-ink-700">{role}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <p className="font-body text-sm leading-relaxed text-ink-700 sm:text-base">
        A handful of other elements matter as <GlossaryTerm id="ion">ions</GlossaryTerm> — atoms
        that lost or gained electrons and carry a charge. Losing electrons gives a positive{" "}
        <GlossaryTerm id="cation">cation</GlossaryTerm> (Na+, K+, Ca2+); gaining electrons gives a
        negative <GlossaryTerm id="anion">anion</GlossaryTerm> (Cl-).
      </p>
      <ul className="mt-3 flex flex-col gap-1.5 font-body text-sm leading-relaxed text-ink-700 sm:text-base">
        <li>Sodium (Na, 11), potassium (K, 19), calcium (Ca, 20) — nerve signaling, muscle contraction</li>
        <li>Chlorine (Cl, 17) — charge balance, as chloride</li>
        <li>Magnesium (Mg, 12) — ATP stabilization, enzyme cofactor</li>
        <li>Iron (Fe, 26) — oxygen transport in hemoglobin</li>
      </ul>
      <p className="mt-3 font-body text-sm leading-relaxed text-ink-700 sm:text-base">
        An ion's charge (+ or −) is different from the atom-count subscript in 0.0.2 — both are
        small numbers stuck to a symbol, but they mean different things.
      </p>

      <Callout title="Why carbon specifically?">
        Carbon (atomic number 6) forms four stable bonds at once and links to itself in long
        chains and rings — the reason organic chemistry, and therefore biology, is built on
        carbon. Same "always 4 bonds" rule returns in 0.0.4 for skeletal structures.
      </Callout>

      <MiniCheck
        question="What does an atom's atomic number actually tell you?"
        answer="Its number of protons — which uniquely identifies which element it is. Two atoms with the same atomic number are always the same element, even if their neutron counts (isotopes) differ."
      />

      {/* 0.0.2 */}
      <h2 className="mt-10 font-heading text-xl font-bold text-ink-900 sm:text-2xl">
        0.0.2 — Reading chemical formulas
      </h2>
      <p className="mt-3 font-body text-sm leading-relaxed text-ink-700 sm:text-base">
        A <GlossaryTerm id="chemical-formula">chemical formula</GlossaryTerm> is a compact list of
        which elements are present and how many atoms of each. Two rules:
      </p>
      <ul className="mt-3 flex flex-col gap-2 font-body text-sm leading-relaxed text-ink-700 sm:text-base">
        <li>
          <GlossaryTerm id="subscript">Subscript</GlossaryTerm> (small number after a symbol) —
          atom count <em>inside one molecule</em>. No subscript = exactly 1, like an omitted array
          index or a default quantity.
        </li>
        <li>
          <GlossaryTerm id="coefficient">Coefficient</GlossaryTerm> (normal-sized number in front
          of the whole formula) — how many <em>whole copies</em> of that molecule, multiplying
          every atom count inside, like multiplying a struct literal by 3.
        </li>
      </ul>

      <ul className="mt-4 flex flex-col gap-1.5 font-body text-sm leading-relaxed text-ink-700 sm:text-base">
        <li>
          <ChemFormula parts={[{ type: "text", text: "H" }, { type: "sub", text: "2" }, { type: "text", text: "O" }]} />{" "}
          — 2 hydrogen + 1 oxygen (no subscript on O = 1) = water
        </li>
        <li>
          <ChemFormula parts={glucose} /> — 6 carbon + 12 hydrogen + 6 oxygen = glucose, 24 atoms
          total (returns in 0.0.3)
        </li>
        <li>
          <ChemFormula parts={[{ type: "text", text: "CO" }, { type: "sub", text: "2" }]} /> — 1
          carbon + 2 oxygen = carbon dioxide
        </li>
        <li>
          <ChemFormula parts={[{ type: "sub", text: "2" }, { type: "text", text: "H" }, { type: "sub", text: "2" }, { type: "text", text: "O" }]} />
          {" "}("2H2O") — coefficient 2: 2 whole water molecules = 4 hydrogen + 2 oxygen, 6 atoms
          total. Contrast a hypothetical single molecule "H4O2" — same atom count, different
          chemical claim. Coefficient and subscript are not interchangeable.
        </li>
      </ul>

      <Callout title="NaCl isn't quite a molecule">
        NaCl is an <GlossaryTerm id="ionic-compound">ionic compound</GlossaryTerm>: Na+ and Cl−
        ions in a repeating crystal lattice, not a discrete two-atom unit like H2O. Technically a{" "}
        <GlossaryTerm id="formula-unit">formula unit</GlossaryTerm> — the simplest whole-number
        ion ratio. Not every formula is a molecule.
      </Callout>

      <MiniCheck
        question="How many total atoms are in 3H2O?"
        answer="9. The coefficient 3 multiplies the entire molecule: 3 x (2 H + 1 O) = 6 hydrogen + 3 oxygen = 9 atoms total."
      />

      {/* 0.0.3 */}
      <h2 className="mt-10 font-heading text-xl font-bold text-ink-900 sm:text-2xl">
        0.0.3 — Reading and balancing simple equations
      </h2>
      <ul className="mt-3 flex flex-col gap-2 font-body text-sm leading-relaxed text-ink-700 sm:text-base">
        <li>
          A <GlossaryTerm id="chemical-equation">chemical equation</GlossaryTerm> shows{" "}
          <GlossaryTerm id="reactant">reactants</GlossaryTerm> (left side) turning into{" "}
          <GlossaryTerm id="product">products</GlossaryTerm> (right side), separated by an arrow.
        </li>
        <li>The arrow means "reacts to form" — a transformation, not an algebraic equals sign.</li>
        <li>A "+" between formulas means "and," not addition of values.</li>
        <li>
          <GlossaryTerm id="balancing">Balancing</GlossaryTerm> means choosing coefficients
          (never editing subscripts) so every element's atom count matches on both sides — because
          of the{" "}
          <GlossaryTerm id="conservation-of-mass">law of conservation of mass</GlossaryTerm>:
          atoms are rearranged, never created or destroyed. Pure integer bookkeeping, like
          verifying a ledger balances.
        </li>
      </ul>

      <div className="paper-shadow my-6 rounded-sm border border-paper-line bg-paper-50 p-5">
        <p className="font-body text-xs font-semibold uppercase tracking-wide text-teal-700">
          Worked example — methane combustion
        </p>
        <p className="mt-2 font-mono text-sm text-ink-900">
          CH<sub>4</sub> + 2O<sub>2</sub> → CO<sub>2</sub> + 2H<sub>2</sub>O
        </p>
        <ol className="mt-3 flex list-decimal flex-col gap-1.5 pl-5 font-body text-sm leading-relaxed text-ink-700">
          <li>Carbon: 1 on each side already. Leave it.</li>
          <li>
            Hydrogen: 4 on the left (in CH4), but water only carries 2 H per molecule — so put a
            coefficient of 2 in front of H2O to get 4 H on the right too.
          </li>
          <li>
            Oxygen last, since it appears in two places: the right side now has 2 O (from CO2) +
            2 O (from 2H2O) = 4 O, so the left needs a coefficient of 2 in front of O2.
          </li>
          <li>Check: both sides now have 1 C, 4 H, 4 O. Balanced.</li>
        </ol>
      </div>

      <div className="paper-shadow my-6 rounded-sm border border-paper-line bg-paper-50 p-5">
        <p className="font-body text-xs font-semibold uppercase tracking-wide text-teal-700">
          Worked example — photosynthesis
        </p>
        <p className="mt-2 font-mono text-sm text-ink-900">
          6CO<sub>2</sub> + 6H<sub>2</sub>O + light energy → C<sub>6</sub>H<sub>12</sub>O<sub>6</sub> + 6O<sub>2</sub>
        </p>
        <ol className="mt-3 flex list-decimal flex-col gap-1.5 pl-5 font-body text-sm leading-relaxed text-ink-700">
          <li>Carbon: the sugar has 6 C, so 6CO2 is needed on the left.</li>
          <li>Hydrogen: the sugar has 12 H, and each H2O supplies 2 H, so 6H2O is needed.</li>
          <li>
            Oxygen last: the left now totals 18 O (12 from 6CO2 + 6 from 6H2O). The sugar accounts
            for 6 O, leaving 12 O still to place — that's 6O2.
          </li>
          <li>Check: both sides have 6 C, 12 H, 18 O. Balanced.</li>
        </ol>
        <p className="mt-3 font-body text-sm leading-relaxed text-ink-700">
          The glucose formula from 0.0.2 shows up here as a product. Light energy drives the
          reaction but isn't a mass-bearing reactant, so it's noted separately.
        </p>
      </div>

      <p className="font-body text-sm leading-relaxed text-ink-700 sm:text-base">
        Balancing order that works for both examples above: elements appearing in only one
        reactant and one product first, elements appearing in multiple places (oxygen, almost
        always) last.
      </p>

      <MiniCheck
        question="Why must a chemical equation be balanced — what would it mean if it weren't?"
        answer="Balancing reflects the law of conservation of mass: atoms are rearranged in a reaction, not created or destroyed. An unbalanced equation would claim atoms appeared from nowhere or vanished, which doesn't happen in an ordinary chemical reaction."
      />

      {/* 0.0.4 */}
      <h2 className="mt-10 font-heading text-xl font-bold text-ink-900 sm:text-2xl">
        0.0.4 — Skeletal (line-angle) structure notation
      </h2>
      <p className="mt-3 font-body text-sm leading-relaxed text-ink-700 sm:text-base">
        A <GlossaryTerm id="skeletal-formula">skeletal formula</GlossaryTerm> is the shorthand for
        drawing molecules without writing out every atom — the "hexagons" in biology diagrams. A
        lossless compression: every omitted atom is recoverable from a fixed rule, like a compact
        encoding that omits default field values.
      </p>

      <p className="mt-3 font-body text-sm leading-relaxed text-ink-700 sm:text-base">The rules:</p>
      <ul className="mt-2 flex flex-col gap-2 font-body text-sm leading-relaxed text-ink-700 sm:text-base">
        <li>
          Every unlabeled <GlossaryTerm id="vertex">vertex</GlossaryTerm> (corner) or line-end is
          a carbon atom, by default.
        </li>
        <li>Every line is one covalent bond; two parallel lines are a double bond.</li>
        <li>
          Hydrogens attached to carbon are never drawn. Since carbon always totals 4 bonds (its{" "}
          <GlossaryTerm id="valence">valence</GlossaryTerm>), count the lines already drawn to a
          vertex and the rest are implied hydrogens — 2 lines drawn means 2 implied H, 1 line
          drawn means 3 implied H (a chain end), 3 lines drawn means 1 implied H.
        </li>
        <li>
          <GlossaryTerm id="heteroatom">Heteroatoms</GlossaryTerm> — anything that isn't carbon or
          hydrogen (O, N, S, Cl, …) — are always written out explicitly, the opposite convention
          from carbon. Hydrogens attached to a heteroatom are drawn too (an −OH is written out in
          full, not implied).
        </li>
        <li>A closed polygon is a ring: a hexagon is a six-membered ring, a pentagon five-membered.</li>
      </ul>

      <div className="paper-shadow my-6 rounded-sm border border-paper-line bg-paper-50 p-5">
        <p className="font-body text-xs font-semibold uppercase tracking-wide text-teal-700">
          The hexagon gotcha — cyclohexane vs. benzene
        </p>
        <p className="mt-2 font-body text-sm leading-relaxed text-ink-700">
          Both are drawn as a plain hexagon, and beginners conflate them on sight. The difference
          is entirely in the bonds:
        </p>
        <ul className="mt-2 flex flex-col gap-1.5 font-body text-sm leading-relaxed text-ink-700">
          <li>
            <GlossaryTerm id="cyclohexane">Cyclohexane</GlossaryTerm> — a hexagon of all single
            bonds. Every vertex has 2 ring bonds drawn, so each carbon gets 2 implied hydrogens:
            6 C + 12 H = <ChemFormula parts={[{ type: "text", text: "C" }, { type: "sub", text: "6" }, { type: "text", text: "H" }, { type: "sub", text: "12" }]} />.
          </li>
          <li>
            <GlossaryTerm id="benzene">Benzene</GlossaryTerm> — the same hexagon, but with
            alternating double bonds (an <GlossaryTerm id="aromatic-ring">aromatic ring</GlossaryTerm>).
            Every carbon now has 3 bonds used within the ring, leaving only 1 implied hydrogen: 6
            C + 6 H = <ChemFormula parts={[{ type: "text", text: "C" }, { type: "sub", text: "6" }, { type: "text", text: "H" }, { type: "sub", text: "6" }]} />.
          </li>
        </ul>
        <p className="mt-2 font-body text-sm leading-relaxed text-ink-700">
          Same shape, different molecule — always check for double bonds before assuming a
          hexagon's formula.
        </p>
      </div>

      <p className="font-body text-sm leading-relaxed text-ink-700 sm:text-base">
        A "hexagon" is not automatically 6 carbons. Glucose's ring form has{" "}
        <em>one vertex explicitly labeled O</em> — 5 carbons + 1 oxygen, with several −OH groups
        branching off. One size smaller (a pentagon with one O vertex) is ribose and deoxyribose —
        the sugars in RNA and DNA. Always check every vertex for a label.
      </p>

      <MiniCheck
        question="In a skeletal structure, what does an unlabeled vertex represent, and how do you know how many hydrogens it has?"
        answer="An unlabeled vertex is a carbon atom. Since carbon always forms exactly 4 bonds total, count the lines already drawn to that vertex — the remaining bonds up to 4 are implied hydrogens."
      />

      <FlashcardDeck cards={flashcardData.cards} />
      <QuizSection questions={quizData.questions} />
      <ResourceList resources={resources} />
    </ChapterLayout>
  );
}
