"use client";

import { useEffect, useState } from "react";
import { ChevronDown, X } from "lucide-react";
import { AnimatePresence, motion } from "framer-motion";
import { faq, restaurant } from "@/data/event";
import { linkify } from "@/lib/linkify";
import { cn } from "@/lib/utils";

export const OPEN_FAQ_EVENT = "open-faq";

export function openFaqModal() {
  window.dispatchEvent(new Event(OPEN_FAQ_EVENT));
}

export function FaqModal() {
  const [open, setOpen] = useState(false);
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  useEffect(() => {
    const handler = () => setOpen(true);
    window.addEventListener(OPEN_FAQ_EVENT, handler);
    return () => window.removeEventListener(OPEN_FAQ_EVENT, handler);
  }, []);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(false);
    };
    document.addEventListener("keydown", onKey);
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
    };
  }, [open]);

  return (
    <AnimatePresence>
      {open && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center p-4">
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setOpen(false)}
            className="absolute inset-0 bg-black/60 backdrop-blur-sm"
          />
          <motion.div
            initial={{ opacity: 0, y: 16, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 16, scale: 0.98 }}
            transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
            className="relative flex max-h-[85vh] w-full max-w-lg flex-col overflow-hidden rounded-[24px] border border-[var(--border)] bg-[var(--background)] shadow-xl"
            role="dialog"
            aria-modal="true"
            aria-label="שאלות נפוצות"
          >
            <div className="flex items-center justify-between border-b border-[var(--border)] p-5">
              <h2 className="font-display text-xl font-black">שאלות נפוצות</h2>
              <button
                onClick={() => setOpen(false)}
                aria-label="סגירה"
                className="flex h-9 w-9 items-center justify-center rounded-full border border-[var(--border)] hover:bg-black/[0.04]"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <div className="overflow-y-auto p-2 sm:p-3">
              {faq.map((item, i) => {
                const isOpen = openIndex === i;
                return (
                  <div key={item.question}>
                    <button
                      onClick={() => setOpenIndex(isOpen ? null : i)}
                      aria-expanded={isOpen}
                      className={cn(
                        "flex w-full items-center justify-between gap-4 rounded-xl px-3 py-3.5 text-start transition-colors",
                        isOpen ? "bg-black/[0.03]" : "hover:bg-black/[0.03]"
                      )}
                    >
                      <span
                        className={cn(
                          "text-base",
                          isOpen ? "font-semibold" : "font-medium"
                        )}
                      >
                        {item.question}
                      </span>
                      <ChevronDown
                        className={cn(
                          "h-4 w-4 shrink-0 text-muted transition-transform duration-300",
                          isOpen && "rotate-180 text-brand-primary"
                        )}
                      />
                    </button>
                    <AnimatePresence initial={false}>
                      {isOpen && (
                        <motion.div
                          initial={{ height: 0, opacity: 0 }}
                          animate={{ height: "auto", opacity: 1 }}
                          exit={{ height: 0, opacity: 0 }}
                          transition={{ duration: 0.2 }}
                          className="overflow-hidden"
                        >
                          <p className="px-3 pb-4 text-sm leading-relaxed text-foreground/70">
                            {linkify(item.answer, [
                              { match: restaurant.name, url: restaurant.url },
                            ])}
                          </p>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </div>
                );
              })}
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
