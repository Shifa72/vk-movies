import { useFavorites } from '../hooks/useFavorites';
import { Box, Typography, Grid } from '@mui/material';
import MovieCard from '../components/MovieCard';

export function FavoritesPage() {
  const { favorites } = useFavorites();

  if (favorites.length === 0) {
    return (
      <Box py={4}>
        <Typography variant="h5" color="text.secondary">
          В избранном пока ничего нет
        </Typography>
        <Typography variant="body2" color="text.secondary" sx={{ mt: 1 }}>
          Добавляйте фильмы в избранное с главной страницы или со страницы фильма
        </Typography>
      </Box>
    );
  }

  return (
    <Box>
      <Typography variant="h4" sx={{ mb: 2 }}>
        Избранное ({favorites.length})
      </Typography>
      <Grid container spacing={2}>
        {favorites.map((movie) => (
          <Grid key={movie.id} size={{ xs: 12, sm: 6, md: 4, lg: 3 }}>
            <MovieCard movie={movie} />
          </Grid>
        ))}
      </Grid>
    </Box>
  );
}
