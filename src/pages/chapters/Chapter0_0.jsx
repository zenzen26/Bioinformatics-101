import ChapterLayout from "../../components/layout/ChapterLayout";
import GlossaryTerm from "../../components/glossary/GlossaryTerm";
import MiniCheck from "../../components/quiz/MiniCheck";
import Callout from "../../components/common/Callout";
import ConfusionNote from "../../components/common/ConfusionNote";
import Chem from "../../components/common/Chem";
import SectionLink from "../../components/common/SectionLink";
import FlashcardDeck from "../../components/flashcards/FlashcardDeck";
import QuizSection from "../../components/quiz/QuizSection";
import ResourceList from "../../components/common/ResourceList";
import { AtomDiagram, MoleculeDiagram, CompoundDiagram } from "../../components/common/AtomDiagram";
import {
  ButaneSkeletalDiagram,
  ButaneCondensedDiagram,
  ButaneExpandedDiagram,
  BondCountDiagram,
  HeteroatomDiagram,
  BondLineStylesDiagram,
  CyclohexaneBenzeneDiagram,
  GlucoseRingDiagram,
  WedgeDashDiagram,
} from "../../components/common/SkeletalDiagram";
import flashcardData from "../../data/flashcards/0-0-absolute-basics.json";
import quizData from "../../data/quizzes/0-0-absolute-basics.json";

export const sections = [
  { id: "0-0-0-atom-molecule-compound", label: "0.0.0 Atom vs. molecule vs. compound" },
  { id: "0-0-1-periodic-table-corner", label: "0.0.1 The periodic table corner" },
  { id: "0-0-1a-reading-notation", label: "0.0.1a Reading atomic notation" },
  { id: "0-0-2-formulas", label: "0.0.2 Reading chemical formulas" },
  { id: "0-0-3-equations", label: "0.0.3 Equations & balancing" },
  { id: "0-0-4-skeletal", label: "0.0.4 Skeletal structure notation" },
  { id: "0-0-4a-wedge-dash", label: "0.0.4a Wedge & dash (3D) notation" },
  { id: "0-0-flashcards", label: "Flashcards" },
  { id: "0-0-quiz", label: "Check your understanding" },
  { id: "0-0-resources", label: "Resources & references" },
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
    <ChapterLayout chapterId="0-0-absolute-basics" sections={sections}>
      <p className="font-body text-xs font-semibold uppercase tracking-wide text-teal-700">
        Unit 0 — Chemistry Foundations · 0.0
      </p>
      <h1 className="underline-squiggle mt-1 inline-block font-heading text-2xl font-bold text-ink-900 sm:text-3xl">
        Absolute basics: periodic table, formulas &amp; chemical sentences
      </h1>
      <p className="mt-4 font-body text-sm leading-relaxed text-ink-700 sm:text-base">
        Start here if terms like "periodic table," reading <Chem>H2O</Chem>, or balancing an
        equation feel unfamiliar. That's normal for a computer science background — the rest of
        the roadmap builds directly on this chapter.
      </p>

      {/* 0.0.0 */}
      <h2 id="0-0-0-atom-molecule-compound" className="mt-10 scroll-mt-24 font-heading text-xl font-bold text-ink-900 sm:text-2xl">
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
          acting as one unit. Can be the same element (<Chem>O2</Chem>, two oxygen atoms bonded)
          or different elements.
        </li>
        <li>
          <GlossaryTerm id="compound">Compound</GlossaryTerm> — a molecule (or, for ionic
          substances, a repeating structure — see <SectionLink to="0-0-2-formulas">0.0.2</SectionLink>) made of two or more{" "}
          <em>different</em> elements in a fixed ratio. Every compound is a molecule, but not
          every molecule is a compound: <Chem>O2</Chem> is a molecule but not a compound (only one
          element); <Chem>H2O</Chem> is both (two different elements bonded).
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
        question={<>Is <Chem>O2</Chem> (two oxygen atoms bonded together) a compound? Why or why not?</>}
        answer={<>No. <Chem>O2</Chem> is a molecule, but not a compound, because a compound requires two or more different elements. <Chem>O2</Chem> is only one element (oxygen), just two atoms of it bonded together.</>}
      />

      {/* 0.0.1 */}
      <h2 id="0-0-1-periodic-table-corner" className="mt-10 scroll-mt-24 font-heading text-xl font-bold text-ink-900 sm:text-2xl">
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
        that lost or gained electrons and carry a charge, written as a true superscript in the
        top-right position (see <SectionLink to="0-0-1a-reading-notation">0.0.1a</SectionLink>{" "}
        below). Losing electrons gives a positive{" "}
        <GlossaryTerm id="cation">cation</GlossaryTerm> (Na<sup>+</sup>, K<sup>+</sup>,
        Ca<sup>2+</sup>); gaining electrons gives a negative{" "}
        <GlossaryTerm id="anion">anion</GlossaryTerm> (Cl<sup>−</sup>).
      </p>
      <ul className="mt-3 flex flex-col gap-1.5 font-body text-sm leading-relaxed text-ink-700 sm:text-base">
        <li>Sodium (Na, 11), potassium (K, 19), calcium (Ca, 20) — nerve signaling, muscle contraction</li>
        <li>Chlorine (Cl, 17) — charge balance, as chloride</li>
        <li>Magnesium (Mg, 12) — ATP stabilization, enzyme cofactor</li>
        <li>Iron (Fe, 26) — oxygen transport in hemoglobin</li>
      </ul>

      <Callout title="Why carbon specifically?">
        Carbon (atomic number 6) forms four stable bonds at once and links to itself in long
        chains and rings — the reason organic chemistry, and therefore biology, is built on
        carbon. Same "always 4 bonds" rule returns in{" "}
        <SectionLink to="0-0-4-skeletal">0.0.4</SectionLink> for skeletal structures.
      </Callout>

      <MiniCheck
        question="What does an atom's atomic number actually tell you?"
        answer="Its number of protons — which uniquely identifies which element it is. Two atoms with the same atomic number are always the same element, even if their neutron counts (isotopes) differ."
      />

      {/* 0.0.1a — reading notation */}
      <h2 id="0-0-1a-reading-notation" className="mt-10 scroll-mt-24 font-heading text-xl font-bold text-ink-900 sm:text-2xl">
        0.0.1a — Reading atomic notation: what each position means
      </h2>
      <p className="mt-3 font-body text-sm leading-relaxed text-ink-700 sm:text-base">
        Chemists sometimes write up to four numbers around an element symbol, arranged in
        corners. Each corner has a fixed, unrelated meaning:
      </p>

      <div className="paper-shadow my-6 flex flex-col items-center gap-4 rounded-sm border border-paper-line bg-paper-50 p-6 sm:flex-row sm:justify-center sm:gap-10">
        <svg viewBox="0 0 220 160" width="220" height="160" role="img" aria-label="Diagram showing mass number top-left, charge top-right, atomic number bottom-left, around a carbon symbol">
          <text x="110" y="85" textAnchor="middle" fontSize="46" fontFamily="'JetBrains Mono', monospace" fontWeight="700" fill="#27303a">C</text>

          <text x="70" y="45" textAnchor="middle" fontSize="20" fontFamily="'JetBrains Mono', monospace" fontWeight="700" fill="#0f766e">12</text>
          <text x="70" y="25" textAnchor="middle" fontSize="10" fontFamily="Inter, sans-serif" fill="#5b6672">mass number</text>

          <text x="150" y="45" textAnchor="middle" fontSize="20" fontFamily="'JetBrains Mono', monospace" fontWeight="700" fill="#d97706">4+</text>
          <text x="150" y="25" textAnchor="middle" fontSize="10" fontFamily="Inter, sans-serif" fill="#5b6672">charge (ions only)</text>

          <text x="70" y="130" textAnchor="middle" fontSize="20" fontFamily="'JetBrains Mono', monospace" fontWeight="700" fill="#be123c">6</text>
          <text x="70" y="148" textAnchor="middle" fontSize="10" fontFamily="Inter, sans-serif" fill="#5b6672">atomic number</text>

          <text x="150" y="130" textAnchor="middle" fontSize="10" fontFamily="Inter, sans-serif" fill="#5b6672" opacity="0.6">(unused)</text>
        </svg>
        <ul className="flex flex-col gap-1.5 font-body text-sm text-ink-700">
          <li><strong className="text-teal-700">Top-left</strong> — mass number (protons + neutrons)</li>
          <li><strong className="text-amber-600">Top-right</strong> — charge, only written for ions</li>
          <li><strong className="text-incorrect-700">Bottom-left</strong> — atomic number (protons only)</li>
          <li><strong>Bottom-right</strong> — not standard notation; usually unused</li>
        </ul>
      </div>

      <p className="font-body text-sm leading-relaxed text-ink-700 sm:text-base">
        This four-corner layout is completely separate from formula notation (
        <SectionLink to="0-0-2-formulas">0.0.2</SectionLink>). A number
        written <em>in front of</em> a symbol (coefficient) or <em>after</em> a symbol as a small
        subscript (atom count in a formula) is neither a mass number, a charge, nor an atomic
        number — it's a count of atoms or molecules, and carbon's atomic number stays 6 no matter
        what.
      </p>

      <ConfusionNote title={<><Chem>2C</Chem>, <Chem>C2</Chem>, and He are three unrelated things</>}>
        <p>
          It's easy to see a "2" near a "C" and think of helium (He, atomic number 2). They are
          not connected — a coefficient or subscript is never an atomic number.
        </p>
      </ConfusionNote>

      <div className="paper-shadow my-6 overflow-x-auto rounded-sm border border-paper-line bg-paper-50">
        <table className="w-full min-w-[520px] border-collapse text-left font-body text-sm">
          <thead>
            <tr className="border-b border-paper-line text-xs uppercase tracking-wide text-sub-500">
              <th className="p-3 font-semibold">Notation</th>
              <th className="p-3 font-semibold">Meaning</th>
              <th className="p-3 font-semibold">Atomic number involved?</th>
            </tr>
          </thead>
          <tbody>
            <tr className="border-b border-paper-line">
              <td className="p-3 font-mono">C</td>
              <td className="p-3 text-ink-700">One carbon atom</td>
              <td className="p-3 text-ink-700">6 (carbon, always)</td>
            </tr>
            <tr className="border-b border-paper-line">
              <td className="p-3 font-mono text-base">
                2C
                <span className="ml-2 align-middle font-body text-[0.65rem] font-semibold uppercase tracking-wide text-teal-700">
                  coefficient
                </span>
              </td>
              <td className="p-3 text-ink-700">2 — normal size, in front — two separate carbon atoms</td>
              <td className="p-3 text-ink-700">Each is still 6 (still carbon)</td>
            </tr>
            <tr className="border-b border-paper-line">
              <td className="p-3 font-mono text-base">
                C<sub>2</sub>
                <span className="ml-2 align-middle font-body text-[0.65rem] font-semibold uppercase tracking-wide text-incorrect-700">
                  subscript
                </span>
              </td>
              <td className="p-3 text-ink-700">
                2 — small, after the symbol — one molecule of 2 bonded carbon atoms (rare,
                unstable species)
              </td>
              <td className="p-3 text-ink-700">Each atom is still 6</td>
            </tr>
            <tr className="border-b border-paper-line">
              <td className="p-3 font-mono">He</td>
              <td className="p-3 text-ink-700">One helium atom — a completely different element</td>
              <td className="p-3 text-ink-700">2 (helium, always) — unrelated to any "2" above</td>
            </tr>
            <tr className="border-b border-paper-line">
              <td className="p-3 font-mono text-base">
                <sup className="mr-0.5 text-xs">12</sup>C
                <span className="ml-2 align-middle font-body text-[0.65rem] font-semibold uppercase tracking-wide text-teal-700">
                  top-left
                </span>
              </td>
              <td className="p-3 text-ink-700">Carbon-12 — an isotope with mass number 12</td>
              <td className="p-3 text-ink-700">Still 6 (mass number ≠ atomic number)</td>
            </tr>
            <tr>
              <td className="p-3 font-mono text-base">
                <sub>8</sub>C
                <span className="ml-2 align-middle font-body text-[0.65rem] font-semibold uppercase tracking-wide text-incorrect-700">
                  bottom-left
                </span>
              </td>
              <td className="p-3 text-ink-700">
                Impossible: written in the bottom-left (atomic number) position, this claims
                carbon has atomic number 8 — but atomic number 8 is oxygen's identity, not
                carbon's. Carbon is always <sub>6</sub>C.
              </td>
              <td className="p-3 text-ink-700 italic">
                N/A — this notation could never be correct for carbon
              </td>
            </tr>
          </tbody>
        </table>
        <p className="border-t border-paper-line p-3 font-body text-xs text-sub-500">
          Disclaimer: some rows above (like <Chem>C2</Chem>) describe real but unstable/rare
          species included only to contrast subscript vs. coefficient — not something you'll
          encounter often.
        </p>
      </div>

      {/* 0.0.2 */}
      <h2 id="0-0-2-formulas" className="mt-10 scroll-mt-24 font-heading text-xl font-bold text-ink-900 sm:text-2xl">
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
          <Chem>H2O</Chem> — 2 hydrogen + 1 oxygen (no subscript on O = 1) = water
        </li>
        <li>
          <Chem>C6H12O6</Chem> — 6 carbon + 12 hydrogen + 6 oxygen = glucose, 24 atoms total
          (returns in <SectionLink to="0-0-3-equations">0.0.3</SectionLink>)
        </li>
        <li>
          <Chem>CO2</Chem> — 1 carbon + 2 oxygen = carbon dioxide
        </li>
        <li>
          <Chem>2H2O</Chem> — coefficient 2: 2 whole water molecules = 4 hydrogen + 2 oxygen, 6
          atoms total. Contrast a hypothetical single molecule <Chem>H4O2</Chem> — same atom
          count, different chemical claim. Coefficient and subscript are not interchangeable.
        </li>
      </ul>

      <ConfusionNote title={<>An atomic number and an atom count are not the same "6"</>}>
        <ul className="flex flex-col gap-1">
          <li>
            <strong>Atomic number</strong> = proton number. Fixed per atom. Carbon is always 6.
          </li>
          <li>
            <strong>Atomic number ≠ number of atoms.</strong> A formula's subscript just counts
            atoms.
          </li>
        </ul>
        <p className="mt-3">
          Glucose (<Chem>C6H12O6</Chem>) has a "6" after the C too — but that's a subscript
          meaning "6 carbon atoms here," not carbon's atomic number. Same digit, unrelated
          meaning.
        </p>
      </ConfusionNote>

      <Callout title="NaCl isn't quite a molecule">
        NaCl is an <GlossaryTerm id="ionic-compound">ionic compound</GlossaryTerm>: Na<sup>+</sup>{" "}
        and Cl<sup>−</sup> ions in a repeating crystal lattice, not a discrete two-atom unit like
        H2O. Technically a <GlossaryTerm id="formula-unit">formula unit</GlossaryTerm> — the
        simplest whole-number ion ratio. Not every formula is a molecule.
      </Callout>

      <MiniCheck
        question={<>How many total atoms are in <Chem>3H2O</Chem>?</>}
        answer={<>9. The coefficient 3 multiplies the entire molecule: 3 × (2 H + 1 O) = 6 hydrogen + 3 oxygen = 9 atoms total.</>}
      />

      {/* 0.0.3 */}
      <h2 id="0-0-3-equations" className="mt-10 scroll-mt-24 font-heading text-xl font-bold text-ink-900 sm:text-2xl">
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
        <p className="mt-2 text-sm text-ink-900">
          <Chem>CH4 + 2O2 -&gt; CO2 + 2H2O</Chem>
        </p>
        <ol className="mt-3 flex list-decimal flex-col gap-1.5 pl-5 font-body text-sm leading-relaxed text-ink-700">
          <li>Carbon: 1 on each side already. Leave it.</li>
          <li>
            Hydrogen: 4 on the left (in <Chem>CH4</Chem>), but water only carries 2 H per molecule
            — so put a coefficient of 2 in front of <Chem>H2O</Chem> to get 4 H on the right too.
          </li>
          <li>
            Oxygen last, since it appears in two places: the right side now has 2 O (from{" "}
            <Chem>CO2</Chem>) + 2 O (from <Chem>2H2O</Chem>) = 4 O, so the left needs a
            coefficient of 2 in front of <Chem>O2</Chem>.
          </li>
          <li>Check: both sides now have 1 C, 4 H, 4 O. Balanced.</li>
        </ol>
      </div>

      <div className="paper-shadow my-6 rounded-sm border border-paper-line bg-paper-50 p-5">
        <p className="font-body text-xs font-semibold uppercase tracking-wide text-teal-700">
          Worked example — photosynthesis
        </p>
        <p className="mt-2 text-sm text-ink-900">
          <Chem>6CO2 + 6H2O -&gt; C6H12O6 + 6O2</Chem> <span className="font-body text-xs text-sub-500">(+ light energy)</span>
        </p>
        <ol className="mt-3 flex list-decimal flex-col gap-1.5 pl-5 font-body text-sm leading-relaxed text-ink-700">
          <li>Carbon: the sugar has 6 C, so <Chem>6CO2</Chem> is needed on the left.</li>
          <li>Hydrogen: the sugar has 12 H, and each H2O supplies 2 H, so <Chem>6H2O</Chem> is needed.</li>
          <li>
            Oxygen last: the left now totals 18 O (12 from <Chem>6CO2</Chem> + 6 from{" "}
            <Chem>6H2O</Chem>). The sugar accounts for 6 O, leaving 12 O still to place — that's{" "}
            <Chem>6O2</Chem>.
          </li>
          <li>Check: both sides have 6 C, 12 H, 18 O. Balanced.</li>
        </ol>
        <p className="mt-3 font-body text-sm leading-relaxed text-ink-700">
          The glucose formula from <SectionLink to="0-0-2-formulas">0.0.2</SectionLink> shows up
          here as a product. Light energy drives the reaction but isn't a mass-bearing reactant,
          so it's noted separately.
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
      <h2 id="0-0-4-skeletal" className="mt-10 scroll-mt-24 font-heading text-xl font-bold text-ink-900 sm:text-2xl">
        0.0.4 — Skeletal (line-angle) structure notation
      </h2>
      <p className="mt-3 font-body text-sm leading-relaxed text-ink-700 sm:text-base">
        A <GlossaryTerm id="skeletal-formula">skeletal formula</GlossaryTerm> is the shorthand for
        drawing molecules without writing out every atom — the "hexagons" in biology diagrams. A
        lossless compression: every omitted atom is recoverable from a fixed rule, like a compact
        encoding that omits default field values.
      </p>

      <p className="mt-3 font-body text-sm leading-relaxed text-ink-700 sm:text-base">
        Rule 1 — <strong>every unlabeled <GlossaryTerm id="vertex">vertex</GlossaryTerm> (corner)
        or line-end is a carbon atom</strong>, by default. A line that just ends implies a full
        −CH3 there.
      </p>

      <div className="mt-4 grid grid-cols-1 gap-4 sm:grid-cols-3">
        <ButaneSkeletalDiagram />
        <ButaneCondensedDiagram />
        <ButaneExpandedDiagram />
      </div>
      <p className="mt-3 font-body text-xs text-sub-500">
        Butane, the same molecule three ways — the skeletal zig-zag is shorthand for exactly this
        many implied hydrogens.
      </p>

      <p className="mt-4 font-body text-sm leading-relaxed text-ink-700 sm:text-base">
        Rule 2 — <strong>hydrogens attached to carbon are never drawn.</strong> Carbon always
        totals 4 bonds (its <GlossaryTerm id="valence">valence</GlossaryTerm>), so count the
        lines already drawn to a vertex and the rest are implied hydrogens. Same rule, applied to
        three different vertices:
      </p>

      <div className="mt-4">
        <BondCountDiagram />
      </div>

      <MiniCheck
        question="In a skeletal structure, what does an unlabeled vertex represent, and how do you know how many hydrogens it has?"
        answer="An unlabeled vertex is a carbon atom. Since carbon always forms exactly 4 bonds total, count the lines already drawn to that vertex — the remaining bonds up to 4 are implied hydrogens."
      />

      <p className="mt-4 font-body text-sm leading-relaxed text-ink-700 sm:text-base">
        Rule 3 — <strong><GlossaryTerm id="heteroatom">heteroatoms</GlossaryTerm></strong> —
        anything that isn't carbon or hydrogen (O, N, S, Cl, …) — are always written out
        explicitly, the opposite convention from carbon. Hydrogens attached to a heteroatom are
        drawn too, never implied:
      </p>

      <div className="mt-4">
        <HeteroatomDiagram />
      </div>

      <p className="mt-4 font-body text-sm leading-relaxed text-ink-700 sm:text-base">
        Two more conventions: a closed polygon is a ring (a hexagon is six-membered, a pentagon
        five-membered), and chains are drawn as a zig-zag at roughly 120° purely for legibility —
        not a claim about the exact bond angle.
      </p>

      <h3 className="mt-8 font-heading text-lg font-bold text-ink-900 sm:text-xl">
        Line styles: single, double, triple bonds
      </h3>
      <p className="mt-3 font-body text-sm leading-relaxed text-ink-700 sm:text-base">
        The number of parallel lines between two atoms is the bond count, not a stylistic choice:
      </p>
      <ul className="mt-2 flex flex-col gap-1.5 font-body text-sm leading-relaxed text-ink-700 sm:text-base">
        <li><strong>One line</strong> — a single bond, one shared electron pair. The default; most bonds are this.</li>
        <li><strong>Two parallel lines</strong> — a double bond, two shared electron pairs. Restricts rotation around that bond, unlike a single bond.</li>
        <li><strong>Three parallel lines</strong> — a triple bond, three shared electron pairs. Rare in core biomolecules (amino acids, sugars, lipids, nucleotides don't have them) — you'll mostly just need to recognize it on sight.</li>
      </ul>

      <div className="mt-4">
        <BondLineStylesDiagram />
      </div>

      <ConfusionNote title="A thicker line is not a stronger bond">
        <p>
          Line count = bond count. Line thickness carries no chemical meaning by itself — a bold
          (but not tapered) line is sometimes used just to suggest "this part of the molecule is
          nearer the viewer" in a 3D perspective drawing, nothing about bond strength. Only a
          properly tapered wedge (<SectionLink to="0-0-4a-wedge-dash">0.0.4a</SectionLink>, next)
          encodes real spatial information.
        </p>
      </ConfusionNote>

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
            6 C + 12 H = <Chem>C6H12</Chem>.
          </li>
          <li>
            <GlossaryTerm id="benzene">Benzene</GlossaryTerm> — the same hexagon, but with
            alternating double bonds (an <GlossaryTerm id="aromatic-ring">aromatic ring</GlossaryTerm>).
            Every carbon now has 3 bonds used within the ring, leaving only 1 implied hydrogen: 6
            C + 6 H = <Chem>C6H6</Chem>.
          </li>
        </ul>
        <p className="mt-2 font-body text-sm leading-relaxed text-ink-700">
          Same shape, different molecule — always check for double bonds before assuming a
          hexagon's formula. Benzene is sometimes drawn instead as a hexagon with a circle inside
          — more chemically accurate (all six C–C bonds are actually identical, not truly
          alternating single/double), but the alternating-line version stays common because it's
          easier to use when tracking individual bonds in a reaction. You'll see both.
        </p>
      </div>

      <div className="mt-4">
        <CyclohexaneBenzeneDiagram />
      </div>

      <p className="mt-4 font-body text-sm leading-relaxed text-ink-700 sm:text-base">
        A "hexagon" is not automatically 6 carbons. Glucose's ring form has{" "}
        <em>one vertex explicitly labeled O</em> — 5 carbons + 1 oxygen, with several −OH groups
        branching off. One size smaller (a pentagon with one O vertex) is ribose and deoxyribose —
        the sugars in RNA and DNA. Always check every vertex for a label.
      </p>

      <div className="mt-4">
        <GlucoseRingDiagram />
      </div>

      {/* 0.0.4a — wedge/dash */}
      <h2 id="0-0-4a-wedge-dash" className="mt-10 scroll-mt-24 font-heading text-xl font-bold text-ink-900 sm:text-2xl">
        0.0.4a — Wedge &amp; dash: showing 3D shape
      </h2>
      <p className="mt-3 font-body text-sm leading-relaxed text-ink-700 sm:text-base">
        Everything so far is flat — the molecule as drawn on the page. But atoms bonded to a
        carbon actually point out into 3D space, and sometimes that 3D arrangement matters. Two
        more line styles show this:
      </p>
      <ul className="mt-2 flex flex-col gap-1.5 font-body text-sm leading-relaxed text-ink-700 sm:text-base">
        <li>
          <GlossaryTerm id="wedge-bond">Solid wedge</GlossaryTerm> (a filled triangle, narrow end
          at the atom, wide end at the substituent) — that bond points{" "}
          <strong>toward the viewer</strong>, out of the page.
        </li>
        <li>
          <GlossaryTerm id="hashed-wedge">Hashed wedge</GlossaryTerm> (short parallel bars, same
          narrow-to-wide taper) — that bond points{" "}
          <strong>away from the viewer</strong>, behind the page.
        </li>
        <li>Plain lines stay in the page's plane — neither toward nor away.</li>
      </ul>

      <div className="mt-4">
        <WedgeDashDiagram />
      </div>

      <ConfusionNote title="A plain dashed line is not the same as a hashed wedge">
        <p>
          A single dashed line (no taper, no hash marks) conventionally means something else
          entirely — a partial or breaking bond in a reaction mechanism. The 3D "pointing away"
          bond is specifically the tapered <em>hashed wedge</em> (multiple short parallel bars
          getting shorter toward the atom). They look similar at a glance but are not
          interchangeable.
        </p>
      </ConfusionNote>

      <Callout title="Why this notation matters in biology">
        <p>
          A <GlossaryTerm id="stereocenter">stereocenter</GlossaryTerm> is an atom (usually
          carbon) bonded to four different groups, where swapping two of them creates a distinct{" "}
          <GlossaryTerm id="chirality">chiral</GlossaryTerm> mirror-image molecule — same
          connectivity, same formula, different 3D arrangement. Wedge/dash is the only way to show
          which mirror-image version is meant.
        </p>
        <p className="mt-2">
          This isn't a minor detail: proteins are built almost exclusively from L-amino acids, not
          their D mirror image, because the enzymes that build and use them are themselves chiral
          and only fit one version — like a right hand fitting a right-handed glove. Later,
          glucose's ring form has a similar fork: its −OH at one specific carbon can point "down"
          (<GlossaryTerm id="alpha-anomer">α</GlossaryTerm>) or "up" (
          <GlossaryTerm id="beta-anomer">β</GlossaryTerm>). That single wedge/dash difference is
          the entire structural distinction between starch (built from α-linked glucose, which
          human digestive enzymes can break down) and cellulose (β-linked, which we mostly can't)
          — same sugar, same formula, one flipped bond, completely different outcome.
        </p>
      </Callout>

      <MiniCheck
        question="Two molecules have identical skeletal formulas and connectivity, but one bond is drawn as a solid wedge in one and a hashed wedge in the other. Are they the same molecule?"
        answer="Not necessarily — they may be mirror-image stereoisomers (like L- vs D-amino acids). Same atoms, same connections, but a different 3D arrangement at that one bond, which can make them behave completely differently biologically even though a flat skeletal formula alone wouldn't show any difference."
      />

      <FlashcardDeck id="0-0-flashcards" cards={flashcardData.cards} />
      <QuizSection id="0-0-quiz" questions={quizData.questions} />
      <ResourceList id="0-0-resources" resources={resources} />
    </ChapterLayout>
  );
}
