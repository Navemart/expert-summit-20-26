import { Card, CardEyebrow } from "@/components/ui/Card";
import { Reveal } from "@/components/ui/Reveal";
import { LTR } from "@/components/ui/LTR";
import { seats, whatsapp } from "@/data/event";
import { cn } from "@/lib/utils";

export function SeatsStatus({ className }: { className?: string }) {
  const squares = Array.from({ length: seats.total }, (_, i) => i < seats.taken);

  return (
    <Card className={cn("p-6 sm:p-7", className)}>
      <div className="flex items-start justify-between gap-3">
        <div>
          <CardEyebrow>מצב המקומות</CardEyebrow>
          <h3 className="mt-2 font-display text-2xl font-black text-muted">
            נותרו <LTR>{seats.remaining}</LTR> מקומות
          </h3>
        </div>
        <a
          href={whatsapp.link}
          target="_blank"
          rel="noopener noreferrer"
          className="flex h-10 shrink-0 items-center rounded-full border border-[var(--border)] px-4 text-sm font-medium text-foreground transition-colors hover:bg-black/[0.04]"
        >
          בדיקת מקום
        </a>
      </div>

      <div className="mt-6 grid flex-1 grid-cols-5 content-center gap-2">
        {squares.map((taken, i) => (
          <Reveal key={i} delay={i * 0.015} y={6}>
            <div
              className={
                taken
                  ? "aspect-square w-full rounded-md bg-foreground"
                  : "aspect-square w-full rounded-md border border-dashed border-[var(--border)]"
              }
              aria-hidden="true"
            />
          </Reveal>
        ))}
      </div>

      <p className="mt-5 font-mono text-sm text-muted">
        <LTR>{seats.taken}</LTR> מתוך <LTR>{seats.total}</LTR> מקומות תפוסים
      </p>
    </Card>
  );
}
