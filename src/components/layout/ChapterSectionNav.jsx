import { useEffect, useState } from "react";

function SectionList({ sections, activeId, onNavigate }) {
  return (
    <nav aria-label="On this page" className="flex flex-col gap-1.5">
      <p className="mb-1 font-body text-[0.65rem] font-semibold uppercase tracking-wide text-sub-500">
        On this page
      </p>
      <ul className="flex flex-col gap-1">
        {sections.map((section) => (
          <li key={section.id}>
            <a
              href={`#${section.id}`}
              onClick={onNavigate}
              className={`block rounded-sm px-1.5 py-1 font-body text-sm leading-snug transition-colors ${
                activeId === section.id
                  ? "font-semibold text-teal-700"
                  : "text-ink-700 hover:text-teal-700"
              }`}
            >
              {section.label}
            </a>
          </li>
        ))}
      </ul>
    </nav>
  );
}

export default function ChapterSectionNav({ sections }) {
  const [open, setOpen] = useState(false);
  const [activeId, setActiveId] = useState(sections?.[0]?.id ?? null);

  useEffect(() => {
    if (!sections?.length) return undefined;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries.filter((e) => e.isIntersecting);
        if (visible.length > 0) {
          setActiveId(visible[0].target.id);
        }
      },
      { rootMargin: "-96px 0px -70% 0px" }
    );

    const elements = sections
      .map((s) => document.getElementById(s.id))
      .filter(Boolean);
    elements.forEach((el) => observer.observe(el));

    return () => observer.disconnect();
  }, [sections]);

  if (!sections?.length) return null;

  return (
    <>
      {/* Desktop / tablet: sticky rail */}
      <aside className="hidden shrink-0 lg:block lg:w-56 xl:w-64">
        <div className="sticky top-6">
          <SectionList sections={sections} activeId={activeId} />
        </div>
      </aside>

      {/* Mobile / small tablet: collapsible */}
      <div className="mb-6 lg:hidden">
        <button
          type="button"
          onClick={() => setOpen((v) => !v)}
          aria-expanded={open}
          aria-controls="section-nav-mobile"
          className="flex w-full items-center justify-between rounded-sm border border-paper-line bg-paper-100 px-4 py-2.5 font-body text-sm font-semibold text-ink-900"
        >
          On this page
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
            id="section-nav-mobile"
            className="mt-2 rounded-sm border border-paper-line bg-paper-50 p-4"
          >
            <SectionList sections={sections} activeId={activeId} onNavigate={() => setOpen(false)} />
          </div>
        )}
      </div>
    </>
  );
}
