import { useMemo, useState } from "react";
import { NavLink } from "react-router-dom";
import chapters from "../../data/chapters.json";
import { useChapterProgress } from "../../hooks/useChapterProgress";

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

function ProgressDot({ published, done }) {
  if (!published) {
    return <span className="mt-1 h-1.5 w-1.5 shrink-0 rounded-full border border-paper-line" />;
  }
  return (
    <span
      className={`mt-1 h-1.5 w-1.5 shrink-0 rounded-full ${
        done ? "bg-teal-600" : "border border-teal-600"
      }`}
    />
  );
}

function TocList() {
  const groups = useMemo(() => groupByUnit(chapters), []);
  const { visited } = useChapterProgress();

  return (
    <nav aria-label="Chapter table of contents" className="flex flex-col gap-6">
      {groups.map((group) => (
        <div key={group.unit}>
          <p className="font-body text-[0.65rem] font-semibold uppercase tracking-wide text-sub-500">
            {group.unit}
          </p>
          <ul className="mt-2 flex flex-col gap-1.5">
            {group.chapters.map((chapter) => {
              const content = (
                <>
                  <ProgressDot published={chapter.published} done={visited.has(chapter.id)} />
                  <span>
                    <span className="mr-1.5 font-mono text-xs text-sub-500">{chapter.number}</span>
                    {chapter.title}
                  </span>
                </>
              );

              return (
                <li key={chapter.id}>
                  {chapter.published ? (
                    <NavLink
                      to={`/chapters/${chapter.id}`}
                      className={({ isActive }) =>
                        `flex items-start gap-2 rounded-sm px-1.5 py-1 font-body text-sm leading-snug transition-colors ${
                          isActive
                            ? "font-semibold text-teal-700"
                            : "text-ink-700 hover:text-teal-700"
                        }`
                      }
                    >
                      {content}
                    </NavLink>
                  ) : (
                    <span className="flex items-start gap-2 px-1.5 py-1 font-body text-sm leading-snug text-sub-500">
                      {content}
                    </span>
                  )}
                </li>
              );
            })}
          </ul>
        </div>
      ))}
    </nav>
  );
}

export default function ChapterToc() {
  const [open, setOpen] = useState(false);

  return (
    <>
      {/* Desktop / tablet: sticky rail */}
      <aside className="hidden shrink-0 lg:block lg:w-56 xl:w-64">
        <div className="sticky top-6">
          <TocList />
        </div>
      </aside>

      {/* Mobile / small tablet: collapsible */}
      <div className="mb-6 lg:hidden">
        <button
          type="button"
          onClick={() => setOpen((v) => !v)}
          aria-expanded={open}
          aria-controls="chapter-toc-mobile"
          className="flex w-full items-center justify-between rounded-sm border border-paper-line bg-paper-100 px-4 py-2.5 font-body text-sm font-semibold text-ink-900"
        >
          Chapter contents
          <svg
            viewBox="0 0 24 24"
            width="16"
            height="16"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            className={`transition-transform ${open ? "rotate-180" : ""}`}
          >
            <path d="M6 9l6 6 6-6" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
        </button>
        {open && (
          <div
            id="chapter-toc-mobile"
            className="mt-2 rounded-sm border border-paper-line bg-paper-50 p-4"
          >
            <TocList />
          </div>
        )}
      </div>
    </>
  );
}
