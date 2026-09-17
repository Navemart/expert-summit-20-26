import { Card, CardEyebrow } from "@/components/ui/Card";
import { guest, media } from "@/data/event";
import { cn } from "@/lib/utils";

export function SpecialGuest({ className }: { className?: string }) {
  return (
    <Card className={cn("p-6 sm:p-8", className)}>
      <div className="flex flex-col gap-6 sm:flex-row sm:items-start">
        {/* eslint-disable-next-line @next/next/no-img-element -- next/image's optimizer can stall on local assets in dev; plain img renders reliably */}
        <img
          src={media.images.guestPhoto}
          alt={guest.name}
          className="h-28 w-28 shrink-0 rounded-2xl border border-[var(--border)] object-cover sm:h-32 sm:w-32"
        />

        <div className="flex flex-1 flex-col">
          <CardEyebrow>{guest.label}</CardEyebrow>
          <h3 className="mt-1 font-display text-xl font-black">{guest.name}</h3>
          <p className="mt-0.5 text-sm leading-snug text-foreground/70">
            {guest.role}
          </p>

          <h4 className="mt-5 font-display text-2xl font-black leading-tight sm:text-3xl">
            {guest.talkTitle}
          </h4>

          <div className="mt-3 flex flex-col gap-2">
            {guest.workshopBlurb.map((line) => (
              <p key={line} className="text-base leading-snug text-foreground/80">
                {line}
              </p>
            ))}
          </div>

          <p className="mt-4 rounded-xl border border-brand-primary/25 bg-brand-primary/[0.06] px-4 py-3 text-base font-semibold leading-snug text-brand-primary">
            {guest.closingLine}
          </p>
        </div>
      </div>
    </Card>
  );
}
