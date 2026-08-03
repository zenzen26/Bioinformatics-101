import { useState } from "react";

export default function MiniCheck({ question, answer }) {
  const [open, setOpen] = useState(false);

  return (
    <div className="my-6 border-l-2 border-dashed border-teal-600 pl-4">
      <p className="font-body text-xs font-semibold uppercase tracking-wide text-teal-700">
        Quick check
      </p>
      <p className="mt-1 font-heading text-sm font-semibold text-ink-900 sm:text-base">
        {question}
      </p>

      {open && <p className="mt-2 font-body text-sm leading-relaxed text-ink-700">{answer}</p>}

      <button
        type="button"
        onClick={() => setOpen((v) => !v)}
        className="mt-2 font-body text-sm font-medium text-ink-700 underline decoration-dotted underline-offset-4 hover:text-teal-700"
      >
        {open ? "Hide answer" : "Reveal answer"}
      </button>
    </div>
  );
}
