import Image from "next/image";
import type { ReactNode } from "react";
import StatusBar from "@/components/StatusBar";
import { TEXT, type Lang } from "@/lib/i18n";
import wallpaper from "@/public/img/wallpaper.jpg";

// Tailwind needs full class names in the source, so each step has its own (see PhoneStage for the states).
// "origin" is the middle of the app's icon on the home screen: apps grow out of it and shrink back into it.
const APPS = [
  {
    open: "origin-[15.7%_14.25rem] md:group-data-[screen=0]/stage:visible md:group-data-[screen=0]/stage:scale-100 md:group-data-[screen=0]/stage:opacity-100 md:group-data-[screen=0]/stage:delay-0",
    press: "md:group-data-[next=0]/stage:scale-85 md:group-data-[next=0]/stage:brightness-75",
    done: "md:group-data-[step=0]/stage:bg-[#34c759] md:group-data-[step=1]/stage:bg-[#34c759] md:group-data-[step=2]/stage:bg-[#34c759] md:group-data-[step=3]/stage:bg-[#34c759]",
  },
  {
    open: "origin-[38.6%_14.25rem] md:group-data-[screen=1]/stage:visible md:group-data-[screen=1]/stage:scale-100 md:group-data-[screen=1]/stage:opacity-100 md:group-data-[screen=1]/stage:delay-0",
    press: "md:group-data-[next=1]/stage:scale-85 md:group-data-[next=1]/stage:brightness-75",
    done: "md:group-data-[step=1]/stage:bg-[#34c759] md:group-data-[step=2]/stage:bg-[#34c759] md:group-data-[step=3]/stage:bg-[#34c759]",
  },
  {
    open: "origin-[61.4%_14.25rem] md:group-data-[screen=2]/stage:visible md:group-data-[screen=2]/stage:scale-100 md:group-data-[screen=2]/stage:opacity-100 md:group-data-[screen=2]/stage:delay-0",
    press: "md:group-data-[next=2]/stage:scale-85 md:group-data-[next=2]/stage:brightness-75",
    done: "md:group-data-[step=2]/stage:bg-[#34c759] md:group-data-[step=3]/stage:bg-[#34c759]",
  },
  {
    open: "origin-[84.3%_14.25rem] md:group-data-[screen=3]/stage:visible md:group-data-[screen=3]/stage:scale-100 md:group-data-[screen=3]/stage:opacity-100 md:group-data-[screen=3]/stage:delay-0",
    press: "md:group-data-[next=3]/stage:scale-85 md:group-data-[next=3]/stage:brightness-75",
    done: "md:group-data-[step=3]/stage:bg-[#34c759]",
  },
];

function Ring({ className, track = "#3a3a3c", value = "#34c759" }: { className: string; track?: string; value?: string }) {
  return (
    <svg viewBox="0 0 80 80" className={`-rotate-90 ${className}`} fill="none" strokeWidth="10" strokeLinecap="round">
      <circle cx="40" cy="40" r="33" stroke={track} />
      <circle cx="40" cy="40" r="33" stroke={value} pathLength="100" strokeDasharray="67 100" />
    </svg>
  );
}

function Glyph({ children, className = "size-6" }: { children: ReactNode; className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      className={className}
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      {children}
    </svg>
  );
}

function Check({ className = "size-6" }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" className={`shrink-0 ${className}`}>
      <circle cx="12" cy="12" r="12" fill="#34c759" />
      <path d="m7 12.5 3.5 3.5L17 9" fill="none" stroke="#fff" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

const ICONS = [
  {
    className: "bg-white text-ink",
    glyph: (
      <Glyph>
        <path d="M4 20l1-4.500L16.500 4a2.100 2.100 0 0 1 3 0l.5.5a2.100 2.100 0 0 1 0 3L8.500 19 4 20ZM14.500 6l3.500 3.500" />
      </Glyph>
    ),
  },
  {
    className: "bg-[#161618] text-[#5ddb7c]",
    glyph: (
      <Glyph>
        <path d="m8 7-5 5 5 5M16 7l5 5-5 5M13.500 5l-3 14" />
      </Glyph>
    ),
  },
  {
    className: "bg-[#34c759] text-white",
    glyph: (
      <Glyph>
        <path d="M12 15V4M7.500 8 12 3.500 16.500 8M4.500 14v3.500a2.500 2.500 0 0 0 2.500 2.500h10a2.500 2.500 0 0 0 2.500-2.500V14" />
      </Glyph>
    ),
  },
  { className: "bg-ink", glyph: <Ring className="size-7" /> },
];

const DOCK = [
  "M5 4h3.500l1.500 4.500-2 1.500a11 11 0 0 0 5 5l1.500-2 4.500 1.500V18a2 2 0 0 1-2 2A15 15 0 0 1 3 6a2 2 0 0 1 2-2Z",
  "M5.500 5h13A2.500 2.500 0 0 1 21 7.500v9a2.500 2.500 0 0 1-2.500 2.500h-13A2.500 2.500 0 0 1 3 16.500v-9A2.500 2.500 0 0 1 5.500 5ZM3.500 7.500 12 13l8.500-5.500",
  "M12 4c5 0 9 3.200 9 7.300s-4 7.300-9 7.300c-1 0-2-.1-2.900-.4L5 20l.9-3.300C4.100 15.400 3 13.500 3 11.300 3 7.200 7 4 12 4Z",
  "M12 3a9 9 0 1 0 0 18 9 9 0 0 0 0-18Zm3.800 5.200-2.300 5.300-5.300 2.300 2.300-5.300 5.300-2.300Z",
];

function HomeScreen({ lang }: { lang: Lang }) {
  const t = TEXT[lang].process;

  return (
    <div className="absolute inset-0 overflow-hidden text-white">
      <Image src={wallpaper} alt="" fill sizes="280px" className="scale-125 object-cover blur-xl brightness-75" />
      <StatusBar lang={lang} />
      <div className="absolute inset-x-5 top-14 flex h-31 flex-col justify-between rounded-3xl bg-white/15 p-4">
        <p className="text-[0.9375rem] leading-snug font-semibold text-balance">{t.title}</p>
        <div className="flex gap-1.5">
          {APPS.map((app, index) => (
            <span key={index} className={`h-1.5 grow rounded-full bg-white/25 transition-colors duration-500 ${app.done}`} />
          ))}
        </div>
      </div>
      <div className="absolute inset-x-5 top-51 flex justify-between">
        {ICONS.map((icon, index) => (
          <div key={index} className="flex w-12 flex-col items-center gap-1.5">
            <span
              className={`flex size-12 items-center justify-center rounded-[0.85rem] ring-1 ring-white/15 transition-[scale,filter] duration-200 ${icon.className} ${APPS[index].press}`}
            >
              {icon.glyph}
            </span>
            <span className="text-[0.6875rem] leading-none font-medium whitespace-nowrap">{t.apps[index]}</span>
          </div>
        ))}
      </div>
      <div className="absolute inset-x-3 bottom-6 flex justify-between rounded-[1.75rem] bg-white/20 p-3">
        {DOCK.map((path) => (
          <span key={path} className="flex size-11 items-center justify-center rounded-[0.85rem] bg-white text-ink">
            <Glyph>
              <path d={path} />
            </Glyph>
          </span>
        ))}
      </div>
    </div>
  );
}

// Every app shares the look of the lock screen: dark at the top, lit from below, with glass surfaces.
const GLASS = "bg-white/10 ring-1 ring-inset ring-white/10";
const DOCKED = "absolute inset-x-3 bottom-6 rounded-[1.75rem]";

function AppWindow({
  step,
  lang,
  title,
  action,
  children,
}: {
  step: number;
  lang: Lang;
  title: string;
  action: ReactNode;
  children: ReactNode;
}) {
  return (
    <div
      className={`invisible absolute inset-0 scale-[0.17] overflow-hidden rounded-[2.75rem] bg-[#141414] bg-[radial-gradient(130%_55%_at_50%_108%,#8a8a8a,#3a3a3a_45%,transparent)] px-4 pt-13 text-white opacity-0 [transition:scale_450ms_cubic-bezier(0.3,0,0.1,1),opacity_150ms_250ms,visibility_450ms] ${APPS[step].open}`}
    >
      <StatusBar lang={lang} />
      <div className="flex h-10 items-center justify-between pl-1">
        <p className="text-2xl font-semibold tracking-tight">{title}</p>
        <span className={`flex size-9 items-center justify-center rounded-full ${GLASS}`}>{action}</span>
      </div>
      {children}
    </div>
  );
}

function Label({ children }: { children: ReactNode }) {
  return <p className="px-1 pb-2 text-xs font-medium text-white/60">{children}</p>;
}

// The main card of the example app: a component in the design app, and part of the finished one.
function ProgressCard({ lang }: { lang: Lang }) {
  const t = TEXT[lang].process.screens;

  return (
    <div className={`flex h-24 items-center gap-4 rounded-3xl px-4 ${GLASS}`}>
      <span className="relative flex size-16 shrink-0 items-center justify-center text-sm font-semibold tabular-nums">
        <Ring className="absolute inset-0" track="rgb(255 255 255 / 0.15)" />
        67%
      </span>
      <div>
        <p className="font-semibold">{t.today}</p>
        <p className="text-[0.8125rem] text-white/60">{t.progress}</p>
      </div>
    </div>
  );
}

// "Planning the app's flows and interface": the screens and how they connect, then one component in detail.
function DesignApp({ lang }: { lang: Lang }) {
  const t = TEXT[lang].process;
  const bar = "rounded-full bg-white/25";

  return (
    <AppWindow
      step={0}
      lang={lang}
      title={t.apps[0]}
      action={
        <Glyph className="size-4.5">
          <path d="M12 5v14M5 12h14" />
        </Glyph>
      }
    >
      <div className="mt-4">
        <Label>{t.screens.flow}</Label>
        <div className={`flex items-center rounded-3xl p-3.5 ${GLASS}`}>
          {[0, 1, 2].map((frame) => (
            <div key={frame} className="contents">
              {frame > 0 && (
                <svg
                  viewBox="0 0 20 10"
                  className="h-2.5 min-w-0 grow"
                  fill="none"
                  stroke="#34c759"
                  strokeWidth="1.8"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                >
                  <path d="M3 5h14M13.5 1.5 17 5l-3.500 3.500" />
                </svg>
              )}
              <div
                className={`flex h-26 w-14 shrink-0 flex-col gap-1.5 rounded-xl bg-[#141414] p-2 ${frame === 1 ? "ring-2 ring-[#34c759]" : "ring-1 ring-white/20"}`}
              >
                {frame === 0 && (
                  <>
                    <span className="mx-auto mt-2 size-5 rounded-full bg-white/40" />
                    <span className={`mt-1.5 h-1.5 ${bar}`} />
                    <span className={`h-1.5 ${bar}`} />
                    <span className="mt-auto h-3 rounded-full bg-white" />
                  </>
                )}
                {frame === 1 && (
                  <>
                    <span className={`h-1.5 w-3/4 ${bar}`} />
                    <span className="flex h-7 items-center rounded-md bg-white/15 px-1">
                      <Ring className="size-5" track="rgb(255 255 255 / 0.2)" />
                    </span>
                    <span className="h-3 rounded bg-white/15" />
                    <span className="h-3 rounded bg-white/15" />
                    <span className="h-3 rounded bg-white/15" />
                  </>
                )}
                {frame === 2 && (
                  <>
                    <span className="h-9 rounded-md bg-white/30" />
                    <span className={`h-1.5 ${bar}`} />
                    <span className={`h-1.5 w-2/3 ${bar}`} />
                    <span className="mt-auto h-3 rounded-full bg-[#34c759]" />
                  </>
                )}
              </div>
            </div>
          ))}
        </div>
      </div>
      <div className="mt-5">
        <Label>{t.screens.interface}</Label>
        <div className="relative p-1.5 ring-[1.5px] ring-[#34c759]">
          {["-top-1 -left-1", "-top-1 -right-1", "-bottom-1 -left-1", "-right-1 -bottom-1"].map((corner) => (
            <span key={corner} className={`absolute size-2 rounded-[2px] bg-white ring-[1.5px] ring-[#34c759] ${corner}`} />
          ))}
          <ProgressCard lang={lang} />
        </div>
      </div>
      <div className={`flex h-17 items-center gap-2.5 bg-white/20 px-4 ${DOCKED}`}>
        {["bg-white", "bg-[#8e8e93]", "bg-ink", "bg-[#34c759] ring-2 ring-white ring-offset-2 ring-offset-[#6a6a6a]"].map((color) => (
          <span key={color} className={`size-7 rounded-full ${color}`} />
        ))}
        <span className="ml-auto text-2xl font-semibold">Aa</span>
      </div>
    </AppWindow>
  );
}

// Marked words: "*name*" is green, "_word_" is dimmed.
const CODE = [
  {
    tab: "Flutter",
    lines: [
      "_class_ HomePage",
      "    _extends_ StatelessWidget {",
      "  _@override_",
      "  Widget *build*(context) {",
      "    _return_ Scaffold(",
      "      body: *ListView*(",
      "        children: [",
      "          *Greeting*(),",
      "          *Progress*(),",
      "          *TaskList*(),",
      "        ],",
      "      ),",
      "    );",
      "  }",
      "}",
    ],
  },
  {
    tab: "Next.js",
    lines: [
      "_export default async_",
      "_function_ *Page*() {",
      "  _const_ tasks =",
      "    _await_ *getTasks*();",
      "",
      "  _return_ (",
      "    <main>",
      "      <*Progress* />",
      "      <*TaskList*",
      "        items={tasks}",
      "      />",
      "    </main>",
      "  );",
      "}",
    ],
  },
  {
    tab: "Laravel",
    lines: [
      "_class_ TaskController",
      "    _extends_ Controller",
      "{",
      "  _public function_ *index*()",
      "  {",
      "    _return_ Task::*query*()",
      "      ->*latest*()",
      "      ->*paginate*(20);",
      "  }",
      "}",
    ],
  },
];

// The editor tabs take turns while the app is open; without motion the first one stays.
const TAB = ["", "opacity-0 [animation-delay:3s]!", "opacity-0 [animation-delay:6s]!"];
const TAB_CYCLE = "md:group-data-[screen=1]/stage:animate-tab";

function highlight(line: string) {
  return line.split(/(\*[^*]+\*|_[^_]+_)/).map((part, index) => {
    if (part.startsWith("*")) return <span key={index} className="text-[#5ddb7c]">{part.slice(1, -1)}</span>;
    if (part.startsWith("_")) return <span key={index} className="text-white/55">{part.slice(1, -1)}</span>;
    return part;
  });
}

// "Building mobile apps with Flutter and web apps with Next.js or Laravel, including APIs and Firebase."
function CodeApp({ lang }: { lang: Lang }) {
  const t = TEXT[lang].process;

  return (
    <AppWindow
      step={1}
      lang={lang}
      title={t.apps[1]}
      action={
        <svg viewBox="0 0 24 24" className="size-4" fill="currentColor">
          <path d="M7 4.500v15a1 1 0 0 0 1.500.86l12-7.500a1 1 0 0 0 0-1.720l-12-7.500A1 1 0 0 0 7 4.500Z" />
        </svg>
      }
    >
      <div className={`mt-4 flex rounded-full p-1 text-xs font-medium ${GLASS}`}>
        {CODE.map(({ tab }, index) => (
          <span key={tab} className="relative flex h-7 grow basis-0 items-center justify-center">
            <span className={`absolute inset-0 rounded-full bg-white/25 ${TAB[index]} ${TAB_CYCLE}`} />
            <span className="relative">{tab}</span>
          </span>
        ))}
      </div>
      <div className="relative mt-3 h-76 overflow-hidden rounded-3xl bg-black/45 ring-1 ring-white/10 ring-inset">
        {CODE.map(({ tab, lines }, index) => (
          <pre
            key={tab}
            className={`absolute inset-x-4 top-4 font-mono text-[0.6875rem] leading-[1.65] ${TAB[index]} ${TAB_CYCLE}`}
          >
            {lines.map((line, row) => (
              <div key={row}>{line ? highlight(line) : " "}</div>
            ))}
          </pre>
        ))}
      </div>
      <div className={`divide-y divide-white/15 bg-white/20 px-4 text-[0.8125rem] ${DOCKED}`}>
        {["API", "Firebase"].map((service) => (
          <p key={service} className="flex h-10 items-center gap-2.5 font-medium">
            <span className="size-2 rounded-full bg-[#34c759]" />
            {service}
            <span className="ml-auto text-xs font-normal text-white/80">{t.screens.connected}</span>
          </p>
        ))}
      </div>
    </AppWindow>
  );
}

// The release steps tick off one after another once the app is open.
const TICKS = [
  "md:group-data-[screen=2]/stage:delay-500",
  "md:group-data-[screen=2]/stage:delay-900",
  "md:group-data-[screen=2]/stage:delay-1500",
  "md:group-data-[screen=2]/stage:delay-1900",
];

function ReleaseList({ title, items, first }: { title: string; items: string[]; first: number }) {
  return (
    <div>
      <Label>{title}</Label>
      <ul className={`divide-y divide-white/10 rounded-3xl px-4 text-[0.875rem] font-medium ${GLASS}`}>
        {items.map((label, index) => (
          <li key={label} className="flex h-11 items-center justify-between">
            {label}
            <span className="relative size-5">
              <span className="absolute inset-0 rounded-full border-2 border-white/25" />
              <span
                className={`absolute inset-0 scale-0 transition-[scale] duration-400 ease-spring md:group-data-[screen=2]/stage:scale-100 ${TICKS[first + index]}`}
              >
                <Check className="size-5" />
              </span>
            </span>
          </li>
        ))}
      </ul>
    </div>
  );
}

// "Publishing apps to the Play Store and App Store, and setting up CI/CD workflows."
function ReleaseApp({ lang }: { lang: Lang }) {
  const t = TEXT[lang].process;

  return (
    <AppWindow
      step={2}
      lang={lang}
      title={t.apps[2]}
      action={
        <Glyph className="size-4.5">
          <path d="M12 15V4M7.500 8 12 3.500 16.500 8M5 14v3.500A2.500 2.500 0 0 0 7.500 20h9a2.500 2.500 0 0 0 2.500-2.500V14" />
        </Glyph>
      }
    >
      <div className={`mt-4 flex items-center gap-3.5 rounded-3xl p-3.5 ${GLASS}`}>
        <span className="flex size-14 items-center justify-center rounded-2xl bg-black ring-1 ring-white/15">
          <Ring className="size-8" />
        </span>
        <div>
          <p className="font-semibold">{t.screens.version}</p>
          <p className="text-[0.8125rem] text-white/60">Android, iOS</p>
        </div>
      </div>
      <div className="mt-5 space-y-4">
        <ReleaseList title="CI/CD" items={["Build", "Test"]} first={0} />
        <ReleaseList title={t.screens.stores} items={["Play Store", "App Store"]} first={2} />
      </div>
      {/* Lights up after the last tick. */}
      <div
        className={`flex h-13 items-center justify-center bg-white/20 text-[0.9375rem] font-semibold text-white/60 transition-colors duration-500 md:group-data-[screen=2]/stage:bg-white md:group-data-[screen=2]/stage:text-ink md:group-data-[screen=2]/stage:delay-2300 ${DOCKED}`}
      >
        {t.screens.published}
      </div>
    </AppWindow>
  );
}

// The same notifications as on the lock screen.
const BANNER =
  "flex items-center gap-3 rounded-3xl bg-white/85 px-4 py-3 text-[0.8125rem] leading-snug text-ink backdrop-blur-xl translate-y-10 opacity-0 transition-[translate,opacity] duration-500 ease-spring md:group-data-[screen=3]/stage:translate-y-0 md:group-data-[screen=3]/stage:opacity-100";

// "Maintaining and fixing apps after release": the finished app gets a bug report, then the fix.
function FinishedApp({ lang }: { lang: Lang }) {
  const t = TEXT[lang].process;

  return (
    <AppWindow
      step={3}
      lang={lang}
      title={t.apps[3]}
      action={
        <Glyph className="size-4.5">
          <path d="M6 10a6 6 0 0 1 12 0c0 5 2 6 2 6H4s2-1 2-6ZM10 19.500a2.200 2.200 0 0 0 4 0" />
        </Glyph>
      }
    >
      <div className="mt-4">
        <ProgressCard lang={lang} />
      </div>
      <ul className={`mt-3 divide-y divide-white/10 rounded-3xl px-4 text-[0.875rem] font-medium ${GLASS}`}>
        {t.screens.tasks.map((task, index) => (
          <li key={task} className="flex h-12 items-center gap-3">
            {index < 2 ? <Check className="size-5" /> : <span className="size-5 rounded-full border-2 border-white/30" />}
            <span className={index < 2 ? "text-white/60" : undefined}>{task}</span>
          </li>
        ))}
      </ul>
      <div className="absolute inset-x-2.5 bottom-6 space-y-2">
        <div className={`${BANNER} md:group-data-[screen=3]/stage:delay-700`}>
          <span className="flex size-6 shrink-0 items-center justify-center rounded-full bg-[#ff3b30] text-sm font-bold text-white">!</span>
          <div>
            <p className="font-semibold">{t.screens.bug.title}</p>
            <p>{t.screens.bug.text}</p>
          </div>
        </div>
        <div className={`${BANNER} md:group-data-[screen=3]/stage:delay-1800`}>
          <Check />
          <div>
            <p className="font-semibold">{t.screens.fix.title}</p>
            <p>{t.screens.fix.text}</p>
          </div>
        </div>
      </div>
    </AppWindow>
  );
}

// What the phone shows beside the process steps: a home screen, and an app for each step. Illustrations only,
// so hidden from assistive technology.
export default function ProcessScreens({ lang }: { lang: Lang }) {
  return (
    <div aria-hidden className="hidden md:block">
      <HomeScreen lang={lang} />
      <DesignApp lang={lang} />
      <CodeApp lang={lang} />
      <ReleaseApp lang={lang} />
      <FinishedApp lang={lang} />
    </div>
  );
}
