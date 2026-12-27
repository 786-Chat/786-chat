import type { Metadata } from "next";
import "./globals.css";
import { SiteHeader } from "@/components/SiteHeader";
import { SiteFooter } from "@/components/SiteFooter";

export const metadata: Metadata = {
  title: "786 Journey Coffee",
  description: "Small-batch single-origin coffee, guided tastings and wholesale supply."
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body className="min-h-screen font-sans antialiased">
        <SiteHeader />
        <main className="w-full">{children}</main>
        <SiteFooter />
      <script src="/786-visual-editor.js" defer></script></body>
    </html>
  );
}
