import { useCallback, useEffect, useState } from "react";

const STORAGE_KEY = "bio101-visited-chapters";

function readVisited() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    return raw ? new Set(JSON.parse(raw)) : new Set();
  } catch {
    return new Set();
  }
}

export function useChapterProgress() {
  const [visited, setVisited] = useState(() => readVisited());

  const markVisited = useCallback((chapterId) => {
    setVisited((prev) => {
      if (prev.has(chapterId)) return prev;
      const next = new Set(prev);
      next.add(chapterId);
      try {
        localStorage.setItem(STORAGE_KEY, JSON.stringify([...next]));
      } catch {
        // localStorage unavailable — progress just won't persist
      }
      return next;
    });
  }, []);

  return { visited, markVisited };
}

export function useMarkChapterVisited(chapterId) {
  const { markVisited } = useChapterProgress();
  useEffect(() => {
    if (chapterId) markVisited(chapterId);
  }, [chapterId, markVisited]);
}
