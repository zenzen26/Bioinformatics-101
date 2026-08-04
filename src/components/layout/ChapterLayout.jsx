import ChapterSectionNav from "./ChapterSectionNav";
import ChapterPrevNext from "./ChapterPrevNext";
import { useMarkChapterVisited } from "../../hooks/useChapterProgress";
import { useScrollToHash } from "../../hooks/useScrollToHash";
import chapters from "../../data/chapters.json";

export default function ChapterLayout({ chapterId, sections, children }) {
  useMarkChapterVisited(chapterId);
  useScrollToHash();

  const published = chapters.filter((c) => c.published);
  const index = published.findIndex((c) => c.id === chapterId);
  const prev = index > 0 ? published[index - 1] : null;
  const next = index >= 0 && index < published.length - 1 ? published[index + 1] : null;

  return (
    <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 sm:py-14 lg:flex lg:gap-10 lg:px-8 xl:max-w-[90rem] 2xl:max-w-[100rem]">
      <ChapterSectionNav sections={sections} />

      <div className="min-w-0 flex-1">
        <ChapterPrevNext prev={prev} next={next} className="mb-8 border-b-2 border-dashed border-paper-line pb-6" />

        <article className="mx-auto max-w-3xl xl:max-w-4xl">{children}</article>

        <ChapterPrevNext prev={prev} next={next} className="mt-12 border-t-2 border-dashed border-paper-line pt-6" />
      </div>
    </div>
  );
}
