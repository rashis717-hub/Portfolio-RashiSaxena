import React from "react";

/**
 * PhoneFrame: a sleek device frame around a tall mobile screenshot.
 * Only the screen scrolls; the page does not (overscroll is contained).
 * Hairline bezel, no gradient, no shadow. The screen is keyboard focusable.
 */
export function PhoneFrame({
  src,
  alt,
  caption,
}: {
  src: string;
  alt: string;
  caption?: string;
}) {
  return (
    <figure className="flex w-[300px] max-w-full flex-col items-center gap-3.5">
      {caption && (
        <figcaption className="px-2 text-center text-[15px] leading-normal text-muted-foreground">
          {caption}
        </figcaption>
      )}
      <div className="w-full rounded-[44px] border border-border bg-foreground p-[9px]">
        <div className="relative overflow-hidden rounded-[36px] bg-background">
          <div
            aria-hidden="true"
            className="absolute left-1/2 top-2.5 z-10 h-[22px] w-[84px] -translate-x-1/2 rounded-full bg-foreground"
          />
          <div
            role="region"
            aria-label={`${alt} (scrollable)`}
            tabIndex={0}
            className="phone-screen max-h-[600px] overflow-y-auto overscroll-contain focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-ring"
          >
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={src} alt={alt} loading="lazy" className="block h-auto w-full" />
          </div>
        </div>
      </div>
    </figure>
  );
}
