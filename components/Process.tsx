import { TEXT, type Lang } from "@/lib/i18n";

// The step being read is dark, the others gray. Full class names, for Tailwind.
const ACTIVE = [
  "md:group-data-[step=0]/stage:text-ink",
  "md:group-data-[step=1]/stage:text-ink",
  "md:group-data-[step=2]/stage:text-ink",
  "md:group-data-[step=3]/stage:text-ink",
];

// One icon for each detail, in the order of the texts in lib/i18n.ts.
const ICONS = [
  [
    "M9 18h6M10 21h4M12 3a6 6 0 0 0-3.500 10.900c.6.5 1 1.200 1 2.100h5c0-.9.4-1.600 1-2.100A6 6 0 0 0 12 3Z",
    "M4 4h6v6H4zM14 14h6v6h-6zM10 7h4a3 3 0 0 1 3 3v4",
    "M12 3l8 4.500v9L12 21l-8-4.500v-9L12 3ZM4 7.500l8 4.500 8-4.500M12 12v9",
  ],
  [
    "M8 3h8a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H8a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2ZM11 18h2",
    "M5 4h14a2 2 0 0 1 2 2v12a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2ZM3 9h18M6.500 6.500h.01M9.500 6.500h.01",
    "M4 6c0-1.700 3.600-3 8-3s8 1.300 8 3-3.600 3-8 3-8-1.300-8-3ZM4 6v12c0 1.700 3.600 3 8 3s8-1.300 8-3V6M4 12c0 1.700 3.600 3 8 3s8-1.300 8-3",
  ],
  [
    "M5 8h14l-1 12H6L5 8ZM9 11V7a3 3 0 0 1 6 0v4",
    "M20 11a8 8 0 0 0-14.500-3.500L4 9M4 4v5h5M4 13a8 8 0 0 0 14.500 3.500L20 15M20 20v-5h-5",
    "M12 3a9 9 0 1 0 0 18 9 9 0 0 0 0-18ZM3 12h18M12 3c2.500 2.500 3.800 5.600 3.800 9s-1.300 6.500-3.800 9c-2.500-2.500-3.800-5.600-3.800-9S9.500 5.500 12 3Z",
  ],
  [
    "M13 3 5 13.500h6L10 21l8-10.500h-6L13 3Z",
    "M4 7h13a2 2 0 0 1 2 2v6a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V9a2 2 0 0 1 2-2ZM22 11v2M6 10.500v3M9.500 10.500v3",
    "M12 4v11M7.500 10.500 12 15l4.500-4.500M5 20h14",
  ],
];

// On phones a list of cards. From tablets up each step fills most of the screen height, beside the phone
// that follows along (see PhoneStage and ProcessScreens).
export default function Process({ lang }: { lang: Lang }) {
  const t = TEXT[lang].process;

  return (
    <section aria-labelledby="process-title" className="pb-24 md:pb-[calc(18vh+9rem)]">
      <h2 id="process-title" data-process-title className="text-center text-3xl md:text-left md:text-[2.75rem]">
        {t.title}
      </h2>
      <ol className="mt-10 space-y-3 md:mt-0 md:space-y-0">
        {t.steps.map((step, index) => (
          <li
            key={step.title}
            data-process-step
            className="rounded-3xl bg-[#f2f2f7] p-6 md:flex md:min-h-[72vh] md:flex-col md:justify-center md:rounded-none md:bg-transparent md:px-0 md:py-12"
          >
            <h3
              className={`text-2xl transition-colors duration-500 md:text-[clamp(2.25rem,4.4vw,3.75rem)] md:tracking-[-0.035em] md:text-[#8a8a8e] ${ACTIVE[index]}`}
            >
              {step.title}
            </h3>
            <p className="mt-3 text-muted md:mt-4 md:max-w-[32rem] md:text-xl md:leading-relaxed">{step.text}</p>
            {/* Like a list in the iPhone settings. */}
            <ul className="mt-5 md:mt-8 md:rounded-[1.75rem] md:bg-[#f2f2f7] md:px-5">
              {step.details.map((detail, row) => (
                <li key={detail.title} className="group/row flex items-center gap-4">
                  <span className="flex size-10 shrink-0 items-center justify-center rounded-xl bg-ink text-white">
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
                      <path d={ICONS[index][row]} />
                    </svg>
                  </span>
                  <div className="grow border-t border-black/10 py-3.5 leading-snug group-first/row:border-t-0 md:py-4">
                    <p className="font-medium">{detail.title}</p>
                    <p className="mt-0.5 text-[0.9375rem] text-muted">{detail.text}</p>
                  </div>
                </li>
              ))}
            </ul>
          </li>
        ))}
      </ol>
    </section>
  );
}
