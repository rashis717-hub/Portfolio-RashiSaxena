import React from "react";

/**
 * PhoneFrame / TabletFrame: a sleek device frame around a tall screenshot.
 * Only the screen scrolls; the page does not (overscroll is contained).
 * Hairline outer border, black bezel and island in both themes, no gradient, no shadow.
 * The screen is keyboard focusable.
 */
function DeviceFrame({
  src,
  alt,
  caption,
  device,
}: {
  src: string;
  alt: string;
  caption?: string;
  device: "phone" | "tablet";
}) {
  const phone = device === "phone";
  return (
    <figure
      className={`mx-auto flex max-w-full flex-col items-center gap-3.5 ${
        phone ? "w-[300px]" : "w-[620px]"
      }`}
    >
      {caption && (
        <figcaption className="px-2 text-center text-[15px] leading-normal text-muted-foreground">
          {caption}
        </figcaption>
      )}
      <div
        className={`w-full border border-border bg-black ${
          phone ? "rounded-[44px] p-[9px]" : "rounded-[32px] p-[12px]"
        }`}
      >
        <div
          className={`relative overflow-hidden bg-background ${
            phone ? "rounded-[36px]" : "rounded-[22px]"
          }`}
        >
          {phone ? (
            <div
              aria-hidden="true"
              className="absolute left-1/2 top-2.5 z-10 h-[22px] w-[84px] -translate-x-1/2 rounded-full bg-black"
            />
          ) : (
            <div
              aria-hidden="true"
              className="absolute left-1/2 top-2 z-10 size-2.5 -translate-x-1/2 rounded-full bg-black"
            />
          )}
          <div
            role="region"
            aria-label={`${alt} (scrollable)`}
            tabIndex={0}
            className={`phone-screen overflow-y-auto overscroll-contain focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-ring ${
              phone ? "max-h-[600px]" : "max-h-[640px]"
            }`}
          >
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={src} alt={alt} loading="lazy" className="block h-auto w-full" />
          </div>
        </div>
      </div>
    </figure>
  );
}

type FrameProps = { src: string; alt: string; caption?: string };

export function PhoneFrame(props: FrameProps) {
  return <DeviceFrame {...props} device="phone" />;
}

export function TabletFrame(props: FrameProps) {
  return <DeviceFrame {...props} device="tablet" />;
}
