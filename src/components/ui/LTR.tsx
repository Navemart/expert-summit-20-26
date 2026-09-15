import { cn } from "@/lib/utils";
import type { ReactNode } from "react";

/**
 * Keeps numbers, dates, times, and tokens like "Q4" reading left-to-right
 * inside the surrounding RTL layout.
 */
export function LTR({
  children,
  className,
  as: Tag = "span",
}: {
  children: ReactNode;
  className?: string;
  as?: "span" | "div";
}) {
  return (
    <Tag dir="ltr" className={cn("ltr-num", className)}>
      {children}
    </Tag>
  );
}
