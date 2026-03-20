import { MovieFilters } from '../components/MovieFilters';
import { MovieList } from '../components/MovieList';
import { Box, Typography } from '@mui/material';
import { useMovies } from '../hooks/useMovies';

export function HomePage() {
  const {
    movies,
    loading,
    hasMore,
    loadMore,
    filters,
    updateFilters,
    availableGenres,
  } = useMovies();

  return (
    <Box>
      <Typography variant="h4" sx={{ mb: 2 }}>
        Каталог фильмов
      </Typography>
      <MovieFilters
        genres={filters.genres}
        availableGenres={availableGenres}
        values={filters}
        onChange={updateFilters}
      />
      <MovieList
        movies={movies}
        loading={loading}
        hasMore={hasMore}
        onLoadMore={loadMore}
        filters={filters}
      />
    </Box>
  );
}
