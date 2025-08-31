export interface Movie {
  id: string;
  title: string;
  description?: string;
  thumbnailUrl?: string;
  thumbnail: string;
  theaters: string[];
  genre?: string[];
  price: number;
  available: string;
  bonus: string;
  releaseDate?: string; // ISO date
  rating?: number;
}
