"use client";

import { ArrowLeft } from "lucide-react";
import { Card } from "@/components/ui/Card";
import { ChromaticText } from "@/components/ui/ChromaticText";
import { LTR } from "@/components/ui/LTR";
import { Reveal } from "@/components/ui/Reveal";
import { eventDate, heroBadges, site, venue } from "@/data/event";
import { cn } from "@/lib/utils";

function scrollToSchedule() {
  document.getElementById("schedule")?.scrollIntoView({ behavior: "smooth" });
}

export function Hero({ className }: { className?: string }) {
  return (
    <Card className={cn("justify-between p-7 sm:p-10 md:p-12 lg:p-14", className)}>
      <Reveal>
        <div className="font-mono text-base text-foreground/75 sm:text-lg">
          <LTR>{eventDate.displayShort}</LTR> · {venue.name} · {venue.city}
        </div>
      </Reveal>

      <div className="mt-6 mb-4 md:mt-8 md:mb-5">
        <Reveal delay={0.05}>
          <h1 className="font-display text-[17vw] font-black uppercase leading-[0.85] tracking-tight sm:text-[11vw] md:text-[7.5vw] lg:text-[118px]">
            <ChromaticText text="Expert" as="span" className="block" />
            <ChromaticText text="Summit" as="span" className="block" />
          </h1>
        </Reveal>

        <Reveal delay={0.12}>
          <LTR as="span" className="mt-2 block md:mt-3">
            <ChromaticText
              text="20·26"
              as="span"
              className="font-light leading-[0.7] text-[26vw] sm:text-[15vw] md:text-[10vw] lg:text-[168px]"
              style={{
                fontFamily: "Didot, 'Bodoni MT', 'Times New Roman', Georgia, serif",
              }}
            />
          </LTR>
        </Reveal>
      </div>

      <Reveal delay={0.18}>
        <p className="max-w-xl text-2xl font-medium leading-snug text-foreground/90 sm:text-3xl">
          {site.tagline}
        </p>
      </Reveal>

      <Reveal delay={0.24}>
        <button
          onClick={scrollToSchedule}
          className="group mt-8 inline-flex h-[52px] items-center gap-2 rounded-full bg-foreground px-7 text-base font-medium text-background transition-transform hover:scale-[1.03] active:scale-[0.98]"
        >
          לכל הפרטים
          <ArrowLeft className="h-4 w-4 transition-transform group-hover:-translate-x-1" />
        </button>
      </Reveal>

      <Reveal delay={0.3}>
        <div className="mt-10 flex flex-wrap gap-3 border-t border-[var(--border)] pt-6">
          {heroBadges.map((b) => (
            <span
              key={b.label}
              className="rounded-full border border-[var(--border)] bg-white/70 px-5 py-2.5 text-base font-medium text-foreground/85"
            >
              {b.label}
            </span>
          ))}
        </div>
      </Reveal>
    </Card>
  );
}
