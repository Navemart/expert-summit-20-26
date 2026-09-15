import { Card, CardEyebrow } from "@/components/ui/Card";
import { media, restaurant, venueCardSimple } from "@/data/event";
import { cn } from "@/lib/utils";

export function VenueCard({ className }: { className?: string }) {
  return (
    <Card className={cn("relative min-h-[300px]", className)}>
      {/* eslint-disable-next-line @next/next/no-img-element -- next/image's optimizer can stall on local assets in dev; plain img renders reliably */}
      <img
        src={media.images.whiskeyBar}
        alt={venueCardSimple.name}
        className="absolute inset-0 h-full w-full object-cover"
      />
      <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/45 to-black/15" />

      <div className="relative z-10 flex h-full flex-col justify-end p-6 sm:p-7">
        <CardEyebrow className="!text-white/60">{venueCardSimple.name}</CardEyebrow>
        <h3 className="mt-1.5 font-display text-2xl font-black text-white sm:text-3xl">
          {venueCardSimple.title}
        </h3>
        <p className="mt-0.5 text-sm text-white/85">{venueCardSimple.details}</p>
        <a
          href={restaurant.url}
          target="_blank"
          rel="noopener noreferrer"
          className="mt-3 inline-flex w-fit items-center gap-1.5 rounded-full bg-white/10 px-3.5 py-1.5 text-xs font-medium text-white underline decoration-1 underline-offset-2 backdrop-blur-sm transition-colors hover:bg-white/20"
        >
          לאתר ולתפריט
        </a>
      </div>
    </Card>
  );
}
