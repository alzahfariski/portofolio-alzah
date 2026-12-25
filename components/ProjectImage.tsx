"use client";

import { useState } from "react";
import SafeImage from "@/components/SafeImage";
import type { Lang } from "@/lib/i18n";

interface ProjectImageProps {
  lang: Lang;
  src: string;
  alt: string;
  sizes: string;
  preload?: boolean;
  className?: string;
}

// New images are 4:5 posters and fill the box. Older ones are wider, on white: those are shown whole, and
// "multiply" turns their white background into the gray of the box.
export default function ProjectImage({ lang, src, alt, sizes, preload, className = "rounded-3xl" }: ProjectImageProps) {
  const [wide, setWide] = useState(false);
  return (
    <div className={`relative isolate aspect-4/5 overflow-hidden bg-[#f2f2f7] ${className}`}>
      <SafeImage
        lang={lang}
        src={src}
        alt={alt}
        sizes={sizes}
        preload={preload}
        onLoad={({ currentTarget: { naturalWidth, naturalHeight } }) => setWide(naturalWidth > naturalHeight * 0.9)}
        className={`transition-[scale] duration-700 ease-out group-hover:scale-[1.03] ${
          wide ? "object-contain mix-blend-multiply" : "object-cover"
        }`}
      />
    </div>
  );
}
