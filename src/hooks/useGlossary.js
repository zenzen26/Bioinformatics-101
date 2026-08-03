import { useMemo } from "react";
import glossary from "../data/glossary.json";

const glossaryById = glossary.reduce((map, entry) => {
  map[entry.id] = entry;
  return map;
}, {});

export function useGlossaryTerm(id) {
  return useMemo(() => glossaryById[id] ?? null, [id]);
}
