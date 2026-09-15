import { Card } from "@/components/ui/Card";
import { media, verticalAtmosphere } from "@/data/event";
import { cn } from "@/lib/utils";

export function AtmosphereImage({ className }: { className?: string }) {
  return (
    <Card className={cn("relative min-h-[420px]", className)}>
      <div className="absolute inset-0 overflow-hidden">
        {/* eslint-disable-next-line @next/next/no-img-element -- next/image's optimizer can stall on local assets in dev; plain img renders reliably */}
        <img
          src={media.images.atmosphere}
          alt={verticalAtmosphere.titleLines.join(" ")}
          className="h-full w-full object-cover object-[50%_65%] animate-kenburns"
        />
      </div>
      <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/10 to-black/20" />

      <div className="relative z-10 flex h-full flex-col justify-between p-6 sm:p-7">
        <h3 className="font-display text-2xl font-black leading-tight text-white sm:text-3xl">
          {verticalAtmosphere.titleLines.map((line) => (
            <span key={line} className="block">
              {line}
            </span>
          ))}
        </h3>
        <div>
          <p className="font-mono text-xs text-white/70">
            {verticalAtmosphere.subtitle}
          </p>
          <p className="mt-2 text-sm leading-snug text-white/90">
            {verticalAtmosphere.caption}
          </p>
        </div>
      </div>
    </Card>
  );
}
