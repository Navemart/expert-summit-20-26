"use client";

import { useState } from "react";
import { Card, CardEyebrow } from "@/components/ui/Card";
import { experiences, experiencesMeta, restaurant } from "@/data/event";
import { linkify } from "@/lib/linkify";
import { cn } from "@/lib/utils";

const ringColors = [
  "var(--brand-primary)",
  "var(--brand-secondary)",
  "var(--accent)",
  "var(--brand-primary)",
  "var(--brand-secondary)",
];

export function FiveExperiences({ className }: { className?: string }) {
  const [active, setActive] = useState<number | null>(null);

  return (
    <Card className={cn("p-6 sm:p-7", className)}>
      <CardEyebrow>מסלול היום</CardEyebrow>
      <h2 className="mt-2 font-display text-xl font-black sm:text-2xl">
        {experiencesMeta.titleLines.join(" ")}
      </h2>

      <div className="mt-6 flex flex-1 items-center gap-4 overflow-x-auto pb-1 md:grid md:grid-cols-5 md:gap-2 md:overflow-visible md:pb-0">
        {experiences.map((exp, i) => {
          const isActive = active === i;
          return (
            <div
              key={exp.number}
              role="button"
              tabIndex={0}
              onMouseEnter={() => setActive(i)}
              onFocus={() => setActive(i)}
              onMouseLeave={() => setActive(null)}
              onBlur={() => setActive(null)}
              onClick={() => setActive(isActive ? null : i)}
              onKeyDown={(e) => {
                if (e.key === "Enter" || e.key === " ") {
                  e.preventDefault();
                  setActive(isActive ? null : i);
                }
              }}
              className="flex w-[104px] shrink-0 flex-col items-center gap-2 text-center md:w-full md:min-w-0"
            >
              <span
                className={cn(
                  "flex h-20 w-20 shrink-0 items-center justify-center rounded-full border transition-all duration-300",
                  isActive ? "scale-105 border-transparent" : "border-[var(--border)]"
                )}
                style={{
                  color: isActive ? "white" : "var(--foreground)",
                  backgroundColor: isActive ? ringColors[i] : "white",
                }}
              >
                <span className="font-display text-xl font-black">
                  {exp.number}
                </span>
              </span>
              <span className="text-sm font-medium">
                {linkify(exp.title, [
                  { match: restaurant.name, url: restaurant.url },
                ])}
              </span>
              <span
                className={cn(
                  "text-xs text-muted transition-opacity duration-300",
                  isActive ? "opacity-100" : "opacity-0"
                )}
              >
                {exp.description}
              </span>
            </div>
          );
        })}
      </div>
    </Card>
  );
}
