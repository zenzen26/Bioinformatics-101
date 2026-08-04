import ChemText from "../common/ChemText";

export default function Flashcard({ front, back, flipped, onToggle }) {
  return (
    <button
      type="button"
      onClick={onToggle}
      aria-pressed={flipped}
      className="paper-shadow flex h-56 w-full flex-col overflow-y-auto rounded-sm border border-paper-line bg-paper-50 p-6 text-left transition-colors hover:border-teal-400 focus-visible:outline-2 focus-visible:outline-teal-600 sm:h-48"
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
