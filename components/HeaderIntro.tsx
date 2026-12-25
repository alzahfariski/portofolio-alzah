"use client";

import { useEffect, useState } from "react";
import { NAV_LABEL } from "@/components/NavIsland";
import { SITE } from "@/config/site";
import { TEXT, type Lang } from "@/lib/i18n";

// Only on a full page load: switching language remounts the header and must not replay it.
let played = false;

const DROP = "absolute animate-split rounded-full bg-[#f4f4f6]";

// One drop of water splits into three: name, menu, and language switch. The drops have the size and place of
// the real parts, which stay hidden while this is in the page (see "intro-part" in globals.css).
export default function HeaderIntro({ lang }: { lang: Lang }) {
  const [show, setShow] = useState(() => !played);
  const t = TEXT[lang].nav;

  useEffect(() => {
    played = true;
  }, []);

  if (!show) return null;

  return (
    <div
      data-intro
      aria-hidden
      onAnimationEnd={(event) => {
        if (event.target === event.currentTarget) setShow(false);
      }}
      className="pointer-events-none! fixed inset-0 animate-intro-out select-none motion-reduce:hidden sm:bottom-auto sm:h-20"
    >
      <svg className="absolute size-0">
        {/* Blur, then sharpen the alpha: shapes close to each other flow together. */}
        <filter id="goo" colorInterpolationFilters="sRGB">
          <feGaussianBlur stdDeviation="8" />
          <feColorMatrix values="1 0 0 0 0  0 1 0 0 0  0 0 1 0 0  0 0 0 20 -9" />
        </filter>
      </svg>
      <div className="h-full [filter:url(#goo)_drop-shadow(0_0_1px_rgb(0_0_0/0.35))_drop-shadow(0_2px_6px_rgb(0_0_0/0.08))]">
        <div className="container-page h-full">
          <div className="@container-size relative h-full">
            <span
              className={`${DROP} top-3 left-0 inline-flex h-11 items-center px-4 text-[1.0625rem] font-semibold tracking-tight whitespace-nowrap [--from:calc(50cqw-50%)_0] sm:top-4.5 sm:-left-4`}
            >
              <span className="invisible">{SITE.name}</span>
            </span>
            <span
              className={`${DROP} inset-x-0 bottom-[max(1rem,env(safe-area-inset-bottom))] mx-auto flex h-13 w-fit items-center p-1 text-[0.9375rem] font-medium [--from:0_calc(100%+1.75rem-100cqh)] sm:top-3.5 sm:bottom-auto [--mid:0.45_1.2] sm:[--from:0_0] sm:[--mid:0.8_0.95]`}
            >
              {[t.process, t.experience, t.projects, t.contact].map((label) => (
                <span key={label} className={`invisible ${NAV_LABEL}`}>
                  {label}
                </span>
              ))}
            </span>
            <span className={`${DROP} top-4.5 right-0 h-8 w-16 [--from:calc(50%-50cqw)_0] sm:top-6`} />
            {/* Small drops left behind, so the water stretches before it breaks. */}
            {["-24cqw", "24cqw"].map((to) => (
              <span
                key={to}
                style={{ "--to": to } as React.CSSProperties}
                className="absolute top-5.5 left-1/2 -ml-3 size-6 animate-droplet rounded-full bg-[#f4f4f6] sm:top-7"
              />
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
