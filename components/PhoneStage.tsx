"use client";

import { useEffect, useRef, type ReactNode } from "react";

const CLOSE_MS = 500;
const PRESS_MS = 300;

// Wraps the hero and the process steps, which share one phone, and drives both through data attributes:
// - data-step: the step at the middle of the screen ("0" to "3"), absent above the first one.
// - data-screen: what the phone shows, "home" or the app of a step ("0" to "3"), absent for the lock screen.
// - data-next: the app icon being pressed, just before that app opens.
// Like on a real phone, going from one app to another leads through the home screen.
export default function PhoneStage({ children, className }: { children: ReactNode; className?: string }) {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const stage = ref.current;
    if (!stage) return;
    const title = stage.querySelector("[data-process-title]");
    const steps = [...stage.querySelectorAll("[data-process-step]")];
    const reducedMotion = matchMedia("(prefers-reduced-motion: reduce)");
    const besidePhone = matchMedia("(width >= 48rem)");
    let frame = 0;
    let timers: number[] = [];
    let screen = "lock";
    let goal = "lock";

    const show = (next: string) => {
      screen = next;
      if (next === "lock") delete stage.dataset.screen;
      else stage.dataset.screen = next;
    };
    const goTo = (target: string) => {
      if (target === goal) return;
      goal = target;
      timers.forEach((id) => clearTimeout(id));
      timers = [];
      delete stage.dataset.next;
      if (reducedMotion.matches || target === "home" || (target === "lock" && screen === "home")) {
        show(target);
        return;
      }
      const later = (run: () => void, delay: number) => timers.push(window.setTimeout(run, delay));
      const closing = screen === "home" ? 0 : CLOSE_MS;
      show("home");
      if (target !== "lock") later(() => (stage.dataset.next = target), closing);
      later(() => {
        delete stage.dataset.next;
        show(target);
      }, closing + PRESS_MS);
    };

    const update = () => {
      const passed = steps.filter((step) => step.getBoundingClientRect().top <= window.innerHeight / 2).length;
      if (passed > 0) stage.dataset.step = String(passed - 1);
      else delete stage.dataset.step;

      const atProcess = title !== null && title.getBoundingClientRect().top <= window.innerHeight * 0.65;
      if (!besidePhone.matches || !atProcess) goTo("lock");
      else goTo(passed > 0 ? String(passed - 1) : "home");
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
      timers.forEach((id) => clearTimeout(id));
      window.removeEventListener("scroll", schedule);
      window.removeEventListener("resize", schedule);
    };
  }, []);

  return (
    <div ref={ref} className={`group/stage ${className ?? ""}`}>
      {children}
    </div>
  );
}
