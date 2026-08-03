import { Link } from "react-router-dom";

const audience = [
  {
    title: "CS students & engineers",
    description:
      "You know how to code, but genomes, proteins, and cell biology are a blank page. This starts there.",
  },
  {
    title: "Zero bio/chem background",
    description:
      "No prior biology or chemistry assumed. Every chapter builds from first principles before introducing jargon.",
  },
  {
    title: "Future bioinformaticians",
    description:
      "Programming comes later, deliberately. The biology and chemistry foundations come first, because that's what most CS-to-bioinformatics guides skip.",
  },
];

const pillars = [
  {
    label: "Chapters",
    title: "Bite-sized, ordered lessons",
    description:
      "Each chapter covers one concept at a high level, written for readers with no domain background.",
  },
  {
    label: "Flashcards",
    title: "Spaced-repetition ready",
    description:
      "Every chapter ends with flashcards so the core facts stick, not just get read once and forgotten.",
  },
  {
    label: "Quizzes",
    title: "Verifiable MCQs",
    description:
      "Multiple-choice questions with explanations confirm you actually understood the chapter, not just skimmed it.",
  },
  {
    label: "Glossary",
    title: "Hover-to-define terms",
    description:
      "Unfamiliar terminology is underlined throughout — hover or tap to see a plain-language definition instantly.",
  },
  {
    label: "References",
    title: "Sources you can verify",
    description:
      "Every chapter links the learning resources and references it draws from, so you can go deeper anytime.",
  },
];

export default function Home() {
  return (
    <div>
      <section className="mx-auto max-w-6xl px-4 pt-14 pb-16 sm:px-6 sm:pt-20 sm:pb-20 lg:px-8 lg:pt-24 lg:pb-24 xl:pt-28">
        <div className="mx-auto max-w-3xl text-center">
          <span className="inline-block rounded-full bg-teal-100 px-3 py-1 font-body text-xs font-semibold uppercase tracking-wide text-teal-700">
            A learning reference, from zero
          </span>

          <h1 className="mt-5 font-heading text-3xl font-extrabold text-ink-900 sm:text-4xl md:text-5xl xl:text-6xl">
            Bioinformatics, taught to a{" "}
            <span className="text-teal-600">computer scientist</span> who knows{" "}
            <span className="text-amber-500">zero biology</span>
          </h1>

          <p className="mx-auto mt-5 max-w-2xl font-body text-base leading-relaxed text-ink-700 sm:text-lg">
            Bioinformatics101 is a free, self-paced reference that builds the essential biology
            and chemistry foundations a computer science background needs, before any code is
            written. Every chapter ends with flashcards, a short quiz, and further reading, so you
            can verify you actually learned it.
          </p>

          <div className="mt-8 flex flex-col items-center justify-center gap-3 sm:flex-row">
            <Link
              to="/roadmap"
              className="w-full rounded-lg bg-teal-600 px-6 py-3 text-center font-body text-sm font-semibold text-white shadow-sm transition-colors hover:bg-teal-700 sm:w-auto"
            >
              View the roadmap
            </Link>
            <Link
              to="/glossary"
              className="w-full rounded-lg border border-mist-200 bg-white px-6 py-3 text-center font-body text-sm font-semibold text-ink-800 transition-colors hover:border-teal-400 sm:w-auto"
            >
              Browse the glossary
            </Link>
          </div>
        </div>
      </section>

      <section className="border-y border-mist-200 bg-white py-14 sm:py-16 lg:py-20">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <div className="mx-auto max-w-2xl text-center">
            <h2 className="font-heading text-2xl font-bold text-ink-900 sm:text-3xl">
              Why this exists
            </h2>
            <p className="mt-3 font-body text-sm leading-relaxed text-ink-700 sm:text-base">
              Bioinformatics sits at the intersection of computer science, biology, and chemistry.
              Most learning material assumes one of two starting points: a biologist learning to
              code, or a programmer who already remembers high school biology. Neither fits a CS
              background starting completely fresh. This project fills that specific gap, and is
              free for anyone else in the same position.
            </p>
          </div>

          <div className="mt-10 grid grid-cols-1 gap-5 sm:mt-12 sm:grid-cols-3 sm:gap-6">
            {audience.map((item) => (
              <div
                key={item.title}
                className="rounded-xl border border-mist-200 bg-mist-50 p-5 sm:p-6"
              >
                <h3 className="font-heading text-base font-semibold text-ink-900 sm:text-lg">
                  {item.title}
                </h3>
                <p className="mt-2 font-body text-sm leading-relaxed text-ink-700">
                  {item.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-14 sm:py-16 lg:py-20">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <div className="mx-auto max-w-2xl text-center">
            <h2 className="font-heading text-2xl font-bold text-ink-900 sm:text-3xl">
              How every chapter works
            </h2>
            <p className="mt-3 font-body text-sm leading-relaxed text-ink-700 sm:text-base">
              A consistent structure, every time, so you always know what to expect.
            </p>
          </div>

          <div className="mt-10 grid grid-cols-1 gap-5 sm:mt-12 sm:grid-cols-2 lg:grid-cols-3 xl:gap-6">
            {pillars.map((pillar) => (
              <div
                key={pillar.title}
                className="rounded-xl border border-mist-200 bg-white p-5 shadow-sm sm:p-6"
              >
                <span className="font-body text-[0.65rem] font-semibold uppercase tracking-wide text-teal-600">
                  {pillar.label}
                </span>
                <h3 className="mt-1.5 font-heading text-base font-semibold text-ink-900 sm:text-lg">
                  {pillar.title}
                </h3>
                <p className="mt-2 font-body text-sm leading-relaxed text-ink-700">
                  {pillar.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="border-t border-mist-200 bg-teal-700 py-14 sm:py-16 lg:py-20">
        <div className="mx-auto max-w-3xl px-4 text-center sm:px-6 lg:px-8">
          <h2 className="font-heading text-2xl font-bold text-white sm:text-3xl">
            The roadmap is coming together
          </h2>
          <p className="mt-3 font-body text-sm leading-relaxed text-teal-50 sm:text-base">
            Chapters are being written and organized into a full learning path, from basic cell
            biology through to the chemistry that underlies genomics. Check back as new chapters
            are published.
          </p>
          <Link
            to="/roadmap"
            className="mt-6 inline-block rounded-lg bg-white px-6 py-3 font-body text-sm font-semibold text-teal-700 shadow-sm transition-colors hover:bg-teal-50"
          >
            See what's planned
          </Link>
        </div>
      </section>
    </div>
  );
}
