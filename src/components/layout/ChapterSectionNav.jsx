import { useEffect, useRef, useState } from "react";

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

// Header is a fixed 64px (h-16); center the nav in the remaining viewport
// height below it instead of sticking to a fixed top offset, so it isn't
// clipped by the sticky header regardless of how tall the section list is.
function useCenteredStickyTop(listRef) {
  const [top, setTop] = useState(96);

  useEffect(() => {
    function recalc() {
      const headerH = 64;
      const listH = listRef.current?.offsetHeight ?? 0;
      const available = window.innerHeight - headerH;
      const centered = headerH + Math.max(0, (available - listH) / 2);
      setTop(Math.max(headerH + 24, Math.min(centered, window.innerHeight - listH - 24)));
    }
    recalc();
    window.addEventListener("resize", recalc);
    return () => window.removeEventListener("resize", recalc);
  }, [listRef]);

  return top;
}

export default function ChapterSectionNav({ sections }) {
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [activeId, setActiveId] = useState(sections?.[0]?.id ?? null);
  const listRef = useRef(null);
  const stickyTop = useCenteredStickyTop(listRef);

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

  // lock body scroll while the mobile drawer is open
  useEffect(() => {
    if (!drawerOpen) return undefined;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = prevOverflow;
    };
  }, [drawerOpen]);

  if (!sections?.length) return null;

  return (
    <>
      {/* Desktop / tablet: stays in normal flow (correct horizontal position
          at every breakpoint), sticky top vertically centers it below the
          fixed header instead of clipping under it. */}
      <aside className="hidden shrink-0 lg:block lg:w-56 xl:w-64">
        <div ref={listRef} className="sticky" style={{ top: `${stickyTop}px` }}>
          <SectionList sections={sections} activeId={activeId} />
        </div>
      </aside>

      {/* Mobile / small tablet: slide-in drawer, opened via an edge tab */}
      <button
        type="button"
        onClick={() => setDrawerOpen(true)}
        aria-expanded={drawerOpen}
        aria-controls="section-nav-drawer"
        aria-label="Open on-this-page navigation"
        className="paper-shadow fixed top-1/2 left-0 z-30 -translate-y-1/2 rounded-r-md border border-l-0 border-paper-line bg-paper-100 px-1.5 py-3 lg:hidden"
      >
        <svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" strokeWidth="2" className="text-ink-700">
          <path d="M9 6l6 6-6 6" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      </button>

      {drawerOpen && (
        <div className="fixed inset-0 z-40 lg:hidden">
          <button
            type="button"
            aria-label="Close on-this-page navigation"
            className="absolute inset-0 bg-ink-900/40"
            onClick={() => setDrawerOpen(false)}
          />
          <div
            id="section-nav-drawer"
            className="absolute top-0 left-0 h-full w-72 max-w-[80vw] overflow-y-auto border-r border-paper-line bg-paper-50 p-5 shadow-xl"
          >
            <div className="mb-3 flex items-center justify-between">
              <p className="font-body text-xs font-semibold uppercase tracking-wide text-sub-500">
                Navigate
              </p>
              <button
                type="button"
                onClick={() => setDrawerOpen(false)}
                aria-label="Close"
                className="text-ink-700 hover:text-teal-700"
              >
                <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" strokeWidth="2">
                  <path d="M6 6l12 12M18 6L6 18" strokeLinecap="round" />
                </svg>
              </button>
            </div>
            <SectionList sections={sections} activeId={activeId} onNavigate={() => setDrawerOpen(false)} />
          </div>
        </div>
      )}
    </>
  );
}
