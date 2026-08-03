import chapters from "../data/chapters.json";

export default function Roadmap() {
  return (
    <div className="mx-auto max-w-4xl px-4 py-12 sm:px-6 sm:py-16 lg:px-8">
      <h1 className="font-heading text-2xl font-bold text-ink-900 sm:text-3xl">Roadmap</h1>
      <p className="mt-3 font-body text-sm leading-relaxed text-ink-700 sm:text-base">
        The full learning path is still being planned. Chapters below are placeholders used to
        verify the site structure.
      </p>

      <ul className="mt-8 flex flex-col gap-3">
        {chapters.map((chapter) => (
          <li
            key={chapter.id}
            className="rounded-xl border border-mist-200 bg-white p-5 sm:p-6"
          >
            <span className="font-body text-[0.65rem] font-semibold uppercase tracking-wide text-teal-600">
              {chapter.unit}
            </span>
            <h2 className="mt-1 font-heading text-lg font-semibold text-ink-900">
              {chapter.title}
            </h2>
            <p className="mt-2 font-body text-sm leading-relaxed text-ink-700">
              {chapter.summary}
            </p>
            {!chapter.published && (
              <span className="mt-3 inline-block rounded-full bg-amber-100 px-2.5 py-1 font-body text-xs font-semibold text-amber-600">
                Coming soon
              </span>
            )}
          </li>
        ))}
      </ul>
    </div>
  );
}
