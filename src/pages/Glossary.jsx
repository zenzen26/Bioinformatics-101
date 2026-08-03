import { useMemo, useState } from "react";
import glossary from "../data/glossary.json";

export default function Glossary() {
  const [query, setQuery] = useState("");

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return glossary;
    return glossary.filter(
      (entry) =>
        entry.term.toLowerCase().includes(q) ||
        entry.shortDefinition.toLowerCase().includes(q)
    );
  }, [query]);

  return (
    <div className="mx-auto max-w-3xl px-4 py-12 sm:px-6 sm:py-16 lg:max-w-4xl lg:px-8 xl:max-w-5xl">
      <h1 className="underline-squiggle inline-block font-heading text-2xl font-bold text-ink-900 sm:text-3xl">
        Glossary
      </h1>
      <p className="mt-4 font-body text-sm leading-relaxed text-ink-700 sm:text-base">
        Every term used across the chapters, defined in plain language. These same definitions
        power the hover notes inside chapter content.
      </p>

      <input
        type="search"
        value={query}
        onChange={(event) => setQuery(event.target.value)}
        placeholder="Search terms..."
        aria-label="Search glossary"
        className="mt-6 w-full rounded-sm border border-paper-line bg-paper-50 px-4 py-2.5 font-body text-sm text-ink-800 focus-visible:outline-2 focus-visible:outline-teal-600 sm:max-w-sm"
      />

      <dl className="mt-8 flex flex-col gap-3">
        {filtered.map((entry) => (
          <div key={entry.id} className="rounded-sm border border-paper-line bg-paper-50 p-5">
            <dt className="font-heading text-base font-semibold text-ink-900">{entry.term}</dt>
            <dd className="mt-1.5 font-body text-sm leading-relaxed text-ink-700">
              {entry.shortDefinition}
            </dd>
          </div>
        ))}
        {filtered.length === 0 && (
          <p className="font-body text-sm text-sub-500">No terms match "{query}".</p>
        )}
      </dl>
    </div>
  );
}
