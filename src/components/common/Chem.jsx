/**
 * Renders a compact chemical formula/equation string with correct typography:
 * - a leading number (coefficient) renders normal-sized
 * - a number directly after a letter (subscript) renders as <sub>
 * - a trailing charge like +, -, 2+, 2- right after a symbol renders as <sup>
 * - "->" renders as a real arrow
 *
 * Usage: <Chem>2H2O</Chem>, <Chem>Na+</Chem>, <Chem>Ca2+</Chem>,
 *        <Chem>6CO2 + 6H2O -&gt; C6H12O6 + 6O2</Chem>
 */
export default function Chem({ children, className = "" }) {
  const str = String(children);
  const tokens =
    str.match(/(->|[A-Za-z]+|\d+[+-]|[+-]|\d+|[^A-Za-z\d>+-]+|[^A-Za-z\d]+)/g) ?? [];

  const nodes = [];
  let atFormulaStart = true;

  tokens.forEach((tok, i) => {
    if (tok === "->") {
      nodes.push(<span key={i}>→</span>);
      atFormulaStart = true;
      return;
    }
    // charge: a lone +/- or digit+charge (2+, 2-) directly after a letter
    if (/^(\d+)?[+-]$/.test(tok) && !atFormulaStart) {
      nodes.push(<sup key={i}>{tok}</sup>);
      atFormulaStart = false;
      return;
    }
    if (/^\d+$/.test(tok)) {
      if (atFormulaStart) {
        nodes.push(<span key={i}>{tok}</span>);
      } else {
        nodes.push(<sub key={i}>{tok}</sub>);
      }
      atFormulaStart = false;
      return;
    }
    if (/^[A-Za-z]+$/.test(tok)) {
      nodes.push(<span key={i}>{tok}</span>);
      atFormulaStart = false;
      return;
    }
    // whitespace/punctuation (e.g. " + ") resets coefficient position
    nodes.push(<span key={i}>{tok}</span>);
    atFormulaStart = true;
  });

  return <span className={`font-mono text-[0.95em] ${className}`}>{nodes}</span>;
}
