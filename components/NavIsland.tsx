"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useCallback, useEffect, useRef, useState } from "react";
import { localPath, switchPath, TEXT, type Lang } from "@/lib/i18n";

// Size of a label, shared with the header intro. Four labels only just fit on small phones and small tablets.
export const NAV_LABEL =
  "px-1.5 text-sm whitespace-nowrap min-[360px]:px-2.5 min-[380px]:text-[0.9375rem] sm:px-2 md:px-3.5 lg:px-5";

const SECTIONS = ["process", "experience", "projects", "contact"];

// The home page section being read: the last one whose top has passed 40% of the screen.
function useSection(enabled: boolean): string | null {
  const [section, setSection] = useState<string | null>(null);

  useEffect(() => {
    if (!enabled) return;
    let frame = 0;
    const update = () => {
      const { scrollHeight } = document.documentElement;
      // The last section may be too short to reach the line, so the page end counts as well.
      const atEnd = window.scrollY > 0 && window.scrollY + window.innerHeight >= scrollHeight - 2;
      // Never above 160px: anchor links stop up to 120px from the top (scroll-padding), which must count as passed.
      const line = Math.max(window.innerHeight * 0.4, 160);
      const passed = SECTIONS.filter((id) => {
        const top = document.getElementById(id)?.getBoundingClientRect().top;
        return top !== undefined && (atEnd || top <= line);
      });
      setSection(passed.at(-1) ?? null);
    };
    const schedule = () => {
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(update);
    };
    schedule();
    window.addEventListener("scroll", schedule, { passive: true });
    window.addEventListener("resize", schedule);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("scroll", schedule);
      window.removeEventListener("resize", schedule);
    };
  }, [enabled]);

  return enabled ? section : null;
}

export default function NavIsland({ lang }: { lang: Lang }) {
  const t = TEXT[lang].nav;
  const path = switchPath(usePathname(), "en");
  const section = useSection(path === "/");
  const links = [
    { label: t.process, href: "/#process", active: section === "process" },
    { label: t.experience, href: "/#experience", active: section === "experience" },
    { label: t.projects, href: "/project", active: section === "projects" || /^\/project(?:\/|$)/.test(path) },
    { label: t.contact, href: "/#contact", active: section === "contact" },
  ];

  const list = useRef<HTMLUListElement>(null);
  const highlight = useRef<HTMLLIElement>(null);

  // One highlight slides between the labels; without a target it fades out where it is.
  const moveTo = useCallback((target: HTMLElement | null) => {
    const el = highlight.current;
    if (!el) return;
    if (target) {
      // Coming from hidden, appear in place instead of sliding in from the last position.
      el.style.transitionProperty = el.style.opacity === "1" ? "" : "opacity";
      el.style.width = `${target.offsetWidth}px`;
      el.style.transform = `translateX(${target.offsetLeft}px)`;
    }
    el.style.opacity = target ? "1" : "0";
    // The label on the gray highlight turns white.
    list.current?.querySelectorAll("a").forEach((link) => link.toggleAttribute("data-lit", link === target));
  }, []);

  const rest = useCallback(
    () => moveTo(list.current?.querySelector<HTMLElement>("[aria-current]") ?? null),
    [moveTo],
  );

  // Back to the current page or section when it changes, and when the label widths change (font load, breakpoint).
  useEffect(() => {
    rest();
    const observer = new ResizeObserver(rest);
    if (list.current) observer.observe(list.current);
    return () => observer.disconnect();
  }, [path, section, rest]);

  return (
    <nav
      aria-label={t.label}
      className="relative p-1 transition-transform duration-500 ease-spring hover:scale-[1.04] active:scale-[0.98]"
    >
      <span
        aria-hidden
        className="absolute inset-0 glass rounded-full"
      />
      <ul
        ref={list}
        onPointerLeave={rest}
        onBlur={rest}
        className="relative flex text-[0.9375rem] font-medium"
      >
        <li
          ref={highlight}
          aria-hidden
          role="presentation"
          className="pointer-events-none absolute inset-y-0 left-0 rounded-full bg-muted opacity-0 transition-[transform,width,opacity] duration-400 ease-spring"
        />
        {links.map((link) => (
          <li key={link.href} className="z-10">
            <Link
              href={localPath(lang, link.href)}
              aria-current={link.active ? "true" : undefined}
              onPointerEnter={(event) => moveTo(event.currentTarget)}
              onFocus={(event) => moveTo(event.currentTarget)}
              className={`inline-flex min-h-11 items-center rounded-full text-ink transition-colors duration-200 data-lit:text-white focus-visible:-outline-offset-3 ${NAV_LABEL}`}
            >
              {link.label}
            </Link>
          </li>
        ))}
      </ul>
    </nav>
  );
}
