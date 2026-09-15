import { Check } from "lucide-react";
import { Card } from "@/components/ui/Card";
import { beforeYouArrive } from "@/data/event";
import { cn } from "@/lib/utils";

export function CommunityAndArrival({ className }: { className?: string }) {
  return (
    <Card className={cn("overflow-hidden", className)}>
      <div className="relative h-32 shrink-0 overflow-hidden">
        <iframe
          src="https://giphy.com/embed/54XYHH34jtFEQAx01t"
          title="הוראות בטיחות"
          className="absolute inset-0 h-full w-full scale-[2.4]"
          style={{ border: 0, pointerEvents: "none" }}
          allowFullScreen
        />
      </div>
      <div className="flex flex-1 flex-col p-5 sm:p-6">
        <h3 className="font-display text-2xl font-black leading-tight">
          {beforeYouArrive.title}
        </h3>
        <ul className="mt-3 flex flex-1 flex-col gap-1.5">
          {beforeYouArrive.items.map((item) => (
            <li key={item} className="flex items-start gap-2 text-sm leading-snug">
              <Check className="mt-0.5 h-4 w-4 shrink-0 text-accent" />
              <span>{item}</span>
            </li>
          ))}
        </ul>
      </div>
    </Card>
  );
}
