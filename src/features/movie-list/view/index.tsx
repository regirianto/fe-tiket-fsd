// src/features/movie-list/ui/MovieList.tsx
"use client";
import { useEffect } from "react";
import MovieCard from "@/entities/movie/view/movieCard";
import { useShallow } from "zustand/shallow";
import { MovieAction } from "@/entities/movie/model/store/types/action";
import { MovieState } from "@/entities/movie/model/store/types/state";
import { Movie } from "@/entities/movie/types";
import { useMovieListStore } from "../model/useMovieListStore";
import { useMovieEntityStore } from "@/entities/movie/model/store";

export default function MovieList() {
  const movies = useMovieEntityStore(
    useShallow((s: MovieAction & MovieState) => s.movies)
  );
  const { page, loadPage, loadNext, loadingMore } = useMovieListStore();

  useEffect(() => {
    loadPage(1).catch(console.error);
  }, [loadPage]);

  return (
    <div>
      <div className="grid ...">
        {movies.map((m: Movie) => (
          <MovieCard key={m.id} movie={m} />
        ))}
      </div>

      <div>
        {loadingMore ? (
          <span>Loading...</span>
        ) : (
          <button onClick={() => loadNext()}>Load more</button>
        )}
      </div>
    </div>
  );
}
