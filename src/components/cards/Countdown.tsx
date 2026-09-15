"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Play, X } from "lucide-react";
import { Card, CardEyebrow } from "@/components/ui/Card";
import { LTR } from "@/components/ui/LTR";
import { useCountdown } from "@/lib/hooks";
import { eventDate, media, nave } from "@/data/event";
import { cn, pad2 } from "@/lib/utils";

const units: { key: "days" | "hours" | "minutes" | "seconds"; label: string }[] = [
  { key: "days", label: "ימים" },
  { key: "hours", label: "שעות" },
  { key: "minutes", label: "דקות" },
  { key: "seconds", label: "שניות" },
];

export function Countdown({ className }: { className?: string }) {
  const timeLeft = useCountdown(eventDate.iso);
  const [showOverlay, setShowOverlay] = useState(false);

  return (
    <Card className={cn("relative p-6 sm:p-7", className)}>
      <CardEyebrow>הספירה לאחור</CardEyebrow>
      <h3 className="mt-1.5 font-display text-lg font-black">
        הזמן רץ כשמתרגשים...
      </h3>

      {timeLeft.done ? (
        <div className="flex flex-1 items-center justify-center py-6">
          <p className="font-display text-2xl font-black sm:text-3xl">
            נפגשים בקומה 61
          </p>
        </div>
      ) : (
        <div className="mt-4 grid grid-cols-4 gap-1.5">
          {units.map((u) => (
            <div
              key={u.key}
              className="flex flex-col items-center rounded-xl border border-[var(--border)] bg-white/60 py-3.5"
            >
              <LTR
                as="div"
                className="font-display text-3xl font-black tabular-nums sm:text-4xl"
              >
                <AnimatePresence mode="popLayout">
                  <motion.span
                    key={timeLeft[u.key]}
                    initial={{ y: -6, opacity: 0 }}
                    animate={{ y: 0, opacity: 1 }}
                    exit={{ y: 6, opacity: 0 }}
                    transition={{ duration: 0.25 }}
                    className="inline-block"
                  >
                    {pad2(timeLeft[u.key])}
                  </motion.span>
                </AnimatePresence>
              </LTR>
              <span className="mt-1 font-mono text-xs text-muted">
                {u.label}
              </span>
            </div>
          ))}
        </div>
      )}

      <button
        onClick={() => setShowOverlay(true)}
        className="mt-4 flex w-full items-center gap-3 rounded-xl border border-[var(--border)] bg-white/50 p-2.5 text-start transition-colors hover:bg-white/80"
      >
        <span
          className="relative flex h-12 w-12 shrink-0 items-center justify-center overflow-hidden rounded-lg"
          style={{
            background:
              "linear-gradient(155deg, color-mix(in srgb, var(--brand-primary) 55%, #14131f) 0%, #171522 100%)",
          }}
        >
          <Play className="h-4 w-4 text-white" fill="currentColor" />
        </span>
        <span className="min-w-0 flex-1">
          <span className="block truncate text-sm font-semibold">
            {nave.videoIntro.title}
          </span>
          <span className="block truncate font-mono text-xs text-muted">
            <LTR>{nave.videoIntro.subtitle}</LTR>
          </span>
        </span>
      </button>

      <AnimatePresence>
        {showOverlay && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="absolute inset-0 z-20 flex items-center justify-center rounded-[24px] bg-black p-3"
          >
            <button
              onClick={() => setShowOverlay(false)}
              aria-label="סגירה"
              className="absolute end-4 top-4 z-10 flex h-8 w-8 items-center justify-center rounded-full bg-white/10 text-white hover:bg-white/20"
            >
              <X className="h-4 w-4" />
            </button>
            <video
              src={media.videos.naveIntro}
              controls
              autoPlay
              playsInline
              className="h-full w-full rounded-2xl object-contain"
            />
          </motion.div>
        )}
      </AnimatePresence>
    </Card>
  );
}
