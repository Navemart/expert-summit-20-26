import type { ReactNode } from "react";

type LinkTerm = { match: string; url: string };

// Splits `text` on each `match` and wraps those occurrences in a link —
// used to auto-link mentions of the restaurant name inside plain-text copy.
export function linkify(text: string, terms: LinkTerm[]): ReactNode[] {
  let parts: ReactNode[] = [text];

  for (const { match, url } of terms) {
    parts = parts.flatMap((part) => {
      if (typeof part !== "string") return [part];
      const segments = part.split(match);
      if (segments.length === 1) return [part];

      const result: ReactNode[] = [];
      segments.forEach((segment, i) => {
        if (segment) result.push(segment);
        if (i < segments.length - 1) {
          result.push(
            <a
              key={`${match}-${i}`}
              href={url}
              target="_blank"
              rel="noopener noreferrer"
              onClick={(e) => e.stopPropagation()}
              className="underline decoration-1 underline-offset-2 hover:text-brand-primary"
            >
              {match}
            </a>
          );
        }
      });
      return result;
    });
  }

  return parts;
}
