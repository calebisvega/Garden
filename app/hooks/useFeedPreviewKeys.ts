"use client";

import { useCallback, useEffect, useState } from "react";

type PreviewItem = {
  id: string;
  summary?: string;
};

/**
 * Hover/focus preview plus Left/Right arrow browsing while the section is in view.
 * Restores in-Garden reading: preview text updates as you move through items.
 */
export function useFeedPreviewKeys(
  sectionId: string,
  items: PreviewItem[],
) {
  const [preview, setPreview] = useState<string | null>(null);
  const [activeIndex, setActiveIndex] = useState<number | null>(null);

  const showAt = useCallback(
    (index: number) => {
      if (items.length === 0) return;
      const next = ((index % items.length) + items.length) % items.length;
      setActiveIndex(next);
      setPreview(items[next]?.summary?.trim() || null);
    },
    [items],
  );

  const onPreviewEnter = useCallback(
    (summary: string) => {
      const index = items.findIndex((item) => item.summary === summary);
      setActiveIndex(index >= 0 ? index : null);
      setPreview(summary || null);
    },
    [items],
  );

  const onPreviewLeave = useCallback(() => {
    setActiveIndex(null);
    setPreview(null);
  }, []);

  useEffect(() => {
    const section = document.getElementById(sectionId);
    if (!section || items.length === 0) return;

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key !== "ArrowLeft" && event.key !== "ArrowRight") return;

      const target = event.target as HTMLElement | null;
      if (target?.closest("input, textarea, select, [contenteditable='true']")) return;

      const rect = section.getBoundingClientRect();
      const inView = rect.top < window.innerHeight * 0.7 && rect.bottom > window.innerHeight * 0.3;
      if (!inView) return;

      event.preventDefault();
      if (activeIndex === null) {
        showAt(event.key === "ArrowRight" ? 0 : items.length - 1);
        return;
      }
      showAt(activeIndex + (event.key === "ArrowRight" ? 1 : -1));
    };

    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [sectionId, items, activeIndex, showAt]);

  return { preview, onPreviewEnter, onPreviewLeave, activeIndex };
}
