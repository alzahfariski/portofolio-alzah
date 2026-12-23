"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import ExternalLink from "@/components/ExternalLink";
import { SITE } from "@/config/site";
import portrait from "@/public/img/profile.png";

type State = "closed" | "greet" | "card";

// Milliseconds after the island is first seen. The greeting waits for the header intro to end.
const GREET_AT = 1300;
const CARD_AT = 2900;
const CLOSE_AT = 8000;

const MOVE = "transition-all duration-500 ease-spring";
const ACTION =
  "pointer-events-auto flex h-10 flex-1 items-center justify-center gap-1.5 rounded-full text-sm font-medium transition-[background-color,scale] duration-300 ease-spring active:scale-[0.96] focus-visible:outline-white focus-visible:outline-offset-2";

function MailIcon() {
  return (
    <svg
      viewBox="0 0 24 24"
      aria-hidden
      className="size-4 shrink-0"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <rect x="2" y="4" width="20" height="16" rx="3" />
      <path d="m3 7 9 6 9-6" />
    </svg>
  );
}

function WhatsAppIcon() {
  return (
    <svg viewBox="0 0 24 24" aria-hidden className="size-4 shrink-0" fill="currentColor">
      <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
    </svg>
  );
}

// Beside the process steps the phone is unlocked and shows apps, which the card would cover (see PhoneStage).
const besideProcess = (element: Element | null) => Boolean(element?.closest("[data-screen]"));

// The phone's Dynamic Island. It greets once, opens into a card like an incoming call, and closes;
// a tap opens the card again. The clock below it moves aside through the "peer" state (see HeroPhone).
export default function PhoneIsland({ greeting, label }: { greeting: string; label: string }) {
  const root = useRef<HTMLDivElement>(null);
  const button = useRef<HTMLButtonElement>(null);
  const timers = useRef<number[]>([]);
  const [state, setState] = useState<State>("closed");
  const open = state === "card";

  const stopTimers = () => {
    timers.current.forEach((id) => clearTimeout(id));
    timers.current = [];
  };

  useEffect(() => {
    const element = root.current;
    if (!element || matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const later = (run: () => void, delay: number) => timers.current.push(window.setTimeout(run, delay));
    // Never close the card under someone's pointer or focus.
    const close = () => {
      if (element.matches(":hover") || element.contains(document.activeElement)) later(close, 1000);
      else setState("closed");
    };
    // On phones the hero phone can start below the fold, so wait until the island is on screen.
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return;
        observer.disconnect();
        later(() => setState("greet"), GREET_AT);
        later(() => setState(besideProcess(element) ? "closed" : "card"), CARD_AT);
        later(close, CLOSE_AT);
      },
      { threshold: 1 },
    );
    observer.observe(element);
    return () => {
      observer.disconnect();
      stopTimers();
    };
  }, []);

  useEffect(() => {
    if (!open) return;
    const dismiss = () => {
      stopTimers();
      setState("closed");
    };
    const onPointerDown = (event: PointerEvent) => {
      if (!root.current?.contains(event.target as Node)) dismiss();
    };
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key !== "Escape") return;
      if (root.current?.contains(document.activeElement)) button.current?.focus();
      dismiss();
    };
    // Scrolling on to the process steps closes the card.
    let frame = 0;
    const onScroll = () => {
      cancelAnimationFrame(frame);
      // After PhoneStage has updated the screen, which it does in a frame requested earlier.
      frame = requestAnimationFrame(() => {
        if (besideProcess(root.current)) dismiss();
      });
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    document.addEventListener("pointerdown", onPointerDown);
    document.addEventListener("keydown", onKeyDown);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("scroll", onScroll);
      document.removeEventListener("pointerdown", onPointerDown);
      document.removeEventListener("keydown", onKeyDown);
    };
  }, [open]);

  return (
    <div
      ref={root}
      data-state={state}
      className={`group peer absolute top-2.5 left-1/2 z-10 h-6 w-20 -translate-x-1/2 data-[state=card]:h-31 data-[state=card]:w-[calc(100%-1rem)] data-[state=greet]:h-9 data-[state=greet]:w-46 ${MOVE}`}
    >
      {/* Larger than the closed island, for an easy tap. Clicks beside the links in the card land here too. */}
      <button
        ref={button}
        type="button"
        aria-label={label}
        aria-expanded={open}
        onClick={() => {
          stopTimers();
          setState(open ? "closed" : "card");
        }}
        className="absolute -inset-2.5 cursor-pointer rounded-[2rem] focus-visible:-outline-offset-4 focus-visible:outline-white"
      />
      <div
        inert={!open}
        className={`pointer-events-none absolute inset-0 overflow-hidden rounded-[1.125rem] bg-black whitespace-nowrap text-white group-data-[state=card]:rounded-[2rem] ${MOVE}`}
      >
        <span
          className={`absolute top-1 left-1 size-7 overflow-hidden rounded-full group-data-[state=card]:top-3.5 group-data-[state=card]:left-3.5 group-data-[state=card]:size-12 group-data-[state=closed]:opacity-0 ${MOVE}`}
        >
          {/* Shifted so the circle frames the head and shoulders. */}
          <Image
            src={portrait}
            alt=""
            loading="eager"
            sizes="96px"
            className="absolute top-0 left-[-19%] w-[135%] max-w-none"
          />
        </span>
        <p
          className={`absolute top-2 left-13 text-sm leading-5 font-medium group-data-[state=card]:top-4 group-data-[state=card]:left-18.5 group-data-[state=closed]:opacity-0 group-data-[state=closed]:blur-sm ${MOVE}`}
        >
          {greeting}
        </p>
        <div className="opacity-0 transition-opacity duration-200 group-data-[state=card]:opacity-100 group-data-[state=card]:delay-200 group-data-[state=card]:duration-300">
          <p className="absolute top-9.5 left-18.5 text-xs leading-4 text-white/70 max-[360px]:text-[0.6875rem]">{SITE.role}</p>
          <div className="absolute inset-x-3.5 top-17.5 flex gap-2">
            <a href={`mailto:${SITE.email}`} className={`${ACTION} bg-white/20 hover:bg-white/30`}>
              <MailIcon />
              Email
            </a>
            <ExternalLink href={SITE.whatsappUrl} className={`${ACTION} bg-[#34c759] text-ink hover:bg-[#4cd471]`}>
              <WhatsAppIcon />
              WhatsApp
            </ExternalLink>
          </div>
        </div>
      </div>
    </div>
  );
}
