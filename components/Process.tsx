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
// that follows along (see PhoneStage and ProcessScreens). On desktops the phone stands in the middle: each step is
// pinned beside it for a while, and its parts come out from behind the phone as the page scrolls ("emerge").
// The pinned box is as tall as the phone, and each track overlaps the next by that height, so that one step
// is released exactly when the next is pinned.
const PINNED = "lg:sticky lg:top-(--phone-top) lg:flex lg:h-(--phone-h) lg:items-center";
const SIDE = "lg:w-[calc((100%-var(--phone-w))/2-var(--phone-gap))] lg:shrink-0";

export default function Process({ lang }: { lang: Lang }) {
  const t = TEXT[lang].process;

  return (
    // On desktops the menu link stops where the phone has reached the middle and the title is still out.
    <section
      id="process"
      aria-labelledby="process-title"
      className="pb-24 md:pb-[calc(18vh+9rem)] lg:scroll-mt-[calc(var(--phone-top)-20vh-7.5rem)] lg:pb-0"
    >
      <div data-process-intro className="lg:-mb-(--phone-h) lg:h-[calc(var(--phone-h)+70vh)]">
        <div data-pinned className={`${PINNED} lg:justify-end`}>
          <h2
            id="process-title"
            data-process-title
            data-emerge
            className={`emerge emerge-right text-center text-3xl md:text-left md:text-[2.75rem] lg:text-[clamp(2.25rem,3.4vw,3rem)] ${SIDE}`}
          >
            {t.title}
          </h2>
        </div>
      </div>
      <ol className="mt-10 space-y-3 md:mt-0 md:space-y-0">
        {t.steps.map((step, index) => (
          <li
            key={step.title}
            data-process-step
            className="rounded-3xl bg-[#f2f2f7] p-6 md:flex md:min-h-[72vh] md:flex-col md:justify-center md:rounded-none md:bg-transparent md:px-0 md:py-12 lg:block lg:h-[calc(var(--phone-h)+130vh)] lg:min-h-0 lg:py-0 lg:not-last:-mb-(--phone-h)"
          >
            <div data-pinned className={`${PINNED} lg:justify-between`}>
              <div data-emerge className={`emerge emerge-left ${SIDE}`}>
                <h3
                  className={`text-2xl transition-colors duration-500 md:text-[clamp(2.25rem,4.4vw,3.75rem)] md:tracking-[-0.035em] md:text-[#8a8a8e] lg:text-[clamp(2rem,3.4vw,3.25rem)] lg:text-ink ${ACTIVE[index]}`}
                >
                  {step.title}
                </h3>
                <p className="mt-3 text-muted md:mt-4 md:max-w-[32rem] md:text-xl md:leading-relaxed lg:text-lg">{step.text}</p>
              </div>
              {/* Like a list in the iPhone settings; on desktops separate cards, which come out one by one. */}
              <ul className={`mt-5 md:mt-8 md:rounded-[1.75rem] md:bg-[#f2f2f7] md:px-5 lg:mt-0 lg:space-y-3 lg:bg-transparent lg:px-0 ${SIDE}`}>
                {step.details.map((detail, row) => (
                  <li
                    key={detail.title}
                    data-emerge
                    className="emerge emerge-right group/row flex items-center gap-4 lg:rounded-3xl lg:bg-[#f2f2f7] lg:px-4"
                  >
                    <span className="flex tile size-10 shrink-0 items-center justify-center text-white">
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
                    <div className="grow border-t border-black/10 py-3.5 leading-snug group-first/row:border-t-0 md:py-4 lg:border-t-0">
                      <p className="font-medium">{detail.title}</p>
                      <p className="mt-0.5 text-[0.9375rem] text-muted">{detail.text}</p>
                    </div>
                  </li>
                ))}
              </ul>
            </div>
          </li>
        ))}
      </ol>
    </section>
  );
}
