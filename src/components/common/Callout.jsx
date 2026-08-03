export default function Callout({ title = "Note to self", children }) {
  return (
    <aside className="my-6 rounded-sm border border-note-300 bg-note-100 p-4">
      <p className="font-heading text-xs font-bold uppercase tracking-wide text-note-700">
        {title}
      </p>
      <div className="mt-1.5 font-body text-sm leading-relaxed text-ink-800">{children}</div>
    </aside>
  );
}
