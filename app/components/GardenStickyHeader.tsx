"use client";

import { GardenWordmark } from "./GardenWordmark";
import { HeaderIndexNav, type GardenIndex } from "./HeaderIndexNav";

type GardenStickyHeaderProps = {
  dateLabel: string;
  timeLabel: string;
  activeIndex: GardenIndex;
  onIndexChange: (value: GardenIndex) => void;
  /** Light wordmark on photo sections; dark on cream when needed. */
  tone?: "light" | "dark";
};

/**
 * Always-on compact header — same size as the old post-scroll wordmark.
 * No welcome line, no giant title, no shrink animation.
 */
export function GardenStickyHeader({
  dateLabel,
  timeLabel,
  activeIndex,
  onIndexChange,
  tone = "light",
}: GardenStickyHeaderProps) {
  const textClass = tone === "light" ? "text-garden-light" : "text-black";

  return (
    <header
      className={`pointer-events-none fixed inset-x-0 top-0 z-[100] mx-auto flex w-full max-w-[1512px] items-center justify-between px-5 pt-[22px] md:px-14 ${textClass}`}
      aria-label="Garden header"
    >
      <p className={`min-w-0 flex-1 truncate text-left text-garden-meta ${textClass}`}>
        {dateLabel}
      </p>
      <span className={`shrink-0 whitespace-nowrap px-4 font-display text-[26px] uppercase leading-none ${textClass}`}>
        <GardenWordmark />
      </span>
      <HeaderIndexNav
        timeLabel={timeLabel}
        index={activeIndex}
        onChange={onIndexChange}
      />
    </header>
  );
}
