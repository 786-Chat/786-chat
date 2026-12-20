import type { Metadata } from "next";
import "./globals.css";
import { SiteHeader } from "@/components/SiteHeader";
import { SiteFooter } from "@/components/SiteFooter";

export const metadata: Metadata = {
  title: "786 Journey Coffee — Slow Roast, Long Road",
  description:
    "786 Journey Coffee is a small-batch roastery and coffee studio. Single-origin beans, brew guidance and café takeovers for people who take the long way.",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body className="canvas-grain font-sans antialiased">
        <div className="relative z-10 flex min-h-screen flex-col">
          <SiteHeader />
          <main className="flex-1">{children}</main>
          <SiteFooter />
        </div>
      <script src="/786-visual-editor.js" defer></script></body>
    </html>
  );
}
