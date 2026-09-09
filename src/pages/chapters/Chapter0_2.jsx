import ChapterLayout from "../../components/layout/ChapterLayout";
import GlossaryTerm from "../../components/glossary/GlossaryTerm";
import MiniCheck from "../../components/quiz/MiniCheck";
import Callout from "../../components/common/Callout";
import ConfusionNote from "../../components/common/ConfusionNote";
import Chem from "../../components/common/Chem";
import SectionLink from "../../components/common/SectionLink";
import DataTable from "../../components/common/DataTable";
import FlashcardDeck from "../../components/flashcards/FlashcardDeck";
import QuizSection from "../../components/quiz/QuizSection";
import ResourceList from "../../components/common/ResourceList";
import {
  BackboneShapesDiagram,
  BondRotationDiagram,
  StructuralIsomerDiagram,
  GeometricIsomerDiagram,
  MethylDiagram,
  HydroxylDiagram,
  CarbonylDiagram,
  CarboxylDiagram,
  AminoDiagram,
  PhosphateDiagram,
  SulfhydrylDiagram,
  DehydrationSynthesisDiagram,
} from "../../components/common/OrganicDiagram";
import flashcardData from "../../data/flashcards/0-2-organic-chemistry-essentials.json";
import quizData from "../../data/quizzes/0-2-organic-chemistry-essentials.json";

export const sections = [
  { id: "0-2-0-carbon", label: "0.2.0 Carbon's bonding properties" },
  { id: "0-2-1-backbones", label: "0.2.1 Hydrocarbon backbones" },
  { id: "0-2-2-isomers", label: "0.2.2 Isomers" },
  { id: "0-2-3-functional-groups", label: "0.2.3 Functional groups" },
  { id: "0-2-4-dehydration", label: "0.2.4 Bonds built by dehydration synthesis" },
  { id: "0-2-flashcards", label: "Flashcards" },
  { id: "0-2-quiz", label: "Check your understanding" },
  { id: "0-2-resources", label: "Resources & references" },
];

const resources = [
  {
    title: "OpenStax Biology 2e — 2.3 Carbon",
    url: "https://openstax.org/books/biology-2e/pages/2-3-carbon",
    type: "Textbook",
  },
  {
    title: "OpenStax Biology 2e — 3.1 Synthesis of Biological Macromolecules",
    url: "https://openstax.org/books/biology-2e/pages/3-1-synthesis-of-biological-macromolecules",
    type: "Textbook",
  },
  {
    title: "OpenStax Chemistry 2e — 20.1 Hydrocarbons",
    url: "https://openstax.org/books/chemistry-2e/pages/20-1-hydrocarbons",
    type: "Textbook",
  },
  {
    title: "IUPAC Gold Book — functional group",
    url: "https://goldbook.iupac.org/terms/view/F02555",
    type: "Reference",
  },
  {
    title: "Biology LibreTexts — Carbon: Organic Molecules and Functional Groups",
    url: "https://bio.libretexts.org/Bookshelves/Introductory_and_General_Biology/General_Biology_(Boundless)/02:_The_Chemical_Foundation_of_Life/2.22:__Carbon_-_Organic_Molecules_and_Functional_Groups",
    type: "Reference",
  },
  {
    title: "Chemistry LibreTexts — Organic Chemistry (OpenStax mirror), Ch. 20",
    url: "https://chem.libretexts.org/Bookshelves/General_Chemistry/Chemistry_1e_(OpenSTAX)/20:_Organic_Chemistry",
    type: "Reference",
  },
  {
    title: "Khan Academy — Organic chemistry, Unit 1 (Structure and bonding) & Unit 3 (Alkanes, cycloalkanes, functional groups)",
    url: "https://www.khanacademy.org/science/organic-chemistry",
    type: "Course",
  },
];

export default function Chapter0_2() {
  return (
    <ChapterLayout chapterId="0-2-organic-chemistry-essentials" sections={sections}>
      <p className="font-body text-xs font-semibold uppercase tracking-wide text-teal-700">
        Unit 0 — Chemistry Foundations · 0.2
      </p>
      <h1 className="underline-squiggle mt-1 inline-block font-heading text-2xl font-bold text-ink-900 sm:text-3xl">
        Organic chemistry essentials
      </h1>
      <p className="mt-4 font-body text-sm leading-relaxed text-ink-700 sm:text-base">
        "Organic" here has nothing to do with supermarket labeling — in chemistry it just means{" "}
        <strong>built on a carbon backbone</strong>. This chapter is the payoff for{" "}
        <SectionLink to="0-0-4-skeletal" chapter="0-0-absolute-basics">0.0.4</SectionLink>'s
        skeletal notation: now that you can read the hexagons, this is what actually gets drawn
        onto them. Every biomolecule in Phase 1 — carbohydrates, lipids, proteins, nucleic
        acids — is a carbon backbone decorated with a small, reused set of functional groups. Learn
        those groups once, here, and you'll recognize them everywhere for the rest of this
        notebook.
      </p>

      {/* 0.2.0 — Carbon's bonding properties */}
      <h2 id="0-2-0-carbon" className="mt-10 scroll-mt-24 font-heading text-xl font-bold text-ink-900 sm:text-2xl">
        0.2.0 — Carbon's bonding properties
      </h2>
      <p className="mt-3 font-body text-sm leading-relaxed text-ink-700 sm:text-base">
        Carbon has 4 valence electrons, so it forms up to 4 covalent bonds —{" "}
        <GlossaryTerm id="tetravalence">tetravalence</GlossaryTerm>. That's the same rule you
        already used in <SectionLink to="0-0-4-skeletal" chapter="0-0-absolute-basics">0.0.4</SectionLink>{" "}
        to count implied hydrogens at a skeletal vertex.
      </p>
      <p className="mt-3 font-body text-sm leading-relaxed text-ink-700 sm:text-base">
        Tetravalence alone doesn't explain why organic chemistry is its own field, though — nitrogen
        and oxygen form bonds too. The second property does the real work:{" "}
        <GlossaryTerm id="catenation">catenation</GlossaryTerm>, carbon's tendency to bond to{" "}
        <em>itself</em> repeatedly, chaining into long backbones and closing into rings. OpenStax
        Chemistry 2e puts it directly: carbon can "form up to four strong bonds to other carbon
        atoms, resulting in chains and rings of many different sizes, shapes, and complexities."
        Almost no other element does this at scale.
      </p>

      <ConfusionNote title="Tetravalence and catenation are different properties">
        <p>
          Tetravalence is <em>how many</em> bonds carbon can form (up to 4, to anything). Catenation
          is carbon's <em>tendency to bond to itself</em> specifically. Both matter, but conflating
          them is easy — tetravalence is a headcount, catenation is a preference.
        </p>
      </ConfusionNote>

      <MiniCheck
        question="Nitrogen also forms multiple covalent bonds. What property does carbon have that nitrogen lacks, which explains why organic chemistry is built around carbon specifically?"
        answer="Catenation — carbon's strong tendency to bond repeatedly to other carbon atoms, forming extended chains and rings. Tetravalence (bond count) alone isn't the distinguishing factor, since other elements also form multiple bonds; it's carbon's self-bonding tendency at scale that produces the huge structural variety organic chemistry is built on."
      />

      {/* 0.2.1 — Hydrocarbon backbones */}
      <h2 id="0-2-1-backbones" className="mt-10 scroll-mt-24 font-heading text-xl font-bold text-ink-900 sm:text-2xl">
        0.2.1 — Hydrocarbon backbones
      </h2>
      <p className="mt-3 font-body text-sm leading-relaxed text-ink-700 sm:text-base">
        A <GlossaryTerm id="hydrocarbon">hydrocarbon</GlossaryTerm> is a molecule made of only
        carbon and hydrogen. Stripped of every functional group, it's pure{" "}
        <GlossaryTerm id="carbon-backbone">carbon backbone</GlossaryTerm> — and that backbone
        comes in three basic shapes:
      </p>

      <div className="mt-4">
        <BackboneShapesDiagram />
      </div>

      <p className="mt-4 font-body text-sm leading-relaxed text-ink-700 sm:text-base">
        The bond type connecting backbone carbons also matters, and you already met this in{" "}
        <SectionLink to="0-0-4-skeletal" chapter="0-0-absolute-basics">0.0.4</SectionLink>'s line-count
        convention:
      </p>

      <div className="mt-4">
        <BondRotationDiagram />
      </div>

      <p className="mt-4 font-body text-sm leading-relaxed text-ink-700 sm:text-base">
        A single bond lets the two attached groups spin freely around that axis. A double bond
        locks both carbons and everything attached to them into one flat plane — no rotation. This
        rigidity is what makes{" "}
        <SectionLink to="0-2-2-isomers">geometric isomers</SectionLink>, coming up next, possible
        at all.
      </p>

      <MiniCheck
        question="Two carbons are joined by a double bond instead of a single bond. What changes about how the attached groups can move relative to each other?"
        answer="A single bond allows free rotation around its axis, but a double bond is rigid and planar — the groups attached to each carbon are locked in a fixed position relative to each other and cannot rotate freely."
      />

      {/* 0.2.2 — Isomers */}
      <h2 id="0-2-2-isomers" className="mt-10 scroll-mt-24 font-heading text-xl font-bold text-ink-900 sm:text-2xl">
        0.2.2 — Isomers: same formula, different molecule
      </h2>
      <p className="mt-3 font-body text-sm leading-relaxed text-ink-700 sm:text-base">
        An <GlossaryTerm id="isomer">isomer</GlossaryTerm> is one of two or more molecules sharing
        the exact same molecular formula but differing in structure. If you're used to thinking
        about data by value — two records with identical fields are "the same" — this is the first
        place that intuition breaks: same atoms, same count, but a different arrangement can behave
        completely differently. Structure, not just composition, determines behavior.
      </p>

      <h3 className="mt-6 font-heading text-lg font-bold text-ink-900 sm:text-xl">
        Structural isomers
      </h3>
      <p className="mt-3 font-body text-sm leading-relaxed text-ink-700 sm:text-base">
        <GlossaryTerm id="structural-isomer">Structural isomers</GlossaryTerm> differ in{" "}
        <em>connectivity</em> — which atoms are bonded to which. OpenStax Chemistry 2e's canonical
        example:
      </p>

      <div className="mt-4">
        <StructuralIsomerDiagram />
      </div>

      <p className="mt-4 font-body text-sm leading-relaxed text-ink-700 sm:text-base">
        Both are <Chem>C4H10</Chem>. Same formula, same atom count — but n-butane is a straight
        four-carbon chain, and isobutane branches at the second carbon. Different connectivity,
        different molecule, different physical properties (different boiling points, for instance).
      </p>

      <h3 className="mt-6 font-heading text-lg font-bold text-ink-900 sm:text-xl">
        Geometric (cis/trans) isomers
      </h3>
      <p className="mt-3 font-body text-sm leading-relaxed text-ink-700 sm:text-base">
        <GlossaryTerm id="geometric-isomer">Geometric isomers</GlossaryTerm> keep the same
        connectivity but differ in how substituents sit around a rigid double bond — only possible
        because, as you just saw in{" "}
        <SectionLink to="0-2-1-backbones">0.2.1</SectionLink>, a double bond doesn't rotate:
      </p>

      <div className="mt-4">
        <GeometricIsomerDiagram />
      </div>

      <Callout title="A third kind of isomer, already covered">
        <p>
          <SectionLink to="0-0-4a-wedge-dash" chapter="0-0-absolute-basics">0.0.4a</SectionLink>{" "}
          already introduced the third kind — enantiomers, mirror-image isomers distinguished by
          wedge/dash notation, like the L-amino acids proteins are built from, or glucose's α/β
          ring forms. Same idea as here (identical formula, different structure), just at the level
          of 3D mirror symmetry instead of connectivity or double-bond geometry. Worth
          re-skimming that section now that you have the general "isomer" vocabulary to place it in.
        </p>
      </Callout>

      <MiniCheck
        question={<>Compound X and Compound Y both have the formula <Chem>C4H8</Chem>. X has both of its two identical substituent groups on the same side of a <Chem>C=C</Chem> double bond; Y has them on opposite sides. What kind of isomers are X and Y?</>}
        answer={<>Geometric (cis/trans) isomers. X, with both substituents on the same side, is the cis isomer; Y, with substituents on opposite sides, is the trans isomer. They share the same connectivity and formula, differing only in spatial arrangement around the rigid double bond.</>}
      />

      {/* 0.2.3 — Functional groups */}
      <h2 id="0-2-3-functional-groups" className="mt-10 scroll-mt-24 font-heading text-xl font-bold text-ink-900 sm:text-2xl">
        0.2.3 — Functional groups
      </h2>
      <p className="mt-3 font-body text-sm leading-relaxed text-ink-700 sm:text-base">
        A <GlossaryTerm id="functional-group">functional group</GlossaryTerm> is a specific,
        recurring cluster of atoms attached to a carbon backbone that behaves consistently wherever
        it shows up — think of it less like a whole molecule and more like a shared interface: many
        unrelated "classes" of molecule can implement the same functional group, and wherever they
        do, that group contributes the same chemical behavior. The seven below, from OpenStax
        Biology 2e §2.3, are the set that recurs across every biomolecule class in Phase 1.
      </p>

      <div className="mt-4 grid grid-cols-1 gap-4 sm:grid-cols-2">
        <MethylDiagram />
        <HydroxylDiagram />
      </div>

      <p className="mt-4 font-body text-sm leading-relaxed text-ink-700 sm:text-base">
        <GlossaryTerm id="methyl-group">Methyl</GlossaryTerm> (<Chem>-CH3</Chem>) is nonpolar — it
        carries no charge imbalance, so it acts as a hydrophobic "tag" wherever it's attached.{" "}
        <GlossaryTerm id="hydroxyl-group">Hydroxyl</GlossaryTerm> (<Chem>-OH</Chem>) is the
        opposite: polar, defines alcohols, and is the group sugars are covered in.
      </p>

      <div className="mt-6">
        <CarbonylDiagram />
      </div>

      <p className="mt-4 font-body text-sm leading-relaxed text-ink-700 sm:text-base">
        The <GlossaryTerm id="carbonyl-group">carbonyl group</GlossaryTerm> (<Chem>C=O</Chem>) is
        one structure with two names, and mixing them up is the single most common slip in this
        section:
      </p>
      <ul className="mt-3 flex flex-col gap-2 font-body text-sm leading-relaxed text-ink-700 sm:text-base">
        <li>
          <GlossaryTerm id="aldehyde">Aldehyde</GlossaryTerm> — the carbonyl carbon has one
          hydrogen attached, and always sits at the <em>end</em> of a chain.
        </li>
        <li>
          <GlossaryTerm id="ketone">Ketone</GlossaryTerm> — the carbonyl carbon has two carbon
          substituents attached instead, and always sits <em>mid-chain</em>.
        </li>
      </ul>

      <ConfusionNote title={<>Aldehyde vs. ketone: both are 'just' <Chem>C=O</Chem> at a glance</>}>
        <p>
          Don't judge by the <Chem>C=O</Chem> alone — check what else is bonded to that same carbon.
          One hydrogen plus a chain end means aldehyde; two carbons plus a mid-chain position means
          ketone. Glucose (an aldehyde sugar) and fructose (a ketone sugar) are a real biological
          pair that differs exactly this way, despite sharing the formula <Chem>C6H12O6</Chem>.
        </p>
      </ConfusionNote>

      <MiniCheck
        question="A carbonyl carbon sits in the middle of a chain, bonded to two other carbons. Is this an aldehyde or a ketone?"
        answer="A ketone. Aldehydes have the carbonyl carbon at the end of a chain with one hydrogen attached; ketones have it mid-chain with two carbon substituents attached, which matches this description."
      />

      <div className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-2">
        <CarboxylDiagram />
        <AminoDiagram />
      </div>

      <p className="mt-4 font-body text-sm leading-relaxed text-ink-700 sm:text-base">
        <GlossaryTerm id="carboxyl-group">Carboxyl</GlossaryTerm> (<Chem>-COOH</Chem>) combines a
        carbonyl and a hydroxyl on the same carbon — it ionizes to{" "}
        <Chem>-COO-</Chem> + <Chem>H+</Chem>, making it acidic.{" "}
        <GlossaryTerm id="amino-group">Amino</GlossaryTerm> (<Chem>-NH2</Chem>) is nitrogen with
        two hydrogens attached — it accepts a proton to become <Chem>-NH3+</Chem>, making it basic.
        Both{" "}
        <SectionLink to="0-1-7-ph" chapter="0-1-atoms-bonds">0.1.7's</SectionLink> acid/base
        framing applies directly here: these two groups are the actual sites where that behavior
        happens in a biomolecule. Every amino acid, previewed in Phase 1, carries exactly one of
        each.
      </p>

      <div className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-2">
        <PhosphateDiagram />
        <SulfhydrylDiagram />
      </div>

      <p className="mt-4 font-body text-sm leading-relaxed text-ink-700 sm:text-base">
        <GlossaryTerm id="phosphate-group">Phosphate</GlossaryTerm> (<Chem>-PO4</Chem>) has one{" "}
        <Chem>P=O</Chem> and three <Chem>P-O</Chem> bonds; it's acidic and ionizes readily, and forms the repeating backbone
        linkage in DNA and RNA (and the high-energy bonds in ATP).{" "}
        <GlossaryTerm id="sulfhydryl-group">Sulfhydryl</GlossaryTerm> (<Chem>-SH</Chem>) is
        sulfur's version of hydroxyl — two sulfhydryls can link into a disulfide bond (
        <Chem>-S-S-</Chem>), a covalent staple that helps hold folded proteins in shape.
      </p>

      <DataTable
        caption="The seven functional groups — quick reference"
        minWidth={620}
        columns={[
          { header: "Group", cellClassName: "font-mono font-semibold text-teal-700" },
          { header: "Formula", cellClassName: "font-mono" },
          { header: "Polarity" },
          { header: "Found in" },
        ]}
        rows={[
          ["Methyl", <Chem key="f">-CH3</Chem>, "Nonpolar", "Fatty acid tails, amino acid side chains"],
          ["Hydroxyl", <Chem key="f">-OH</Chem>, "Polar", "Sugars, alcohols"],
          ["Carbonyl (aldehyde)", <Chem key="f">-CHO</Chem>, "Polar", "Glucose (chain end)"],
          ["Carbonyl (ketone)", <Chem key="f">-CO-</Chem>, "Polar", "Fructose (mid-chain)"],
          ["Carboxyl", <Chem key="f">-COOH</Chem>, "Polar, acidic", "Amino acids, fatty acids"],
          ["Amino", <Chem key="f">-NH2</Chem>, "Polar, basic", "Amino acids"],
          ["Phosphate", <Chem key="f">-PO4</Chem>, "Polar, acidic", "DNA/RNA backbone, ATP"],
          ["Sulfhydryl", <Chem key="f">-SH</Chem>, "Polar", "Cysteine (forms disulfide bonds)"],
        ]}
      />

      {/* 0.2.4 — Dehydration synthesis */}
      <h2 id="0-2-4-dehydration" className="mt-10 scroll-mt-24 font-heading text-xl font-bold text-ink-900 sm:text-2xl">
        0.2.4 — Bonds built by dehydration synthesis
      </h2>
      <p className="mt-3 font-body text-sm leading-relaxed text-ink-700 sm:text-base">
        Three of the functional groups above — carboxyl, amino, and hydroxyl — don't just sit on a
        backbone; they're also the reactive ends that link small molecules (monomers) into the
        large polymers Phase 1 is built from. The reaction is always the same shape:{" "}
        <GlossaryTerm id="dehydration-synthesis">dehydration synthesis</GlossaryTerm> — two
        monomers join, releasing one water molecule.
      </p>

      <div className="mt-4">
        <DehydrationSynthesisDiagram />
      </div>

      <p className="mt-4 font-body text-sm leading-relaxed text-ink-700 sm:text-base">
        Which two groups react determines what the resulting bond is called — one pattern, three
        names worth recognizing on sight:
      </p>
      <ul className="mt-3 flex flex-col gap-2 font-body text-sm leading-relaxed text-ink-700 sm:text-base">
        <li>
          <GlossaryTerm id="amide-bond">Amide bond</GlossaryTerm> — amino + carboxyl. Called a{" "}
          <strong>peptide bond</strong> specifically when it links amino acids into a protein
          chain (Chapter 1.2).
        </li>
        <li>
          <GlossaryTerm id="ester-bond">Ester bond</GlossaryTerm> — carboxyl + hydroxyl. Links
          fatty acids to glycerol in triglycerides (Chapter 1.1).
        </li>
        <li>
          <GlossaryTerm id="glycosidic-bond">Glycosidic bond</GlossaryTerm> — hydroxyl + hydroxyl.
          Links sugar monomers into carbohydrate polymers like starch and cellulose (Chapter 1.1) —
          the same α/β linkage distinction previewed in{" "}
          <SectionLink to="0-0-4a-wedge-dash" chapter="0-0-absolute-basics">0.0.4a</SectionLink>.
        </li>
      </ul>

      <Callout title="Same reaction, reverse direction: hydrolysis">
        <p>
          Digestion runs this reaction backward: <GlossaryTerm id="hydrolysis">hydrolysis</GlossaryTerm>{" "}
          adds an <Chem>H2O</Chem> molecule back across one of these bonds, splitting a polymer back into its
          monomers. Dehydration synthesis builds polymers; hydrolysis breaks them apart. Both
          return in full in Chapter 3.1 (OpenStax Biology 2e), where monomers and polymers get
          their proper treatment.
        </p>
      </Callout>

      <MiniCheck
        question={<>A carboxyl group on one molecule reacts with a hydroxyl group on another, releasing <Chem>H2O</Chem>. What is this bond called, and what general reaction pattern does it belong to?</>}
        answer="An ester bond — formed specifically by a carboxyl reacting with a hydroxyl. It belongs to the general pattern of dehydration synthesis, where two monomers join by releasing a water molecule (the same pattern that forms amide/peptide bonds from amino + carboxyl, and glycosidic bonds from hydroxyl + hydroxyl)."
      />

      <p className="mt-6 font-body text-sm leading-relaxed text-ink-700 sm:text-base">
        That's Phase 0 complete. Every tool from here forward is reused, not replaced: skeletal
        notation to read a structure, bond polarity to predict behavior, and now a small vocabulary
        of functional groups and the bonds they form. Phase 1 spends its first chapter doing
        exactly what this section previewed — building carbohydrates, lipids, proteins, and nucleic
        acids out of monomers joined by these same dehydration reactions.
      </p>

      <FlashcardDeck id="0-2-flashcards" cards={flashcardData.cards} />
      <QuizSection id="0-2-quiz" questions={quizData.questions} />
      <ResourceList id="0-2-resources" resources={resources} />
    </ChapterLayout>
  );
}
