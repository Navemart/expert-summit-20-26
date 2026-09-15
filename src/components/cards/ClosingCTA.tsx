import { Reveal } from "@/components/ui/Reveal";
import { Card } from "@/components/ui/Card";
import { LTR } from "@/components/ui/LTR";
import { closing, eventDate, nave, whatsapp } from "@/data/event";
import { cn } from "@/lib/utils";

export function ClosingCTA({ className }: { className?: string }) {
  return (
    <Card dark className={cn("p-7 sm:p-9", className)}>
      <Reveal>
        <p className="text-sm font-semibold text-white/80">{closing.eyebrow}</p>
      </Reveal>
      <Reveal delay={0.06}>
        <h2 className="mt-4 font-display text-2xl font-black leading-[1.2] text-white sm:text-3xl">
          {closing.titleLines.map((line) => (
            <span key={line} className="block">
              {line}
            </span>
          ))}
        </h2>
      </Reveal>
      <Reveal delay={0.12}>
        <a
          href={whatsapp.link}
          target="_blank"
          rel="noopener noreferrer"
          className="mt-6 inline-flex h-14 items-center justify-center rounded-full bg-white px-8 text-base font-medium text-foreground transition-transform hover:scale-[1.03] active:scale-[0.98]"
        >
          בדיקת מקום ב־WhatsApp
        </a>
      </Reveal>

      <Reveal delay={0.16}>
        <div className="mt-5 flex items-center justify-between border-t border-white/15 pt-5">
          <p className="text-sm text-white/60">
            אישור השתתפות עד <LTR>{eventDate.rsvpDeadline}</LTR>
          </p>
          <p
            className="font-display text-xl font-black italic text-white/70"
            style={{ transform: "rotate(-2deg)" }}
          >
            {nave.signatureText}
          </p>
        </div>
      </Reveal>

      <Reveal delay={0.1}>
        <p className="mt-5 font-display text-lg font-black leading-tight text-white/90 sm:text-xl">
          {closing.rightLines.join(" ")}
        </p>
      </Reveal>
    </Card>
  );
}
