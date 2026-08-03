import { Link } from "react-router-dom";
import chapters from "../data/chapters.json";
import { useScrollToHash } from "../hooks/useScrollToHash";

function groupByUnit(list) {
  const groups = [];
  const byUnit = new Map();
  for (const chapter of list) {
    if (!byUnit.has(chapter.unit)) {
      const group = { unit: chapter.unit, chapters: [] };
      byUnit.set(chapter.unit, group);
      groups.push(group);
    }
    byUnit.get(chapter.unit).chapters.push(chapter);
  }
  return groups;
}

export function unitSlug(unit) {
  return unit
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/(^-|-$)/g, "");
}

export default function Roadmap() {
  const groups = groupByUnit(chapters);
  useScrollToHash();

  return (
    <div className="mx-auto max-w-3xl px-4 py-12 sm:px-6 sm:py-16 lg:max-w-4xl lg:px-8 xl:max-w-5xl">
      <h1 className="underline-squiggle inline-block font-heading text-2xl font-bold text-ink-900 sm:text-3xl">
        Roadmap
      </h1>
      <p className="mt-4 font-body text-sm leading-relaxed text-ink-700 sm:text-base">
        This is a living index, not a fixed syllabus — it changes as gaps show up while I'm
        learning. Chapters below are grouped by unit, in the order I'm working through them.
      </p>

      {groups.map((group) => (
        <section key={group.unit} id={unitSlug(group.unit)} className="mt-10 scroll-mt-24">
          <h2 className="font-heading text-base font-bold text-ink-900 sm:text-lg">
            {group.unit}
          </h2>
          <ul className="mt-4 flex flex-col gap-3">
            {group.chapters.map((chapter) => {
              const content = (
                <>
                  <span className="font-mono text-xs font-semibold text-teal-700">
                    {chapter.number}
                  </span>
                  <h3 className="mt-1 font-heading text-lg font-semibold text-ink-900">
                    {chapter.title}
                  </h3>
                  <p className="mt-2 font-body text-sm leading-relaxed text-ink-700">
                    {chapter.summary}
                  </p>
                  {!chapter.published && (
                    <span className="mt-3 inline-block rounded-full border border-note-300 bg-note-100 px-2.5 py-1 font-body text-xs font-semibold text-note-700">
                      Coming soon
                    </span>
                  )}
                </>
              );

              return (
                <li
                  key={chapter.id}
                  className="rounded-sm border border-paper-line bg-paper-50 p-5 sm:p-6"
                >
                  {chapter.published ? (
                    <Link to={`/chapters/${chapter.id}`} className="block hover:opacity-80">
                      {content}
                    </Link>
                  ) : (
                    content
                  )}
                </li>
              );
            })}
          </ul>
        </section>
      ))}
    </div>
  );
}
