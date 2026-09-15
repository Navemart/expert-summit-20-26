"use client";

import { useState } from "react";
import { Check } from "lucide-react";
import { AnimatePresence, motion } from "framer-motion";
import { Card, CardEyebrow } from "@/components/ui/Card";
import { LTR } from "@/components/ui/LTR";
import { eventDate, pricing, pricingIncludes, pricingNote, whatsapp } from "@/data/event";
import { cn } from "@/lib/utils";

export function Pricing({ className }: { className?: string }) {
  const [tierId, setTierId] = useState<(typeof pricing)[number]["id"]>(
    pricing[0].id
  );
  const tier = pricing.find((t) => t.id === tierId)!;

  return (
    <Card className={cn("p-6 sm:p-7", className)}>
      <CardEyebrow>מחיר</CardEyebrow>

      <div className="mt-4 grid grid-cols-2 rounded-full border border-[var(--border)] p-1">
        {pricing.map((t) => (
          <button
            key={t.id}
            onClick={() => setTierId(t.id)}
            className={cn(
              "rounded-full px-3 py-2.5 text-sm font-medium transition-colors",
              tierId === t.id
                ? "bg-foreground text-background"
                : "text-foreground/70 hover:bg-black/[0.04]"
            )}
          >
            {t.label}
          </button>
        ))}
      </div>

      <AnimatePresence mode="wait">
        <motion.div
          key={tier.id}
          initial={{ opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -8 }}
          transition={{ duration: 0.25 }}
          className="mt-5"
        >
          <LTR as="div" className="font-display text-6xl font-black">
            {tier.price}
          </LTR>
          <p className="mt-2 text-sm text-foreground/70">{tier.note}</p>
        </motion.div>
      </AnimatePresence>

      <ul className="mt-5 flex flex-1 flex-col gap-2">
        {pricingIncludes.map((item) => (
          <li key={item} className="flex items-center gap-2.5 text-base">
            <Check className="h-5 w-5 shrink-0 text-accent" />
            {item}
          </li>
        ))}
      </ul>

      <p className="mt-4 text-xs text-muted">{pricingNote}</p>
      <p className="mt-1 text-xs text-muted">
        אישור השתתפות עד <LTR>{eventDate.rsvpDeadline}</LTR>
      </p>

      <a
        href={whatsapp.link}
        target="_blank"
        rel="noopener noreferrer"
        className="mt-5 flex h-[46px] items-center justify-center rounded-full bg-foreground text-sm font-medium text-background transition-transform hover:scale-[1.02] active:scale-[0.98]"
      >
        בדיקת מקום ב־WhatsApp
      </a>
    </Card>
  );
}
