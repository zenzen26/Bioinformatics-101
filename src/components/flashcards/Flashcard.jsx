import { useState } from "react";

export default function Flashcard({ front, back }) {
  const [flipped, setFlipped] = useState(false);

  return (
    <button
      type="button"
      onClick={() => setFlipped((v) => !v)}
      aria-pressed={flipped}
      className="group h-40 w-full rounded-xl border border-mist-200 bg-white p-5 text-left shadow-sm transition-shadow hover:shadow-md focus-visible:outline-2 focus-visible:outline-teal-600 sm:h-48"
    >
      <span className="mb-2 block font-body text-[0.65rem] font-semibold uppercase tracking-wide text-teal-600">
        {flipped ? "Answer" : "Question"} · tap to flip
      </span>
      <span className="block font-heading text-base font-semibold text-ink-900 sm:text-lg">
        {flipped ? back : front}
      </span>
    </button>
  );
}
