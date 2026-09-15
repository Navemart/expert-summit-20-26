import { cn } from "@/lib/utils";
import type { ReactNode, ElementType } from "react";

type CardProps = {
  children: ReactNode;
  className?: string;
  dark?: boolean;
  as?: ElementType;
};

/**
 * Grid placement (col-span/row-span) is decided by the page layout, not by
 * the card itself — pass it in via `className` from page.tsx.
 */
export function Card({ children, className, dark, as: Tag = "div" }: CardProps) {
  return (
    <Tag
      className={cn(
        "group relative flex flex-col overflow-hidden rounded-[24px] border transition-colors duration-300",
        dark
          ? "border-transparent bg-card-dark text-white"
          : "border-[var(--border)] bg-[color-mix(in_srgb,var(--background)_60%,white)]",
        className
      )}
    >
      {children}
    </Tag>
  );
}

export function CardEyebrow({
  children,
  className,
  tech,
}: {
  children: ReactNode;
  className?: string;
  tech?: boolean;
}) {
  return (
    <p
      className={cn(
        "font-mono text-xs text-muted",
        tech && "uppercase tracking-[0.12em]",
        className
      )}
    >
      {children}
    </p>
  );
}
