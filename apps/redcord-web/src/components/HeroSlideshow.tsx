"use client";

import { useEffect, useState, type ReactNode } from "react";
import { cx } from "@redcord/ui";

const INTERVAL_MS = 7000;

/**
 * Hero background that slowly cross-fades between photos, with a gentle zoom on the visible one.
 * - A pause button is always available (WCAG 2.2.2: moving content must be stoppable).
 * - People who turned off animations on their device see only the first photo, still.
 * - With a single slide it behaves like a plain background.
 * The hero text and buttons are passed as children and sit above the photos.
 */
export function HeroSlideshow({ slides, children }: { slides: ReactNode[]; children: ReactNode }) {
  const [active, setActive] = useState(0);
  const [paused, setPaused] = useState(false);
  const [reducedMotion, setReducedMotion] = useState(false);
  const many = slides.length > 1;

  useEffect(() => {
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    const update = () => setReducedMotion(mq.matches);
    update();
    mq.addEventListener("change", update);
    return () => mq.removeEventListener("change", update);
  }, []);

  const running = many && !paused && !reducedMotion;
  useEffect(() => {
    if (!running) return;
    const id = window.setInterval(() => setActive((i) => (i + 1) % slides.length), INTERVAL_MS);
    return () => window.clearInterval(id);
  }, [running, slides.length]);

  return (
    <>
      <div className="absolute inset-0">
        {slides.map((slide, i) => (
          <div
            key={i}
            aria-hidden={i !== active}
            className={cx(
              "absolute inset-0 transition-[opacity,transform] ease-out motion-reduce:transition-none",
              "duration-[1600ms]",
              i === active ? "opacity-100" : "opacity-0",
            )}
          >
            <div
              className={cx(
                "h-full w-full transition-transform ease-linear motion-reduce:transition-none",
                // The visible photo slowly settles from a slight zoom; the outgoing one drifts back while it fades.
                i === active ? "scale-100 duration-[8000ms]" : "scale-[1.06] duration-[1600ms]",
              )}
            >
              {slide}
            </div>
          </div>
        ))}
        <div className="absolute inset-0 bg-black/45" />
      </div>

      {children}

      {many && !reducedMotion && (
        <button
          type="button"
          onClick={() => setPaused((p) => !p)}
          aria-label={paused ? "Spustit střídání fotografií" : "Pozastavit střídání fotografií"}
          className="absolute bottom-4 right-4 z-20 flex size-10 items-center justify-center rounded-full bg-black/45 text-white backdrop-blur transition-colors hover:bg-black/65 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
        >
          {paused ? (
            <svg viewBox="0 0 16 16" className="size-4" aria-hidden="true">
              <path d="M5 3.5v9l7-4.5-7-4.5Z" fill="currentColor" />
            </svg>
          ) : (
            <svg viewBox="0 0 16 16" className="size-4" aria-hidden="true">
              <rect x="4" y="3.5" width="2.6" height="9" rx="0.6" fill="currentColor" />
              <rect x="9.4" y="3.5" width="2.6" height="9" rx="0.6" fill="currentColor" />
            </svg>
          )}
        </button>
      )}
    </>
  );
}
