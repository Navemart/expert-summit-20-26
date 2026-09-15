import { cn } from "@/lib/utils";
import type { CSSProperties, ElementType } from "react";

/**
 * Subtle RGB-split (chromatic aberration) effect on large display text.
 * Renders the real text once for a11y/SEO and layers two brand-colored
 * copies behind it via ::before/::after (see .chromatic in globals.css).
 */
export function ChromaticText({
  text,
  as: Tag = "span",
  className,
  style,
}: {
  text: string;
  as?: ElementType;
  className?: string;
  style?: CSSProperties;
}) {
  return (
    <Tag className={cn("chromatic", className)} data-text={text} style={style}>
      {text}
    </Tag>
  );
}
