"use client";

import { useState } from "react";
import { Check, X } from "lucide-react";
import { AnimatePresence, motion } from "framer-motion";
import { Card, CardEyebrow } from "@/components/ui/Card";
import { whoFor } from "@/data/event";
import { cn } from "@/lib/utils";

export function WhoFor({ className }: { className?: string }) {
  const [fits, setFits] = useState(true);
  const list = fits ? whoFor.fits : whoFor.notFits;

  return (
    <Card className={cn("p-6 sm:p-7", className)}>
      <CardEyebrow>למי האירוע מתאים</CardEyebrow>

      <div className="mt-4 grid grid-cols-2 rounded-full border border-[var(--border)] p-1">
        <button
          onClick={() => setFits(true)}
          className={cn(
            "rounded-full px-3 py-2.5 text-sm font-medium transition-colors",
            fits ? "bg-foreground text-background" : "text-foreground/70 hover:bg-black/[0.04]"
          )}
        >
          מתאים לי
        </button>
        <button
          onClick={() => setFits(false)}
          className={cn(
            "rounded-full px-3 py-2.5 text-sm font-medium transition-colors",
            !fits ? "bg-foreground text-background" : "text-foreground/70 hover:bg-black/[0.04]"
          )}
        >
          לא מתאים לי
        </button>
      </div>

      <AnimatePresence mode="wait">
        <motion.ul
          key={fits ? "fits" : "not"}
          initial={{ opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -8 }}
          transition={{ duration: 0.25 }}
          className="mt-5 flex flex-1 flex-col gap-2.5"
        >
          {list.map((item) => (
            <li key={item} className="flex items-start gap-2.5 text-base">
              {fits ? (
                <Check className="mt-0.5 h-5 w-5 shrink-0 text-accent" />
              ) : (
                <X className="mt-0.5 h-5 w-5 shrink-0 text-foreground/35" />
              )}
              <span>{item}</span>
            </li>
          ))}
        </motion.ul>
      </AnimatePresence>
    </Card>
  );
}
