import { create } from "zustand";
import { MovieState as initialState } from "./types/state";
import { MovieAction as action } from "./types/action";
import { getMovies } from "../../api";

export const useMovieEntityStore = create<initialState & action>((set) => ({
  movies: [],
  total: 0,
  setMovies: (items) => set({ movies: items }),
  fetchMovies: async () => {
    try {
      const data = await getMovies();
      set({ movies: data });
    } catch (error) {
      console.log(error);
    }
  },
}));
