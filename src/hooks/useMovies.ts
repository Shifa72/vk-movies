import { useState, useEffect, useCallback } from 'react';
import { useSearchParams } from 'react-router-dom';
import { fetchMovies } from '../api/movies';
import type { Movie } from '../types/movie';
import type { FilterValues } from '../components/MovieFilters';
import { sortMoviesByCompleteness } from '../utils/movieHelpers';

const FILTERS_STORAGE_KEY = 'vk-movies-filters';

function filtersToParams(values: FilterValues): URLSearchParams {
  const params = new URLSearchParams();
  if (values.genres.length) params.set('genres', values.genres.join(','));
  if (values.ratingMin > 0) params.set('ratingMin', String(values.ratingMin));
  if (values.ratingMax < 10) params.set('ratingMax', String(values.ratingMax));
  if (values.yearMin > 1990) params.set('yearMin', String(values.yearMin));
  if (values.yearMax < new Date().getFullYear()) params.set('yearMax', String(values.yearMax));
  return params;
}

function parseFiltersFromSearchParams(searchParams: URLSearchParams): FilterValues {
  const genres = searchParams.get('genres')?.split(',').filter(Boolean) ?? [];
  const ratingMin = Number(searchParams.get('ratingMin')) || 0;
  const ratingMax = Number(searchParams.get('ratingMax')) || 10;
  const yearMin = Number(searchParams.get('yearMin')) || 1990;
  const yearMax = Number(searchParams.get('yearMax')) || new Date().getFullYear();
  return { genres, ratingMin, ratingMax, yearMin, yearMax };
}

function loadFiltersFromStorage(): FilterValues | null {
  try {
    const stored = localStorage.getItem(FILTERS_STORAGE_KEY);
    if (!stored) return null;
    const parsed = JSON.parse(stored) as FilterValues;
    if (!parsed || typeof parsed !== 'object') return null;
    return {
      genres: Array.isArray(parsed.genres) ? parsed.genres : [],
      ratingMin: Number(parsed.ratingMin) || 0,
      ratingMax: Number(parsed.ratingMax) ?? 10,
      yearMin: Number(parsed.yearMin) || 1990,
      yearMax: Number(parsed.yearMax) || new Date().getFullYear(),
    };
  } catch {
    return null;
  }
}

function saveFiltersToStorage(values: FilterValues) {
  try {
    localStorage.setItem(FILTERS_STORAGE_KEY, JSON.stringify(values));
  } catch {
    // ignore
  }
}

export function useMovies() {
  const [searchParams, setSearchParams] = useSearchParams();
  const [movies, setMovies] = useState<Movie[]>([]);
  const [loading, setLoading] = useState(true);
  const [page, setPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);
  const [availableGenres, setAvailableGenres] = useState<string[]>([]);

  const filters = parseFiltersFromSearchParams(searchParams);

  // Восстановить фильтры из localStorage при возврате в каталог (URL без параметров)
  useEffect(() => {
    const hasUrlParams = searchParams.has('genres') || searchParams.has('ratingMin') || searchParams.has('ratingMax') || searchParams.has('yearMin') || searchParams.has('yearMax');
    if (!hasUrlParams) {
      const saved = loadFiltersFromStorage();
      if (saved && (saved.genres.length > 0 || saved.ratingMin > 0 || saved.ratingMax < 10 || saved.yearMin > 1990 || saved.yearMax < new Date().getFullYear())) {
        setSearchParams(filtersToParams(saved), { replace: true });
      }
    } else {
      saveFiltersToStorage(parseFiltersFromSearchParams(searchParams));
    }
  }, [searchParams]);

  const updateFilters = useCallback((values: FilterValues) => {
    saveFiltersToStorage(values);
    setSearchParams(filtersToParams(values), { replace: true });
    setPage(1);
  }, [setSearchParams]);

  const loadGenres = useCallback(async () => {
    try {
      const { fetchGenres } = await import('../api/movies');
      const data = await fetchGenres();
      setAvailableGenres((data ?? []).map((g) => g.name).filter(Boolean));
    } catch {
      setAvailableGenres([]);
    }
  }, []);

  const loadMovies = useCallback(async (pageNum: number, append: boolean) => {
    setLoading(true);
    try {
      const res = await fetchMovies({
        page: pageNum,
        limit: 50,
        genres: filters.genres,
        ratingMin: filters.ratingMin,
        ratingMax: filters.ratingMax,
        yearMin: filters.yearMin,
        yearMax: filters.yearMax,
      });
      setTotalPages(res.pages ?? 1);
      const list = Array.isArray(res.docs) ? res.docs : [];
      setMovies((prev) => {
        const merged = append ? [...prev, ...list] : list;
        return sortMoviesByCompleteness(merged);
      });
    } catch (err) {
      console.error('[useMovies] Ошибка загрузки:', err);
      setMovies([]);
    } finally {
      setLoading(false);
    }
  }, [filters]);

  useEffect(() => {
    loadGenres();
  }, [loadGenres]);

  useEffect(() => {
    loadMovies(1, false);
    setPage(1);
  }, [filters.genres.join(','), filters.ratingMin, filters.ratingMax, filters.yearMin, filters.yearMax]);

  const loadMore = useCallback(() => {
    if (page >= totalPages || loading) return;
    const next = page + 1;
    setPage(next);
    loadMovies(next, true);
  }, [page, totalPages, loading, loadMovies]);

  return {
    movies,
    loading,
    hasMore: page < totalPages,
    loadMore,
    filters,
    updateFilters,
    availableGenres,
  };
}
