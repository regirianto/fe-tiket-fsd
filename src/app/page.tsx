import MovieList from "@/features/movie-list/view";
import Image from "next/image";

export default function Home() {
  return (
    <div>
      <main className="container mx-auto px-4 py-6">
        <h1 className="text-2xl font-bold mb-6">Movies</h1>
        <MovieList />
      </main>
    </div>
  );
}
