import { useEffect, useRef, useCallback } from 'react';
import { Grid } from '@mui/material';
import MovieCard from './MovieCard';
import type { Movie } from '../types/movie';
import type { FilterValues } from './MovieFilters';

interface MovieListProps {
  movies: Movie[];
  loading: boolean;
  hasMore: boolean;
  onLoadMore: () => void;
  filters: FilterValues;
}

export function MovieList({
  movies,
  loading,
  hasMore,
  onLoadMore,
}: MovieListProps) {
  const observerRef = useRef<IntersectionObserver | null>(null);
  const sentinelRef = useRef<HTMLDivElement>(null);

  const handleIntersect = useCallback(
    (entries: IntersectionObserverEntry[]) => {
      const [entry] = entries;
      if (entry?.isIntersecting && hasMore && !loading) {
        onLoadMore();
      }
    },
    [hasMore, loading, onLoadMore]
  );

  useEffect(() => {
    observerRef.current = new IntersectionObserver(handleIntersect, {
      root: null,
      rootMargin: '100px',
      threshold: 0.1,
    });
    const sentinel = sentinelRef.current;
    if (sentinel) observerRef.current.observe(sentinel);
    return () => {
      observerRef.current?.disconnect();
    };
  }, [handleIntersect]);

  return (
    <>
      <Grid container spacing={2}>
        {movies.map((movie) => (
          <Grid key={movie.id} size={{ xs: 12, sm: 6, md: 4, lg: 3 }}>
            <MovieCard movie={movie} />
          </Grid>
        ))}
      </Grid>
      {loading && (
        <div style={{ textAlign: 'center', padding: 24 }}>
          Загрузка...
        </div>
      )}
      <div ref={sentinelRef} style={{ height: 1 }} />
    </>
  );
}
