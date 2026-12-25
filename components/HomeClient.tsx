"use client";
import Link from "next/link";
import { useState } from "react";
import { Play } from "lucide-react";
import { GENRES, SPOTLIGHT_ID, movies, type Genre } from "@/data/movies";
import { useStore } from "./Providers";
import { AddButton } from "./AddButton";
import { MovieGrid } from "./MovieCard";
import { Poster } from "./Poster";

export function HomeClient() {
  const { query } = useStore();
  const [genre, setGenre] = useState<Genre | "All">("All");
  const hero = movies.find((m) => m.id === SPOTLIGHT_ID) ?? movies[0];
  const q = query.trim().toLowerCase();
  const results = movies.filter(
    (m) => (genre === "All" || m.genres.includes(genre)) &&
      `${m.title} ${m.genres.join(" ")} ${m.synopsis}`.toLowerCase().includes(q),
  );

  return (
    <>
      {!q && (
        <section className="mb-10 grid items-center gap-8 md:grid-cols-2">
          <div>
            <h1 className="font-serif text-4xl font-bold md:text-6xl">{hero.title}</h1>
            <p className="mt-3 text-marquee">{hero.year}, {hero.duration}</p>
            <p className="mt-3 max-w-prose text-mist">{hero.synopsis}</p>
            <div className="mt-6 flex flex-wrap gap-3">
              <Link href={`/watch/${hero.id}`} className="inline-flex items-center gap-2 rounded-md bg-marquee px-5 py-2.5 font-bold text-ink">
                <Play size={18} fill="currentColor" /> Watch Now
              </Link>
              <AddButton id={hero.id} />
            </div>
          </div>
          <Poster movie={hero} className="rounded-xl" />
        </section>
      )}
      <section id="genres" className="scroll-mt-36">
        <div className="mb-5 flex gap-2 overflow-x-auto p-1">
          {(["All", ...GENRES] as const).map((g) => (
            <button key={g} onClick={() => setGenre(g)} aria-pressed={genre === g}
              className={`shrink-0 rounded-full px-4 py-1.5 text-sm ${genre === g ? "bg-marquee font-bold text-ink" : "bg-panel text-mist"}`}>
              {g}
            </button>
          ))}
        </div>
        {results.length ? <MovieGrid items={results} /> : <p className="py-12 text-center text-mist">No movies match. Try another word or choose All.</p>}
      </section>
    </>
  );
}
