import type { Movie } from "@/data/movies";

export function Poster({ movie, className = "" }: { movie: Movie; className?: string }) {
  return (
    <div className={`relative flex aspect-video items-center justify-center overflow-hidden bg-gradient-to-br from-panel to-indigo-950 ${className}`}>
      {movie.videoId ? (
        // eslint-disable-next-line @next/next/no-img-element
        <img src={`https://i.ytimg.com/vi/${movie.videoId}/hqdefault.jpg`} alt={`${movie.title} poster`} className="h-full w-full object-cover" />
      ) : (
        <span className="p-4 text-center font-serif text-2xl text-marquee">{movie.title}</span>
      )}
    </div>
  );
}
