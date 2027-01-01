"use client";

import { useEffect, useRef } from "react";

export function MotionChoreographer() {
  const progressRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const prefersReduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    ).matches;

    const stages = Array.from(
      document.querySelectorAll<HTMLElement>("[data-lk-stage]"),
    );
    const heroStage = document.querySelector<HTMLElement>(
      "[data-lk-hero-stage]",
    );

    let rafId = 0;

    const updateFrame = () => {
      rafId = 0;
      const vh = window.innerHeight;
      const maxScroll = Math.max(
        1,
        document.documentElement.scrollHeight - vh,
      );
      const ratio = Math.min(1, Math.max(0, window.scrollY / maxScroll));

      if (progressRef.current) {
        progressRef.current.style.transform = `scaleX(${ratio.toFixed(4)})`;
      }

      if (prefersReduced) return;

      if (heroStage) {
        const rect = heroStage.getBoundingClientRect();
        const hp = Math.min(
          1,
          Math.max(0, -rect.top / Math.max(1, rect.height * 0.85)),
        );
        heroStage.style.setProperty("--lk-hero-p", hp.toFixed(4));
      }

      for (const stage of stages) {
        const rect = stage.getBoundingClientRect();
        const total = Math.max(1, vh + rect.height);
        const p = Math.min(1, Math.max(0, (vh - rect.top) / total));
        const shift = (0.5 - p) * 130;
        const depth = 1 - Math.abs(p - 0.5) * 2;
        const arcRot = (p - 0.5) * 16;

        stage.style.setProperty("--lk-shift", `${shift.toFixed(1)}px`);
        stage.style.setProperty("--lk-depth", depth.toFixed(4));
        stage.style.setProperty("--lk-arc-rot", `${arcRot.toFixed(2)}deg`);
      }
    };

    const onScroll = () => {
      if (!rafId) rafId = window.requestAnimationFrame(updateFrame);
    };

    updateFrame();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll, { passive: true });

    let observer: IntersectionObserver | null = null;
    if (!prefersReduced) {
      const targets = Array.from(
        document.querySelectorAll<HTMLElement>("[data-lk-reveal]"),
      );

      observer = new IntersectionObserver(
        (entries) => {
          for (const entry of entries) {
            const el = entry.target as HTMLElement;
            if (entry.isIntersecting) {
              el.dataset.lkState = "visible";
            } else if (entry.boundingClientRect.top > window.innerHeight) {
              el.dataset.lkState = "pending";
            }
          }
        },
        { threshold: 0.12 },
      );

      const fold = window.innerHeight * 0.94;
      for (const el of targets) {
        el.dataset.lkState =
          el.getBoundingClientRect().top < fold ? "visible" : "pending";
        observer.observe(el);
      }
    }

    return () => {
      if (rafId) window.cancelAnimationFrame(rafId);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      observer?.disconnect();
    };
  }, []);

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-x-0 top-0 z-50 h-[2px] bg-transparent"
    >
      <div
        ref={progressRef}
        className="h-full origin-left scale-x-0 bg-linear-to-r from-[var(--lk-maroon)] via-[#9b4a52] to-[var(--lk-ivory)] will-change-transform"
      />
    </div>
  );
}
