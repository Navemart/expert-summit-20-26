import { User } from "lucide-react";
import { Card, CardEyebrow } from "@/components/ui/Card";
import { guest } from "@/data/event";
import { cn } from "@/lib/utils";

export function SpecialGuest({ className }: { className?: string }) {
  return (
    <Card className={cn("p-6 sm:p-7", className)}>
      <CardEyebrow>{guest.label}</CardEyebrow>

      <div className="mt-4 flex items-center gap-4">
        <div className="flex h-16 w-16 shrink-0 items-center justify-center overflow-hidden rounded-full border border-[var(--border)] bg-foreground/5">
          <User className="h-7 w-7 text-foreground/40" />
        </div>
        <div>
          <h3 className="font-display text-xl font-black">{guest.teaser}</h3>
        </div>
      </div>

      <div className="mt-6 flex flex-1 flex-col gap-2">
        {guest.workshopBlurb.map((line) => (
          <p key={line} className="text-base leading-snug text-foreground/80">
            {line}
          </p>
        ))}
      </div>
    </Card>
  );
}
