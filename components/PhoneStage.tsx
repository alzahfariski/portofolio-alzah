"use client";

import { useEffect, useRef, type ReactNode } from "react";

const CLOSE_MS = 500;
const PRESS_MS = 300;

// Desktops: when the parts of a step come out of the phone and go back in, as shares of the step's scroll distance.
const OUT_START = 0.04;
const OUT_STAGGER = 0.11;
const OUT_LENGTH = 0.18;
const BACK_START = 0.86;

const clamp = (value: number) => Math.min(1, Math.max(0, value));
const smooth = (value: number) => {
  const t = clamp(value);
  return t * t * (3 - 2 * t);
};

// Wraps the hero and the process steps, which share one phone, and drives both through data attributes:
// - data-step: the step at the middle of the screen ("0" to "3"), absent above the first one.
// - data-screen: what the phone shows, "home" or the app of a step ("0" to "3"), absent for the lock screen.
// - data-next: the app icon being pressed, just before that app opens.
// On desktops it also moves the phone to the middle of the page, and sets --out on the parts of each step (see
// "emerge" in globals.css). Both follow the scroll position directly.
// Like on a real phone, going from one app to another leads through the home screen.
export default function PhoneStage({ children, className }: { children: ReactNode; className?: string }) {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const stage = ref.current;
    if (!stage) return;
    const title = stage.querySelector("[data-process-title]");
    const steps = [...stage.querySelectorAll("[data-process-step]")];
    const phone = stage.querySelector<HTMLElement>("[data-phone]");
    const intro = stage.querySelector("[data-process-intro]");
    const reducedMotion = matchMedia("(prefers-reduced-motion: reduce)");
    const besidePhone = matchMedia("(width >= 48rem)");
    const aroundPhone = matchMedia("(width >= 64rem)");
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

    // How far a track has scrolled: 0 when its content gets pinned, 1 when it is released.
    const progress = (track: Element, pinTop: number) => {
      const { top, height } = track.getBoundingClientRect();
      const pinned = track.querySelector<HTMLElement>("[data-pinned]")?.offsetHeight ?? 0;
      return (pinTop - top) / Math.max(1, height - pinned);
    };
    const setOut = (track: Element, value: (index: number) => number) =>
      track.querySelectorAll<HTMLElement>("[data-emerge]").forEach((part, index) => {
        part.style.setProperty("--out", value(index).toFixed(4));
      });
    const moveAround = (pinTop: number) => {
      if (!phone || !intro) return;
      // The phone waits until the hero text beside it has scrolled away.
      const height = window.innerHeight;
      const glide = smooth((pinTop + height * 0.25 - intro.getBoundingClientRect().top) / (height * 0.4));
      const distance = stage.offsetLeft + stage.offsetWidth / 2 - phone.offsetLeft - phone.offsetWidth / 2;
      phone.style.translate = `${(reducedMotion.matches ? Math.round(glide) : glide) * distance}px 0`;

      const introProgress = progress(intro, pinTop);
      setOut(intro, () => 1 - smooth((introProgress - 0.7) / 0.3));
      steps.forEach((step, stepIndex) => {
        const p = progress(step, pinTop);
        // The last step stays out, and scrolls away together with the phone.
        const back = stepIndex === steps.length - 1 ? 0 : smooth((p - BACK_START) / (1 - BACK_START));
        setOut(step, (index) => Math.min(smooth((p - OUT_START - index * OUT_STAGGER) / OUT_LENGTH), 1 - back));
      });
    };
    const resetAround = () => {
      phone?.style.removeProperty("translate");
      stage.querySelectorAll<HTMLElement>("[data-emerge]").forEach((part) => part.style.removeProperty("--out"));
    };

    const update = () => {
      let line = window.innerHeight / 2;
      if (phone && aroundPhone.matches) {
        const pinTop = parseFloat(getComputedStyle(phone).top);
        moveAround(pinTop);
        // Just before the step is pinned, so its app is opening when the first part comes out.
        line = pinTop + window.innerHeight * 0.1;
      } else resetAround();
      const passed = steps.filter((step) => step.getBoundingClientRect().top <= line).length;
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
