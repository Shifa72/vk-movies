import { useState, useEffect, useCallback } from 'react';
import type { Movie } from '../types/movie';

const STORAGE_KEY = 'vk-movies-favorites';

export function useFavorites() {
  const [favorites, setFavorites] = useState<Movie[]>([]);

  useEffect(() => {
    try {
      const stored = localStorage.getItem(STORAGE_KEY);
      if (stored) {
        const parsed = JSON.parse(stored) as Movie[];
        setFavorites(Array.isArray(parsed) ? parsed : []);
      }
    } catch {
      setFavorites([]);
    }
  }, []);

  const persist = useCallback((items: Movie[]) => {
    setFavorites(items);
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(items));
    } catch {
      // ignore
    }
  }, []);

  const addToFavorites = useCallback(
    (movie: Movie) => {
      if (favorites.some((f) => f.id === movie.id)) return;
      persist([...favorites, movie]);
    },
    [favorites, persist]
  );

  const removeFavorite = useCallback(
    (id: number) => {
      persist(favorites.filter((f) => f.id !== id));
    },
    [favorites, persist]
  );

  const isFavorite = useCallback(
    (id: number) => favorites.some((f) => f.id === id),
    [favorites]
  );

  return { favorites, addToFavorites, removeFavorite, isFavorite };
}
