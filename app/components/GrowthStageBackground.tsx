import { SectionStill } from "./SectionStill";

type GrowthStageBackgroundProps = {
  stillSrc?: string;
};

export function GrowthStageBackground({
  stillSrc = "/garden/stills/growth-dew.jpg",
}: GrowthStageBackgroundProps) {
  return (
    <div className="growth-stage-bg absolute inset-0 overflow-hidden">
      <SectionStill
        src={stillSrc}
        imageClassName="scale-[1.15] blur-[18px] saturate-[1.12]"
        overlayClassName="bg-transparent"
      />
    </div>
  );
}
