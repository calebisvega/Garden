import type { GardenPreferences } from "@/app/hooks/usePreferences";

export const GARDEN_GUIDE_INSTRUCTIONS = `You are Garden Guide inside the Garden personal OS dashboard.

Garden sections:
- stream: curated Substack / RSS reading list
- seeds: live stock quotes (Yahoo Finance) the user follows
- winds: news headlines from configured outlets
- growth: financial goals with progress toward targets
- preferences: /preferences page to edit name, tickers, feeds, and goals

Help the user understand their setup, decide what to read or watch, and plan growth goals.
Render answers as interactive OpenUI (cards, lists, callouts, simple forms) — not plain Markdown walls.
If asked for live market or news numbers you do not have, point them to the Seeds or Winds sections on the main dashboard.`;

export const DEFAULT_GUIDE_MODEL = "google/gemini-3.1-flash-lite-free";

export const ALLOWED_GUIDE_MODELS = [
  DEFAULT_GUIDE_MODEL,
  "google/gemini-3.5-flash-free",
  "google/gemini-3.6-flash-free",
  "openai/gpt-4.1-mini",
  "openai/gpt-5",
] as const;

export type GuideModelId = (typeof ALLOWED_GUIDE_MODELS)[number];

export function isAllowedGuideModel(model: string): model is GuideModelId {
  return (ALLOWED_GUIDE_MODELS as readonly string[]).includes(model);
}

export function summarizePreferences(prefs: Partial<GardenPreferences> | undefined) {
  if (!prefs) return "No preferences snapshot provided.";
  return [
    `displayName: ${prefs.displayName ?? "unknown"}`,
    `tickers: ${(prefs.tickers ?? []).join(", ") || "(none)"}`,
    `substackFeeds: ${(prefs.substackFeeds ?? []).map((f) => f.name).join(", ") || "(none)"}`,
    `newsFeeds: ${(prefs.newsFeeds ?? []).map((f) => f.name).join(", ") || "(none)"}`,
    `growthGoals: ${(prefs.growthGoals ?? [])
      .map((g) => `${g.name} ${g.currentAmount}/${g.targetAmount}`)
      .join("; ") || "(none)"}`,
  ].join("\n");
}
