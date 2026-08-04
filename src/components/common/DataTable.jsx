/**
 * Reusable bordered/striped data table for chapter content.
 *
 * columns: [{ header: "Element", cellClassName?: "font-mono ..." }, ...]
 * rows: [["Hydrogen", "H", 1, "..."], ...] — one array per row, same order
 *   as columns. Cells may be plain strings/numbers or JSX.
 * caption / footnote: optional strings or JSX, rendered above/below the table.
 *
 * Usage:
 *   <DataTable
 *     caption="CHNOPS — roughly 97-98% of living biomass"
 *     columns={[
 *       { header: "Element" },
 *       { header: "Symbol", cellClassName: "font-mono font-semibold text-teal-700" },
 *       { header: "Atomic #", cellClassName: "font-mono tabular-nums" },
 *       { header: "Role in biology" },
 *     ]}
 *     rows={[["Hydrogen", "H", 1, "Water, all organic molecules; forms 1 bond"], ...]}
 *   />
 */
export default function DataTable({ columns, rows, caption, footnote, minWidth = 480 }) {
  return (
    <div className="paper-shadow my-6 overflow-x-auto rounded-sm border border-paper-line bg-paper-50">
      <table className="w-full border-collapse text-left font-body text-sm" style={{ minWidth }}>
        {caption && (
          <caption className="p-3 text-left text-xs font-semibold uppercase tracking-wide text-teal-700">
            {caption}
          </caption>
        )}
        <thead>
          <tr className="border-b border-paper-line text-xs uppercase tracking-wide text-sub-500">
            {columns.map((col) => (
              <th key={col.header} className="p-3 font-semibold">
                {col.header}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {rows.map((row, rowIndex) => (
            <tr key={rowIndex} className="border-b border-paper-line align-top last:border-0">
              {row.map((cell, cellIndex) => (
                <td
                  key={cellIndex}
                  className={`p-3 text-ink-700 ${columns[cellIndex]?.cellClassName ?? ""}`}
                >
                  {cell}
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
      {footnote && (
        <p className="border-t border-paper-line p-3 font-body text-xs text-sub-500">{footnote}</p>
      )}
    </div>
  );
}
