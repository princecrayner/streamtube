"use client";
import Link from "next/link";
import { X } from "lucide-react";
import { movies } from "@/data/movies";
import { useStore } from "@/components/Providers";
import { MovieCard } from "@/components/MovieCard";

export default function MyList() {
  const { list, ready, toggle } = useStore();
  const saved = movies.filter((m) => list.includes(m.id));
  return (
    <>
      <h1 className="mb-6 text-3xl font-bold">My List</h1>
      {!ready ? <p className="text-mist">Loading your list...</p> : !saved.length ? (
        <p className="text-mist">Nothing saved yet. <Link href="/" className="text-marquee underline">Browse movies</Link> and add one.</p>
      ) : (
        <div className="grid grid-cols-2 gap-4 md:grid-cols-4">
          {saved.map((m) => (
            <div key={m.id}>
              <MovieCard movie={m} />
              <button onClick={() => toggle(m.id)} aria-label={`Remove ${m.title}`} className="mt-2 flex items-center gap-1 text-sm text-mist hover:text-white">
                <X size={16} /> Remove
              </button>
            </div>
          ))}
        </div>
      )}
    </>
  );
}
