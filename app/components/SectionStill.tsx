type SectionStillProps = {
  src: string;
  alt?: string;
  className?: string;
  imageClassName?: string;
  overlayClassName?: string;
};

/** Static section background (replaces looping videos). */
export function SectionStill({
  src,
  alt = "",
  className = "",
  imageClassName = "",
  overlayClassName = "bg-black/45",
}: SectionStillProps) {
  return (
    <div className={`absolute inset-0 overflow-hidden ${className}`.trim()} aria-hidden={!alt}>
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        src={src}
        alt={alt}
        className={`pointer-events-none absolute left-1/2 top-1/2 h-full w-full min-h-full min-w-full -translate-x-1/2 -translate-y-1/2 scale-[1.12] object-cover object-center ${imageClassName}`.trim()}
      />
      <div className={`absolute inset-0 ${overlayClassName}`} />
    </div>
  );
}
