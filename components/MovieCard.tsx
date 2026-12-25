import Link from "next/link";
import type { Movie } from "@/data/movies";
import { Poster } from "./Poster";

export function MovieCard({ movie }: { movie: Movie }) {
  return (
    <Link href={`/watch/${movie.id}`} className="group block overflow-hidden rounded-lg bg-panel transition hover:-translate-y-1 hover:ring-2 hover:ring-marquee">
      <Poster movie={movie} />
      <div className="p-3">
        <h3 className="truncate font-semibold group-hover:text-marquee">{movie.title}</h3>
        <p className="mt-1 flex justify-between text-xs text-mist">
          <span>{movie.year}</span>
          <span className="rounded border border-white/20 px-1.5">{movie.genres[0]}</span>
        </p>
      </div>
    </Link>
  );
}

export function MovieGrid({ items }: { items: Movie[] }) {
  return <div className="grid grid-cols-2 gap-4 md:grid-cols-3 lg:grid-cols-4">{items.map((m) => <MovieCard key={m.id} movie={m} />)}</div>;
}
