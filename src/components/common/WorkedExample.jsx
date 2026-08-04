/**
 * Bordered box for a step-by-step worked example (e.g. balancing an
 * equation). Pass the reaction/formula line and steps as children — this
 * component only owns the eyebrow label and outer box styling.
 *
 * Usage:
 *   <WorkedExample title="Worked example — methane combustion">
 *     <p className="mt-2 text-sm text-ink-900"><Chem>CH4 + 2O2 -&gt; CO2 + 2H2O</Chem></p>
 *     <ol className="mt-3 flex list-decimal flex-col gap-1.5 pl-5 font-body text-sm leading-relaxed text-ink-700">
 *       <li>...</li>
 *     </ol>
 *   </WorkedExample>
 */
export default function WorkedExample({ title = "Worked example", children }) {
  return (
    <div className="paper-shadow my-6 rounded-sm border border-paper-line bg-paper-50 p-5">
      <p className="font-body text-xs font-semibold uppercase tracking-wide text-teal-700">
        {title}
      </p>
      {children}
    </div>
  );
}
