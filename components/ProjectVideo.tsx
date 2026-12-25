"use client";

import { useState } from "react";
import YouTubePlayer from "@/components/YouTubePlayer";
import type { Lang } from "@/lib/i18n";

interface ProjectVideoProps {
  lang: Lang;
  title: string;
  videoId: string;
  sizes: string;
  className: string;
}

export default function ProjectVideo({ lang, title, videoId, sizes, className }: ProjectVideoProps) {
  const [playing, setPlaying] = useState(false);
  return (
    <div className={`relative aspect-video overflow-hidden bg-black ${className}`}>
      <YouTubePlayer
        lang={lang}
        title={title}
        videoId={videoId}
        sizes={sizes}
        playing={playing}
        onPlay={() => setPlaying(true)}
      />
    </div>
  );
}
