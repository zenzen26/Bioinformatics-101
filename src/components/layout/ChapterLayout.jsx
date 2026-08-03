import { Link } from "react-router-dom";
import ChapterToc from "./ChapterToc";
import { useMarkChapterVisited } from "../../hooks/useChapterProgress";
import chapters from "../../data/chapters.json";

export default function ChapterLayout({ chapterId, children }) {
  useMarkChapterVisited(chapterId);

  const published = chapters.filter((c) => c.published);
  const index = published.findIndex((c) => c.id === chapterId);
  const prev = index > 0 ? published[index - 1] : null;
  const next = index >= 0 && index < published.length - 1 ? published[index + 1] : null;

  return (
    <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 sm:py-14 lg:flex lg:gap-10 lg:px-8 xl:max-w-[90rem] 2xl:max-w-[100rem]">
      <ChapterToc />

      <div className="min-w-0 flex-1">
        <article className="mx-auto max-w-3xl xl:max-w-4xl">{children}</article>

        {(prev || next) && (
          <nav className="mx-auto mt-12 flex max-w-3xl items-center justify-between border-t-2 border-dashed border-paper-line pt-6 xl:max-w-4xl">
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
        )}
      </div>
    </div>
  );
}
