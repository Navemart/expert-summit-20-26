"use client";

import { useState } from "react";
import { Card, CardEyebrow } from "@/components/ui/Card";
import { workshops, workshopsMeta } from "@/data/event";
import { cn } from "@/lib/utils";

export function Workshops({ className }: { className?: string }) {
  const [activeIndex, setActiveIndex] = useState(0);

  return (
    <Card className={cn("p-6 sm:p-7", className)}>
      <CardEyebrow>הסדנאות</CardEyebrow>
      <h2 className="mt-2 font-display text-2xl font-black leading-tight">
        {workshopsMeta.titleLines.map((line) => (
          <span key={line} className="block">
            {line}
          </span>
        ))}
      </h2>

      <div className="mt-6 flex flex-1 flex-col gap-3">
        {workshops.map((w, i) => {
          const isActive = i === activeIndex;
          return (
            <button
              key={w.number}
              onMouseEnter={() => setActiveIndex(i)}
              onFocus={() => setActiveIndex(i)}
              onClick={() => setActiveIndex(i)}
              className={cn(
                "flex flex-1 flex-col rounded-2xl border p-4 text-start transition-colors duration-300 sm:p-5",
                isActive
                  ? "border-transparent bg-card-dark text-white"
                  : "border-[var(--border)] bg-white/50 text-foreground"
              )}
            >
              <span
                className={cn(
                  "font-mono text-xs",
                  isActive ? "text-white/50" : "text-muted"
                )}
              >
                סדנה {w.number}
              </span>
              <span className="mt-1.5 font-display text-base font-black sm:text-lg">
                {w.title}
              </span>
              <span
                className={cn(
                  "mt-2 text-sm leading-snug",
                  isActive ? "text-white/75" : "text-foreground/70"
                )}
              >
                {w.description}
              </span>
            </button>
          );
        })}
      </div>
    </Card>
  );
}
