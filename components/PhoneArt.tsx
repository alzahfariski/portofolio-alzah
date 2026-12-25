import type { ReactNode } from "react";

// The gradients used by the drawings below. Must be once in the page, in the same tree as the drawings.
export function ArtDefs() {
  return (
    <svg className="absolute size-0">
      <defs>
        <linearGradient id="art-green" x1="0" y1="0" x2="1" y2="1">
          <stop stopColor="#8df5a6" />
          <stop offset="1" stopColor="#22b14c" />
        </linearGradient>
        <linearGradient id="art-light" x1="0" y1="0" x2="0" y2="1">
          <stop stopColor="#ffffff" />
          <stop offset="1" stopColor="#c4c4ca" />
        </linearGradient>
        <linearGradient id="art-dark" x1="0" y1="0" x2="0" y2="1">
          <stop stopColor="#5a5a5e" />
          <stop offset="1" stopColor="#161617" />
        </linearGradient>
      </defs>
    </svg>
  );
}

function Art({ className = "size-7", children }: { className?: string; children: ReactNode }) {
  return (
    <svg viewBox="0 0 24 24" className={className} fill="none" strokeLinecap="round" strokeLinejoin="round">
      {children}
    </svg>
  );
}

export function Ring({ className, width = 10 }: { className: string; width?: number }) {
  return (
    <svg
      viewBox="0 0 80 80"
      className={`-rotate-90 drop-shadow-[0_0_5px_rgb(52_199_89/0.45)] ${className}`}
      fill="none"
      strokeWidth={width}
      strokeLinecap="round"
    >
      <circle cx="40" cy="40" r="33" stroke="rgb(255 255 255 / 0.14)" />
      <circle cx="40" cy="40" r="33" stroke="url(#art-green)" pathLength="100" strokeDasharray="67 100" />
    </svg>
  );
}

export function Check({ className = "size-6" }: { className?: string }) {
  return (
    <Art className={`shrink-0 ${className}`}>
      <circle cx="12" cy="12" r="12" fill="url(#art-green)" />
      <path d="m7 12.500 3.500 3.500L17 9" stroke="#fff" strokeWidth="2.600" />
    </Art>
  );
}

// The home screen icons of the four process apps, in order.
export const APP_ICONS = [
  {
    tile: "tile-light",
    art: (
      <Art className="size-8">
        <circle cx="9" cy="9.500" r="6" fill="url(#art-dark)" />
        <rect x="9.500" y="9.500" width="11.500" height="11.500" rx="3.200" fill="url(#art-green)" fillOpacity="0.92" />
        <path d="M9.500 15.480V12.700a3.200 3.200 0 0 1 3.200-3.200H15A6 6 0 0 1 9.500 15.480Z" fill="#0d5c28" />
      </Art>
    ),
  },
  {
    tile: "",
    art: (
      <Art className="size-8">
        <path d="M7.500 7 2.800 12l4.700 5M16.500 7l4.700 5-4.700 5" stroke="url(#art-light)" strokeWidth="2.800" />
        <path d="m13.700 5-3.400 14" stroke="#4fdc75" strokeWidth="2.800" />
      </Art>
    ),
  },
  {
    tile: "tile-green",
    art: (
      <Art className="size-8">
        <path
          d="M12 2.500c3.300 2.300 4.900 5.600 4.900 9.300 0 1.700-.3 3.300-.9 4.700H8c-.6-1.400-.9-3-.9-4.700 0-3.700 1.600-7 4.900-9.300Z"
          fill="url(#art-light)"
        />
        <path d="M7 12.300 4 15.500v4l3.700-2.300M17 12.300l3 3.200v4l-3.700-2.300" fill="#fff" fillOpacity="0.7" />
        <circle cx="12" cy="9.800" r="2" fill="#1f9d45" />
        <path d="M10.200 18.500h3.600L12 22.500l-1.800-4Z" fill="#fff" />
      </Art>
    ),
  },
  { tile: "[--tile-from:#3a3a3c] [--tile-to:#050505]", art: <Ring className="size-8" width={13} /> },
];

export const DOCK_ICONS = [
  {
    tile: "tile-green",
    art: (
      <Art>
        <path
          d="M5.400 3.500h2.500c.6 0 1.100.4 1.300.9l1.100 3c.2.5 0 1.100-.4 1.500L8.300 10.200a12 12 0 0 0 5.500 5.500l1.300-1.600c.4-.4 1-.6 1.500-.4l3 1.100c.5.2.9.7.9 1.300v2.500c0 1.100-.9 1.900-1.900 1.900C10.300 20.500 3.500 13.700 3.500 5.400c0-1 .8-1.900 1.900-1.900Z"
          fill="#fff"
        />
      </Art>
    ),
  },
  {
    tile: "",
    art: (
      <Art>
        <rect x="2.500" y="5" width="19" height="14" rx="3.200" fill="url(#art-light)" />
        <path d="m4 7.200 6.600 5.300c.8.700 2 .7 2.800 0L20 7.200" stroke="#3a3a3c" strokeWidth="1.600" />
      </Art>
    ),
  },
  {
    tile: "tile-green",
    art: (
      <Art>
        <path
          d="M12 3.500c5.200 0 9.300 3.400 9.300 7.600s-4.100 7.600-9.300 7.600c-.9 0-1.800-.1-2.600-.3-1.100.9-2.700 1.700-4.600 1.800.8-.9 1.300-2 1.400-3.100-2.100-1.400-3.500-3.500-3.500-6 0-4.200 4.100-7.600 9.300-7.600Z"
          fill="#fff"
        />
      </Art>
    ),
  },
  {
    tile: "tile-light",
    art: (
      <Art className="size-8">
        <circle cx="12" cy="12" r="9.500" fill="url(#art-dark)" />
        <path d="m17.300 6.700-3.500 7.100-3.600-3.600 7.100-3.500Z" fill="#4fdc75" />
        <path d="m6.700 17.300 3.500-7.100 3.600 3.600-7.100 3.500Z" fill="#fff" />
      </Art>
    ),
  },
];

// The habits in the example app: a walk in the morning, reading, and water.
export const TASK_ICONS = [
  <Art key="sun" className="size-4.5">
    <circle cx="12" cy="12" r="5" fill="#fff" />
    <path d="M12 1.800v2M12 20.200v2M1.800 12h2M20.200 12h2M4.800 4.800l1.400 1.400M17.800 17.800l1.400 1.400M4.800 19.200l1.400-1.400M17.800 6.200l1.400-1.400" stroke="#fff" strokeWidth="2.200" />
  </Art>,
  <Art key="book" className="size-4.5">
    <path d="M11 6.200C9 4.800 6 4.300 2.500 4.500v13.700c3.300-.2 6.300.3 8.500 1.800V6.200ZM13 6.200c2-1.400 5-1.900 8.500-1.700v13.700c-3.300-.2-6.300.3-8.500 1.800V6.200Z" fill="#fff" />
  </Art>,
  <Art key="drop" className="size-4.5">
    <path d="M12 2.500c3.800 4.300 6.700 7.900 6.700 11.900a6.700 6.700 0 0 1-13.400 0c0-4 2.900-7.600 6.700-11.900Z" fill="#fff" />
  </Art>,
];
