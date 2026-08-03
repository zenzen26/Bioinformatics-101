import { Link } from "react-router-dom";

export default function ChapterPrevNext({ prev, next, className = "" }) {
  if (!prev && !next) return null;

  return (
    <nav
      aria-label="Chapter navigation"
      className={`mx-auto flex max-w-3xl items-center justify-between gap-4 xl:max-w-4xl ${className}`}
    >
      {prev ? (
        <Link
          to={`/chapters/${prev.id}`}
          className="font-body text-sm font-medium text-ink-700 hover:text-teal-700"
        >
          ← {prev.title}
        </Link>
      ) : (
        <span />
      )}
      {next ? (
        <Link
          to={`/chapters/${next.id}`}
          className="text-right font-body text-sm font-medium text-ink-700 hover:text-teal-700"
        >
          {next.title} →
        </Link>
      ) : (
        <span />
      )}
    </nav>
  );
}
