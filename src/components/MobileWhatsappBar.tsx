import { MessageCircle } from "lucide-react";
import { whatsapp } from "@/data/event";

export function MobileWhatsappBar() {
  return (
    <div className="fixed inset-x-0 bottom-0 z-40 border-t border-[var(--border)] bg-[var(--background)]/95 p-3 backdrop-blur-md md:hidden">
      <a
        href={whatsapp.link}
        target="_blank"
        rel="noopener noreferrer"
        className="flex w-full items-center justify-center gap-2 rounded-full bg-foreground py-3 text-sm font-medium text-background"
      >
        <MessageCircle className="h-4 w-4" />
        בדיקת מקום ב־WhatsApp
      </a>
    </div>
  );
}
