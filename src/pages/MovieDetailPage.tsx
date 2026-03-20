import { useParams, useNavigate } from 'react-router-dom';
import { useEffect, useState } from 'react';
import { fetchMovieById } from '../api/movies';
import type { Movie } from '../types/movie';
import { getPosterUrl, getRating } from '../utils/movieHelpers';
import {
  Box,
  Typography,
  CircularProgress,
  Button,
  Chip,
  Paper,
} from '@mui/material';
import ArrowBackIcon from '@mui/icons-material/ArrowBack';
import { FavoriteButton } from '../components/FavoriteButton';
import CompareButton from '../components/CompareButton';

export function MovieDetailPage() {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const [movie, setMovie] = useState<Movie | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    if (!id) return;
    setLoading(true);
    setError(null);
    fetchMovieById(id)
      .then(setMovie)
      .catch((err) => {
        const msg = err?.response?.data?.message;
        const apiText = Array.isArray(msg) ? msg.join(' ') : msg;
        setError(apiText || err?.message || 'Ошибка загрузки фильма');
      })
      .finally(() => setLoading(false));
  }, [id]);

  if (loading) {
    return (
      <Box display="flex" justifyContent="center" py={4}>
        <CircularProgress />
      </Box>
    );
  }

  if (error || !movie) {
    return (
      <Box>
        <Button startIcon={<ArrowBackIcon />} onClick={() => navigate(-1)}>
          Назад
        </Button>
        <Typography color="error" sx={{ mt: 2 }}>
          {error || 'Фильм не найден'}
        </Typography>
      </Box>
    );
  }

  const posterUrl = getPosterUrl(movie);
  const rating = getRating(movie);

  return (
    <Box>
      <Button startIcon={<ArrowBackIcon />} onClick={() => navigate(-1)} sx={{ mb: 2 }}>
        Назад
      </Button>

      <Paper sx={{ p: 3, display: 'flex', flexDirection: { xs: 'column', md: 'row' }, gap: 3 }}>
        <Box flexShrink={0}>
          {posterUrl ? (
            <img
              src={posterUrl}
              alt={movie.name}
              style={{
                width: 240,
                height: 360,
                objectFit: 'cover',
                borderRadius: 8,
              }}
            />
          ) : (
            <Box
              width={240}
              height={360}
              bgcolor="action.hover"
              display="flex"
              alignItems="center"
              justifyContent="center"
              borderRadius={1}
            >
              <Typography color="text.secondary">Нет постера</Typography>
            </Box>
          )}
        </Box>

        <Box flex={1}>
          <Box display="flex" alignItems="center" gap={1} flexWrap="wrap" mb={1}>
            <Typography variant="h4" component="h1">
              {movie.name}
            </Typography>
            <FavoriteButton movie={movie} />
            <CompareButton movie={movie} />
          </Box>

          <Box display="flex" gap={1} flexWrap="wrap" mb={2}>
            {rating != null && (
              <Chip label={`Рейтинг: ${rating}`} color="primary" size="small" />
            )}
            {movie.year && (
              <Chip label={`Год: ${movie.year}`} variant="outlined" size="small" />
            )}
            {movie.movieLength && (
              <Chip label={`${movie.movieLength} мин`} variant="outlined" size="small" />
            )}
          </Box>

          {movie.genres && movie.genres.length > 0 && (
            <Box display="flex" gap={0.5} flexWrap="wrap" mb={2}>
              {movie.genres.map((g) => (
                <Chip key={g.name} label={g.name} size="small" variant="outlined" />
              ))}
            </Box>
          )}

          {movie.description && (
            <Typography variant="body1" sx={{ whiteSpace: 'pre-wrap' }}>
              {movie.description}
            </Typography>
          )}
        </Box>
      </Paper>
    </Box>
  );
}
