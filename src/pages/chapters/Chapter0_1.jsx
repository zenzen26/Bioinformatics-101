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
import DataTable from "../../components/common/DataTable";
import {
  CovalentShareDiagram,
  IonicTransferDiagram,
  ElectronegativitySpectrumDiagram,
  PolarityGeometryDiagram,
  HydrogenBondDiagram,
  BoilingWaterDiagram,
  IceLatticeDiagram,
  LondonDispersionDiagram,
  HydrophobicClusterDiagram,
  PhScaleDiagram,
} from "../../components/common/BondDiagram";
import flashcardData from "../../data/flashcards/0-1-atoms-bonds.json";
import quizData from "../../data/quizzes/0-1-atoms-bonds.json";

export const sections = [
  { id: "0-1-0-covalent", label: "0.1.0 Covalent bonds" },
  { id: "0-1-1-ionic", label: "0.1.1 Ionic bonds" },
  { id: "0-1-2-electronegativity", label: "0.1.2 Electronegativity & polarity" },
  { id: "0-1-3-hydrogen", label: "0.1.3 Hydrogen bonds" },
  { id: "0-1-4-vdw", label: "0.1.4 Van der Waals forces" },
  { id: "0-1-5-hydrophobic", label: "0.1.5 Hydrophobic interactions" },
  { id: "0-1-6-water", label: "0.1.6 Water's properties" },
  { id: "0-1-7-ph", label: "0.1.7 pH, acids & bases" },
  { id: "0-1-flashcards", label: "Flashcards" },
  { id: "0-1-quiz", label: "Check your understanding" },
  { id: "0-1-resources", label: "Resources & references" },
];

const resources = [
  {
    title: "OpenStax Chemistry 2e — 7.1 Ionic Bonding",
    url: "https://openstax.org/books/chemistry-2e/pages/7-1-ionic-bonding",
    type: "Textbook",
  },
  {
    title: "OpenStax Chemistry 2e — 7.2 Covalent Bonding",
    url: "https://openstax.org/books/chemistry-2e/pages/7-2-covalent-bonding",
    type: "Textbook",
  },
  {
    title: "OpenStax Chemistry 2e — 7.6 Molecular Structure and Polarity",
    url: "https://openstax.org/books/chemistry-2e/pages/7-6-molecular-structure-and-polarity",
    type: "Textbook",
  },
  {
    title: "OpenStax Chemistry 2e — 7.5 Strengths of Ionic and Covalent Bonds (bond energy table)",
    url: "https://openstax.org/books/chemistry-2e/pages/7-5-strengths-of-ionic-and-covalent-bonds",
    type: "Textbook",
  },
  {
    title: "OpenStax Chemistry 2e — 10.1 Intermolecular Forces",
    url: "https://openstax.org/books/chemistry-2e/pages/10-1-intermolecular-forces",
    type: "Textbook",
  },
  {
    title: "OpenStax Biology 2e — 2.1 Atoms, Isotopes, Ions, and Molecules",
    url: "https://openstax.org/books/biology-2e/pages/2-1-atoms-isotopes-ions-and-molecules-the-building-blocks",
    type: "Textbook",
  },
  {
    title: "OpenStax Biology 2e — 2.2 Water",
    url: "https://openstax.org/books/biology-2e/pages/2-2-water",
    type: "Textbook",
  },
  {
    title: "OpenStax Biology 2e — 3.3 Lipids",
    url: "https://openstax.org/books/biology-2e/pages/3-3-lipids",
    type: "Textbook",
  },
  {
    title: "OpenStax Biology 2e — 3.4 Proteins",
    url: "https://openstax.org/books/biology-2e/pages/3-4-proteins",
    type: "Textbook",
  },
  {
    title: "OpenStax Biology 2e — 14.2 DNA Structure and Sequencing",
    url: "https://openstax.org/books/biology-2e/pages/14-2-dna-structure-and-sequencing",
    type: "Textbook",
  },
  {
    title: "IUPAC Gold Book — hydrogen bond",
    url: "https://goldbook.iupac.org/terms/view/H02899",
    type: "Reference",
  },
  {
    title: "IUPAC Gold Book — electronegativity",
    url: "https://goldbook.iupac.org/terms/view/E01990",
    type: "Reference",
  },
  {
    title: "IUPAC Gold Book — van der Waals forces",
    url: "https://goldbook.iupac.org/terms/view/V06597",
    type: "Reference",
  },
  {
    title: "Chemistry LibreTexts — Hydrophobic Interactions",
    url: "https://chem.libretexts.org/Bookshelves/Physical_and_Theoretical_Chemistry_Textbook_Maps/Supplemental_Modules_(Physical_and_Theoretical_Chemistry)/Physical_Properties_of_Matter/Atomic_and_Molecular_Properties/Intermolecular_Forces/Hydrophobic_Interactions",
    type: "Reference",
  },
  {
    title: "MIT OCW 5.111SC — Lecture 9: Periodic Table; Ionic and Covalent Bonds",
    url: "https://ocw.mit.edu/courses/5-111sc-principles-of-chemical-science-fall-2014/resources/lecture-9-periodic-table-ionic-and-covalent-bonds/",
    type: "Course",
  },
  {
    title: "MIT OCW 7.01SC — Covalent Bonds, Hydrogen Bonds (the \"5 forces\" lecture)",
    url: "https://ocw.mit.edu/courses/7-01sc-fundamentals-of-biology-fall-2011/pages/biochemistry/covalent-bonds-hydrogen-bonds/",
    type: "Course",
  },
  {
    title: "Khan Academy — Chemistry library",
    url: "https://www.khanacademy.org/science/chemistry",
    type: "Course",
  },
];

export default function Chapter0_1() {
  return (
    <ChapterLayout chapterId="0-1-atoms-bonds" sections={sections}>
      <p className="font-body text-xs font-semibold uppercase tracking-wide text-teal-700">
        Unit 0 — Chemistry Foundations · 0.1
      </p>
      <h1 className="underline-squiggle mt-1 inline-block font-heading text-2xl font-bold text-ink-900 sm:text-3xl">
        Atoms, bonds &amp; molecular interactions
      </h1>
      <p className="mt-4 font-body text-sm leading-relaxed text-ink-700 sm:text-base">
        <SectionLink to="0-0-0-atom-molecule-compound" chapter="0-0-absolute-basics">0.0</SectionLink> covered what a bond{" "}
        <em>looks like</em> in a diagram. This chapter covers what a bond{" "}
        <em>is</em> — five distinct kinds of attraction between atoms and molecules, from full
        electron transfer down to a fleeting, random flicker of charge. MIT's introductory biology
        course (7.01SC) frames it as exactly five: covalent bonds, ionic bonds, hydrogen bonds, van
        der Waals forces, and hydrophobicity — the last one explicitly "not really a force" but
        grouped in anyway, because you need all five to understand how proteins and membranes
        actually hold their shape.
      </p>

      {/* 0.1.0 — Covalent bonds */}
      <h2 id="0-1-0-covalent" className="mt-10 scroll-mt-24 font-heading text-xl font-bold text-ink-900 sm:text-2xl">
        0.1.0 — Covalent bonds
      </h2>
      <p className="mt-3 font-body text-sm leading-relaxed text-ink-700 sm:text-base">
        A <GlossaryTerm id="covalent-bond">covalent bond</GlossaryTerm> forms when two atoms{" "}
        <em>share</em> a pair of electrons rather than one giving it up outright. It happens
        between atoms with a similar pull on electrons — neither atom can fully win, so they split
        custody instead. This is the bond type behind every organic molecule from{" "}
        <SectionLink to="0-0-4-skeletal" chapter="0-0-absolute-basics">0.0.4</SectionLink>'s skeletal structures.
      </p>

      <div className="mt-4">
        <CovalentShareDiagram />
      </div>

      <p className="mt-4 font-body text-sm leading-relaxed text-ink-700 sm:text-base">
        The line-count convention from <SectionLink to="0-0-4-skeletal" chapter="0-0-absolute-basics">0.0.4</SectionLink> maps
        directly onto shared electron pairs: a single bond is one shared pair, a double bond is two
        shared pairs, a triple bond is three. More shared pairs means a shorter, stronger bond
        between the same two atoms.
      </p>

      <MiniCheck
        question="In your own words, what does it mean for a bond to be 'covalent' rather than 'ionic'?"
        answer="A covalent bond shares a pair of electrons between two atoms — both atoms keep partial custody. An ionic bond transfers an electron completely from one atom to another, and the resulting charged particles attract each other electrically instead of sharing anything."
      />

      {/* 0.1.1 — Ionic bonds */}
      <h2 id="0-1-1-ionic" className="mt-10 scroll-mt-24 font-heading text-xl font-bold text-ink-900 sm:text-2xl">
        0.1.1 — Ionic bonds
      </h2>
      <p className="mt-3 font-body text-sm leading-relaxed text-ink-700 sm:text-base">
        An <GlossaryTerm id="ionic-bond">ionic bond</GlossaryTerm> forms between atoms with a very
        unequal pull on electrons: one atom gives an electron up completely, becoming a positive{" "}
        <GlossaryTerm id="cation">cation</GlossaryTerm>, and the other takes it, becoming a
        negative <GlossaryTerm id="anion">anion</GlossaryTerm> (both terms already introduced in{" "}
        <SectionLink to="0-0-1-periodic-table-corner" chapter="0-0-absolute-basics">0.0.1</SectionLink>). The two ions then stick
        together purely through electrostatic attraction — opposite charges pulling on each other,
        no sharing involved.
      </p>

      <div className="mt-4">
        <IonicTransferDiagram />
      </div>

      <Callout title="Why NaCl is a lattice, not a molecule">
        <p>
          <SectionLink to="0-0-2-formulas" chapter="0-0-absolute-basics">0.0.2</SectionLink> already noted NaCl is a{" "}
          <GlossaryTerm id="formula-unit">formula unit</GlossaryTerm>, not a discrete molecule —
          here's the mechanism why. Electrostatic attraction is{" "}
          <em>isotropic</em>: it pulls equally in every direction, not just toward one specific
          partner. So every Na<sup>+</sup> ion is attracted to <em>every</em> nearby Cl
          <sup>−</sup> ion, not one exclusive partner the way a covalent bond pairs exactly two
          atoms. The result is ions packing into a repeating 3D crystal lattice rather than
          splitting into separate two-atom units.
        </p>
      </Callout>

      <MiniCheck
        question="Why can't ionic attraction produce a discrete two-atom 'molecule' the way a covalent bond does?"
        answer="Electrostatic attraction between ions is isotropic — the same strength in every direction — so each ion is pulled toward all nearby oppositely-charged ions equally, not one specific partner. This causes ions to pack into an extended repeating lattice instead of pairing off."
      />

      {/* 0.1.2 — Electronegativity & polarity */}
      <h2 id="0-1-2-electronegativity" className="mt-10 scroll-mt-24 font-heading text-xl font-bold text-ink-900 sm:text-2xl">
        0.1.2 — Electronegativity &amp; polarity
      </h2>
      <p className="mt-3 font-body text-sm leading-relaxed text-ink-700 sm:text-base">
        <GlossaryTerm id="electronegativity">Electronegativity</GlossaryTerm> is a number, on the{" "}
        <strong>Pauling scale</strong>, measuring how strongly an atom pulls shared electrons
        toward itself. Covalent and ionic bonds aren't really two separate boxes — they're two
        ends of a spectrum, based on the electronegativity difference (ΔEN) between the bonded
        atoms:
      </p>

      <div className="mt-4">
        <ElectronegativitySpectrumDiagram />
      </div>

      <ul className="mt-4 flex flex-col gap-2 font-body text-sm leading-relaxed text-ink-700 sm:text-base">
        <li>
          <strong>ΔEN below roughly 0.4</strong> —{" "}
          <GlossaryTerm id="nonpolar-covalent-bond">nonpolar covalent</GlossaryTerm>: electrons
          are shared close to equally, like <Chem>H2</Chem> (ΔEN = 0, identical atoms).
        </li>
        <li>
          <strong>ΔEN roughly 0.4 to 1.8</strong> —{" "}
          <GlossaryTerm id="polar-covalent-bond">polar covalent</GlossaryTerm>: electrons are
          still shared, but unequally. The more electronegative atom pulls the shared pair closer,
          picking up a partial negative charge (δ−) while the other atom is left partially
          positive (δ+) — a <GlossaryTerm id="dipole">dipole</GlossaryTerm>.
        </li>
        <li>
          <strong>ΔEN above roughly 1.8</strong> — treated as ionic: the pull is so unequal that
          it's more accurate to describe the electron as fully transferred rather than shared.
        </li>
      </ul>

      <ConfusionNote title="This is a rough guide, not a hard physical law">
        <p>
          OpenStax Chemistry 2e presents 0.4 and 1.8 as guidelines, not exact cutoffs — the real
          transition from sharing to transfer is continuous, and different textbooks round these
          boundary numbers slightly differently (you may see 1.7 elsewhere). Don't memorize the
          decimals as a strict rule; use them to build intuition for the spectrum.
        </p>
      </ConfusionNote>

      <p className="mt-4 font-body text-sm leading-relaxed text-ink-700 sm:text-base">
        Rule of thumb:{" "}
        <strong>electronegativity increases up and to the right on the periodic table</strong>{" "}
        (ignoring noble gases) — fluorine pulls hardest, oxygen a close second. So{" "}
        <Chem>C-O</Chem> is polar (O pulls harder) and <Chem>C-H</Chem> is close to nonpolar (C
        and H sit near each other), no Pauling numbers required. One caveat: the common "FONCl"
        mnemonic ranks F, O, N, Cl in that order, but real Pauling values put N (3.04) and Cl
        (3.16) essentially tied — treat it as a list of usual suspects, not a strict ranking.
      </p>

      <p className="mt-4 font-body text-sm leading-relaxed text-ink-700 sm:text-base">
        A polar bond doesn't automatically make the whole molecule polar — geometry decides
        whether the bond dipoles cancel or add up. <GlossaryTerm id="vsepr">VSEPR theory</GlossaryTerm>{" "}
        predicts that geometry from one rule: electron groups around a central atom (bonded pairs{" "}
        <em>and</em> lone pairs) repel each other and spread out to maximize distance between them.
      </p>

      <div className="mt-4">
        <PolarityGeometryDiagram />
      </div>

      <p className="mt-4 font-body text-sm leading-relaxed text-ink-700 sm:text-base">
        <Chem>CO2</Chem>'s carbon has 2 electron groups and 0 lone pairs — maximally spread means
        180° apart, a straight line, so the two C=O dipoles cancel: nonpolar overall.{" "}
        <Chem>H2O</Chem>'s oxygen has 2 bonded pairs <em>plus</em> 2 lone pairs (4 groups total),
        which spread into a tetrahedral arrangement — but since lone pairs aren't atoms, the
        visible H-O-H shape is <strong>bent</strong> (~104.5°, slightly less than the ideal 109.5°
        since lone pairs repel a bit more strongly), not tetrahedral. Those two dipoles don't
        cancel: polar overall.
      </p>

      <ConfusionNote title={<>Water is "bent," not "pyramid-shaped"</>}>
        <p>
          <GlossaryTerm id="trigonal-pyramidal">Trigonal pyramidal</GlossaryTerm> is a different
          shape (3 bonded pairs + 1 lone pair, like ammonia, <Chem>NH3</Chem>). Water's different
          split — 2 bonded pairs + 2 lone pairs — gives bent, not pyramidal.
        </p>
      </ConfusionNote>

      <MiniCheck
        question={<>Both <Chem>CO2</Chem> and <Chem>H2O</Chem> have polar covalent bonds. Why is only one of them a polar molecule?</>}
        answer={<>Molecular polarity needs both a polar bond AND a geometry where the bond dipoles don't cancel. CO2's central carbon has 2 electron groups and 0 lone pairs, giving a linear shape where the two identical dipoles point in exactly opposite directions and cancel — nonpolar overall. H2O's central oxygen has 2 bonded pairs plus 2 lone pairs (4 groups total), giving a bent molecular shape where the two dipoles add up instead of canceling — polar overall.</>}
      />

      {/* 0.1.3 — Hydrogen bonds */}
      <h2 id="0-1-3-hydrogen" className="mt-10 scroll-mt-24 font-heading text-xl font-bold text-ink-900 sm:text-2xl">
        0.1.3 — Hydrogen bonds
      </h2>
      <p className="mt-3 font-body text-sm leading-relaxed text-ink-700 sm:text-base">
        A <GlossaryTerm id="hydrogen-bond">hydrogen bond</GlossaryTerm> is not "any bond that
        involves a hydrogen atom" — that's the single most common misconception here. The IUPAC
        Gold Book's precise definition requires two specific pieces:
      </p>
      <ul className="mt-3 flex flex-col gap-2 font-body text-sm leading-relaxed text-ink-700 sm:text-base">
        <li>
          A <strong>donor</strong>: a hydrogen atom already covalently bonded to a highly
          electronegative atom — specifically N, O, or F.
        </li>
        <li>
          An <strong>acceptor</strong>: a lone pair of electrons sitting on another nearby N, O,
          or F atom.
        </li>
      </ul>

      <div className="mt-4">
        <HydrogenBondDiagram />
      </div>

      <ConfusionNote title="A C–H bond almost never makes a hydrogen bond">
        <p>
          Carbon isn't electronegative enough to pull electrons away from hydrogen the way N, O,
          or F do, so a typical C–H bond doesn't create the sharp partial-positive charge on H
          needed to act as a hydrogen-bond donor. This is why hydrogen bonding is discussed
          specifically around water, and the N–H / O–H groups in DNA bases and protein backbones —
          not around the C–H bonds that make up most of an organic skeleton.
        </p>
      </ConfusionNote>

      <ConfusionNote title="Covalent bond vs. hydrogen bond">
        <div className="mt-1">
          <BoilingWaterDiagram />
        </div>
        <p className="mt-3">
          Water's O–H bond is polar — but polarity isn't why it's hard to break:
        </p>
        <ul className="mt-2 flex flex-col gap-1.5">
          <li>
            <strong>O–H covalent bond</strong> (inside one molecule) — strong, ~464 kJ/mol. This
            is what actually holds the molecule together.
          </li>
          <li>
            <strong>Hydrogen bond</strong> (between separate molecules) — a different, much
            weaker bond, about 1/20th as strong per MIT 7.01SC's "molecular Velcro" framing. This
            is the one boiling breaks.
          </li>
          <li>
            Steam is still intact <Chem>H2O</Chem> — only electrolysis breaks the covalent bond.
          </li>
        </ul>
      </ConfusionNote>

      <p className="mt-4 font-body text-sm leading-relaxed text-ink-700 sm:text-base">
        A single hydrogen bond is weak — roughly 5-10% the strength of a covalent bond — but
        biology rarely relies on just one. Three payoffs worth previewing now, each returning in
        detail in later chapters:
      </p>
      <ul className="mt-3 flex flex-col gap-2 font-body text-sm leading-relaxed text-ink-700 sm:text-base">
        <li>
          <strong>Water</strong> — hydrogen bonds between water molecules are the mechanism behind
          nearly every property covered in{" "}
          <SectionLink to="0-1-6-water">0.1.6</SectionLink> below.
        </li>
        <li>
          <strong>DNA base pairing</strong> — adenine and thymine form 2 hydrogen bonds; guanine
          and cytosine form 3. More hydrogen bonds means a stronger, more thermally stable pairing
          (returns in Chapter 1.3, Nucleic Acids).
        </li>
        <li>
          <strong>Protein backbone structure</strong> — the alpha helix and beta sheet, two of
          the most common folded shapes in proteins, are both held together by a repeating pattern
          of hydrogen bonds along the protein backbone (returns in Chapter 1.2, Protein Structure).
        </li>
      </ul>

      <MiniCheck
        question="A molecule has a hydrogen atom covalently bonded to a carbon atom. Can that hydrogen act as a hydrogen-bond donor to a neighboring molecule?"
        answer="Essentially no — a hydrogen bond donor requires the hydrogen to be covalently bonded to a strongly electronegative atom (N, O, or F). Carbon isn't electronegative enough to pull enough charge from hydrogen to make it a meaningful hydrogen-bond donor, so a typical C–H hydrogen doesn't participate in hydrogen bonding."
      />

      {/* 0.1.4 — Van der Waals forces */}
      <h2 id="0-1-4-vdw" className="mt-10 scroll-mt-24 font-heading text-xl font-bold text-ink-900 sm:text-2xl">
        0.1.4 — Van der Waals forces
      </h2>
      <p className="mt-3 font-body text-sm leading-relaxed text-ink-700 sm:text-base">
        <GlossaryTerm id="van-der-waals-forces">Van der Waals forces</GlossaryTerm> is an umbrella
        term for weak, short-range attractions that aren't covalent, ionic, or hydrogen bonds —
        including dipole-dipole attractions between polar molecules, and{" "}
        <GlossaryTerm id="london-dispersion">London dispersion forces</GlossaryTerm>, which exist
        even between fully nonpolar, uncharged atoms.
      </p>

      <div className="mt-4">
        <LondonDispersionDiagram />
      </div>

      <p className="mt-4 font-body text-sm leading-relaxed text-ink-700 sm:text-base">
        London dispersion forces arise because an atom's electron cloud isn't perfectly still — at
        any given instant, electrons can happen to bunch up on one side, creating a fleeting,
        random <GlossaryTerm id="dipole">dipole</GlossaryTerm>. That momentary dipole then induces
        a matching dipole in a neighboring atom, producing a brief, weak attraction. Larger atoms
        with more electrons, held more loosely, form bigger temporary dipoles — which is why
        dispersion forces get stronger down a group of similar elements (for example, why iodine,{" "}
        <Chem>I2</Chem>, is a solid at room temperature while fluorine, <Chem>F2</Chem>, is a gas).
      </p>

      <Callout title="Weak alone, strong in numbers">
        <p>
          A single dispersion force is far weaker than a hydrogen bond, which is itself far weaker
          than a covalent bond. But summed across enough contact points, dispersion forces add up
          to something substantial. A gecko's toes carry millions of microscopic hair-like
          structures (setae, branching into even smaller spatulae); each one contributes only a
          tiny dispersion-force attraction to the surface, but summed across millions of contact
          points, the total is strong enough to support the gecko's full weight on a vertical pane
          of glass.
        </p>
      </Callout>

      <MiniCheck
        question="Two fully nonpolar atoms, with no permanent charge or dipole, still attract each other weakly. What causes this?"
        answer="London dispersion forces: a momentary, random imbalance in one atom's electron cloud creates a temporary dipole, which induces a matching dipole in the neighboring atom. The resulting attraction is weak and fleeting, but it's the only intermolecular force available to fully nonpolar particles."
      />

      {/* 0.1.5 — Hydrophobic interactions */}
      <h2 id="0-1-5-hydrophobic" className="mt-10 scroll-mt-24 font-heading text-xl font-bold text-ink-900 sm:text-2xl">
        0.1.5 — Hydrophobic interactions
      </h2>
      <p className="mt-3 font-body text-sm leading-relaxed text-ink-700 sm:text-base">
        MIT's own framing calls this one "not really a force" — and it isn't, in the way covalent,
        ionic, hydrogen, and van der Waals bonds are. A{" "}
        <GlossaryTerm id="hydrophobic-interaction">hydrophobic interaction</GlossaryTerm> is really
        a consequence of how surrounding water behaves, not a direct attraction between nonpolar
        molecules.
      </p>

      <div className="mt-4">
        <HydrophobicClusterDiagram />
      </div>

      <p className="mt-4 font-body text-sm leading-relaxed text-ink-700 sm:text-base">
        Water molecules constantly hydrogen-bond to each other. Step by step, here's what happens
        when a nonpolar (<GlossaryTerm id="hydrophilic">hydrophilic</GlossaryTerm>'s opposite)
        molecule sits in water:
      </p>
      <ul className="mt-3 flex flex-col gap-2 font-body text-sm leading-relaxed text-ink-700 sm:text-base">
        <li>It can't form hydrogen bonds itself.</li>
        <li>
          So the surrounding water is forced into a more ordered, cage-like arrangement around it,
          to preserve as many water-water hydrogen bonds as possible.
        </li>
        <li>That ordering lowers entropy, which is thermodynamically costly.</li>
        <li>
          Clustering nonpolar molecules together shrinks the total surface area of ordered water
          needed, releasing some of that ordered structure and raising entropy overall.
        </li>
        <li>
          That's why the clustering happens spontaneously — even though the nonpolar molecules
          aren't strongly attracting each other directly.
        </li>
      </ul>

      <ConfusionNote title="Hydrophobic molecules don't 'attract' each other — water pushes them together">
        <p>
          It's tempting to picture nonpolar molecules as having their own mutual attraction, like a
          weaker version of a covalent or ionic bond. The more accurate picture: water's own
          hydrogen-bonding network is what's driving the behavior, indirectly excluding nonpolar
          molecules from the ordered water structure they'd otherwise disrupt.
        </p>
      </ConfusionNote>

      <p className="mt-4 font-body text-sm leading-relaxed text-ink-700 sm:text-base">
        Two concrete previews of chapters ahead, both driven by this exact effect:
      </p>
      <ul className="mt-3 flex flex-col gap-2 font-body text-sm leading-relaxed text-ink-700 sm:text-base">
        <li>
          <strong>Phospholipid bilayers</strong> (Chapter 1.6, Cell membranes) — a phospholipid is{" "}
          <GlossaryTerm id="amphipathic">amphipathic</GlossaryTerm>: a hydrophilic phosphate head
          and hydrophobic fatty-acid tails in the same molecule. In water, phospholipids
          spontaneously arrange into a bilayer with heads facing outward toward water and tails
          packed away from it — the structural basis of every cell membrane.
        </li>
        <li>
          <strong>Protein folding</strong> (Chapter 1.2, Protein structure) — nonpolar amino acid
          side chains tend to bury themselves in a protein's interior, away from the surrounding
          water, while polar and charged side chains stay on the surface. This is one of the main
          forces driving a protein into its final folded 3D shape.
        </li>
      </ul>

      <MiniCheck
        question="What is actually being minimized when nonpolar molecules cluster together in water?"
        answer="The total surface area of ordered, cage-like water structure. Each isolated nonpolar molecule forces nearby water into a more ordered arrangement, which is entropically costly. Clustering the nonpolar molecules together reduces their combined exposed surface area, releasing some of that ordered water and increasing entropy overall."
      />

      {/* 0.1.6 — Water's properties */}
      <h2 id="0-1-6-water" className="mt-10 scroll-mt-24 font-heading text-xl font-bold text-ink-900 sm:text-2xl">
        0.1.6 — Water's properties, and why life depends on them
      </h2>
      <p className="mt-3 font-body text-sm leading-relaxed text-ink-700 sm:text-base">
        Every property below traces back to the same cause: water is a small, strongly polar
        molecule (<SectionLink to="0-1-2-electronegativity">0.1.2</SectionLink>) that hydrogen-bonds
        extensively with other water molecules (<SectionLink to="0-1-3-hydrogen">0.1.3</SectionLink>).
      </p>

      <DataTable
        minWidth={560}
        columns={[
          { header: "Property", cellClassName: "font-semibold text-teal-700" },
          { header: "Hydrogen-bond mechanism" },
          { header: "Biological consequence" },
        ]}
        rows={[
          [
            "Cohesion",
            "Water molecules hydrogen-bond to each other, resisting separation.",
            "Continuous water columns can be pulled up through plant xylem from root to leaf.",
          ],
          [
            "Adhesion",
            "Water hydrogen-bonds to other polar/charged surfaces, sometimes more strongly than to itself.",
            "Capillary action — water \"climbs\" narrow tubes, aiding transport in plants.",
          ],
          [
            "High specific heat",
            "Breaking/reforming the hydrogen-bond network absorbs energy before temperature rises.",
            "Water buffers internal body temperature and stabilizes aquatic habitats against rapid swings.",
          ],
          [
            "High heat of vaporization",
            "Hydrogen bonds must be broken for a molecule to escape as vapor — this costs significant energy.",
            "Sweat evaporation carries substantial heat away from the body, aiding thermoregulation.",
          ],
          [
            "Ice floats",
            "In ice, hydrogen bonds lock molecules into a fixed hexagonal lattice, spacing them out more than in liquid water.",
            "Ice insulates the water below it, letting aquatic life survive under a frozen surface.",
          ],
          [
            "Universal solvent",
            "Polar water molecules surround and separate ionic/polar solutes into solution.",
            "Enables nutrient transport and virtually all biochemical reactions, which occur in water.",
          ],
        ]}
      />

      <div className="mt-4">
        <IceLatticeDiagram />
      </div>

      <ul className="mt-4 flex flex-col gap-1.5 font-body text-sm leading-relaxed text-ink-700 sm:text-base">
        <li>
          <strong>Most substances</strong> get <em>denser</em> when they freeze — lower kinetic
          energy lets molecules pack closer together.
        </li>
        <li>
          <strong>Water does the opposite</strong>: freezing locks hydrogen bonds into a fixed,
          repeating hexagonal lattice that holds molecules <em>farther apart</em> than the
          disordered liquid does.
        </li>
        <li>Same mass, more volume: ice is less dense, and floats.</li>
      </ul>

      <p className="font-body text-sm leading-relaxed text-ink-700 sm:text-base">
        Water as a <GlossaryTerm id="solvent">solvent</GlossaryTerm> is worth expanding:
      </p>
      <ul className="mt-3 flex flex-col gap-2 font-body text-sm leading-relaxed text-ink-700 sm:text-base">
        <li>
          Because water is polar, it can surround ionic compounds like NaCl (
          <SectionLink to="0-1-1-ionic">0.1.1</SectionLink>) with its own partial charges —
          oxygen's δ− end orienting toward Na<sup>+</sup>, hydrogen's δ+ end orienting toward Cl
          <sup>−</sup> — pulling the lattice apart into solution.
        </li>
        <li>
          That same polarity is why oils and fats (nonpolar) don't mix with water, setting up the
          hydrophobic effect from <SectionLink to="0-1-5-hydrophobic">0.1.5</SectionLink>.
        </li>
      </ul>

      <Callout title={<>The rule underneath all of this: "like dissolves like"</>}>
        <p>
          <GlossaryTerm id="hydrophilic">Hydrophilic</GlossaryTerm> and{" "}
          <GlossaryTerm id="hydrophobic-interaction">hydrophobic</GlossaryTerm> aren't two separate
          phenomena — they're both consequences of one rule: a substance dissolves well in a
          solvent with <em>similar</em> polarity, and dissolves poorly in one with{" "}
          <em>opposite</em> polarity.
        </p>
        <ul className="mt-2 flex flex-col gap-1.5">
          <li>
            Polar/ionic solute + polar solvent (water) → dissolves. Salt and sugar in water.
          </li>
          <li>
            Nonpolar solute + nonpolar solvent → dissolves. Grease in oil.
          </li>
          <li>
            Nonpolar solute + polar solvent (water) → doesn't dissolve — this is exactly what
            "hydrophobic" and "insoluble in water" both describe, same fact, two names.
          </li>
        </ul>
        <p className="mt-2">
          Trace it back further: whether something is polar or nonpolar comes down to
          electronegativity and geometry (<SectionLink to="0-1-2-electronegativity">0.1.2</SectionLink>)
          — so "like dissolves like" is really the same bond-polarity logic from the start of this
          chapter, just applied to whole substances instead of single bonds.
        </p>
      </Callout>

      <MiniCheck
        question="Water has an unusually high specific heat compared to most substances. What is the hydrogen-bonding explanation, and why does it matter biologically?"
        answer="Raising water's temperature means increasing how fast its molecules move, but a lot of added energy first goes into breaking and reforming hydrogen bonds between water molecules rather than speeding them up. This lets water absorb or release a large amount of heat with only a small temperature change, which is why organisms use water internally to buffer temperature and why aquatic environments resist rapid temperature swings."
      />

      {/* 0.1.7 — pH */}
      <h2 id="0-1-7-ph" className="mt-10 scroll-mt-24 font-heading text-xl font-bold text-ink-900 sm:text-2xl">
        0.1.7 — pH, acids &amp; bases
      </h2>
      <p className="mt-3 font-body text-sm leading-relaxed text-ink-700 sm:text-base">
        In the Brønsted-Lowry framing used in intro biology and chemistry, an{" "}
        <GlossaryTerm id="acid">acid</GlossaryTerm> is a proton (H<sup>+</sup>) donor — it
        increases H<sup>+</sup> concentration in a solution. A{" "}
        <GlossaryTerm id="base">base</GlossaryTerm> is a proton acceptor — it decreases H
        <sup>+</sup> concentration, or supplies OH<sup>−</sup> ions that combine with H
        <sup>+</sup>.
      </p>

      <p className="mt-3 font-body text-sm leading-relaxed text-ink-700 sm:text-base">
        <GlossaryTerm id="ph">pH</GlossaryTerm> quantifies this on a logarithmic scale:
      </p>

      <div className="paper-shadow my-6 rounded-sm border border-paper-line bg-paper-50 p-5">
        <p className="text-center font-mono text-lg font-semibold text-ink-900">
          pH = −log[H<sup>+</sup>]
        </p>
        <p className="mt-3 font-body text-sm leading-relaxed text-ink-700">
          Because this is a base-10 logarithm, each whole step on the pH scale is a{" "}
          <strong>10× change</strong> in H<sup>+</sup> concentration — pH 3 has 10× more H
          <sup>+</sup> than pH 4, and 100× more than pH 5. A small-looking pH shift is a large
          concentration shift.
        </p>
      </div>

      <div className="mt-4">
        <PhScaleDiagram />
      </div>

      <p className="mt-4 font-body text-sm leading-relaxed text-ink-700 sm:text-base">
        Pure water sits at pH 7 (neutral). Below 7 is acidic, above 7 is basic/alkaline. A few
        concrete biological reference points, from OpenStax Biology 2e:
      </p>
      <ul className="mt-3 flex flex-col gap-1.5 font-body text-sm leading-relaxed text-ink-700 sm:text-base">
        <li>Blood — tightly held near pH 7.4</li>
        <li>Interior of a typical cell — around pH 6.8</li>
        <li>Stomach acid — roughly pH 1-2</li>
        <li>Seawater — around pH 8.0</li>
      </ul>

      <Callout title="Why pH stability matters biologically">
        <p>
          Enzymes and other proteins depend on a specific pH environment to hold their correct
          folded shape and functional charge state (a preview of how{" "}
          <SectionLink to="0-1-5-hydrophobic">hydrophobic</SectionLink> and hydrogen-bond
          interactions stabilize protein structure in Chapter 1.2). Large pH swings disrupt those
          interactions and can denature a protein entirely. The body resists this with{" "}
          <GlossaryTerm id="buffer">buffers</GlossaryTerm> — the bicarbonate buffer system, for
          example, absorbs or releases H<sup>+</sup> to keep blood pH stable near 7.4 even as
          metabolism constantly produces acidic byproducts.
        </p>
      </Callout>

      <MiniCheck
        question={<>Solution X has a pH of 5, and Solution Y has a pH of 8. Which has a higher H<sup>+</sup> concentration, and by roughly what factor?</>}
        answer={<>Solution X (pH 5) has the higher H+ concentration. The difference is 3 whole pH units, and each unit is a 10x change, so Solution X has roughly 10 x 10 x 10 = 1,000 times more H+ than Solution Y.</>}
      />

      <FlashcardDeck id="0-1-flashcards" cards={flashcardData.cards} />
      <QuizSection id="0-1-quiz" questions={quizData.questions} />
      <ResourceList id="0-1-resources" resources={resources} />
    </ChapterLayout>
  );
}
