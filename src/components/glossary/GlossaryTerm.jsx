import { useId, useState } from "react";
import { useGlossaryTerm } from "../../hooks/useGlossary";

export default function GlossaryTerm({ id, children }) {
  const entry = useGlossaryTerm(id);
  const [open, setOpen] = useState(false);
  const tooltipId = useId();

  if (!entry) {
    return <>{children}</>;
  }

  return (
    <span className="relative inline-block">
      <button
        type="button"
        aria-describedby={tooltipId}
        onMouseEnter={() => setOpen(true)}
        onMouseLeave={() => setOpen(false)}
        onFocus={() => setOpen(true)}
        onBlur={() => setOpen(false)}
        onClick={() => setOpen((v) => !v)}
        className="cursor-help border-b-2 border-dotted border-teal-600 font-semibold text-ink-900 underline-offset-4 focus-visible:outline-2 focus-visible:outline-teal-600"
      >
        {children}
      </button>

      {open && (
        <span
          id={tooltipId}
          role="tooltip"
          className="absolute bottom-full left-1/2 z-50 mb-2 w-60 -translate-x-1/2 rounded-md border border-paper-line bg-paper-50 px-3 py-2.5 text-left sm:w-72"
        >
          <span className="mb-0.5 block font-heading text-xs font-bold uppercase tracking-wide text-teal-700">
            {entry.term}
          </span>
          <span className="block font-body text-xs leading-relaxed text-ink-800">
            {entry.shortDefinition}
          </span>
        </span>
      )}
    </span>
  );
}
