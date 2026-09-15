"use client";

import { useState } from "react";
import { Menu, X } from "lucide-react";
import { media, seats, site, whatsapp } from "@/data/event";
import { LTR } from "@/components/ui/LTR";
import { openFaqModal } from "@/components/FaqModal";

const dotColors = [
  "var(--brand-primary)",
  "var(--brand-secondary)",
  "var(--accent)",
];

function scrollToId(id: string) {
  document.getElementById(id)?.scrollIntoView({ behavior: "smooth", block: "start" });
}

export function Header() {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 border-b border-[var(--border)] bg-[var(--background)]/90 backdrop-blur-md">
      <div className="page-shell flex h-[80px] items-center justify-between md:h-[88px]">
        {/* Right side (RTL start): logo + event name + badge */}
        <div className="flex items-center gap-3">
          {/* eslint-disable-next-line @next/next/no-img-element -- next/image's optimizer can stall on local assets in dev; plain img renders reliably */}
          <img
            src={media.images.logoIcon}
            alt="Creative Expert"
            className="h-11 w-11 shrink-0 rounded-xl object-cover"
          />
          <span className="font-display text-lg font-black tracking-tight sm:text-xl">
            {site.name}
          </span>
          <span className="ms-1 hidden items-center rounded-full border border-muted bg-white px-3.5 py-1.5 text-sm font-semibold text-muted sm:inline-flex">
            נותרו <LTR className="mx-1">{seats.remaining}</LTR> מקומות
          </span>
        </div>

        {/* Left side (RTL end): nav links, brand dots, CTA */}
        <nav className="hidden items-center gap-1 lg:flex">
          <button
            onClick={() => scrollToId("schedule")}
            className="rounded-full px-4 py-2.5 text-lg text-foreground/80 transition-colors hover:bg-black/[0.04] hover:text-foreground"
          >
            פרטים
          </button>
          <button
            onClick={openFaqModal}
            className="rounded-full px-4 py-2.5 text-lg text-foreground/80 transition-colors hover:bg-black/[0.04] hover:text-foreground"
          >
            שאלות ותשובות
          </button>
          <div className="mx-2 flex items-center gap-1.5" aria-hidden="true">
            {dotColors.map((c) => (
              <span
                key={c}
                className="h-3 w-3 rounded-full"
                style={{ backgroundColor: c }}
              />
            ))}
          </div>
          <a
            href={whatsapp.link}
            target="_blank"
            rel="noopener noreferrer"
            className="flex h-12 items-center rounded-full bg-foreground px-6 text-base font-medium text-background transition-transform hover:scale-[1.03] active:scale-[0.98]"
          >
            בדיקת מקום
          </a>
        </nav>

        <button
          className="flex h-11 w-11 items-center justify-center rounded-full border border-[var(--border)] lg:hidden"
          aria-label={menuOpen ? "סגירת תפריט" : "פתיחת תפריט"}
          aria-expanded={menuOpen}
          onClick={() => setMenuOpen((v) => !v)}
        >
          {menuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </div>

      {menuOpen && (
        <div className="border-t border-[var(--border)] bg-[var(--background)] px-5 py-4 lg:hidden">
          <div className="flex flex-col gap-1">
            <button
              onClick={() => {
                scrollToId("schedule");
                setMenuOpen(false);
              }}
              className="rounded-xl px-3 py-3 text-start text-base hover:bg-black/[0.04]"
            >
              פרטים
            </button>
            <button
              onClick={() => {
                openFaqModal();
                setMenuOpen(false);
              }}
              className="rounded-xl px-3 py-3 text-start text-base hover:bg-black/[0.04]"
            >
              שאלות ותשובות
            </button>
            <a
              href={whatsapp.link}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-2 flex h-12 items-center justify-center rounded-full bg-foreground text-base font-medium text-background"
            >
              בדיקת מקום
            </a>
          </div>
        </div>
      )}
    </header>
  );
}
