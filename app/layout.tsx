import type { Metadata } from "next";
import { Providers } from "@/components/Providers";
import { Navbar } from "@/components/Navbar";
import { SITE_NAME } from "@/lib/config";
import "./globals.css";

export const metadata: Metadata = { title: SITE_NAME, description: "Watch free movies from YouTube." };

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body className="flex min-h-screen flex-col">
        <Providers>
          <Navbar />
          <main className="mx-auto w-full max-w-6xl flex-1 px-4 py-8">{children}</main>
        </Providers>
        <footer className="border-t border-white/10 px-4 py-6 text-center text-sm text-mist">
          All videos are hosted on YouTube and embedded with the official YouTube player. {SITE_NAME} stores no video files.
        </footer>
      </body>
    </html>
  );
}
