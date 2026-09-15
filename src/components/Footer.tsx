import { LTR } from "@/components/ui/LTR";
import { eventDate, footer, venue } from "@/data/event";

export function Footer() {
  return (
    <footer className="page-shell pb-28 pt-6 md:pb-8">
      <div className="flex flex-col gap-3 border-t border-[var(--border)] pt-5 text-sm text-muted sm:flex-row sm:items-center sm:justify-between">
        <p>{footer.copyright}</p>
        <p>
          <LTR>{eventDate.displayShort}</LTR> · {venue.name} · {venue.floorLabel}
        </p>
      </div>
    </footer>
  );
}
