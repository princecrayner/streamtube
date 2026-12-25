"use client";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { Film, Search } from "lucide-react";
import { SITE_NAME } from "@/lib/config";
import { useStore } from "./Providers";

export function Navbar() {
  const { query, setQuery } = useStore();
  const path = usePathname();
  const router = useRouter();
  return (
    <header className="sticky top-0 z-20 border-b border-white/10 bg-ink/95 backdrop-blur">
      <nav className="mx-auto flex max-w-6xl flex-wrap items-center gap-x-6 gap-y-3 px-4 py-3">
        <Link href="/" onClick={() => setQuery("")} className="flex items-center gap-2 text-xl font-black text-marquee">
          <Film aria-hidden /> {SITE_NAME}
        </Link>
        <div className="flex gap-4 text-sm text-mist">
          <Link href="/" onClick={() => setQuery("")} className="hover:text-white">Home</Link>
          <Link href="/#genres" className="hover:text-white">Genres</Link>
          <Link href="/my-list" className="hover:text-white">My List</Link>
        </div>
        <label className="ml-auto flex w-full items-center gap-2 rounded-full bg-panel px-4 py-2 sm:w-72">
          <Search size={16} aria-hidden />
          <input type="search" aria-label="Search movies" placeholder="Search title, genre, story"
            value={query} className="w-full bg-transparent text-sm outline-none"
            onChange={(e) => { setQuery(e.target.value); if (path !== "/") router.push("/#genres"); }} />
        </label>
      </nav>
    </header>
  );
}
