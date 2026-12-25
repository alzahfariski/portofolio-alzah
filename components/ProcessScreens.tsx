import Image from "next/image";
import type { ReactNode } from "react";
import CalendarWidget from "@/components/CalendarWidget";
import { APP_ICONS, ArtDefs, Check, DOCK_ICONS, Ring, TASK_ICONS } from "@/components/PhoneArt";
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

// How many steps are done, on the home screen widget: "1" to "4", or none yet.
const COUNT = [
  "md:group-data-[step=0]/stage:opacity-100",
  "md:group-data-[step=1]/stage:opacity-100",
  "md:group-data-[step=2]/stage:opacity-100",
  "md:group-data-[step=3]/stage:opacity-100",
];

function HomeScreen({ lang }: { lang: Lang }) {
  const t = TEXT[lang].process;

  return (
    <div className="absolute inset-0 overflow-hidden text-white">
      <Image src={wallpaper} alt="" fill sizes="280px" className="scale-150 object-cover blur-2xl brightness-[0.6]" />
      <StatusBar lang={lang} />
      <div className="absolute inset-x-4 top-13 grid grid-cols-2 gap-3">
        <CalendarWidget lang={lang} />
        <div className="panel flex h-29 flex-col rounded-3xl p-3.5">
          <p className="text-xs font-semibold text-white/65">{t.screens.process}</p>
          <p className="relative mt-0.5 h-11 text-[2.75rem] leading-none font-medium tracking-tight tabular-nums">
            <span className="transition-opacity duration-300 md:group-data-step/stage:opacity-0">0</span>
            {COUNT.map((visible, index) => (
              <span key={index} className={`absolute top-0 left-0 opacity-0 transition-opacity duration-300 ${visible}`}>
                {index + 1}
              </span>
            ))}
            <span className="absolute bottom-1 left-8 text-base tracking-normal text-white/50">/ 4</span>
          </p>
          <div className="mt-auto flex gap-1">
            {APPS.map((app, index) => (
              <span key={index} className={`h-1.5 grow rounded-full bg-white/20 transition-colors duration-500 ${app.done}`} />
            ))}
          </div>
        </div>
      </div>
      <div className="absolute inset-x-5 top-51 flex justify-between">
        {APP_ICONS.map((icon, index) => (
          <div key={index} className="flex w-12 flex-col items-center gap-1.5">
            <span
              className={`tile flex size-12 items-center justify-center transition-[scale,filter] duration-200 ${icon.tile} ${APPS[index].press}`}
            >
              {icon.art}
            </span>
            <span className="text-[0.6875rem] leading-none font-medium whitespace-nowrap">{t.apps[index]}</span>
          </div>
        ))}
      </div>
      <div className="panel absolute inset-x-2.5 bottom-5 flex justify-between rounded-[2.1rem] p-3">
        {DOCK_ICONS.map((icon, index) => (
          <span key={index} className={`tile flex size-12 items-center justify-center ${icon.tile}`}>
            {icon.art}
          </span>
        ))}
      </div>
    </div>
  );
}

// Every app shares the look of the lock screen: dark at the top, lit from below, with glass surfaces.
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
      className={`invisible absolute inset-0 scale-[0.17] overflow-hidden rounded-[2.75rem] bg-[#0b0b0c] bg-[radial-gradient(120%_50%_at_50%_106%,#8f8f94,#3c3c3f_42%,transparent),radial-gradient(90%_30%_at_50%_-6%,#2c2c2f,transparent)] px-4 pt-13 text-white opacity-0 [transition:scale_450ms_cubic-bezier(0.3,0,0.1,1),opacity_150ms_250ms,visibility_450ms] ${APPS[step].open}`}
    >
      <StatusBar lang={lang} />
      <div className="flex h-10 items-center justify-between pl-1">
        <p className="text-[1.625rem] font-semibold tracking-tight">{title}</p>
        <span className={`flex size-9 items-center justify-center rounded-full panel`}>{action}</span>
      </div>
      {children}
    </div>
  );
}

function Label({ children }: { children: ReactNode }) {
  return <p className="px-1 pb-2 text-xs font-medium text-white/60">{children}</p>;
}

// The main card of the example app: a component in the design app, and part of the finished one.
const WEEK = ["h-5", "h-7", "h-4", "h-8", "h-6", "h-9", "h-6"];

function ProgressCard({ lang }: { lang: Lang }) {
  const t = TEXT[lang].process.screens;

  return (
    <div className="panel flex h-25 items-center gap-3.5 rounded-3xl px-4">
      <span className="relative flex size-17 shrink-0 items-center justify-center text-[0.9375rem] font-semibold tracking-tight tabular-nums">
        <Ring className="absolute inset-0" />
        67%
      </span>
      <div className="grow">
        <p className="text-[0.9375rem] leading-tight font-semibold">{t.today}</p>
        <p className="text-xs text-white/65">{t.progress}</p>
        <div className="mt-2 flex h-9 items-end gap-1.5">
          {WEEK.map((height, day) => (
            <span
              key={day}
              className={`w-2 rounded-full ${height} ${day === 6 ? "bg-linear-to-t from-[#22b14c] to-[#8df5a6]" : "bg-linear-to-t from-white/10 to-white/35"}`}
            />
          ))}
        </div>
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
        <div className={`flex items-center rounded-3xl p-3.5 panel`}>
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
                className={`flex h-26 w-14 shrink-0 flex-col gap-1.5 rounded-xl bg-linear-to-b from-[#2a2a2c] to-[#0c0c0d] p-2 ${frame === 1 ? "shadow-[0_0_14px_rgb(52_199_89/0.35)] ring-2 ring-[#34c759]" : "ring-1 ring-white/20"}`}
              >
                {frame === 0 && (
                  <>
                    <span className="mx-auto mt-2 size-5 rounded-full bg-linear-to-b from-white to-white/30" />
                    <span className={`mt-1.5 h-1.5 ${bar}`} />
                    <span className={`h-1.5 ${bar}`} />
                    <span className="mt-auto h-3 rounded-full bg-white" />
                  </>
                )}
                {frame === 1 && (
                  <>
                    <span className={`h-1.5 w-3/4 ${bar}`} />
                    <span className="flex h-7 items-center rounded-md bg-white/15 px-1">
                      <Ring className="size-5" />
                    </span>
                    <span className="h-3 rounded bg-white/15" />
                    <span className="h-3 rounded bg-white/15" />
                    <span className="h-3 rounded bg-white/15" />
                  </>
                )}
                {frame === 2 && (
                  <>
                    <span className="h-9 rounded-md bg-linear-to-br from-white/60 to-white/10" />
                    <span className={`h-1.5 ${bar}`} />
                    <span className={`h-1.5 w-2/3 ${bar}`} />
                    <span className="mt-auto h-3 rounded-full bg-linear-to-r from-[#8df5a6] to-[#22b14c]" />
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
      <div className={`panel flex h-17 items-center gap-2.5 px-4 ${DOCKED}`}>
        {[
          "from-white to-[#d1d1d6]",
          "from-[#aeaeb2] to-[#6c6c70]",
          "from-[#48484a] to-[#0c0c0d]",
          "from-[#8df5a6] to-[#22b14c] outline-2 outline-offset-2 outline-white",
        ].map((color) => (
          <span key={color} className={`size-7 rounded-full bg-linear-to-b inset-ring inset-ring-white/25 ${color}`} />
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
    file: "home_page.dart",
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
    file: "page.tsx",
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
    file: "TaskController.php",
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
      <div className={`mt-4 flex rounded-full p-1 text-xs font-medium panel`}>
        {CODE.map(({ tab }, index) => (
          <span key={tab} className="relative flex h-7 grow basis-0 items-center justify-center">
            <span className={`absolute inset-0 rounded-full bg-linear-to-b from-white/35 to-white/20 shadow-sm ${TAB[index]} ${TAB_CYCLE}`} />
            <span className="relative">{tab}</span>
          </span>
        ))}
      </div>
      <div className="relative mt-3 h-78 overflow-hidden rounded-3xl bg-linear-to-b from-black/70 to-black/40 inset-ring inset-ring-white/12">
        {CODE.map(({ tab, file, lines }, index) => (
          <div key={tab} className={`absolute inset-0 ${TAB[index]} ${TAB_CYCLE}`}>
            <p className="flex h-9 items-center gap-2 border-b border-white/10 px-4 text-[0.6875rem] font-medium text-white/65">
              <span className="size-1.5 rounded-full bg-[#4fdc75]" />
              {file}
            </p>
            <pre className="pt-2 font-mono text-[0.65625rem] leading-[1.65]">
              {lines.map((line, row) => (
                <div key={row} className={`flex ${row === 3 ? "bg-white/8" : ""}`}>
                  <span className="w-8 shrink-0 pr-2.5 text-right text-white/30">{row + 1}</span>
                  <span>
                    {highlight(line)}
                    {row === 3 && <span className="ml-px inline-block h-3 w-[1.5px] animate-pulse bg-[#4fdc75] align-middle" />}
                  </span>
                </div>
              ))}
            </pre>
          </div>
        ))}
      </div>
      <div className={`panel divide-y divide-white/12 px-4 text-[0.8125rem] ${DOCKED}`}>
        {["API", "Firebase"].map((service) => (
          <p key={service} className="flex h-10 items-center gap-2.5 font-medium">
            <span className="size-2 rounded-full bg-[#4fdc75] shadow-[0_0_8px_#34c759]" />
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
      <ul className={`divide-y divide-white/10 rounded-3xl px-4 text-[0.875rem] font-medium panel`}>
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
      <div className={`mt-4 flex items-center gap-3.5 rounded-3xl p-3.5 panel`}>
        <span className={`tile flex size-15 shrink-0 items-center justify-center ${APP_ICONS[3].tile}`}>
          <Ring className="size-10" width={13} />
        </span>
        <div className="grow">
          <p className="font-semibold">{t.screens.version}</p>
          <p className="text-[0.8125rem] text-white/65">Android, iOS</p>
          {/* Fills while the steps below tick off. */}
          <div className="mt-2 h-1.5 overflow-hidden rounded-full bg-white/15">
            <div className="h-full w-full origin-left scale-x-0 rounded-full bg-linear-to-r from-[#8df5a6] to-[#22b14c] transition-[scale] duration-2000 ease-in-out md:group-data-[screen=2]/stage:scale-x-100 md:group-data-[screen=2]/stage:delay-300" />
          </div>
        </div>
      </div>
      <div className="mt-5 space-y-4">
        <ReleaseList title="CI/CD" items={["Build", "Test"]} first={0} />
        <ReleaseList title={t.screens.stores} items={["Play Store", "App Store"]} first={2} />
      </div>
      {/* Lights up after the last tick. */}
      <div
        className={`flex h-13 items-center justify-center bg-white/20 text-[0.9375rem] font-semibold text-white/60 shadow-[0_10px_24px_rgb(0_0_0/0.3)] transition-colors duration-500 md:group-data-[screen=2]/stage:bg-white md:group-data-[screen=2]/stage:text-ink md:group-data-[screen=2]/stage:delay-2300 ${DOCKED}`}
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
      <ul className={`mt-3 divide-y divide-white/10 rounded-3xl px-4 text-[0.875rem] font-medium panel`}>
        {t.screens.tasks.map((task, index) => (
          <li key={task} className="flex h-13 items-center gap-3">
            <span className={`tile flex size-8 shrink-0 items-center justify-center ${index === 2 ? "" : "tile-green"}`}>
              {TASK_ICONS[index]}
            </span>
            <span className="grow">{task}</span>
            {index < 2 ? <Check className="size-5.5" /> : <span className="size-5.5 rounded-full border-2 border-white/30" />}
          </li>
        ))}
      </ul>
      <div className="absolute inset-x-2.5 bottom-6 space-y-2">
        <div className={`${BANNER} md:group-data-[screen=3]/stage:delay-700`}>
          <span className="flex size-6 shrink-0 items-center justify-center rounded-full bg-linear-to-b from-[#ff6961] to-[#e0281e] text-sm font-bold text-white">!</span>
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
      <ArtDefs />
      <HomeScreen lang={lang} />
      <DesignApp lang={lang} />
      <CodeApp lang={lang} />
      <ReleaseApp lang={lang} />
      <FinishedApp lang={lang} />
    </div>
  );
}
