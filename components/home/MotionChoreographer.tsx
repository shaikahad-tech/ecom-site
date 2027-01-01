"use client";

import { useEffect, useRef, useState } from "react";

export interface EditorialChapter {
  readonly id: string;
  readonly num: string;
  readonly label: string;
}

export function MotionChoreographer({
  chapters,
}: {
  chapters?: ReadonlyArray<EditorialChapter>;
}) {
  const progressRef = useRef<HTMLDivElement>(null);
  const [activeId, setActiveId] = useState<string>(chapters?.[0]?.id ?? "");

  useEffect(() => {
    const prefersReduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    ).matches;
    const isFinePointer = window.matchMedia("(pointer: fine)").matches;

    const stages = Array.from(
      document.querySelectorAll<HTMLElement>("[data-lk-stage]"),
    );
    const heroStage = document.querySelector<HTMLElement>("[data-lk-hero-stage]");
    const chapterEls = (chapters ?? [])
      .map((ch) => document.getElementById(ch.id))
      .filter((el): el is HTMLElement => el !== null);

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

      if (chapterEls.length > 0) {
        const probeY = vh * 0.42;
        let current = chapterEls[0].id;
        for (const el of chapterEls) {
          const rect = el.getBoundingClientRect();
          if (rect.top <= probeY) {
            current = el.id;
          }
        }
        setActiveId((prev) => (prev === current ? prev : current));
      }

      if (!prefersReduced) {
        if (heroStage) {
          const rect = heroStage.getBoundingClientRect();
          const heroTravel = Math.max(1, rect.height * 0.85);
          const hp = Math.min(1, Math.max(0, -rect.top / heroTravel));
          heroStage.style.setProperty("--lk-hero-p", hp.toFixed(4));
        }

        for (const stage of stages) {
          const rect = stage.getBoundingClientRect();
          const total = vh + rect.height;
          const p = Math.min(1, Math.max(0, (vh - rect.top) / Math.max(1, total)));
          stage.style.setProperty("--lk-p", p.toFixed(4));
        }
      }
    };

    const onScroll = () => {
      if (!rafId) {
        rafId = window.requestAnimationFrame(updateFrame);
      }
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
            if (entry.isIntersecting) {
              const el = entry.target as HTMLElement;
              el.dataset.lkState = "visible";
              observer?.unobserve(el);
            }
          }
        },
        {
          threshold: 0.1,
          rootMargin: "0px 0px -5% 0px",
        },
      );

      const fold = window.innerHeight * 0.94;
      for (const el of targets) {
        const rect = el.getBoundingClientRect();
        if (rect.top < fold) {
          el.dataset.lkState = "visible";
        } else {
          el.dataset.lkState = "pending";
          observer.observe(el);
        }
      }
    }

    const onPointerMove = (e: PointerEvent) => {
      const target = (e.target as HTMLElement | null)?.closest<HTMLElement>(
        "[data-lk-glass]",
      );
      if (!target) return;
      const rect = target.getBoundingClientRect();
      if (rect.width <= 0 || rect.height <= 0) return;
      const mx = ((e.clientX - rect.left) / rect.width) * 100;
      const my = ((e.clientY - rect.top) / rect.height) * 100;
      target.style.setProperty("--mx", `${mx.toFixed(1)}%`);
      target.style.setProperty("--my", `${my.toFixed(1)}%`);
    };

    if (!prefersReduced && isFinePointer) {
      document.addEventListener("pointermove", onPointerMove, {
        passive: true,
      });
    }

    return () => {
      if (rafId) window.cancelAnimationFrame(rafId);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      if (!prefersReduced && isFinePointer) {
        document.removeEventListener("pointermove", onPointerMove);
      }
      observer?.disconnect();
    };
  }, [chapters]);

  const handleJump = (id: string) => {
    const el = document.getElementById(id);
    if (!el) return;
    const prefersReduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    ).matches;
    el.scrollIntoView({ behavior: prefersReduced ? "auto" : "smooth" });
  };

  return (
    <>
      <div
        aria-hidden="true"
        className="pointer-events-none fixed inset-x-0 top-0 z-50 h-[2px] bg-transparent"
      >
        <div
          ref={progressRef}
          className="h-full origin-left scale-x-0 bg-linear-to-r from-[var(--lk-maroon)] via-[#9b4a52] to-[var(--lk-ivory)] will-change-transform"
        />
      </div>

      {chapters && chapters.length > 0 && (
        <nav
          aria-label="Page chapters"
          className="on-dark fixed right-5 top-1/2 z-30 hidden -translate-y-1/2 flex-col items-end gap-2.5 border border-[var(--lk-ivory)]/18 bg-[#161210]/48 px-2.5 py-3 text-[var(--lk-ivory)] shadow-[0_14px_38px_-18px_rgba(10,8,6,0.55)] backdrop-blur-md xl:flex"
        >
          {chapters.map((ch) => {
            const active = activeId === ch.id;
            return (
              <button
                key={ch.id}
                type="button"
                onClick={() => handleJump(ch.id)}
                aria-current={active ? "location" : undefined}
                aria-label={`Jump to ${ch.label}`}
                className="group flex items-center gap-2.5 text-right"
              >
                <span
                  className={`pointer-events-none text-[10px] uppercase tracking-[0.2em] transition-all duration-300 ${
                    active
                      ? "translate-x-0 text-[var(--lk-ivory)] opacity-100"
                      : "translate-x-1 text-[var(--lk-ivory)]/75 opacity-0 group-hover:translate-x-0 group-hover:opacity-100 group-focus-visible:translate-x-0 group-focus-visible:opacity-100"
                  }`}
                >
                  {ch.label}
                </span>
                <span
                  className={`h-px transition-all duration-300 ${
                    active
                      ? "w-6 bg-[var(--lk-ivory)]"
                      : "w-2.5 bg-[var(--lk-ivory)]/40 group-hover:w-4 group-hover:bg-[var(--lk-ivory)]/80"
                  }`}
                />
                <span
                  className={`w-4 text-[10px] tabular-nums tracking-[0.12em] transition-colors ${
                    active
                      ? "text-[var(--lk-ivory)]"
                      : "text-[var(--lk-ivory)]/55 group-hover:text-[var(--lk-ivory)]/90"
                  }`}
                >
                  {ch.num}
                </span>
              </button>
            );
          })}
        </nav>
      )}
    </>
  );
}
