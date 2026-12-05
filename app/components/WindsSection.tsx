"use client";

import { FeedPreviewColumn, FeedPreviewPane } from "./FeedPreviewColumn";
import { SectionStill } from "./SectionStill";
import { useFeedPreviewKeys } from "@/app/hooks/useFeedPreviewKeys";

type NewsHeadline = {
  id: string;
  title: string;
  summary: string;
  source: string;
  url: string;
  publishedAt: string;
};

type WindsSectionProps = {
  sectionRef: (el: HTMLElement | null) => void;
  news: NewsHeadline[];
  isLoading: boolean;
  hasError?: boolean;
  stillSrc?: string;
};

export function WindsSection({
  sectionRef,
  news,
  isLoading,
  hasError,
  stillSrc = "/garden/stills/winds-clouds.jpg",
}: WindsSectionProps) {
  const items = news.slice(0, 6);
  const { preview, onPreviewEnter, onPreviewLeave } = useFeedPreviewKeys("winds", items);

  return (
    <section
      id="winds"
      ref={sectionRef}
      className="snap-panel flex h-dvh min-h-dvh scroll-mt-0 p-3 md:p-5"
    >
      <div className="stream-card relative h-[min(88dvh,900px)] w-full overflow-hidden bg-garden-green leading-[0]">
        <SectionStill src={stillSrc} overlayClassName="bg-black/42" imageClassName="scale-[1.2]" />

        <div className="absolute inset-0 z-10 flex flex-col p-4 sm:p-5 md:p-7">
          <p className="shrink-0 text-[17px] font-semibold lowercase tracking-wide text-garden-light sm:text-[19px]">
            winds,{" "}
            <span className="font-normal">
              from the new york times, bloomberg, cnn, sherwood and wired
            </span>
            {isLoading && (
              <span className="ml-2 text-[13px] font-normal text-garden-light/50 animate-pulse">
                loading...
              </span>
            )}
          </p>

          <FeedPreviewPane preview={preview} />
          <p className="sr-only">
            Use left and right arrow keys while winds is in view to browse headline previews.
          </p>

          <div className="relative mt-auto w-full overflow-hidden pt-4">
            <div className="winds-scroll -mx-1 flex items-end gap-6 overflow-x-auto px-1 pb-1 sm:gap-8 md:gap-10">
              {items.length > 0
                ? items.map((item) => (
                    <FeedPreviewColumn
                      key={item.id}
                      className="w-[min(78vw,16.5rem)] shrink-0 snap-start sm:w-[min(42vw,18rem)] md:w-[min(28vw,20rem)]"
                      title={item.title}
                      meta={item.source}
                      summary={item.summary}
                      url={item.url}
                      onPreviewEnter={onPreviewEnter}
                      onPreviewLeave={onPreviewLeave}
                    />
                  ))
                : isLoading
                  ? [1, 2, 3, 4].map((i) => (
                      <div
                        key={i}
                        className="w-[min(78vw,16.5rem)] shrink-0 animate-pulse snap-start space-y-2 sm:w-[min(42vw,18rem)]"
                        aria-hidden
                      >
                        <div className="h-[1.22em] w-full rounded bg-garden-light/15" />
                        <div className="h-3 w-1/3 rounded bg-garden-light/10" />
                      </div>
                    ))
                  : (
                    <p className="text-[12px] text-garden-light/70 sm:text-[13px]">
                      {hasError
                        ? "Unable to load headlines. Check your connection and refresh."
                        : "No headlines available right now."}
                    </p>
                  )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
