import { Card } from "@/components/ui/Card";
import { media, wideExperience } from "@/data/event";
import { cn } from "@/lib/utils";

export function WideExperienceImage({ className }: { className?: string }) {
  return (
    <Card className={cn("relative min-h-[300px]", className)}>
      {/* eslint-disable-next-line @next/next/no-img-element -- next/image's optimizer can stall on local assets in dev; plain img renders reliably */}
      <img
        src={media.images.experienceWide}
        alt={wideExperience.title}
        className="absolute inset-0 h-full w-full object-cover"
      />
      <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-black/10" />

      <div className="relative z-10 flex h-full flex-col justify-end p-6 sm:p-8">
        <h3 className="font-display text-2xl font-black leading-tight text-white sm:text-3xl">
          {wideExperience.title}
        </h3>
        <p className="mt-2 max-w-md text-sm leading-snug text-white/85 sm:text-base">
          {wideExperience.description}
        </p>
      </div>
    </Card>
  );
}
