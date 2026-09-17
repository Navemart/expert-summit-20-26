import { Card, CardEyebrow } from "@/components/ui/Card";
import { guest, media } from "@/data/event";
import { cn } from "@/lib/utils";

export function SpecialGuest({ className }: { className?: string }) {
  return (
    <Card className={cn("p-6 sm:p-7", className)}>
      <CardEyebrow>{guest.label}</CardEyebrow>

      <div className="mt-4 flex items-center gap-4">
        {/* eslint-disable-next-line @next/next/no-img-element -- next/image's optimizer can stall on local assets in dev; plain img renders reliably */}
        <img
          src={media.images.guestPhoto}
          alt={guest.name}
          className="h-16 w-16 shrink-0 rounded-full border border-[var(--border)] object-cover"
        />
        <div>
          <h3 className="font-display text-xl font-black">{guest.name}</h3>
          <p className="mt-0.5 text-sm leading-snug text-foreground/70">
            {guest.role}
          </p>
        </div>
      </div>

      <div className="mt-6 flex flex-1 flex-col gap-2">
        <h4 className="font-display text-lg font-black leading-tight">
          {guest.talkTitle}
        </h4>
        {guest.workshopBlurb.map((line) => (
          <p key={line} className="text-base leading-snug text-foreground/80">
            {line}
          </p>
        ))}
        <p className="mt-2 rounded-xl border border-brand-primary/25 bg-brand-primary/[0.06] px-3.5 py-2.5 text-sm font-semibold leading-snug text-brand-primary">
          {guest.closingLine}
        </p>
      </div>
    </Card>
  );
}
