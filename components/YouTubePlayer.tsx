"use client";

import Image from "next/image";
import { useState } from "react";
import { TEXT, type Lang } from "@/lib/i18n";

interface YouTubePlayerProps {
  lang: Lang;
  title: string;
  videoId: string;
  sizes: string;
  playing: boolean;
  onPlay: () => void;
}

// Shows only the thumbnail at first; the YouTube player is loaded after pressing play.
export default function YouTubePlayer({ lang, title, videoId, sizes, playing, onPlay }: YouTubePlayerProps) {
  const t = TEXT[lang].featured;
  // Not every video has the large thumbnail.
  const [thumbnail, setThumbnail] = useState("maxresdefault");

  if (playing) {
    return (
      <iframe
        src={`https://www.youtube-nocookie.com/embed/${videoId}?autoplay=1&playsinline=1&rel=0&hl=${lang}`}
        title={t.videoTitle(title)}
        allow="autoplay; encrypted-media; picture-in-picture; fullscreen"
        allowFullScreen
        className="absolute inset-0 size-full"
      />
    );
  }
  return (
    <button
      type="button"
      onClick={onPlay}
      aria-label={`${t.play}: ${title}`}
      className="group/play absolute inset-0 flex size-full cursor-pointer items-center justify-center -outline-offset-4"
    >
      <Image
        src={`https://i.ytimg.com/vi/${videoId}/${thumbnail}.jpg`}
        alt=""
        fill
        sizes={sizes}
        onError={() => setThumbnail("hqdefault")}
        className="object-cover"
      />
      <span className="relative flex glass size-16 items-center justify-center rounded-full transition-[scale] duration-300 ease-spring group-hover/play:scale-110">
        <svg viewBox="0 0 24 24" aria-hidden className="size-6" fill="currentColor">
          <path d="M8 5.500v13l10.500-6.500L8 5.500Z" />
        </svg>
      </span>
    </button>
  );
}
