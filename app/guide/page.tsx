import type { Metadata } from "next";
import { GardenGuideChat } from "@/app/components/GardenGuideChat";

export const metadata: Metadata = {
  title: "Garden Guide",
  description: "Ask Garden about your streams, seeds, winds, and growth goals.",
  robots: { index: false, follow: false },
};

export default function GuidePage() {
  return <GardenGuideChat />;
}
