import { useEffect, useRef, useState } from "react";
import { Link, NavLink } from "react-router-dom";
import chapters from "../../data/chapters.json";

function useAutoHideOnScroll() {
  const [hidden, setHidden] = useState(false);
  const lastY = useRef(0);
  const hideTimer = useRef(null);

  useEffect(() => {
    lastY.current = window.scrollY;

    function clearHideTimer() {
      if (hideTimer.current) {
        clearTimeout(hideTimer.current);
        hideTimer.current = null;
      }
    }

    function scheduleHide() {
      clearHideTimer();
      hideTimer.current = setTimeout(() => {
        if (window.scrollY > 0) setHidden(true);
      }, 3000);
    }

    function handleScroll() {
      const y = window.scrollY;
      const scrollingUp = y < lastY.current;
      lastY.current = y;

      if (y <= 0 || scrollingUp) {
        setHidden(false);
      }
      scheduleHide();
    }

    window.addEventListener("scroll", handleScroll, { passive: true });
    scheduleHide();

    return () => {
      window.removeEventListener("scroll", handleScroll);
      clearHideTimer();
    };
  }, []);

  return hidden;
}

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

const unitGroups = groupByUnit(chapters);

function ChapterLink({ chapter, onNavigate, className }) {
  if (chapter.published) {
    return (
      <Link to={`/chapters/${chapter.id}`} onClick={onNavigate} className={className}>
        <span className="mr-1.5 font-mono text-xs text-sub-500">{chapter.number}</span>
        {chapter.title}
      </Link>
    );
  }
  return (
    <span className={`${className} cursor-default text-sub-500`}>
      <span className="mr-1.5 font-mono text-xs">{chapter.number}</span>
      {chapter.title}
      <span className="ml-1.5 font-body text-[0.6rem] uppercase tracking-wide">soon</span>
    </span>
  );
}

function ChaptersNav() {
  const [open, setOpen] = useState(false);
  const closeTimer = useRef(null);

  function clearCloseTimer() {
    if (closeTimer.current) {
      clearTimeout(closeTimer.current);
      closeTimer.current = null;
    }
  }

  function handleEnter() {
    clearCloseTimer();
    setOpen(true);
  }

  function handleLeave() {
    clearCloseTimer();
    closeTimer.current = setTimeout(() => setOpen(false), 150);
  }

  useEffect(() => clearCloseTimer, []);

  return (
    <div className="relative flex items-center gap-1" onMouseEnter={handleEnter} onMouseLeave={handleLeave}>
      <NavLink
        to="/roadmap"
        className={({ isActive }) =>
          `font-body text-sm font-medium transition-colors ${
            isActive ? "text-teal-700" : "text-ink-700 hover:text-teal-600"
          }`
        }
      >
        Chapters
      </NavLink>
      <button
        type="button"
        onClick={() => setOpen((v) => !v)}
        aria-expanded={open}
        aria-haspopup="true"
        aria-label="Show chapter units"
        className="text-ink-700 hover:text-teal-600"
      >
        <svg
          viewBox="0 0 24 24"
          width="14"
          height="14"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          className={`transition-transform ${open ? "rotate-180" : ""}`}
        >
          <path d="M6 9l6 6 6-6" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      </button>

      {open && (
        // The dropdown is centered under the whole nav, not under the
        // trigger, so its screen position never touches the trigger's own
        // hover box — the mouse crosses dead space between them. Give the
        // dropdown its own onMouseEnter/Leave (same handlers) instead of
        // relying on geometric containment from the wrapper div.
        <div
          className="absolute top-full left-1/2 z-40 w-80 -translate-x-1/2 pt-2"
          onMouseEnter={handleEnter}
          onMouseLeave={handleLeave}
        >
          <div className="paper-shadow rounded-md border border-paper-line bg-paper-50 p-4">
            {unitGroups.map((group) => (
              <div key={group.unit} className="mb-3 last:mb-0">
                <p className="font-body text-[0.65rem] font-semibold uppercase tracking-wide text-sub-500">
                  {group.unit}
                </p>
                <ul className="mt-1.5 flex flex-col gap-0.5">
                  {group.chapters.map((chapter) => (
                    <li key={chapter.id}>
                      <ChapterLink
                        chapter={chapter}
                        onNavigate={() => setOpen(false)}
                        className="block rounded-sm px-1.5 py-1 font-body text-sm text-ink-700 hover:text-teal-700"
                      />
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);
  const hidden = useAutoHideOnScroll();

  return (
    <header
      className={`sticky top-0 z-50 border-b-2 border-dashed border-paper-line bg-paper-100 transition-transform duration-300 ${
        hidden && !menuOpen ? "-translate-y-full" : "translate-y-0"
      }`}
    >
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
        <Link to="/" className="font-heading text-base font-bold text-ink-900 sm:text-lg">
          Bioinformatics<span className="underline-squiggle text-teal-700">101</span>
        </Link>

        <nav className="hidden items-center gap-6 sm:flex">
          <NavLink
            to="/"
            className={({ isActive }) =>
              `font-body text-sm font-medium transition-colors ${
                isActive ? "text-teal-700" : "text-ink-700 hover:text-teal-600"
              }`
            }
          >
            Home
          </NavLink>
          <ChaptersNav />
          <NavLink
            to="/glossary"
            className={({ isActive }) =>
              `font-body text-sm font-medium transition-colors ${
                isActive ? "text-teal-700" : "text-ink-700 hover:text-teal-600"
              }`
            }
          >
            Glossary
          </NavLink>
        </nav>

        <button
          type="button"
          onClick={() => setMenuOpen((v) => !v)}
          aria-expanded={menuOpen}
          aria-controls="mobile-nav"
          aria-label="Toggle navigation menu"
          className="flex h-9 w-9 items-center justify-center rounded-lg border border-paper-line text-ink-800 sm:hidden"
        >
          <span className="sr-only">Menu</span>
          <svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" strokeWidth="2">
            {menuOpen ? (
              <path d="M6 6l12 12M18 6L6 18" strokeLinecap="round" />
            ) : (
              <path d="M4 7h16M4 12h16M4 17h16" strokeLinecap="round" />
            )}
          </svg>
        </button>
      </div>

      {menuOpen && (
        <nav id="mobile-nav" className="border-t border-paper-line bg-paper-50 px-4 py-3 sm:hidden">
          <ul className="flex flex-col gap-1">
            <li>
              <NavLink
                to="/"
                onClick={() => setMenuOpen(false)}
                className={({ isActive }) =>
                  `block rounded-lg px-3 py-2 font-body text-sm font-medium ${
                    isActive ? "bg-teal-100 text-teal-700" : "text-ink-700"
                  }`
                }
              >
                Home
              </NavLink>
            </li>

            <li>
              <NavLink
                to="/roadmap"
                onClick={() => setMenuOpen(false)}
                className={({ isActive }) =>
                  `block rounded-lg px-3 py-2 font-body text-sm font-medium ${
                    isActive ? "bg-teal-100 text-teal-700" : "text-ink-700"
                  }`
                }
              >
                Chapters
              </NavLink>
              {unitGroups.map((group) => (
                <div key={group.unit} className="ml-2 mt-1 border-l border-paper-line pl-3">
                  <p className="px-1.5 py-1 font-body text-[0.65rem] font-semibold uppercase tracking-wide text-sub-500">
                    {group.unit}
                  </p>
                  <ul className="flex flex-col gap-0.5">
                    {group.chapters.map((chapter) => (
                      <li key={chapter.id}>
                        <ChapterLink
                          chapter={chapter}
                          onNavigate={() => setMenuOpen(false)}
                          className="block rounded-lg px-1.5 py-1.5 font-body text-sm text-ink-700"
                        />
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </li>

            <li className="mt-1">
              <NavLink
                to="/glossary"
                onClick={() => setMenuOpen(false)}
                className={({ isActive }) =>
                  `block rounded-lg px-3 py-2 font-body text-sm font-medium ${
                    isActive ? "bg-teal-100 text-teal-700" : "text-ink-700"
                  }`
                }
              >
                Glossary
              </NavLink>
            </li>
          </ul>
        </nav>
      )}
    </header>
  );
}
