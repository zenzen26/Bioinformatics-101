function renderPart(part, index) {
  if (part.type === "sub") {
    return <sub key={index}>{part.text}</sub>;
  }
  if (part.type === "sup") {
    return <sup key={index}>{part.text}</sup>;
  }
  return <span key={index}>{part.text}</span>;
}

/**
 * parts: array of { type: "text" | "sub" | "sup", text: string }
 * e.g. glucose: [{type:"text",text:"C"},{type:"sub",text:"6"},{type:"text",text:"H"},{type:"sub",text:"12"},{type:"text",text:"O"},{type:"sub",text:"6"}]
 */
export default function ChemFormula({ parts, className = "" }) {
  return (
    <span className={`font-mono text-[0.95em] ${className}`}>
      {parts.map(renderPart)}
    </span>
  );
}
