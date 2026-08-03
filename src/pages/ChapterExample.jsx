import GlossaryTerm from "../components/glossary/GlossaryTerm";
import FlashcardDeck from "../components/flashcards/FlashcardDeck";
import QuizSection from "../components/quiz/QuizSection";
import ResourceList from "../components/common/ResourceList";
import flashcardData from "../data/flashcards/example-chapter.json";
import quizData from "../data/quizzes/example-chapter.json";

const resources = [
  {
    title: "National Human Genome Research Institute — Glossary",
    url: "https://www.genome.gov/genetics-glossary",
    type: "Reference",
  },
];

export default function ChapterExample() {
  return (
    <article className="mx-auto max-w-3xl px-4 py-12 sm:px-6 sm:py-16 lg:px-8">
      <span className="font-body text-xs font-semibold uppercase tracking-wide text-teal-600">
        Getting Started
      </span>
      <h1 className="mt-1.5 font-heading text-2xl font-bold text-ink-900 sm:text-3xl">
        Example Chapter: What Is a Genome?
      </h1>

      <div className="mt-6 flex flex-col gap-4 font-body text-sm leading-relaxed text-ink-700 sm:text-base">
        <p>
          Every living cell contains a{" "}
          <GlossaryTerm id="genome">genome</GlossaryTerm> — its complete instruction set, written
          in DNA. That DNA is built from smaller repeating units called{" "}
          <GlossaryTerm id="nucleotide">nucleotides</GlossaryTerm>, strung together in long
          chains.
        </p>
        <p>
          Later, when your cells build proteins, they read this DNA and assemble{" "}
          <GlossaryTerm id="amino-acid">amino acids</GlossaryTerm> into the working molecules that
          do almost everything in your body.
        </p>
        <p>
          This page is a placeholder to demonstrate the chapter structure: hoverable glossary
          terms, followed by flashcards, a short quiz, and further resources.
        </p>
      </div>

      <FlashcardDeck cards={flashcardData.cards} />
      <QuizSection questions={quizData.questions} />
      <ResourceList resources={resources} />
    </article>
  );
}
