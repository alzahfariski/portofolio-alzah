import Image from "next/image";
import ExternalLink from "@/components/ExternalLink";
import LockClock from "@/components/LockClock";
import PhoneIsland from "@/components/PhoneIsland";
import ProcessScreens from "@/components/ProcessScreens";
import WhatsAppIcon from "@/components/WhatsAppIcon";
import { SITE } from "@/config/site";
import { TEXT, type Lang } from "@/lib/i18n";
import wallpaper from "@/public/img/wallpaper.jpg";

function CalendarIcon() {
  return (
    <svg
      viewBox="0 0 24 24"
      aria-hidden
      className="size-5"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <rect x="3" y="5" width="18" height="16" rx="3" />
      <path d="M3 10h18M8 3v4M16 3v4" />
    </svg>
  );
}

// An iPhone with messages from Alzah as notifications on its lock screen; each one opens a way to get in touch. Beside the process steps
// it unlocks and opens an app for each step (see PhoneStage and ProcessScreens).
export default function HeroPhone({ lang }: { lang: Lang }) {
  const t = TEXT[lang].hero;
  const notifications = [
    ...t.messages.map((text) => ({
      app: "WhatsApp",
      title: SITE.name as string,
      text,
      href: SITE.whatsappUrl as string,
      tile: "tile-green text-white",
      icon: <WhatsAppIcon className="size-5" />,
    })),
    {
      ...t.calendar,
      href: `mailto:${SITE.email}?subject=${encodeURIComponent(t.calendar.subject)}`,
      tile: "tile-light text-ink",
      icon: <CalendarIcon />,
    },
  ];

  return (
    <div className="relative aspect-[9/19] w-[18.5rem] max-w-full shrink-0 md:w-(--phone-w) rounded-[3.25rem] bg-black p-2 shadow-2xl shadow-black/25">
      <div className="relative h-full overflow-hidden rounded-[2.75rem] bg-[#1a1a1a]">
        <PhoneIsland status={t.status} label={t.contact} />
        {/* The lock screen. It slides up to unlock, and is then hidden so its links cannot be focused unseen. */}
        <div className="absolute inset-0 z-[1] overflow-hidden transition-[translate,visibility] duration-600 ease-[cubic-bezier(0.4,0,0.1,1)] peer-data-[state=card]:[&_[data-clock]]:translate-y-24 md:group-data-screen/stage:invisible md:group-data-screen/stage:-translate-y-full">
          <Image src={wallpaper} alt="" fill preload sizes="280px" className="object-cover" />
          <div data-clock className="absolute inset-x-0 top-12 transition-[translate] duration-500 ease-spring">
            <LockClock lang={lang} />
          </div>
          <ul aria-label={t.notifications} className="absolute inset-x-2.5 bottom-6 space-y-2">
            {notifications.map(({ app, title, text, href, tile, icon }, index) => {
              // Email links open the mail app, so they need no new tab.
              const Anchor = href.startsWith("mailto:") ? "a" : ExternalLink;
              return (
                <li key={text} className="animate-notify" style={{ animationDelay: `${500 + index * 450}ms` }}>
                  <Anchor
                    href={href}
                    className="flex items-center gap-2 rounded-3xl bg-white/75 px-2.5 py-2.5 text-[0.8125rem] leading-snug backdrop-blur-xl transition-[background-color,scale] duration-300 ease-spring hover:bg-white/90 active:scale-[0.97]"
                  >
                    <span className={`tile flex size-8 shrink-0 items-center justify-center ${tile}`}>{icon}</span>
                    <span className="min-w-0 grow">
                      <span className="flex items-baseline justify-between gap-1.5">
                        <span className="truncate font-semibold">
                          <span className="sr-only">{app}: </span>
                          {title}
                        </span>
                        <span className="shrink-0 text-[0.6875rem] text-ink/70">{t.now}</span>
                      </span>
                      <span className="line-clamp-2">{text}</span>
                    </span>
                  </Anchor>
                </li>
              );
            })}
          </ul>
        </div>
        <ProcessScreens lang={lang} />
        <span
          aria-hidden
          className="absolute bottom-2 left-1/2 z-[2] h-1 w-28 -translate-x-1/2 rounded-full bg-white/90"
        />
      </div>
    </div>
  );
}
