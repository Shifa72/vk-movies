import { createContext, useContext, useState, useCallback, type ReactNode } from 'react';
import type { Movie } from '../types/movie';

const MAX_COMPARISON = 2;

interface ComparisonContextValue {
  compareList: Movie[];
  selectedMovies: Movie[];
  toggleMovie: (movie: Movie) => void;
  removeFromCompare: (id: number) => void;
  clearComparison: () => void;
  isInCompare: (id: number) => boolean;
}

const ComparisonContext = createContext<ComparisonContextValue | null>(null);

export function ComparisonProvider({ children }: { children: ReactNode }) {
  const [compareList, setCompareList] = useState<Movie[]>([]);

  const toggleMovie = useCallback((movie: Movie) => {
    setCompareList((prev) => {
      const idx = prev.findIndex((m) => m.id === movie.id);
      if (idx >= 0) {
        return prev.filter((m) => m.id !== movie.id);
      }
      if (prev.length >= MAX_COMPARISON) {
        return [...prev.slice(1), movie];
      }
      return [...prev, movie];
    });
  }, []);

  const removeFromCompare = useCallback((id: number) => {
    setCompareList((prev) => prev.filter((m) => m.id !== id));
  }, []);

  const clearComparison = useCallback(() => {
    setCompareList([]);
  }, []);

  const isInCompare = useCallback(
    (id: number) => compareList.some((m) => m.id === id),
    [compareList]
  );

  const value: ComparisonContextValue = {
    compareList,
    selectedMovies: compareList,
    toggleMovie,
    removeFromCompare,
    clearComparison,
    isInCompare,
  };

  return (
    <ComparisonContext.Provider value={value}>
      {children}
    </ComparisonContext.Provider>
  );
}

export function useComparison() {
  const ctx = useContext(ComparisonContext);
  if (!ctx) {
    throw new Error('useComparison must be used within ComparisonProvider');
  }
  return ctx;
}
