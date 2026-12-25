"use client";

import Image, { type ImageProps } from "next/image";
import { useState } from "react";
import { TEXT, type Lang } from "@/lib/i18n";

type SafeImageProps = Omit<ImageProps, "src" | "fill"> & { lang: Lang; src: string };

// Fills its box with the image, or with a default picture when the link is empty or dead.
export default function SafeImage({ lang, src, alt, onError, ...props }: SafeImageProps) {
  const [failed, setFailed] = useState<string | null>(null);

  if (!src || failed === src) {
    return (
      <span
        role={alt ? "img" : undefined}
        aria-label={alt || undefined}
        aria-hidden={alt ? undefined : true}
        className="absolute inset-0 flex flex-col items-center justify-center gap-3 bg-linear-160 from-[#f7f7fa] to-[#dcdce2] p-3 text-center"
      >
        <span className="flex tile size-12 items-center justify-center text-white">
          <svg
            viewBox="0 0 24 24"
            aria-hidden
            className="size-6"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.6"
            strokeLinecap="round"
            strokeLinejoin="round"
          >
            <path d="M5 4h14a2 2 0 0 1 2 2v12a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2ZM3.500 17.500 9 12l4 4 2.500-2.500 5 5M15.500 8.500h.01" />
          </svg>
        </span>
        <span className="text-sm leading-snug font-medium text-muted">{TEXT[lang].project.noImage}</span>
      </span>
    );
  }

  return (
    <Image
      {...props}
      src={src}
      alt={alt}
      fill
      onError={(event) => {
        setFailed(src);
        onError?.(event);
      }}
    />
  );
}
