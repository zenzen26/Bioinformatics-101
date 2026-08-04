export default function ResourceList({ resources, id }) {
  if (!resources?.length) return null;

  return (
    <section id={id} aria-labelledby="resources-heading" className="my-8 scroll-mt-24">
      <h3
        id="resources-heading"
        className="underline-squiggle mb-4 inline-block font-heading text-lg font-bold text-ink-900 sm:text-xl"
      >
        Learning resources &amp; references
      </h3>
      <ul className="flex flex-col gap-2">
        {resources.map((resource) => (
          <li key={resource.url} className="flex items-baseline gap-2 text-sm sm:text-base">
            <span className="text-teal-600">–</span>
            <a
              href={resource.url}
              target="_blank"
              rel="noreferrer noopener"
              className="font-medium text-teal-700 underline decoration-teal-300 underline-offset-2 hover:text-teal-800"
            >
              {resource.title}
            </a>
            {resource.type && (
              <span className="font-body text-[0.65rem] font-semibold uppercase tracking-wide text-sub-500">
                {resource.type}
              </span>
            )}
          </li>
        ))}
      </ul>
    </section>
  );
}
