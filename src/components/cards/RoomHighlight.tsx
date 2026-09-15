import { Card } from "@/components/ui/Card";
import { media, roomHighlight } from "@/data/event";
import { cn } from "@/lib/utils";

export function RoomHighlight({ className }: { className?: string }) {
  return (
    <Card className={cn("relative min-h-[280px]", className)}>
      {/* eslint-disable-next-line @next/next/no-img-element -- next/image's optimizer stalls on this asset in dev; plain img renders reliably */}
      <img
        src={media.images.venueInterior}
        alt={roomHighlight.title}
        className="absolute inset-0 h-full w-full object-cover"
      />
      <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/30 to-black/25" />

      <div className="relative z-10 flex h-full flex-col justify-between p-6 sm:p-7">
        <div>
          <h3 className="font-display text-4xl font-black text-white sm:text-5xl">
            {roomHighlight.title}
          </h3>
          <p className="mt-1 text-sm text-white/85">{roomHighlight.subtitle}</p>
        </div>
        <p className="text-sm leading-snug text-white/90">{roomHighlight.text}</p>
      </div>
    </Card>
  );
}
