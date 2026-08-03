import { Link } from "react-router-dom";
import {
  GraduationCap,
  FlaskConical,
  Dna,
  BookOpenText,
  CircleHelp,
  Layers,
  BadgeCheck,
  Link2,
} from "lucide-react";
import Callout from "../components/common/Callout";

const audience = [
  {
    icon: GraduationCap,
    title: "CS students & engineers",
    description:
      "You know how to code, but genomes, proteins, and cell biology are a blank page. This starts there.",
  },
  {
    icon: FlaskConical,
    title: "Zero bio/chem background",
    description:
      "No prior biology or chemistry assumed. Every chapter builds from first principles before introducing jargon.",
  },
  {
    icon: Dna,
    title: "Future bioinformaticians",
    description:
      "Programming comes later, deliberately. The biology and chemistry foundations come first, because that's what most CS-to-bioinformatics guides skip.",
  },
];

const pillars = [
  {
    icon: Layers,
    label: "Chapters",
    title: "Bite-sized, ordered lessons",
    description: "One concept at a time, written for readers with no domain background.",
  },
  {
    icon: CircleHelp,
    label: "Mini-checks",
    title: "Quick checks as you read",
    description: "Small ungraded questions after each idea, so nothing slides past unnoticed.",
  },
  {
    icon: BookOpenText,
    label: "Flashcards",
    title: "Spaced-repetition ready",
    description: "Every chapter ends with cards so the core facts stick, not just get read once.",
  },
  {
    icon: BadgeCheck,
    label: "Quizzes",
    title: "Verifiable MCQs",
    description: "Multiple-choice questions with explanations confirm real understanding.",
  },
  {
    icon: FlaskConical,
    label: "Glossary",
    title: "Hover-to-define terms",
    description: "Unfamiliar terminology gets a margin note the moment you need it.",
  },
  {
    icon: Link2,
    label: "References",
    title: "Sources you can verify",
    description: "Every chapter links what it draws from, so you can go deeper anytime.",
  },
];

export default function Home() {
  return (
    <div className="mx-auto max-w-3xl px-4 pt-10 pb-16 sm:px-6 sm:pt-14 sm:pb-20 lg:max-w-4xl lg:px-8 lg:pt-16 xl:max-w-5xl">
      <p className="font-body text-xs font-semibold uppercase tracking-wide text-teal-700">
        A personal study notebook, kept in public
      </p>

      <h1 className="mt-3 font-heading text-2xl font-extrabold text-ink-900 sm:text-3xl md:text-4xl">
        Bioinformatics, notes for a{" "}
        <span className="underline-squiggle text-teal-700">computer scientist</span> starting
        from zero biology
      </h1>

      <p className="mt-4 font-body text-sm leading-relaxed text-ink-700 sm:text-base">
        This is my own working notebook while I prepare for a bioinformatics master's — written
        down chapter by chapter as I learn it, in case it's useful to anyone else in the same
        spot. I'm a computer science graduate with no biology or chemistry background, so nothing
        here assumes prior knowledge. Programming comes in very late, deliberately: the point is
        to build the biological and chemical intuition first.
      </p>

      <div className="mt-6 flex flex-col gap-3 sm:flex-row sm:items-center">
        <Link
          to="/roadmap"
          className="underline-squiggle inline-block w-fit font-body text-sm font-semibold text-ink-900"
        >
          Jump to the roadmap →
        </Link>
        <Link
          to="/glossary"
          className="inline-block w-fit font-body text-sm font-medium text-ink-700 hover:text-teal-700"
        >
          Or browse the glossary
        </Link>
      </div>

      <Callout title="Why this exists">
        Most learning material assumes one of two starting points: a biologist learning to code,
        or a programmer who already remembers high school biology. Neither fits someone starting
        completely fresh from a CS background — so I'm writing the notes I wish existed, as I go.
      </Callout>

      <section className="mt-10">
        <h2 className="underline-squiggle inline-block font-heading text-lg font-bold text-ink-900 sm:text-xl">
          Who this is for
        </h2>
        <div className="mt-5 flex flex-col gap-4">
          {audience.map((item) => (
            <div key={item.title} className="flex gap-3 border-l-2 border-teal-600 pl-4">
              <item.icon className="mt-0.5 h-5 w-5 shrink-0 text-teal-600" strokeWidth={1.75} aria-hidden="true" />
              <div>
                <h3 className="font-heading text-sm font-semibold text-ink-900 sm:text-base">
                  {item.title}
                </h3>
                <p className="mt-1 font-body text-sm leading-relaxed text-ink-700">
                  {item.description}
                </p>
              </div>
            </div>
          ))}
        </div>
      </section>

      <section className="mt-10">
        <h2 className="underline-squiggle inline-block font-heading text-lg font-bold text-ink-900 sm:text-xl">
          How every chapter is laid out
        </h2>
        <p className="mt-4 font-body text-sm leading-relaxed text-ink-700 sm:text-base">
          Same structure every time, so you always know what to expect:
        </p>
        <ol className="mt-5 flex flex-col gap-3">
          {pillars.map((pillar) => (
            <li key={pillar.title} className="flex gap-3">
              <pillar.icon className="mt-0.5 h-5 w-5 shrink-0 text-teal-600" strokeWidth={1.75} aria-hidden="true" />
              <div>
                <span className="font-heading text-sm font-semibold text-ink-900 sm:text-base">
                  {pillar.title}
                </span>
                <span className="ml-2 font-body text-[0.65rem] font-semibold uppercase tracking-wide text-sub-500">
                  {pillar.label}
                </span>
                <p className="mt-0.5 font-body text-sm leading-relaxed text-ink-700">
                  {pillar.description}
                </p>
              </div>
            </li>
          ))}
        </ol>
      </section>

      <Callout title="Status">
        The roadmap keeps changing as I learn more — it's a living index, not a fixed syllabus.
        Chapters get added and reordered as gaps show up.
      </Callout>
    </div>
  );
}
