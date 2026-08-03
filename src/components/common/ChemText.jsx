import Chem from "./Chem";

/**
 * Renders a plain string that may contain explicit {{formula}} markers,
 * e.g. "The coefficient 3 multiplies {{3H2O}} to give 9 atoms total."
 * Each {{...}} segment renders through Chem; everything else is plain text.
 * Use for data-driven strings (JSON) where JSX markup isn't available,
 * e.g. flashcard/quiz content.
 */
export default function ChemText({ children, className = "" }) {
  const str = String(children ?? "");
  const parts = str.split(/(\{\{[^}]+\}\})/g).filter((s) => s !== "");

  return (
    <span className={className}>
      {parts.map((part, i) => {
        const match = part.match(/^\{\{([^}]+)\}\}$/);
        if (match) {
          return <Chem key={i}>{match[1]}</Chem>;
        }
        return <span key={i}>{part}</span>;
      })}
    </span>
  );
}
