"use client";

import Link from "next/link";
import { useRef, useState } from "react";
import ProjectVideo from "@/components/ProjectVideo";
import SafeImage from "@/components/SafeImage";
import { TEXT, type Lang } from "@/lib/i18n";

interface ProjectMediaProps {
  lang: Lang;
  title: string;
  // The first one is the cover.
  images: string[];
  videoId: string | null;
  // Where the images lead when clicked.
  href: string;
  // Sets the height of the media, and the space beside it.
  className: string;
  // The space beside the buttons under the media.
  controlsClassName: string;
}

const SLIDE = "relative h-full max-w-full shrink-0 snap-start overflow-hidden rounded-2xl";
const ARROW =
  "glass flex size-11 cursor-pointer items-center justify-center rounded-full aria-disabled:cursor-default aria-disabled:text-black/30";

function Arrow({ path }: { path: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      aria-hidden
      className="size-5"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d={path} />
    </svg>
  );
}

// Most images are 4:5 posters; the others take their own shape once loaded, so nothing is cut off.
function Poster({ lang, src, alt, href }: { lang: Lang; src: string; alt: string; href: string }) {
  const [ratio, setRatio] = useState(4 / 5);
  return (
    <li className={`${SLIDE} bg-white`} style={{ aspectRatio: ratio }}>
      {/* The title of the card is the same link, so this one is left out of the tab order. */}
      <Link href={href} tabIndex={-1} className="absolute inset-0">
        <SafeImage
          lang={lang}
          src={src}
          alt={alt}
          sizes="480px"
          draggable={false}
          onLoad={({ currentTarget: { naturalWidth, naturalHeight } }) => {
            if (naturalWidth && naturalHeight) setRatio(naturalWidth / naturalHeight);
          }}
          className="object-contain"
        />
      </Link>
    </li>
  );
}

// Photos and video each have their own view. The photos are in a row that can be swiped.
export default function ProjectMedia({
  lang,
  title,
  images,
  videoId,
  href,
  className,
  controlsClassName,
}: ProjectMediaProps) {
  const t = TEXT[lang];
  const track = useRef<HTMLUListElement>(null);
  const [view, setView] = useState<"photos" | "video">("photos");
  const [edge, setEdge] = useState({ start: true, end: false });
  const hasMore = images.length > 1;

  function show(next: typeof view) {
    setView(next);
    // The row starts from the cover again.
    setEdge({ start: true, end: false });
  }

  function onScroll() {
    const element = track.current;
    if (!element) return;
    const start = element.scrollLeft < 8;
    const end = element.scrollLeft > element.scrollWidth - element.clientWidth - 8;
    if (start !== edge.start || end !== edge.end) setEdge({ start, end });
  }

  function move(direction: 1 | -1) {
    const element = track.current;
    if (!element) return;
    const origin = element.getBoundingClientRect().left + parseFloat(getComputedStyle(element).paddingLeft);
    const distances = [...element.children].map((slide) => slide.getBoundingClientRect().left - origin);
    const isAhead = (distance: number) => distance * direction > 8;
    const left = direction === 1 ? distances.find(isAhead) : distances.findLast(isAhead);
    if (left !== undefined) element.scrollBy({ left });
  }

  return (
    <div role="group" aria-label={t.project.preview(title)} className="relative z-10 min-w-0">
      {videoId && view === "video" ? (
        <div className={className}>
          {/* As large as fits in both directions. */}
          <div className="@container-size flex size-full items-center justify-center">
            <ProjectVideo
              lang={lang}
              title={title}
              videoId={videoId}
              sizes="720px"
              className="w-[min(100cqw,calc(100cqh*16/9))] rounded-2xl"
            />
          </div>
        </div>
      ) : (
        <ul
          ref={track}
          onScroll={onScroll}
          className={`flex snap-x snap-mandatory [scrollbar-width:none] gap-3 overflow-x-auto overscroll-x-contain motion-safe:scroll-smooth ${className}`}
        >
          {images.map((src, index) => (
            <Poster
              key={`${index}-${src}`}
              lang={lang}
              src={src}
              alt={index === 0 ? t.project.preview(title) : t.project.screen(title, index + 1)}
              href={href}
            />
          ))}
        </ul>
      )}
      {(videoId || hasMore) && (
        <div className={`h-15 items-center gap-2 md:h-19 ${videoId ? "flex" : "hidden md:flex"} ${controlsClassName}`}>
          {videoId && (
            <div role="group" aria-label={t.featured.media} className="flex rounded-full bg-black/6 p-1">
              {(["photos", "video"] as const).map((item) => (
                <button
                  key={item}
                  type="button"
                  aria-pressed={item === view}
                  onClick={() => show(item)}
                  className="min-h-9 cursor-pointer rounded-full px-4 text-[0.9375rem] font-medium text-muted transition-colors hover:text-ink aria-pressed:bg-ink aria-pressed:text-white"
                >
                  {t.featured[item]}
                </button>
              ))}
            </div>
          )}
          {/* On phones the row is swiped. aria-disabled keeps the keyboard focus on the button at either end. */}
          {hasMore && view === "photos" && (
            <div className="ml-auto hidden gap-2 md:flex">
              <button
                type="button"
                aria-label={t.featured.previous}
                aria-disabled={edge.start}
                onClick={() => move(-1)}
                className={ARROW}
              >
                <Arrow path="M14.500 6 8.500 12l6 6" />
              </button>
              <button
                type="button"
                aria-label={t.featured.next}
                aria-disabled={edge.end}
                onClick={() => move(1)}
                className={ARROW}
              >
                <Arrow path="m9.500 6 6 6-6 6" />
              </button>
            </div>
          )}
        </div>
      )}
    </div>
  );
}
