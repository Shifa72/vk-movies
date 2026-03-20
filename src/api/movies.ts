import axios from 'axios';
import type { Movie, MovieListResponse } from '../types/movie';

// Простой кэш для экономии лимита API (200 запросов/день)
const CACHE_TTL_MOVIES = 5 * 60 * 1000; // 5 мин
const CACHE_TTL_MOVIE = 10 * 60 * 1000; // 10 мин
const CACHE_KEY_GENRES = 'vk-movies-cache-genres';
const CACHE_TTL_GENRES = 24 * 60 * 60 * 1000; // 24 ч

const memoryCache = new Map<string, { data: unknown; expires: number }>();

function getCached<T>(key: string, _ttl: number): T | null {
  const entry = memoryCache.get(key);
  if (!entry || Date.now() > entry.expires) return null;
  return entry.data as T;
}

function setCache(key: string, data: unknown, ttl: number) {
  memoryCache.set(key, { data, expires: Date.now() + ttl });
}

// В dev — прокси (обходит CORS), в prod — прямой запрос
const API_BASE = import.meta.env.DEV
  ? '/api'
  : (import.meta.env.VITE_KINOPOISK_API_URL || 'https://api.poiskkino.dev');
const API_KEY = import.meta.env.VITE_KINOPOISK_API_KEY || '';

const api = axios.create({
  baseURL: API_BASE,
  headers: {
    'X-API-KEY': API_KEY,
    'Content-Type': 'application/json',
  },
});

export interface MoviesParams {
  page?: number;
  limit?: number;
  genres?: string[];
  ratingMin?: number;
  ratingMax?: number;
  yearMin?: number;
  yearMax?: number;
}

export async function fetchMovies(params: MoviesParams = {}): Promise<MovieListResponse> {
  const {
    page = 1,
    limit = 50,
    genres = [],
    ratingMin,
    ratingMax,
    yearMin = 1990,
    yearMax,
  } = params;

  const searchParams = new URLSearchParams();
  searchParams.set('page', String(page));
  searchParams.set('limit', String(limit));

  // Жанры: оператор + для включения (кодируется в %2B)
  genres.forEach((g) => searchParams.append('genres.name', `+${g}`));

  // Рейтинг: только если пользователь сузил диапазон (не 0-10)
  const defMax = 10;
  const hasRatingFilter = (ratingMin != null && ratingMin > 0) || (ratingMax != null && ratingMax < defMax);
  if (hasRatingFilter) {
    const r = [ratingMin ?? 0, ratingMax ?? defMax].join('-');
    searchParams.set('rating.kp', r);
  }

  // Год: только если пользователь сузил диапазон
  const currentYear = new Date().getFullYear();
  const hasYearFilter = (yearMin != null && yearMin > 1990) || (yearMax != null && yearMax < currentYear);
  if (hasYearFilter) {
    const y = [yearMin ?? 1990, yearMax ?? currentYear].join('-');
    searchParams.set('year', y);
  }

  const cacheKey = `movies:${searchParams.toString()}`;
  const cached = getCached<MovieListResponse>(cacheKey, CACHE_TTL_MOVIES);
  if (cached) return cached;

  const url = `/v1.4/movie?${searchParams}`;
  const { data } = await api.get(url);

  // Поддержка разных структур ответа API
  const docs = Array.isArray(data?.docs) ? data.docs : Array.isArray((data as { documents?: Movie[] })?.documents) ? (data as { documents: Movie[] }).documents : [];
  const total = data?.total ?? docs.length;
  const limitVal = data?.limit ?? 50;
  const pageVal = data?.page ?? 1;
  const pagesVal = data?.pages ?? (Math.ceil(total / limitVal) || 1);

  const result = { docs, total, limit: limitVal, page: pageVal, pages: pagesVal };
  setCache(cacheKey, result, CACHE_TTL_MOVIES);
  return result;
}

// API требует id в диапазоне 250–15 000 000
const ID_MIN = 250;
const ID_MAX = 15_000_000;

export function isMovieIdValid(id: string | number): boolean {
  const n = typeof id === 'string' ? parseInt(id, 10) : id;
  return !isNaN(n) && n >= ID_MIN && n <= ID_MAX;
}

export async function fetchMovieById(id: string | number): Promise<Movie> {
  if (!isMovieIdValid(id)) {
    throw new Error(`ID должен быть в диапазоне от ${ID_MIN} до ${ID_MAX}`);
  }
  const cacheKey = `movie:${id}`;
  const cached = getCached<Movie>(cacheKey, CACHE_TTL_MOVIE);
  if (cached) return cached;

  const { data } = await api.get<Movie>(`/v1.4/movie/${id}`);
  setCache(cacheKey, data, CACHE_TTL_MOVIE);
  return data;
}

export async function fetchGenres(): Promise<{ name: string }[]> {
  try {
    const stored = localStorage.getItem(CACHE_KEY_GENRES);
    if (stored) {
      const { data, expires } = JSON.parse(stored) as { data: { name: string }[]; expires: number };
      if (Date.now() < expires && Array.isArray(data)) return data;
    }
  } catch {
    // ignore
  }

  const { data } = await api.get<{ name: string }[]>(
    '/v1/movie/possible-values-by-field?field=genres.name'
  );
  const result = Array.isArray(data) ? data : [];
  try {
    localStorage.setItem(CACHE_KEY_GENRES, JSON.stringify({
      data: result,
      expires: Date.now() + CACHE_TTL_GENRES,
    }));
  } catch {
    // ignore
  }
  return result;
}
