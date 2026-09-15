import { Image as ImageIcon } from "lucide-react";
import { cn } from "@/lib/utils";

type PlaceholderProps = {
  label: string;
  className?: string;
  dark?: boolean;
  path?: string;
};

/**
 * Soft stand-in for a missing image/video asset — reads as "a future photo",
 * never a broken image icon or a wireframe. Swap the referenced file in
 * /public and the component that uses it will pick up the real image
 * automatically.
 */
export function Placeholder({ label, className, dark, path }: PlaceholderProps) {
  return (
    <div
      className={cn(
        "relative flex h-full w-full items-end overflow-hidden",
        className
      )}
      style={{
        backgroundImage: dark
          ? "linear-gradient(155deg, #2a2f3d 0%, #171a22 55%, #0d0e12 100%)"
          : "linear-gradient(155deg, #dfe4ee 0%, #eef1f6 55%, #f4f2ec 100%)",
      }}
      role="img"
      aria-label={label}
    >
      <div className="flex items-center gap-2 p-4 text-xs">
        <span
          className={cn(
            "flex h-7 w-7 shrink-0 items-center justify-center rounded-full",
            dark ? "bg-white/10" : "bg-black/[0.06]"
          )}
        >
          <ImageIcon
            className={cn("h-3.5 w-3.5", dark ? "text-white/50" : "text-foreground/40")}
            strokeWidth={1.75}
          />
        </span>
        <span className={cn("leading-tight", dark ? "text-white/45" : "text-foreground/40")}>
          {label}
        </span>
      </div>
      {path && (
        <span className="sr-only">
          PLACEHOLDER PATH: {path}
        </span>
      )}
    </div>
  );
}
