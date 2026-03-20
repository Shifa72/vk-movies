export interface Genre {
  name: string;
}

export interface Rating {
  kp?: number;
  imdb?: number;
}

export interface Poster {
  url: string;
  previewUrl?: string;
}

export interface Movie {
  id: number;
  name: string;
  alternativeName?: string;
  description?: string;
  year?: number;
  poster?: Poster | { url: string };
  rating?: Rating | number;
  genres?: Genre[];
  movieLength?: number;
  premiere?: {
    world?: string;
    russia?: string;
  };
}

export interface MovieListResponse {
  docs: Movie[];
  total: number;
  limit: number;
  page: number;
  pages: number;
}

export interface PossibleValuesResponse {
  name: string;
  slug?: string;
}
