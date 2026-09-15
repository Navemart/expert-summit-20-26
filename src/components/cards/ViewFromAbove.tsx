import { Card, CardEyebrow } from "@/components/ui/Card";
import { LTR } from "@/components/ui/LTR";
import { Reveal } from "@/components/ui/Reveal";
import { venue } from "@/data/event";
import { cn } from "@/lib/utils";

export function ViewFromAbove({ className }: { className?: string }) {
  return (
    <Card className={cn("min-h-[320px]", className)}>
      <div
        className="relative flex h-full flex-col justify-between overflow-hidden p-6"
        style={{
          background:
            "linear-gradient(180deg, #dfe9f7 0%, #eef3fb 45%, var(--background) 100%)",
        }}
      >
        {/* animated sky drift */}
        <div
          className="pointer-events-none absolute inset-0 opacity-70 motion-safe:animate-[drift_18s_linear_infinite]"
          style={{
            backgroundImage:
              "radial-gradient(circle at 20% 20%, rgba(255,255,255,0.9), transparent 40%), radial-gradient(circle at 80% 10%, rgba(255,255,255,0.7), transparent 35%)",
          }}
        />
        {/* skyline silhouette */}
        <svg
          className="pointer-events-none absolute inset-x-0 bottom-0 h-24 w-full text-[var(--foreground)]/10"
          viewBox="0 0 400 100"
          preserveAspectRatio="none"
          fill="currentColor"
          aria-hidden="true"
        >
          <rect x="10" y="40" width="18" height="60" />
          <rect x="35" y="20" width="14" height="80" />
          <rect x="55" y="55" width="20" height="45" />
          <rect x="82" y="10" width="16" height="90" />
          <rect x="105" y="35" width="22" height="65" />
          <rect x="135" y="50" width="14" height="50" />
          <rect x="155" y="0" width="18" height="100" />
          <rect x="180" y="30" width="20" height="70" />
        </svg>

        <Reveal className="relative z-10">
          <CardEyebrow tech>THE VIEW FROM ABOVE</CardEyebrow>
          <p className="mt-2 text-base text-foreground/70">
            {venue.name}
            <br />
            {venue.city} · {venue.floorLabel}
          </p>
        </Reveal>

        <Reveal delay={0.1} className="relative z-10 my-6 text-center">
          <LTR
            as="div"
            className="font-display text-[130px] font-black leading-none text-foreground"
          >
            {venue.floor}
          </LTR>
        </Reveal>

        <Reveal delay={0.15} className="relative z-10">
          <p className="text-base font-medium text-foreground/70">
            גובה שעוזר לקבל פרספקטיבה.
          </p>
        </Reveal>
      </div>
    </Card>
  );
}
