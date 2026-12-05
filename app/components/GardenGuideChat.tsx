"use client";

import {
  AgentInterface,
  createTheme,
  fetchLLM,
  openAIAdapter,
  openAIMessageFormat,
  useOpenuiCloudStorage,
} from "@openuidev/react-ui";
import Link from "next/link";
import { useMemo } from "react";
import { usePreferences } from "@/app/hooks/usePreferences";
import { DEFAULT_GUIDE_MODEL } from "@/lib/garden-guide";
import { library } from "@/lib/openui";

const gardenLight = createTheme({
  background: "#ECECE8",
  foreground: "#F7F5F0",
  textNeutralPrimary: "#0D2E1D",
  textNeutralSecondary: "#244231",
  interactiveAccentDefault: "#4FAF6F",
  interactiveAccentHover: "#3f945c",
  textAccentPrimary: "#F7F5F0",
  borderDefault: "rgba(36, 66, 49, 0.18)",
  chatUserResponseBg: "#2B4937",
  chatUserResponseText: "#F7F5F0",
  radiusM: "10px",
});

const gardenDark = createTheme({
  background: "#0E3522",
  foreground: "#244231",
  textNeutralPrimary: "#F7F5F0",
  textNeutralSecondary: "rgba(247, 245, 240, 0.72)",
  interactiveAccentDefault: "#4FAF6F",
  interactiveAccentHover: "#63c083",
  textAccentPrimary: "#0D2E1D",
  borderDefault: "rgba(247, 245, 240, 0.14)",
  chatUserResponseBg: "#2B4937",
  chatUserResponseText: "#F7F5F0",
  radiusM: "10px",
});

const starters = [
  {
    displayText: "what's in my stream?",
    prompt: "Summarize what my stream section is for and how I should use my current Substack feeds.",
  },
  {
    displayText: "check my seeds",
    prompt: "Explain my Seeds watchlist and suggest what to look for in today's moves (without inventing prices).",
  },
  {
    displayText: "growth check-in",
    prompt: "Review my growth goals and suggest a calm weekly plan to move each fund forward.",
  },
];

export function GardenGuideChat() {
  const { preferences, loaded } = usePreferences();

  const llm = useMemo(
    () =>
      fetchLLM({
        url: "/api/chat",
        streamAdapter: openAIAdapter(),
        messageFormat: openAIMessageFormat,
        body: {
          model: process.env.NEXT_PUBLIC_OPENUI_MODEL || DEFAULT_GUIDE_MODEL,
          preferences: loaded ? preferences : undefined,
        },
      }),
    [loaded, preferences],
  );

  const storage = useOpenuiCloudStorage({ token: "/api/frontend-token" });

  return (
    <div className="garden-guide flex h-dvh min-h-dvh flex-col bg-[#ECECE8]">
      <header className="flex shrink-0 items-center justify-between border-b border-[#244231]/15 px-5 py-4 md:px-8">
        <div>
          <p className="font-sans text-[11px] lowercase tracking-[0.14em] text-[#244231]/70">garden guide</p>
          <h1 className="font-display text-[28px] leading-none tracking-tight text-[#0D2E1D] md:text-[34px]">
            ask garden
          </h1>
        </div>
        <Link
          href="/"
          className="font-sans text-[12px] lowercase text-[#244231] underline-offset-4 hover:underline"
        >
          back to garden
        </Link>
      </header>

      <div className="min-h-0 flex-1">
        <AgentInterface
          llm={llm}
          storage={storage}
          componentLibrary={library}
          agentName="garden guide"
          starters={starters}
          theme={{ mode: "light", lightTheme: gardenLight, darkTheme: gardenDark }}
        >
          <AgentInterface.Welcome
            title="nourishment, in conversation"
            description="ask about stream, seeds, winds, or growth — answers arrive as live cards, not walls of text."
          />
        </AgentInterface>
      </div>
    </div>
  );
}
