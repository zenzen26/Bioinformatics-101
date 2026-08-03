import { useState } from "react";
import ChemText from "../common/ChemText";

export default function Flashcard({ front, back }) {
  const [flipped, setFlipped] = useState(false);

  return (
    <button
      type="button"
      onClick={() => setFlipped((v) => !v)}
      aria-pressed={flipped}
      className="paper-shadow flex min-h-36 w-full flex-col rounded-sm border border-paper-line bg-paper-50 p-5 text-left transition-colors hover:border-teal-400 focus-visible:outline-2 focus-visible:outline-teal-600"
    >
      <span className="mb-2 block font-body text-[0.65rem] font-semibold uppercase tracking-wide text-teal-700">
        {flipped ? "Answer" : "Question"} · tap to flip
      </span>
      <span className="block font-body text-sm font-medium text-ink-900 sm:text-base">
        <ChemText>{flipped ? back : front}</ChemText>
      </span>
    </button>
  );
}
