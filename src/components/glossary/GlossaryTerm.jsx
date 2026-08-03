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
        className="cursor-help border-b border-dotted border-teal-600 font-medium text-teal-700 underline-offset-2 focus-visible:outline-2 focus-visible:outline-teal-600"
      >
        {children}
      </button>

      {open && (
        <span
          id={tooltipId}
          role="tooltip"
          className="absolute bottom-full left-1/2 z-50 mb-2 w-56 -translate-x-1/2 rounded-lg bg-ink-900 px-3 py-2 text-left text-sm text-mist-50 shadow-lg sm:w-64"
        >
          <span className="mb-0.5 block font-heading text-xs font-semibold uppercase tracking-wide text-teal-300">
            {entry.term}
          </span>
          <span className="block text-xs leading-relaxed text-mist-100">
            {entry.shortDefinition}
          </span>
          <span className="absolute top-full left-1/2 -mt-px h-2 w-2 -translate-x-1/2 rotate-45 bg-ink-900" />
        </span>
      )}
    </span>
  );
}
