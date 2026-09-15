import type { Metadata } from "next";
import "./globals.css";
import { site, venue } from "@/data/event";

export const metadata: Metadata = {
  title: `${site.name} · ${venue.name}`,
  description: site.tagline,
  robots: {
    index: false,
    follow: false,
    nocache: true,
    googleBot: {
      index: false,
      follow: false,
    },
  },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="he" dir="rtl" className="h-full antialiased">
      <body className="flex min-h-full flex-col bg-[var(--background)] text-[var(--foreground)]">
        {children}
      </body>
    </html>
  );
}
