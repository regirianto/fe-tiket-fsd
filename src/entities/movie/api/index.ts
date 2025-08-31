import httpClient from "@/services/httpClient";
import { Movie } from "../types";

export const getMovies = async () => {
  const response = await httpClient.get<Movie[]>(
    "http://localhost:3000/api/admin/movies"
  );

  return response.data;
};
