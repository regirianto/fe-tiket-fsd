// src/features/movie-list/model/useMovieListStore.ts
import { useMovieEntityStore } from "@/entities/movie/model/store";
import { create } from "zustand";

type FeatureState = {
  page: number;
  pageSize: number;
  loadingMore: boolean;
  setPage: (p: number) => void;
  loadPage: (p?: number) => Promise<void>;
  loadNext: () => Promise<void>;
};

export const useMovieListStore = create<FeatureState>((set, get) => ({
  page: 1,
  pageSize: 20,
  loadingMore: false,
  setPage: (p: number) => set({ page: p }),

  loadPage: async (p = 1) => {
    set({ loadingMore: true });
    try {
      // call entity store's fetch (no React hook, using getState)
      await useMovieEntityStore.getState().fetchMovies();
      set({ page: p, loadingMore: false });
    } catch (e) {
      set({ loadingMore: false });
      throw e;
    }
  },

  loadNext: async () => {
    const next = get().page + 1;
    await get().loadPage(next);
  },
}));
