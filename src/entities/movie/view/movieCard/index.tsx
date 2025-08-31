// src/entities/movie/ui/MovieCard.tsx
import Link from "next/link";
import Image from "next/image";
import type { Movie } from "@/entities/movie/types";

type Props = {
  movie: Movie;
  variant?: "card" | "compact" | "hero";
  showLink?: boolean;
};

export default function MovieCard({
  movie,
  variant = "card",
  showLink = true,
}: Props) {
  const content = (
    <>
      <div className={variant === "compact" ? "h-24" : "h-44 relative"}>
        <Image
          src={movie.thumbnail ?? "/placeholder.png"}
          alt={movie.title}
          fill
          style={{ objectFit: "cover" }}
        />
      </div>
      <div className="p-2">
        <h3 className="text-sm font-semibold truncate">{movie.title}</h3>
        {variant !== "compact" && (
          <p className="text-xs text-slate-500">
            {movie.releaseDate?.slice(0, 10)}
          </p>
        )}
      </div>
    </>
  );

  return showLink ? (
    <Link
      href={`/movies/${movie.id}`}
      className="block rounded overflow-hidden shadow-sm bg-white"
    >
      {content}
    </Link>
  ) : (
    <div className="block rounded overflow-hidden shadow-sm bg-white">
      {content}
    </div>
  );
}
