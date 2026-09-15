import { Card, CardEyebrow } from "@/components/ui/Card";
import { cn } from "@/lib/utils";

export function TeamActivity({ className }: { className?: string }) {
  return (
    <Card className={cn("relative min-h-[380px] overflow-hidden", className)}>
      <div className="absolute inset-0">
        <iframe
          src="https://giphy.com/embed/pWO49XP9L7TxbgQVib"
          title="פעילות גיבוש"
          className="h-full w-full scale-125"
          style={{ border: 0, pointerEvents: "none" }}
          allowFullScreen
        />
      </div>
      <div className="absolute inset-0 bg-black/50" />

      <div className="relative z-10 flex h-full flex-col justify-end p-6 sm:p-8">
        <CardEyebrow className="!text-white/60">16:30 · פעילות גיבוש</CardEyebrow>
        <h3 className="mt-2 font-display text-3xl font-black text-white sm:text-4xl">
          זה נשאר בהפתעה.
        </h3>
        <p className="mt-2 text-base text-white/80">רק תישארו איתנו עד הסוף.</p>
      </div>
    </Card>
  );
}
