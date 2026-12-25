"use client";

import { useEffect, useRef, type FocusEvent, type ReactNode } from "react";

// Each card stays in place while the next one slides over it, leaving the top edges of the cards below in view
// (the "stack-card" utility in globals.css). This sets what CSS cannot know: the height of the tallest card, so
// that all are equal and a card taller than the screen only stops once its end has been seen, and how far each
// card is covered (--covered, 0 to the number of cards on top), which makes it a little smaller.
export default function ProjectStack({ children }: { children: ReactNode }) {
  const list = useRef<HTMLUListElement>(null);

  useEffect(() => {
    const element = list.current;
    if (!element) return;
    const items = [...element.children] as HTMLElement[];
    let frame = 0;

    const update = () => {
      frame = 0;
      const tops = items.map((item) => item.getBoundingClientRect().top);
      const height = items[0]?.offsetHeight || 1;
      const covers = tops.map((top, index) =>
        index === 0 ? 0 : Math.min(1, Math.max(0, 1 - (top - tops[index - 1]) / height)),
      );
      items.forEach((item, index) => {
        const covered = covers.slice(index + 1).reduce((sum, value) => sum + value, 0);
        item.style.setProperty("--covered", covered.toFixed(3));
      });
    };
    const schedule = () => {
      frame ||= requestAnimationFrame(update);
    };
    const measure = () => {
      element.style.removeProperty("--stack-h");
      const height = Math.max(...items.map((item) => item.offsetHeight));
      element.style.setProperty("--stack-h", `${height}px`);
      schedule();
    };

    const observer = new ResizeObserver(measure);
    observer.observe(element);
    window.addEventListener("scroll", schedule, { passive: true });
    window.addEventListener("resize", measure);
    return () => {
      cancelAnimationFrame(frame);
      observer.disconnect();
      window.removeEventListener("scroll", schedule);
      window.removeEventListener("resize", measure);
    };
  }, []);

  // Moving back with the keyboard to a covered card brings it into view again.
  function onFocus(event: FocusEvent<HTMLUListElement>) {
    const items = [...event.currentTarget.children] as HTMLElement[];
    const index = items.findIndex((item) => item.contains(event.target));
    const item = items[index];
    if (!item || !event.target.matches(":focus-visible")) return;
    if (Number(item.style.getPropertyValue("--covered")) < 0.1) return;
    const before = items
      .slice(0, index)
      .reduce((sum, other) => sum + other.offsetHeight + parseFloat(getComputedStyle(other).marginBottom), 0);
    const start = event.currentTarget.getBoundingClientRect().top + window.scrollY + before;
    window.scrollTo({ top: start - parseFloat(getComputedStyle(item).top) });
  }

  return (
    <ul ref={list} onFocus={onFocus} className="after:block after:h-[20vh]">
      {children}
    </ul>
  );
}
