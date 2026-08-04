import { Link } from "react-router-dom";

/**
 * Links to a section heading, either within the current chapter (same-page
 * hash anchor) or in a different chapter (route navigation + hash).
 * Pass `chapter` (a chapter id from chapters.json) whenever `to` refers to a
 * heading that lives on another chapter's page — a plain `#hash` link only
 * works for same-page anchors and silently does nothing across pages.
 */
export default function SectionLink({ to, chapter, children }) {
  const className =
    "text-teal-700 underline decoration-teal-300 underline-offset-2 hover:text-teal-800";

  if (chapter) {
    return (
      <Link to={`/chapters/${chapter}#${to}`} className={className}>
        {children}
      </Link>
    );
  }

  return (
    <a href={`#${to}`} className={className}>
      {children}
    </a>
  );
}
