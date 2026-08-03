export default function ResourceList({ resources }) {
  if (!resources?.length) return null;

  return (
    <section aria-labelledby="resources-heading" className="my-8">
      <h3 id="resources-heading" className="mb-4 font-heading text-lg font-bold text-ink-900 sm:text-xl">
        Learning resources &amp; references
      </h3>
      <ul className="flex flex-col gap-2">
        {resources.map((resource) => (
          <li key={resource.url}>
            <a
              href={resource.url}
              target="_blank"
              rel="noreferrer noopener"
              className="flex items-baseline gap-2 rounded-lg border border-mist-200 bg-white px-4 py-3 text-sm text-ink-800 transition-colors hover:border-teal-400 hover:text-teal-700 sm:text-base"
            >
              <span className="font-medium">{resource.title}</span>
              {resource.type && (
                <span className="font-body text-[0.65rem] font-semibold uppercase tracking-wide text-sub-500">
                  {resource.type}
                </span>
              )}
            </a>
          </li>
        ))}
      </ul>
    </section>
  );
}
