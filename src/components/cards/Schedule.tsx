"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { Card, CardEyebrow } from "@/components/ui/Card";
import { LTR } from "@/components/ui/LTR";
import { restaurant, schedule, scheduleMeta } from "@/data/event";
import { linkify } from "@/lib/linkify";
import { cn } from "@/lib/utils";

export function Schedule({ className }: { className?: string }) {
  const [activeId, setActiveId] = useState<(typeof schedule)[number]["id"]>(
    schedule[0].id
  );
  const active = schedule.find((b) => b.id === activeId)!;

  return (
    <Card as="section" className={cn("p-6 sm:p-8", className)}>
      <div id="schedule" className="-mt-24 pt-24" />
      <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <CardEyebrow>הלו&quot;ז</CardEyebrow>
          <h2 className="mt-1.5 font-display text-2xl font-black sm:text-3xl">
            {scheduleMeta.title}
          </h2>
        </div>
        <p className="font-mono text-sm text-muted">
          <LTR>{scheduleMeta.subtitle}</LTR>
        </p>
      </div>

      <div className="mt-5 flex gap-2 overflow-x-auto" role="tablist">
        {schedule.map((block) => (
          <button
            key={block.id}
            role="tab"
            aria-selected={activeId === block.id}
            onClick={() => setActiveId(block.id)}
            className={cn(
              "shrink-0 rounded-full px-4 py-2 text-sm font-medium transition-colors",
              activeId === block.id
                ? "bg-foreground text-background"
                : "border border-[var(--border)] text-foreground/70 hover:bg-black/[0.04]"
            )}
          >
            {block.label}
          </button>
        ))}
      </div>

      <motion.div layout transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}>
        <motion.div
          key={activeId}
          initial={{ opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
          className="mt-5 divide-y divide-[var(--border)] border-t border-[var(--border)]"
        >
          {active.items.map((item) => (
            <div
              key={item.time}
              className="grid grid-cols-[6.5rem_1fr] items-baseline gap-3 py-3.5 sm:grid-cols-[8rem_1fr] sm:gap-6"
            >
              <LTR
                as="div"
                className="font-mono text-sm text-brand-primary sm:text-base"
              >
                {item.time}
              </LTR>
              <p className="text-base font-medium leading-snug text-foreground">
                {linkify(item.title, [
                  { match: restaurant.name, url: restaurant.url },
                ])}
              </p>
            </div>
          ))}
        </motion.div>
      </motion.div>
    </Card>
  );
}
