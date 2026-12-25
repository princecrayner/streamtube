import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { movies } from "@/data/movies";
import { AddButton } from "@/components/AddButton";
import { MovieGrid } from "@/components/MovieCard";

type Props = { params: Promise<{ id: string }> };

export const generateStaticParams = () => movies.map((m) => ({ id: m.id }));

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { id } = await params;
  return { title: movies.find((m) => m.id === id)?.title ?? "Movie not found" };
}

export default async function Watch({ params }: Props) {
  const { id } = await params;
  const movie = movies.find((m) => m.id === id);
  if (!movie) notFound();

  const shares = (m: (typeof movies)[number]) => m.genres.filter((g) => movie.genres.includes(g)).length;
  const related = movies.filter((m) => m.id !== movie.id).sort((a, b) => shares(b) - shares(a)).slice(0, 4);
  const youtube = movie.videoId
    ? `https://www.youtube.com/watch?v=${movie.videoId}`
    : `https://www.youtube.com/results?search_query=${encodeURIComponent(`${movie.title} ${movie.year} full movie`)}`;

  return (
    <article>
      <div className="aspect-video w-full overflow-hidden rounded-lg bg-black">
        {movie.videoId ? (
          <iframe key={movie.videoId} className="h-full w-full" title={movie.title}
            src={`https://www.youtube.com/embed/${movie.videoId}?rel=0&modestbranding=1`}
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
            referrerPolicy="strict-origin-when-cross-origin" allowFullScreen />
        ) : (
          <p className="flex h-full items-center justify-center p-6 text-center text-mist">No video added for this movie yet.</p>
        )}
      </div>
      <p className="mt-2 text-sm text-mist">
        Video not playing? <a href={youtube} target="_blank" rel="noopener noreferrer" className="text-marquee underline">
          {movie.videoId ? "Watch directly on YouTube" : "Find it on YouTube"}
        </a>
      </p>
      <h1 className="mt-6 font-serif text-3xl font-bold md:text-4xl">{movie.title}</h1>
      <p className="mt-2 text-marquee">{movie.year}, {movie.duration}, {movie.genres.join(" / ")}, {movie.rating}</p>
      <p className="my-4 max-w-prose text-mist">{movie.synopsis}</p>
      <AddButton id={movie.id} />
      <h2 className="mb-4 mt-12 text-xl font-bold">Related Movies</h2>
      <MovieGrid items={related} />
    </article>
  );
}
