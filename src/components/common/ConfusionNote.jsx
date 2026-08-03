export default function ConfusionNote({ title = "Common confusion", children }) {
  return (
    <aside className="my-6 rounded-sm border border-incorrect-300 bg-incorrect-100 p-4">
      <p className="flex items-center gap-1.5 font-heading text-xs font-bold uppercase tracking-wide text-incorrect-700">
        <span aria-hidden="true">⚠</span> {title}
      </p>
      <div className="mt-1.5 font-body text-sm leading-relaxed text-ink-800">{children}</div>
    </aside>
  );
}
