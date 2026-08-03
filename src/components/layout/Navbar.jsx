import { useState } from "react";
import { Link, NavLink } from "react-router-dom";
import chapters from "../../data/chapters.json";
import { unitSlug } from "../../pages/Roadmap";

function getUnits(list) {
  const seen = new Set();
  const units = [];
  for (const chapter of list) {
    if (!seen.has(chapter.unit)) {
      seen.add(chapter.unit);
      units.push(chapter.unit);
    }
  }
  return units;
}

const units = getUnits(chapters);

function ChaptersNav() {
  const [open, setOpen] = useState(false);

  return (
    <div
      className="relative flex items-center gap-1"
      onMouseEnter={() => setOpen(true)}
      onMouseLeave={() => setOpen(false)}
    >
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
        <div className="paper-shadow absolute top-full left-1/2 z-40 mt-2 w-64 -translate-x-1/2 rounded-md border border-paper-line bg-paper-50 p-2">
          <ul className="flex flex-col gap-0.5">
            {units.map((unit) => (
              <li key={unit}>
                <Link
                  to={`/roadmap#${unitSlug(unit)}`}
                  onClick={() => setOpen(false)}
                  className="block rounded-sm px-3 py-1.5 font-body text-sm text-ink-700 hover:text-teal-700"
                >
                  {unit}
                </Link>
              </li>
            ))}
          </ul>
        </div>
      )}
    </div>
  );
}

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <header className="border-b-2 border-dashed border-paper-line bg-paper-100">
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
              <ul className="ml-2 flex flex-col gap-0.5 border-l border-paper-line pl-3">
                {units.map((unit) => (
                  <li key={unit}>
                    <Link
                      to={`/roadmap#${unitSlug(unit)}`}
                      onClick={() => setMenuOpen(false)}
                      className="block rounded-lg px-3 py-1.5 font-body text-sm text-ink-700"
                    >
                      {unit}
                    </Link>
                  </li>
                ))}
              </ul>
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
