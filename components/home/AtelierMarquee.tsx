"use client";

import { useState } from "react";
import { Pause, Play } from "lucide-react";

const PILLARS = [
  "Double-Faced Virgin Wool",
  "Grade-A Mongolian Cashmere",
  "Natural Horn & Corozo",
  "Floating Horsehair Canvas",
  "Small-Batch Atelier Runs",
  "Mumbai · New Delhi · Bengaluru",
];

function MarqueeSequence({ hidden = false }: { hidden?: boolean }) {
  return (
    <div
      aria-hidden={hidden || undefined}
      className="flex shrink-0 items-center gap-10 pr-10"
    >
      {PILLARS.map((label) => (
        <span
          key={label}
          className="inline-flex shrink-0 items-center gap-10 whitespace-nowrap text-[11px] font-medium uppercase tracking-[0.24em]"
        >
          <span>{label}</span>
          <span
            aria-hidden="true"
            className="h-1 w-1 rotate-45 bg-[var(--lk-ivory)]/55"
          />
        </span>
      ))}
    </div>
  );
}

export function AtelierMarquee() {
  const [paused, setPaused] = useState(false);

  return (
    <div className="on-dark relative z-20 flex items-center border-y border-[var(--lk-ivory)]/15 bg-[#181412]/72 text-[var(--lk-ivory)]/90 backdrop-blur-md">
      <div className="relative flex-1 overflow-hidden py-3.5">
        <div
          data-paused={paused ? "true" : undefined}
          className="lk-marquee-track flex w-max"
        >
          <MarqueeSequence />
          <MarqueeSequence hidden />
        </div>
      </div>

      <button
        type="button"
        onClick={() => setPaused((p) => !p)}
        aria-label={paused ? "Resume atelier ticker" : "Pause atelier ticker"}
        className="inline-flex h-10 w-11 shrink-0 items-center justify-center border-l border-[var(--lk-ivory)]/15 text-[var(--lk-ivory)]/80 transition-colors hover:bg-[var(--lk-ivory)]/10 hover:text-[var(--lk-ivory)]"
      >
        {paused ? (
          <Play className="h-3.5 w-3.5" aria-hidden="true" />
        ) : (
          <Pause className="h-3.5 w-3.5" aria-hidden="true" />
        )}
      </button>
    </div>
  );
}
