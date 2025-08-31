import { Movie } from "../../../types";

export type MovieAction = {
  setMovies: (items: Movie[]) => void;
  fetchMovies: () => Promise<void>;
};
